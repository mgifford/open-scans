/**
 * Per-URL scan checkpoints.
 *
 * The 2026-12-09 run for issue #401 scanned all 45 URLs and was then killed by
 * the outer `timeout` before it published anything, so 45 pages of evidence
 * were lost. A workflow `always()` upload cannot help: the process never
 * reached it. Checkpoints are therefore written *during* the scan, one JSON
 * line per completed URL, fsynced before the next URL starts.
 *
 * The checkpoint is deliberately separate from the report. It is a recovery
 * input for `run-scan --resume`, not a second accessibility schema: each line
 * embeds the existing per-URL result object unchanged.
 *
 * @module scan-checkpoint
 */

import {
  closeSync,
  existsSync,
  fsyncSync,
  ftruncateSync,
  mkdirSync,
  openSync,
  readdirSync,
  readFileSync,
  readSync,
  renameSync,
  statSync,
  unlinkSync,
  writeSync
} from "node:fs";
import { dirname, join } from "node:path";
import { gunzipSync, gzipSync } from "node:zlib";

export const CHECKPOINT_DIR = "checkpoints";
export const CHECKPOINT_FILE = "results.ndjson";
export const CHECKPOINT_SCHEMA_VERSION = 1;

export function checkpointPath(outputDir = ".scan-output") {
  return join(outputDir, CHECKPOINT_DIR, CHECKPOINT_FILE);
}

function atomicWrite(path, text) {
  mkdirSync(dirname(path), { recursive: true });
  const temporary = `${path}.tmp-${process.pid}-${Date.now()}`;
  const fd = openSync(temporary, "w");
  try {
    writeSync(fd, text, null, "utf8");
    fsyncSync(fd);
  } finally {
    closeSync(fd);
  }
  renameSync(temporary, path);
}

/**
 * Create the checkpoint header once. A different header for the same output
 * directory is an error rather than a silent overwrite: mixing evidence from
 * two audits is worse than failing.
 *
 * @returns {{created: boolean, header: object}}
 */
export function writeCheckpointHeader(outputDir, header) {
  if (!header || !Number.isInteger(Number(header.issueNumber)) || Number(header.issueNumber) <= 0) {
    throw new TypeError("checkpoint header needs a positive issueNumber");
  }
  const path = checkpointPath(outputDir);
  if (existsSync(path)) {
    const existing = readCheckpoint(outputDir);
    if (existing.header) {
      const sameIssue = Number(existing.header.issueNumber) === Number(header.issueNumber);
      const sameAudit = (existing.header.auditId ?? null) === (header.auditId ?? null);
      if (!sameIssue || !sameAudit) {
        throw new Error(
          `checkpoint at ${path} belongs to issue ${existing.header.issueNumber}/${existing.header.auditId ?? "no audit"}; refusing to mix it with issue ${header.issueNumber}/${header.auditId ?? "no audit"}`
        );
      }
      return { created: false, header: existing.header };
    }
    throw new Error(
      `checkpoint at ${path} has results but no header; refusing to overwrite it`
    );
  }
  const value = {
    type: "header",
    schemaVersion: CHECKPOINT_SCHEMA_VERSION,
    issueNumber: Number(header.issueNumber),
    auditId: header.auditId ?? null,
    startedAt: header.startedAt ?? new Date().toISOString(),
    engines: Array.isArray(header.engines) ? header.engines : [],
    engineVersions: header.engineVersions && typeof header.engineVersions === "object"
      ? Object.fromEntries(
        Object.entries(header.engineVersions)
          .filter(([, version]) => typeof version === "string" && version.trim())
      )
      : {},
    targets: Array.isArray(header.targets) ? header.targets : []
  };
  atomicWrite(path, `${JSON.stringify(value)}\n`);
  return { created: true, header: value };
}

