#!/usr/bin/env node
/**
 * Render the deterministic report-summary fixture from the existing synthetic
 * passive collection. This does not run a scan or create evidence.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { buildUserPreferenceEvidenceReportSummary } from "../scanner/user-preference-report.mjs";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const collectionPath = resolve(root, "docs/examples/user-preference-evidence/passive-sample.json");
const outputPath = resolve(root, "docs/examples/user-preference-evidence/report-summary-sample.json");
const collectionText = readFileSync(collectionPath, "utf8");
const collection = JSON.parse(collectionText);
const summary = buildUserPreferenceEvidenceReportSummary(collection, {
  artifactBytes: Buffer.byteLength(collectionText)
});
writeFileSync(outputPath, JSON.stringify(summary, null, 2) + "\n", "utf8");
process.stderr.write(`Wrote ${outputPath}\n`);
