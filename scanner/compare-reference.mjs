#!/usr/bin/env node
/**
 * Compare a captured Open Scans observation artifact with a locally supplied
 * Record a Goose Sighting reference dataset.
 *
 * This is deliberately offline: the caller supplies the published manifests.
 * It never fetches the answer key during evaluation and never writes to the
 * Goose repository.
 *
 * Usage:
 *   node scanner/compare-reference.mjs \
 *     --observations path/observations.json \
 *     --defects path/defects.json \
 *     [--fixtures path/fixtures.json] \
 *     [--provenance path/provenance.json] \
 *     [--reviews path/reviews.json] \
    [--evidence-reviews path/reviewed-observations.json] \
 *     [--controls path/synthetic-controls.json] \
 *     --out path/reference-comparison.json \
 *     [--html path/reference-comparison.html] \
 *     [--markdown path/reference-comparison.md]
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";

import {
  buildReferenceComparison,
  loadReferenceFiles,
  renderReferenceComparisonDocument,
  renderReferenceComparisonMarkdown
} from "./goose-reference.mjs";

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
  if (!args.observations || !args.defects || !args.out) {
    console.error("Usage: node scanner/compare-reference.mjs --observations <json> --defects <json> --out <json> [--fixtures <json>] [--provenance <json>] [--reviews <json>] [--evidence-reviews <json>] [--controls <json>] [--html <html>] [--markdown <md>]");
    process.exit(2);
  }

  const observationsArtifact = JSON.parse(readFileSync(resolve(args.observations), "utf8"));
  const evidenceReviews = args.evidenceReviews
    ? JSON.parse(readFileSync(resolve(args.evidenceReviews), "utf8")).reviews ?? []
    : [];
  const { reference, expectations } = loadReferenceFiles({
    defects: resolve(args.defects),
    fixtures: args.fixtures ? resolve(args.fixtures) : null,
    provenance: args.provenance ? resolve(args.provenance) : null,
    reviews: args.reviews ? resolve(args.reviews) : null,
    controls: args.controls ? resolve(args.controls) : null,
    evidenceReviews,
    siteRoot: args.siteRoot ?? undefined
  });

  const comparison = buildReferenceComparison({
    reference,
    expectations,
    observationsArtifact,
    reviews: evidenceReviews
  });

  mkdirSync(dirname(resolve(args.out)), { recursive: true });
  writeFileSync(resolve(args.out), JSON.stringify(comparison, null, 2) + "\n");
  if (args.html) {
    writeFileSync(resolve(args.html), renderReferenceComparisonDocument(comparison, {
      title: args.title ?? "Record a Goose Sighting reference comparison"
    }));
  }
  if (args.markdown) {
    writeFileSync(resolve(args.markdown), renderReferenceComparisonMarkdown(comparison) + "\n");
  }

  console.log(`Wrote ${args.out}`);
  console.log(`- reference expectations: ${comparison.summary.referenceExpectations}`);
  console.log(`- matched observations: ${comparison.summary.matchedObservations}`);
  console.log(`- unmatched observations: ${comparison.summary.unmatchedObservations}`);
  console.log(`- unobserved expectations: ${comparison.summary.unobservedExpectations}`);
  console.log(`- suspected false positives: ${comparison.summary.suspectedFalsePositives}`);
  console.log(`- confirmed false positives: ${comparison.summary.confirmedFalsePositives}`);
  if (comparison.summary.notIndependentlyReviewed) {
    console.log("- no independent review: the number of confirmed false positives remains unknown");
  }
}

main();