function parseLines(text) {
  const header = [];
  const results = [];
  const problems = [];
  let trailer = null;
  let firstCorruptLine = null;
  const lines = String(text ?? "").split("\n");
  lines.forEach((line, index) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    let entry;
    try {
      entry = JSON.parse(trimmed);
    } catch (error) {
      // A SIGKILL can leave a half-written final line. Anything other than the
      // final line is a real corruption and must be reported.
      const isLast = lines.slice(index + 1).every((rest) => !rest.trim());
      problems.push({ line: index + 1, error: error.message, ignored: isLast });
      if (!isLast && firstCorruptLine === null) firstCorruptLine = index + 1;
      return;
    }
    entry.line = index + 1;
    if (entry?.type === "header") header.push(entry);
    else if (entry?.type === "trailer") trailer = entry;
    else if (entry?.type === "result") results.push(entry);
    else {
      problems.push({ line: index + 1, error: "unknown checkpoint entry", ignored: true });
      if (firstCorruptLine === null) firstCorruptLine = index + 1;
    }
  });
  return { header: header[0] ?? null, results, trailer, problems, firstCorruptLine };
}

/**
 * Repair an interrupted append before writing a new record.
 *
 * A SIGKILL can leave a partial JSON object after the last newline. Appending a
 * new record directly would concatenate it with that fragment and destroy the
 * new record too. This truncates to the last verified newline. A complete final
 * record that merely lacks a newline is normalized instead of discarded.
 *
 * @param {string} path
 * @returns {{repaired: boolean, reason: string, bytesRemoved?: number}}
 */
export function repairCheckpointTail(path) {
  if (!existsSync(path)) return { repaired: false, reason: "missing" };
  const size = statSync(path).size;
  if (size === 0) return { repaired: false, reason: "empty" };

  let data;
  let lastNewline;
  const windowSize = Math.min(size, 256 * 1024);
  const buffer = Buffer.alloc(windowSize);
  const fd = openSync(path, "r");
  try {
    readSync(fd, buffer, 0, windowSize, size - windowSize);
  } finally {
    closeSync(fd);
  }
  lastNewline = buffer.lastIndexOf(0x0a);
  if (lastNewline < 0 && windowSize < size) {
    // A single record larger than the read window. Fall back to the whole file.
    data = readFileSync(path);
    lastNewline = data.lastIndexOf(0x0a);
    if (lastNewline === data.length - 1) return { repaired: false, reason: "clean" };
  } else {
    const absolute = size - windowSize + lastNewline;
    if (absolute === size - 1) return { repaired: false, reason: "clean" };
    data = windowSize === size ? buffer : null;
    lastNewline = absolute;
  }

  const source = data ?? readFileSync(path);
  const tail = source.subarray(lastNewline + 1).toString("utf8");
  if (!tail.trim()) {
    const fd2 = openSync(path, "r+");
    try {
      ftruncateSync(fd2, lastNewline + 1);
      fsyncSync(fd2);
    } finally {
      closeSync(fd2);
    }
    return { repaired: true, reason: "removed-trailing-whitespace" };
  }

  try {
    JSON.parse(tail);
    // A valid record without a final newline is preserved.
    const fd2 = openSync(path, "a");
    try {
      writeSync(fd2, "\n", null, "utf8");
      fsyncSync(fd2);
    } finally {
      closeSync(fd2);
    }
    return { repaired: true, reason: "normalized-final-newline" };
  } catch {
    if (lastNewline < 0) {
      throw new Error(`checkpoint ${path} has no recoverable record boundary`);
    }
    const fd2 = openSync(path, "r+");
    try {
      ftruncateSync(fd2, lastNewline + 1);
      fsyncSync(fd2);
    } finally {
      closeSync(fd2);
    }
    return { repaired: true, reason: "truncated-torn-record", bytesRemoved: source.length - lastNewline - 1 };
  }
}

export function readCheckpoint(outputDir = ".scan-output") {
  const path = checkpointPath(outputDir);
  if (!existsSync(path)) {
    return { path, header: null, results: [], trailer: null, problems: [] };
  }
  return { path, ...parseLines(readFileSync(path, "utf8")) };
}

/**
 * Load reusable results for the current run.
 *
 * A result is reusable only when it belongs to the same issue (and audit, when
 * both sides know it) and its URL is still in the planned target list. This is
 * what makes a retry evaluate missing work only.
 *
 * @param {string} outputDir
 * @param {{issueNumber: number, auditId?: string|null, targets?: string[]}} options
 * @returns {{reusable: Map<string, object>, header: object|null, problems: object[], reason: string|null}}
 */
