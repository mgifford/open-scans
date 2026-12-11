#!/usr/bin/env node
/**
 * Compare two existing reference-comparison artifacts for conforming controls.
 *
 * This never runs a scan and never fetches a reference. It only attributes
 * changes to the evidence that already exists.
 *
 * Usage:
 *   node scanner/compare-control-history.mjs \
 *     --previous previous-comparison.json \
 *     --current current-comparison.json \
 *     --out control-history.json \
 *     [--markdown control-history.md] [--html control-history.html]
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

import {
  compareControlEvidence,
  renderControlHistoryHtml,
  renderControlHistoryMarkdown
} from "./control-history.mjs";

function parseArgs(argv) {
  const args = {};
  for (let index = 0; index < argv.length; index += 1) {
    const value = argv[index];
    if (value.startsWith("--")) {
      args[value.slice(2).replace(/-([a-z])/g, (_, letter) => letter.toUpperCase())] = argv[index + 1];
      index += 1;
    }
  }
  return args;
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!args.current || !args.out) {
    console.error("Usage: node scanner/compare-control-history.mjs --current <json> --out <json> [--previous <json>] [--markdown <md>] [--html <html>]");
    process.exit(2);
  }

  const current = JSON.parse(readFileSync(resolve(args.current), "utf8"));
  const previous = args.previous ? JSON.parse(readFileSync(resolve(args.previous), "utf8")) : null;
  const history = compareControlEvidence({ previous, current });

  mkdirSync(dirname(resolve(args.out)), { recursive: true });
  writeFileSync(resolve(args.out), `${JSON.stringify(history, null, 2)}\n`);
  if (args.markdown) writeFileSync(resolve(args.markdown), `${renderControlHistoryMarkdown(history)}\n`);
  if (args.html) writeFileSync(resolve(args.html), renderControlHistoryHtml(history));

  console.log(`Wrote ${args.out}`);
  console.log(`- comparable controls: ${history.counts.comparable}`);
  console.log(`- changed: ${history.counts.changed}`);
  console.log(`- resolved false positives: ${history.counts.resolvedFalsePositives}`);
  console.log(`- unresolved: ${history.counts.unresolved}`);
}

main();
