import test from "node:test";
import assert from "node:assert/strict";
import { appendFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { gunzipSync, gzipSync } from "node:zlib";
import { tmpdir } from "node:os";

import {
  appendResult,
  checkpointPath,
  loadReusableResults,
  markCheckpointFinished,
  readCheckpoint,
  removeCheckpoint,
  repairCheckpointTail,
  restoreCheckpointSegments,
  readPublishedOffset,
  segmentFileName,
  buildCheckpointSegment,
  writeCheckpointHeader
} from "../../scanner/scan-checkpoint.mjs";

function withDirectory(fn) {
  const directory = mkdtempSync(join(tmpdir(), "open-scans-checkpoint-"));
  try {
    return fn(directory);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}

function result(url, overrides = {}) {
  return {
    submittedUrl: url,
    normalizedUrl: url,
    elapsedMs: 1200,
    error: null,
    axe: { counts: { failed: 1 } },
    ...overrides
  };
}

test("the checkpoint header preserves installed engine versions", () => {
  withDirectory((root) => {
    const directory = join(root, ".scan-output");
    const created = writeCheckpointHeader(directory, {
      issueNumber: 401,
      auditId: "audit-1",
      engines: ["all"],
      engineVersions: { axe: "4.14.0", alfa: "0.84.2", equalAccess: null }
    });
    assert.deepEqual(created.header.engineVersions, { axe: "4.14.0", alfa: "0.84.2" });
    const read = readCheckpoint(directory);
    assert.deepEqual(read.header.engineVersions, { axe: "4.14.0", alfa: "0.84.2" });
  });
});

test("the header is written once and identifies the audit", () => {
  withDirectory((directory) => {
    const first = writeCheckpointHeader(directory, {
      issueNumber: 401,
      auditId: "issue-401-2026-11-22T00:00:00.000Z",
      targets: ["https://example.com/a"],
      engines: ["axe"]
    });
    assert.equal(first.created, true);

    const second = writeCheckpointHeader(directory, {
      issueNumber: 401,
      auditId: "issue-401-2026-11-22T00:00:00.000Z"
    });
    assert.equal(second.created, false);
    assert.deepEqual(second.header.targets, ["https://example.com/a"]);
  });
});

test("a checkpoint from another audit is not silently reused", () => {
  withDirectory((directory) => {
    writeCheckpointHeader(directory, { issueNumber: 401, auditId: "issue-401-2026-11-22T00:00:00.000Z" });
    assert.throws(
      () => writeCheckpointHeader(directory, { issueNumber: 401, auditId: "issue-401-2026-11-29T00:00:00.000Z" }),
      /refusing to mix/
    );
    assert.throws(
      () => writeCheckpointHeader(directory, { issueNumber: 402, auditId: null }),
      /refusing to mix/
    );
  });
});

test("results survive and are reusable for the same issue and audit", () => {
  withDirectory((directory) => {
    writeCheckpointHeader(directory, {
      issueNumber: 401,
      auditId: "issue-401-2026-11-22T00:00:00.000Z"
    });
    appendResult(directory, result("https://example.com/a"));
    appendResult(directory, result("https://example.com/b", { error: "URL scan exceeded 60s timeout" }));

    const loaded = loadReusableResults(directory, {
      issueNumber: 401,
      auditId: "issue-401-2026-11-22T00:00:00.000Z",
      targets: ["https://example.com/a", "https://example.com/b"]
    });
    assert.equal(loaded.reason, null);
    assert.deepEqual([...loaded.reusable.keys()], ["https://example.com/a"]);
    assert.equal(loaded.reusable.get("https://example.com/a").elapsedMs, 1200);
    // The timeout is kept in the checkpoint but is not reused as success.
    assert.equal(readCheckpoint(directory).results.length, 2);
  });
});

test("a normalized target URL still matches its checkpointed result", () => {
  withDirectory((directory) => {
    writeCheckpointHeader(directory, { issueNumber: 401, auditId: null });
    appendResult(
      directory,
      result("https://example.com", { normalizedUrl: undefined }),
      { normalizedUrl: "https://example.com/" }
    );

    const loaded = loadReusableResults(directory, {
      issueNumber: 401,
      targets: ["https://example.com/"]
    });
    // The map keeps an alias for the submitted URL as well as the planned one.
    assert.equal(loaded.reusable.size, 2);
    assert.ok(loaded.reusable.has("https://example.com/"));
  });
});

test("results are not reused across issues, audits or a changed target list", () => {
  withDirectory((directory) => {
    writeCheckpointHeader(directory, {
      issueNumber: 401,
      auditId: "issue-401-2026-11-22T00:00:00.000Z"
    });
    appendResult(directory, result("https://example.com/a"));

    assert.equal(
      loadReusableResults(directory, { issueNumber: 402, targets: ["https://example.com/a"] }).reason,
      "issue-mismatch"
    );
    assert.equal(
      loadReusableResults(directory, {
        issueNumber: 401,
        auditId: "issue-401-2026-11-29T00:00:00.000Z",
        targets: ["https://example.com/a"]
      }).reason,
      "audit-mismatch"
    );
    assert.equal(
      loadReusableResults(directory, {
        issueNumber: 401,
        targets: ["https://example.com/other"]
      }).reusable.size,
      0
    );
  });
});

test("a torn final line is repaired and earlier results are kept", () => {
  withDirectory((directory) => {
    writeCheckpointHeader(directory, { issueNumber: 401, auditId: null });
    appendResult(directory, result("https://example.com/a"));
    appendFileSync(checkpointPath(directory), '{"type":"result","result":{"submittedUrl":"https://exa', "utf8");

    const loaded = loadReusableResults(directory, {
      issueNumber: 401,
      targets: ["https://example.com/a", "https://example.com/b"]
    });
    assert.equal(loaded.reusable.size, 1);
    assert.equal(loaded.problems.length, 0);
    assert.deepEqual(repairCheckpointTail(checkpointPath(directory)), { repaired: false, reason: "clean" });
  });
});

test("the trailer records why the scan stopped", () => {
  withDirectory((directory) => {
    writeCheckpointHeader(directory, { issueNumber: 401, auditId: null });
    appendResult(directory, result("https://example.com/a"));
    markCheckpointFinished(directory, { reason: "signal", scannedCount: 1, interrupted: true });

    const checkpoint = readCheckpoint(directory);
    assert.equal(checkpoint.trailer.reason, "signal");
    assert.equal(checkpoint.trailer.scannedCount, 1);
    assert.equal(checkpoint.trailer.interrupted, true);
  });
});

test("a clean checkpoint tail needs no repair", () => {
  withDirectory((directory) => {
    writeCheckpointHeader(directory, { issueNumber: 401, auditId: null });
    appendResult(directory, result("https://example.com/a"));
    assert.deepEqual(repairCheckpointTail(checkpointPath(directory)), { repaired: false, reason: "clean" });
  });
});

test("an empty or missing checkpoint is not an error", () => {
  withDirectory((directory) => {
    assert.deepEqual(repairCheckpointTail(checkpointPath(directory)), { repaired: false, reason: "missing" });
    mkdirSync(join(directory, "checkpoints"), { recursive: true });
    writeFileSync(checkpointPath(directory), "", "utf8");
    assert.deepEqual(repairCheckpointTail(checkpointPath(directory)), { repaired: false, reason: "empty" });
  });
});

test("a valid final record without a newline is normalised, not discarded", () => {
  withDirectory((directory) => {
    writeCheckpointHeader(directory, { issueNumber: 401, auditId: null });
    const line = JSON.stringify({ type: "result", result: result("https://example.com/a") });
    appendFileSync(checkpointPath(directory), line, "utf8");
    const repair = repairCheckpointTail(checkpointPath(directory));
    assert.equal(repair.repaired, true);
    assert.equal(repair.reason, "normalized-final-newline");
    assert.equal(readCheckpoint(directory).results.length, 1);
  });
});

test("a torn final record is truncated before the next append", () => {
  withDirectory((directory) => {
    writeCheckpointHeader(directory, { issueNumber: 401, auditId: null });
    appendResult(directory, result("https://example.com/a"));
    appendFileSync(checkpointPath(directory), '{"type":"result","result":{"submittedUrl":"https://exa', "utf8");

    const repair = repairCheckpointTail(checkpointPath(directory));
    assert.equal(repair.repaired, true);
    assert.equal(repair.reason, "truncated-torn-record");

    appendResult(directory, result("https://example.com/b"));
    const checkpoint = readCheckpoint(directory);
    assert.equal(checkpoint.problems.length, 0);
    assert.deepEqual(
      checkpoint.results.map((entry) => entry.result.submittedUrl),
      ["https://example.com/a", "https://example.com/b"]
    );
  });
});

test("corruption in the middle keeps the verified prefix and rewrites it", () => {
  withDirectory((directory) => {
    writeCheckpointHeader(directory, { issueNumber: 401, auditId: null });
    appendResult(directory, result("https://example.com/a"));
    appendFileSync(checkpointPath(directory), '{"type":"result",BROKEN}\n', "utf8");
    appendResult(directory, result("https://example.com/c"));

    const loaded = loadReusableResults(directory, {
      issueNumber: 401,
      targets: ["https://example.com/a", "https://example.com/c"]
    });
    assert.equal(loaded.reason, "checkpoint-repaired-prefix");
    assert.equal(loaded.reusable.size, 1);
    assert.ok(loaded.reusable.has("https://example.com/a"));

    const checkpoint = readCheckpoint(directory);
    assert.equal(checkpoint.problems.length, 0);
    assert.equal(checkpoint.results.length, 1);
  });
});

test("an interrupted append is repaired and the resumed append stays readable", () => {
  withDirectory((directory) => {
    writeCheckpointHeader(directory, { issueNumber: 401, auditId: null });
    appendResult(directory, result("https://example.com/a"));
    appendFileSync(checkpointPath(directory), '{"type":"result","result":{"submittedUrl":"https://example.com/b"', "utf8");

    const loaded = loadReusableResults(directory, {
      issueNumber: 401,
      targets: ["https://example.com/a", "https://example.com/b"]
    });
    assert.equal(loaded.reusable.size, 1);

    appendResult(directory, result("https://example.com/b"));
    const checkpoint = readCheckpoint(directory);
    assert.equal(checkpoint.problems.length, 0);
    assert.deepEqual(
      checkpoint.results.map((entry) => entry.result.submittedUrl),
      ["https://example.com/a", "https://example.com/b"]
    );
    assert.equal(loaded.reusable.get("https://example.com/a").elapsedMs, 1200);
  });
});

test("duplicate records resolve to the last result for a URL", () => {
  withDirectory((directory) => {
    writeCheckpointHeader(directory, { issueNumber: 401, auditId: null });
    appendResult(directory, result("https://example.com/a", { elapsedMs: 1 }));
    appendResult(directory, result("https://example.com/a", { elapsedMs: 2 }));
    const loaded = loadReusableResults(directory, { issueNumber: 401, targets: ["https://example.com/a"] });
    assert.equal(loaded.reusable.get("https://example.com/a").elapsedMs, 2);
  });
});

test("a checkpoint segment contains only complete lines and advances the offset", () => {
  withDirectory((directory) => {
    writeCheckpointHeader(directory, { issueNumber: 401, auditId: null, targets: ["https://example.com/a"] });
    appendResult(directory, result("https://example.com/a"));
    appendFileSync(checkpointPath(directory), '{"type":"result","result":{"submittedUrl":"https://torn', "utf8");

    const first = buildCheckpointSegment({ checkpointFile: checkpointPath(directory), fromOffset: 0 });
    assert.ok(first);
    assert.equal(first.resultCount, 1);
    const text = gunzipSync(first.buffer).toString("utf8");
    assert.match(text, /"type":"header"/);
    assert.match(text, /example\.com\/a/);
    assert.doesNotMatch(text, /torn/);

    // Nothing new until a newline-terminated result is appended.
    assert.equal(buildCheckpointSegment({ checkpointFile: checkpointPath(directory), fromOffset: first.nextOffset }), null);
    appendResult(directory, result("https://example.com/b"));
    const second = buildCheckpointSegment({ checkpointFile: checkpointPath(directory), fromOffset: first.nextOffset });
    assert.ok(second);
    assert.equal(second.resultCount, 1);
  });
});

test("segment names are filesystem- and git-safe", () => {
  const name = segmentFileName({ now: new Date("2026-12-10T22:00:00.000Z"), attemptId: "run:1/../x", sequence: 2 });
  assert.match(name, /^segment-2026-12-10T22-00-00-000Z-002-run-1----x\.ndjson\.gz$/);
});

test("acknowledged segments restore in order with one header", () => {
  withDirectory((directory) => {
    const auditDir = join(directory, "audit");
    const segments = join(auditDir, "checkpoints");
    mkdirSync(segments, { recursive: true });
    const header = JSON.stringify({ type: "header", schemaVersion: 1, issueNumber: 401, auditId: "audit-1", targets: [] });
    const write = (name, lines) => writeFileSync(join(segments, name), gzipSync(Buffer.from(`${header}\n${lines.join("\n")}\n`)));
    write("segment-2026-12-10T22-00-00-000Z-000-a.ndjson.gz", [JSON.stringify({ type: "result", result: result("https://example.com/a") })]);
    write("segment-2026-12-10T22-01-00-000Z-000-a.ndjson.gz", [JSON.stringify({ type: "result", result: result("https://example.com/b") })]);

    const restored = restoreCheckpointSegments({
      auditDir,
      outputDir: directory,
      issueNumber: 401,
      auditId: "audit-1"
    });
    assert.equal(restored.restored, true);
    assert.equal(restored.segments, 2);
    assert.equal(restored.results, 2);
    const text = readFileSync(checkpointPath(directory), "utf8");
    assert.equal(text.match(/"type":"header"/g).length, 1);
    assert.match(text, /example\.com\/a/);
    assert.match(text, /example\.com\/b/);
    assert.equal(readPublishedOffset(directory), Buffer.byteLength(text, "utf8"));
  });
});

test("a checkpoint with no record boundary is reported, not silently truncated", () => {
  withDirectory((directory) => {
    mkdirSync(join(directory, "checkpoints"), { recursive: true });
    writeFileSync(checkpointPath(directory), '{"type":"header"', "utf8");
    const loaded = loadReusableResults(directory, { issueNumber: 401 });
    assert.equal(loaded.reason, "checkpoint-unrecoverable");
    assert.equal(loaded.reusable.size, 0);
    assert.match(loaded.problems[0].error, /no recoverable record boundary/);
  });
});

test("removeCheckpoint deletes only the checkpoint file", () => {
  withDirectory((directory) => {
    writeCheckpointHeader(directory, { issueNumber: 401, auditId: null });
    appendResult(directory, result("https://example.com/a"));
    assert.equal(removeCheckpoint(directory), true);
    assert.equal(existsSync(checkpointPath(directory)), false);
    assert.equal(removeCheckpoint(directory), false);
  });
});

test("a header cannot be invented over existing results", () => {
  withDirectory((directory) => {
    mkdirSync(join(directory, "checkpoints"), { recursive: true });
    appendFileSync(
      checkpointPath(directory),
      `${JSON.stringify({ type: "result", result: result("https://example.com/a") })}\n`,
      "utf8"
    );
    assert.throws(
      () => writeCheckpointHeader(directory, { issueNumber: 401, auditId: null }),
      /has results but no header/
    );
  });
});