export function loadReusableResults(outputDir, { issueNumber, auditId = null, targets = [] } = {}) {
  const path = checkpointPath(outputDir);
  try {
    repairCheckpointTail(path);
  } catch (error) {
    return { reusable: new Map(), header: null, problems: [{ path, error: error.message }], reason: "checkpoint-unrecoverable" };
  }
  let checkpoint = readCheckpoint(outputDir);
  if (!checkpoint.header) {
    return { reusable: new Map(), header: null, problems: checkpoint.problems, reason: "no-checkpoint" };
  }
  if (Number(checkpoint.header.issueNumber) !== Number(issueNumber)) {
    return {
      reusable: new Map(),
      header: checkpoint.header,
      problems: checkpoint.problems,
      reason: "issue-mismatch"
    };
  }
  if (auditId && checkpoint.header.auditId && checkpoint.header.auditId !== auditId) {
    return {
      reusable: new Map(),
      header: checkpoint.header,
      problems: checkpoint.problems,
      reason: "audit-mismatch"
    };
  }

  let repairedPrefix = false;
  if (checkpoint.firstCorruptLine !== null) {
    // Corruption before the end means every later byte has an uncertain
    // boundary. Keep only the records verified before it and rewrite those,
    // rather than appending after a damaged line.
    const kept = checkpoint.results.filter((entry) => entry.line < checkpoint.firstCorruptLine);
    const header = { ...checkpoint.header };
    delete header.line;
    const headerLine = JSON.stringify(header);
    const lines = [headerLine, ...kept.map((entry) => {
      const copy = { ...entry };
      delete copy.line;
      return JSON.stringify(copy);
    })];
    atomicWrite(path, `${lines.join("\n")}\n`);
    checkpoint = readCheckpoint(outputDir);
    repairedPrefix = true;
  }

  const allowed = new Set((targets ?? []).map((target) => String(target)));
  const reusable = new Map();
  for (const entry of checkpoint.results) {
    const result = entry.result;
    if (!result || typeof result !== "object") continue;
    const key = entry.targetUrl ?? entry.normalizedUrl ?? result.normalizedUrl ?? result.submittedUrl ?? entry.submittedUrl;
    if (!key) continue;
    if (allowed.size > 0 && !allowed.has(String(key)) && !allowed.has(String(result.submittedUrl))) continue;
    // Do not reuse a timeout or crash record; it should be retried. An
    // out-of-scope redirect is terminal, so it is reused and reported as an
    // exclusion instead of being re-fetched on every attempt.
    if (result.error && !result.outOfScope) continue;
    reusable.set(String(key), result);
    if (result.submittedUrl) reusable.set(String(result.submittedUrl), result);
  }
  return {
    reusable,
    header: checkpoint.header,
    problems: checkpoint.problems,
    reason: repairedPrefix ? "checkpoint-repaired-prefix" : null
  };
}

/**
 * Append one completed URL result and flush it to disk before the scan moves
 * on. The write is a single line so a torn tail can be discarded safely.
 *
 * @returns {string} checkpoint path
 */
export function appendResult(outputDir, result, target = null) {
  if (!result || typeof result !== "object") {
    throw new TypeError("appendResult needs a result object");
  }
  const path = checkpointPath(outputDir);
  mkdirSync(dirname(path), { recursive: true });
  // Repair a torn tail before appending. Without this the new record would be
  // concatenated with the partial object and become unreadable too.
  repairCheckpointTail(path);
  // `targetUrl` is the URL the audit planned to evaluate. `result.normalizedUrl`
  // is absent on real scan results (they carry `finalUrl`), so without this the
  // resumed run could not match a checkpoint to a planned target after a
  // redirect or a normalized trailing slash.
  const targetUrl = target?.normalizedUrl ?? result.normalizedUrl ?? null;
  const line = JSON.stringify({
    type: "result",
    submittedUrl: result.submittedUrl ?? null,
    targetUrl,
    normalizedUrl: result.normalizedUrl ?? targetUrl ?? result.submittedUrl ?? null,
    recordedAt: new Date().toISOString(),
    result
  });
  const fd = openSync(path, "a");
  try {
    writeSync(fd, `${line}\n`, null, "utf8");
    fsyncSync(fd);
  } finally {
    closeSync(fd);
  }
  return path;
}

