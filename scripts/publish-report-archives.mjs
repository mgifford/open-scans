#!/usr/bin/env node
/**
 * Upload archives of old reports to GitHub releases, and check each one.
 *
 * Without --publish it only lists what it would do. It has no option to delete
 * or replace anything. See docs/REPORT-ARCHIVE-PLAN.md.
 *
 * Usage:
 *   node scripts/publish-report-archives.mjs --limit=3
 *   node scripts/publish-report-archives.mjs --limit=3 --publish --repo=owner/name
 *
 * @module publish-report-archives
 */
import { createWriteStream, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";

import { mergeIndex, publishArchive, releaseTag, run } from "../scanner/report-archive-publish.mjs";
import { reportsUsedByTests, selectArchivableReports } from "../scanner/report-archive.mjs";

export function parseArgs(argv) {
  const args = { limit: null, publish: false, repo: null, index: ".tmp/archive-index.json" };
  for (const value of argv) {
    if (value === "--publish") args.publish = true;
    else if (value.startsWith("--repo=")) args.repo = value.slice("--repo=".length);
    else if (value.startsWith("--index=")) args.index = value.slice("--index=".length);
    else if (value.startsWith("--limit=")) args.limit = Number(value.slice("--limit=".length));
    else throw new Error(`Unknown option: ${value}`);
  }
  if (!Number.isInteger(args.limit) || args.limit < 1) {
    throw new Error("--limit is required and must be a positive whole number");
  }
  if (args.publish && !/^[\w.-]+\/[\w.-]+$/.test(args.repo ?? "")) {
    throw new Error("--publish needs --repo=owner/name");
  }
  return args;
}

/** Releases of one repository, through the gh command. Downloads use the public address. */
function githubStore(repo) {
  const releases = new Map();
  const assets = (tag) => {
    if (!releases.has(tag)) {
      const tags = JSON.parse(run("gh", ["release", "list", "--repo", repo, "--limit", "1000", "--json", "tagName"]));
      if (!tags.some((release) => release.tagName === tag)) {
        run("gh", [
          "release", "create", tag, "--repo", repo, "--latest=false",
          "--title", `Archived scan reports, ${tag.slice(-4)}`,
          "--notes", "Old accessibility scan reports, one ZIP file per scan. Each contains report.html, which opens in a browser."
        ]);
      }
      const view = JSON.parse(run("gh", ["release", "view", tag, "--repo", repo, "--json", "assets"]));
      releases.set(tag, new Set(view.assets.map((asset) => asset.name)));
    }
    return releases.get(tag);
  };
  const url = (tag, name) => `https://github.com/${repo}/releases/download/${tag}/${name}`;
  return {
    url,
    has: (tag, name) => assets(tag).has(name),
    // Without --clobber, gh refuses to replace an existing file.
    upload: (tag, path) => run("gh", ["release", "upload", tag, path, "--repo", repo]),
    async download(tag, name, path) {
      for (let attempt = 1; ; attempt += 1) {
        const response = await fetch(url(tag, name), { signal: AbortSignal.timeout(120_000) });
        if (response.ok) return pipeline(Readable.fromWeb(response.body), createWriteStream(path));
        await response.body?.cancel();
        // A new file can take a moment to appear at its public address.
        if (attempt === 5) throw new Error(`${url(tag, name)} answered ${response.status}`);
        await new Promise((done) => setTimeout(done, attempt * 2000));
      }
    }
  };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const workflow = new URL("../.github/workflows/unit-tests.yml", import.meta.url);
  const plan = selectArchivableReports({
    root: resolve("reports/issues"),
    exclude: reportsUsedByTests(readFileSync(workflow, "utf8"))
  });
  const indexPath = resolve(args.index);
  let index = mergeIndex(existsSync(indexPath) ? JSON.parse(readFileSync(indexPath, "utf8")) : null, []);
  const done = new Set(index.reports.map((entry) => `issue-${entry.issue}/${entry.stamp}`));
  const selected = plan.candidates
    .filter((candidate) => !done.has(`${candidate.issue}/${candidate.stamp}`))
    .slice(0, args.limit);

  console.error(`${plan.candidates.length} old reports, ${selected.length} selected${args.publish ? "" : " (plan only, nothing is uploaded)"}`);
  const store = args.publish ? githubStore(args.repo) : null;
  for (const candidate of selected) {
    const label = `${releaseTag(candidate)}/${candidate.archiveName}`;
    if (!store) {
      console.error(`  would archive ${label}`);
      continue;
    }
    const entry = await publishArchive(candidate, store);
    // Save after each report, so a later failure does not lose what was checked.
    index = mergeIndex(index, [entry]);
    mkdirSync(dirname(indexPath), { recursive: true });
    writeFileSync(indexPath, `${JSON.stringify(index, null, 2)}\n`, "utf8");
    console.error(`  checked ${label}: ${entry.files} files, ${(entry.bytes / 1e6).toFixed(1)} MB`);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((error) => {
    console.error(`[publish-report-archives] ${error.message}`);
    process.exitCode = 1;
  });
}
