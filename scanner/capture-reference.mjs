#!/usr/bin/env node
/**
 * Capture and validate the published Record a Goose Sighting reference
 * manifests into one versioned local snapshot.
 *
 * This command performs network retrieval. It is not part of a scan and must
 * not be run during a blind evaluation. The caller decides when to capture;
 * comparison later reads the snapshot offline.
 *
 * Usage:
 *   node scanner/capture-reference.mjs --out reference-snapshot.json \
 *     [--cache previous-snapshot.json] [--timeout-ms 15000] [--max-bytes 5000000]
 */
import { resolve } from "node:path";

import {
  REFERENCE_NETWORK_POLICY,
  captureReferenceSnapshot,
  readReferenceSnapshot,
  writeReferenceSnapshot
} from "./reference-snapshot.mjs";

function parseArgs(argv) {
  const args = {};
  for (let index = 0; index < argv.length; index += 1) {
    const value = argv[index];
    if (value.startsWith("--")) {
      const key = value.slice(2).replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
      args[key] = argv[index + 1];
      index += 1;
    }
  }
  return args;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!args.out) {
    console.error("Usage: node scanner/capture-reference.mjs --out <snapshot.json> [--cache <snapshot.json>] [--timeout-ms 15000] [--max-bytes 5000000]");
    process.exit(2);
  }

  const cacheSnapshot = args.cache ? readReferenceSnapshot(resolve(args.cache)) : null;
  const snapshot = await captureReferenceSnapshot({
    cacheSnapshot,
    timeoutMs: args.timeoutMs ? Number(args.timeoutMs) : REFERENCE_NETWORK_POLICY.timeoutMs,
    maxBytes: args.maxBytes ? Number(args.maxBytes) : REFERENCE_NETWORK_POLICY.maxBytes
  });

  writeReferenceSnapshot(resolve(args.out), snapshot);

  console.log(`Reference snapshot: ${snapshot.status}`);
  console.log(`- id: ${snapshot.snapshotId}`);
  console.log(`- retrieved: ${snapshot.retrievedAt}`);
  console.log(`- usable for comparison: ${snapshot.validation.usableForReferenceComparison}`);
  for (const [name, entry] of Object.entries(snapshot.documents)) {
    const digest = entry.sha256 ? ` ${entry.sha256.slice(0, 12)}…` : "";
    console.log(`- ${name}: ${entry.status}${digest}`);
  }
  if (!snapshot.validation.usableForReferenceComparison) {
    for (const [name, errors] of Object.entries(snapshot.validation.errors)) {
      for (const error of errors) console.error(`  ${name}: ${error}`);
    }
    process.exitCode = 3;
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