/**
 * Record why the scan stopped. Informational only: a missing trailer means the
 * process was killed, and the per-URL lines are still valid.
 */
export function markCheckpointFinished(outputDir, { reason = "complete", scannedCount = 0, interrupted = false } = {}) {
  const path = checkpointPath(outputDir);
  if (!existsSync(path)) return null;
  const entry = {
    type: "trailer",
    finishedAt: new Date().toISOString(),
    reason,
    scannedCount: Number(scannedCount) || 0,
    interrupted: Boolean(interrupted)
  };
  const fd = openSync(path, "a");
  try {
    writeSync(fd, `${JSON.stringify(entry)}\n`, null, "utf8");
    fsyncSync(fd);
  } finally {
    closeSync(fd);
  }
  return path;
}

export function removeCheckpoint(outputDir) {
  const path = checkpointPath(outputDir);
  if (!existsSync(path)) return false;
  unlinkSync(path);
  return true;
}

// ── Acknowledged checkpoint segments (remote durability) ────────────────────
//
// The local checkpoint protects against a scanner process kill. It does not
// protect against the runner disappearing. During a long scan a publisher
// copies *new complete lines* into an immutable gzip segment under
// `audit-state/.../checkpoints/` and confirms a git push. The segment file is
// the acknowledgement: it exists on the branch only after a successful push.
//
// Segments are never rewritten. Restore lists them in filename order and
// de-duplicates results by URL downstream, so a retried publish cannot corrupt
// earlier evidence.

export const SEGMENT_PREFIX = "segment-";
export const SEGMENT_SUFFIX = ".ndjson.gz";
export const PUBLISHED_OFFSET_FILE = ".published-offset";

/**
 * @param {{now?: Date, attemptId?: string, sequence?: number}} [options]
 * @returns {string}
 */
export function segmentFileName({ now = new Date(), attemptId = "attempt", sequence = 0 } = {}) {
  const stamp = now.toISOString().replace(/[:.]/g, "-");
  const safeAttempt = String(attemptId).replace(/[^A-Za-z0-9-]/g, "-").slice(0, 48);
  return `${SEGMENT_PREFIX}${stamp}-${String(sequence).padStart(3, "0")}-${safeAttempt}${SEGMENT_SUFFIX}`;
}

/**
 * Read only complete lines from `fromOffset` onward. A partially written tail is
 * left for the next publish and is never copied into a segment.
 *
 * @param {string} path
 * @param {number} fromOffset
 * @returns {{lines: string[], nextOffset: number}}
 */
export function readCompleteLines(path, fromOffset = 0) {
  if (!existsSync(path)) return { lines: [], nextOffset: fromOffset };
  const size = statSync(path).size;
  if (size <= fromOffset) return { lines: [], nextOffset: fromOffset };

  const length = size - fromOffset;
  const buffer = Buffer.alloc(length);
  const fd = openSync(path, "r");
  try {
    readSync(fd, buffer, 0, length, fromOffset);
  } finally {
    closeSync(fd);
  }
  const lastNewline = buffer.lastIndexOf(0x0a);
  if (lastNewline < 0) return { lines: [], nextOffset: fromOffset };
  const text = buffer.subarray(0, lastNewline).toString("utf8");
  const lines = text.split("\n").filter((line) => line.trim());
  return { lines, nextOffset: fromOffset + lastNewline + 1 };
}

function headerLineOf(path) {
  if (!existsSync(path)) return null;
  const { lines } = readCompleteLines(path, 0);
  for (const line of lines) {
    try {
      if (JSON.parse(line)?.type === "header") return line;
    } catch {
      // Ignore; the scan will repair the tail on the next append.
    }
  }
  return null;
}

