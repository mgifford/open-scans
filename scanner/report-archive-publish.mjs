/**
 * Create, upload and check archives of old reports.
 *
 * Nothing here deletes or changes a report, and an uploaded archive is never
 * replaced. A report counts as archived only after its archive was downloaded
 * from the public address and every file in it matched the original.
 *
 * Needs the `zip` and `unzip` commands, which GitHub's Ubuntu runners include.
 *
 * @module report-archive-publish
 */

import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { createReadStream, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join, relative, resolve } from "node:path";
import { pipeline } from "node:stream/promises";

export const ARCHIVE_INDEX_VERSION = 1;

/** Run a command without a shell; throw with its error output if it fails. */
export function run(command, args, options = {}) {
  const result = spawnSync(command, args, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024, ...options });
  if (result.status !== 0) {
    throw new Error(`${command} ${args[0]} failed: ${result.error?.message ?? result.stderr.trim()}`);
  }
  return result.stdout;
}

export async function sha256(filePath) {
  const hash = createHash("sha256");
  await pipeline(createReadStream(filePath), hash);
  return hash.digest("hex");
}

/** SHA-256 of every file below a directory, keyed by relative path and sorted. */
export async function hashFiles(directory) {
  const files = readdirSync(directory, { recursive: true, withFileTypes: true })
    .filter((entry) => !entry.isDirectory())
    .map((entry) => relative(directory, join(entry.parentPath, entry.name)))
    .sort();
  const hashes = {};
  for (const file of files) hashes[file] = await sha256(join(directory, file));
  return hashes;
}

/** Names of files that are missing, added or different. Empty when both match. */
export function differences(expected, actual) {
  return [...new Set([...Object.keys(expected), ...Object.keys(actual)])]
    .filter((file) => expected[file] !== actual[file])
    .sort();
}

/** Zip one report so that it unpacks into issue-N/<stamp>/. */
export function createArchive(candidate, outPath) {
  const root = dirname(dirname(candidate.path));
  // -X leaves out owner details; the paths are checked by selectArchivableReports.
  run("zip", ["-q", "-r", "-X", resolve(outPath), join(candidate.issue, candidate.stamp)], { cwd: root });
}

/** Compare the files inside an archive with the original report. */
export async function checkArchive(candidate, archivePath) {
  const directory = mkdtempSync(join(tmpdir(), "report-archive-check-"));
  try {
    run("unzip", ["-q", archivePath, "-d", directory]);
    const prefix = join(candidate.issue, candidate.stamp);
    const original = Object.fromEntries(
      Object.entries(await hashFiles(candidate.path)).map(([file, hash]) => [join(prefix, file), hash])
    );
    if (Object.keys(original).length === 0) throw new Error(`${candidate.path} is empty`);
    const different = differences(original, await hashFiles(directory));
    if (different.length > 0) {
      throw new Error(`${basename(archivePath)} does not match the report: ${different.join(", ")}`);
    }
    return Object.keys(original).length;
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}

/** One release per year of scans, which stays below GitHub's 1,000 files a release. */
export function releaseTag(candidate) {
  return `reports-archive-${candidate.timestamp.slice(0, 4)}`;
}

/**
 * Archive one report and return its index entry.
 *
 * If the release already has a file with this name, it is checked instead of
 * uploaded again, so an interrupted run can be repeated. A file that does not
 * match is an error for a person to look at.
 *
 * @param {object} candidate - from selectArchivableReports
 * @param {{has: Function, upload: Function, download: Function, url: Function}} store
 */
export async function publishArchive(candidate, store) {
  const work = mkdtempSync(join(tmpdir(), "report-archive-"));
  try {
    const tag = releaseTag(candidate);
    const name = candidate.archiveName;
    let uploaded = null;
    if (!store.has(tag, name)) {
      const local = join(work, name);
      createArchive(candidate, local);
      await checkArchive(candidate, local);
      uploaded = await sha256(local);
      store.upload(tag, local);
    }

    const downloads = join(work, "downloaded");
    mkdirSync(downloads);
    const downloaded = join(downloads, name);
    await store.download(tag, name, downloaded);
    const hash = await sha256(downloaded);
    if (uploaded && uploaded !== hash) throw new Error(`${name} changed between upload and download`);
    const files = await checkArchive(candidate, downloaded);

    const report = JSON.parse(readFileSync(join(candidate.path, "report.json"), "utf8"));
    return {
      issue: Number(candidate.issue.replace("issue-", "")),
      stamp: candidate.stamp,
      title: report.scanTitle || report.issueTitle || null,
      scannedAt: report.scannedAt ?? candidate.timestamp,
      url: store.url(tag, name),
      bytes: statSync(downloaded).size,
      sha256: hash,
      files,
      originalBytes: candidate.bytes
    };
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}

/** Add entries to an index, newest scan first, replacing entries for the same report. */
export function mergeIndex(index, entries) {
  const reports = new Map((index?.reports ?? []).map((entry) => [`${entry.issue}/${entry.stamp}`, entry]));
  for (const entry of entries) reports.set(`${entry.issue}/${entry.stamp}`, entry);
  return {
    version: ARCHIVE_INDEX_VERSION,
    reports: [...reports.values()].sort((a, b) => b.stamp.localeCompare(a.stamp) || a.issue - b.issue)
  };
}
