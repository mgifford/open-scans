/**
 * Report retention planning.
 *
 * Selects old report directories that are safe to archive. This module is
 * read-only: it never deletes, uploads or rewrites anything. Deletion is a
 * separate, explicitly reviewed step after the archive has been uploaded and
 * verified.
 *
 * Trend analysis loads the five most recent scans per issue, so the plan keeps
 * at least that many live even when they are older than the cutoff.
 *
 * @module report-archive
 */

import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";

export const DEFAULT_RETENTION_DAYS = 60;
export const DEFAULT_KEEP_LATEST = 5;

const TIMESTAMP_DIR_RE = /^(\d{4})-(\d{2})-(\d{2})T(\d{2})-(\d{2})-(\d{2})-(\d{3})Z$/;

/** Parse a scan directory name into a UTC Date, or null if it is not one. */
export function parseReportTimestamp(name) {
  const match = TIMESTAMP_DIR_RE.exec(String(name ?? ""));
  if (!match) return null;
  const [, year, month, day, hour, minute, second, millisecond] = match;
  return new Date(Date.UTC(
    Number(year),
    Number(month) - 1,
    Number(day),
    Number(hour),
    Number(minute),
    Number(second),
    Number(millisecond)
  ));
}

function directorySize(path) {
  let total = 0;
  for (const entry of readdirSync(path, { withFileTypes: true })) {
    const child = join(path, entry.name);
    if (entry.isDirectory()) total += directorySize(child);
    else if (entry.isFile()) total += statSync(child).size;
  }
  return total;
}

/**
 * List timestamp-named report directories under an issue directory.
 *
 * @param {string} issueDir
 * @returns {Array<{stamp: string, path: string, timestamp: Date, bytes: number}>}
 */
export function listReportDirectories(issueDir) {
  let entries;
  try {
    entries = readdirSync(issueDir, { withFileTypes: true });
  } catch {
    return [];
  }
  return entries
    .filter((entry) => entry.isDirectory() && TIMESTAMP_DIR_RE.test(entry.name))
    .map((entry) => {
      const path = join(issueDir, entry.name);
      return {
        stamp: entry.name,
        path,
        timestamp: parseReportTimestamp(entry.name),
        bytes: directorySize(path)
      };
    })
    .sort((a, b) => a.timestamp - b.timestamp);
}

/**
 * Select report directories older than the cutoff after keeping the most recent
 * N per issue. Pure with respect to the filesystem: it only reads sizes.
 *
 * @param {{root?: string, now?: Date, olderThanDays?: number, keepLatest?: number}} options
 */
export function selectArchivableReports({
  root = "reports/issues",
  now = new Date(),
  olderThanDays = DEFAULT_RETENTION_DAYS,
  keepLatest = DEFAULT_KEEP_LATEST
} = {}) {
  const keep = Math.max(1, Math.floor(Number(keepLatest) || DEFAULT_KEEP_LATEST));
  const days = Math.max(0, Number(olderThanDays) || 0);
  const cutoff = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);

  let issues;
  try {
    issues = readdirSync(root, { withFileTypes: true }).filter((entry) => entry.isDirectory());
  } catch {
    return { root, cutoff, candidates: [], protected: 0, live: 0, totals: { directories: 0, bytes: 0, candidateBytes: 0 } };
  }

  const candidates = [];
  let kept = 0;
  let totalDirectories = 0;
  let totalBytes = 0;

  for (const issueEntry of issues) {
    const issueDir = join(root, issueEntry.name);
    const directories = listReportDirectories(issueDir);
    totalDirectories += directories.length;
    totalBytes += directories.reduce((sum, directory) => sum + directory.bytes, 0);

    // Keep the newest N even when they are older than the cutoff: trends reads
    // the five most recent report.json files per issue.
    const protectedPaths = new Set(directories.slice(-keep).map((directory) => directory.path));
    kept += protectedPaths.size;

    for (const directory of directories) {
      if (protectedPaths.has(directory.path)) continue;
      if (directory.timestamp >= cutoff) continue;
      candidates.push({
        issue: issueEntry.name,
        stamp: directory.stamp,
        path: directory.path,
        timestamp: directory.timestamp.toISOString(),
        bytes: directory.bytes,
        archiveName: `${issueEntry.name}__${directory.stamp}.tar.gz`
      });
    }
  }

  candidates.sort((a, b) => a.timestamp.localeCompare(b.timestamp));
  return {
    root,
    cutoff: cutoff.toISOString(),
    candidates,
    protected: kept,
    live: totalDirectories - candidates.length,
    totals: {
      directories: totalDirectories,
      bytes: totalBytes,
      candidateBytes: candidates.reduce((sum, candidate) => sum + candidate.bytes, 0)
    }
  };
}