/**
 * Build one immutable segment containing the header plus new complete result
 * lines. Returns null when there is nothing new.
 *
 * @param {{checkpointFile: string, fromOffset?: number}} options
 * @returns {{buffer: Buffer, nextOffset: number, resultCount: number, bytes: number}|null}
 */
export function buildCheckpointSegment({ checkpointFile, fromOffset = 0 }) {
  const header = headerLineOf(checkpointFile);
  const { lines, nextOffset } = readCompleteLines(checkpointFile, fromOffset);
  const results = [];
  for (const line of lines) {
    try {
      if (JSON.parse(line)?.type === "result") results.push(line);
    } catch {
      // A torn line is excluded; it will be repaired before the next append.
    }
  }
  if (results.length === 0) return null;
  const payload = `${header ? `${header}\n` : ""}${results.join("\n")}\n`;
  const buffer = gzipSync(Buffer.from(payload, "utf8"));
  return { buffer, nextOffset, resultCount: results.length, bytes: buffer.length };
}

function segmentDirectory(auditDir) {
  return join(auditDir, "checkpoints");
}

export function listCheckpointSegments(auditDir) {
  const directory = segmentDirectory(auditDir);
  if (!existsSync(directory)) return [];
  return readdirSync(directory)
    .filter((name) => name.startsWith(SEGMENT_PREFIX) && name.endsWith(SEGMENT_SUFFIX))
    .sort();
}

/**
 * Restore the acknowledged segments into a local checkpoint. The header is
 * taken from the first segment; a synthetic header is used if the segment set
 * has none (older publishers). The returned offset is where the next publish
 * must start, so already-acknowledged results are not re-published.
 *
 * @param {{auditDir: string, outputDir: string, issueNumber: number, auditId: string}} options
 */
export function restoreCheckpointSegments({ auditDir, outputDir, issueNumber, auditId }) {
  const names = listCheckpointSegments(auditDir);
  if (names.length === 0) return { restored: false, segments: 0, results: 0, offset: 0, bytes: 0 };

  let header = null;
  const resultLines = [];
  let bytes = 0;
  for (const name of names) {
    const path = join(segmentDirectory(auditDir), name);
    bytes += statSync(path).size;
    let text;
    try {
      text = gunzipSync(readFileSync(path)).toString("utf8");
    } catch {
      // A corrupt segment must not hide the others; restore the verified ones.
      continue;
    }
    for (const line of text.split("\n")) {
      if (!line.trim()) continue;
      let entry;
      try {
        entry = JSON.parse(line);
      } catch {
        continue;
      }
      if (entry?.type === "header" && !header) header = line;
      else if (entry?.type === "result") resultLines.push(line);
    }
  }

  const headerValue = header ?? JSON.stringify({
    type: "header",
    schemaVersion: CHECKPOINT_SCHEMA_VERSION,
    issueNumber: Number(issueNumber),
    auditId: auditId ?? null,
    startedAt: new Date().toISOString(),
    engines: [],
    targets: []
  });
  const content = `${headerValue}\n${resultLines.join("\n")}${resultLines.length ? "\n" : ""}`;
  const path = checkpointPath(outputDir);
  atomicWrite(path, content);

  const offsetPath = join(segmentDirectory(outputDir), PUBLISHED_OFFSET_FILE);
  atomicWrite(offsetPath, `${Buffer.byteLength(content, "utf8")}\n`);

  return {
    restored: true,
    segments: names.length,
    results: resultLines.length,
    offset: Buffer.byteLength(content, "utf8"),
    bytes
  };
}

export function readPublishedOffset(outputDir) {
  const path = join(segmentDirectory(outputDir), PUBLISHED_OFFSET_FILE);
  if (!existsSync(path)) return 0;
  const value = Number.parseInt(readFileSync(path, "utf8").trim(), 10);
  return Number.isFinite(value) && value >= 0 ? value : 0;
}

export function writePublishedOffset(outputDir, offset) {
  const path = join(segmentDirectory(outputDir), PUBLISHED_OFFSET_FILE);
  atomicWrite(path, `${Math.max(0, Number(offset) || 0)}\n`);
}
