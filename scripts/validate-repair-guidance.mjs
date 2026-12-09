#!/usr/bin/env node
/**
 * Validate the vendored repair-guidance snapshot against the local WCAG Spine.
 *
 * Checks structure and provenance, then verifies that every referenced WCAG
 * success criterion exists in the versioned local Spine snapshot. This is a
 * build-time development check; it does not run during report generation.
 *
 * Usage:
 *   node scripts/validate-repair-guidance.mjs
 *
 * Exit code 0 means the snapshot is structurally valid and every WCAG
 * reference resolves. It does not validate the accessibility correctness of
 * upstream repair advice.
 */
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { resolve } from "node:path";

import { validateRepairKnowledge } from "../scanner/repair-guidance.mjs";

export const SNAPSHOT_PATH = resolve("scanner/data/repair-guidance/catalogue.json");
export const PROVENANCE_PATH = resolve("scanner/data/repair-guidance/PROVENANCE.json");
export const SPINE_PATH = resolve("scanner/data/wcag-spine/master_spine.json");

export function validateRepairCatalogueAgainstSpine({ catalogue, provenance, spine, snapshotBytes } = {}) {
  const errors = [];
  const warnings = [];
  const structural = validateRepairKnowledge(catalogue);
  errors.push(...structural.errors);
  warnings.push(...structural.warnings);

  if (provenance) {
    if (provenance.sourceCommit !== catalogue?.source?.commit) errors.push("provenance sourceCommit does not match snapshot");
    if (provenance.upstreamCatalogueVersion !== catalogue?.catalogueVersion) errors.push("provenance catalogue version does not match snapshot");
    if (provenance.contentSha256) {
      const actual = createHash("sha256").update(snapshotBytes ?? JSON.stringify(catalogue, null, 2) + "\n").digest("hex");
      if (actual !== provenance.contentSha256) errors.push("provenance contentSha256 does not match snapshot bytes");
    }
  }

  const criteria = new Set(Object.keys(spine?.success_criteria ?? {}));
  if (criteria.size === 0) errors.push("local WCAG Spine has no success criteria");
  for (const pattern of catalogue?.patterns ?? []) {
    for (const barrier of pattern.barriers ?? []) {
      for (const criterion of barrier.wcag ?? []) {
        if (!criteria.has(String(criterion))) errors.push(`${pattern.id}/${barrier.id}: WCAG ${criterion} missing from Spine`);
      }
    }
    for (const requirement of pattern.requirements?.wcag ?? []) {
      if (!criteria.has(String(requirement.id))) errors.push(`${pattern.id}: WCAG ${requirement.id} missing from Spine`);
    }
    for (const option of pattern.repair_options ?? []) {
      if (!option.id) continue;
      if (!Array.isArray(option.sources) || option.sources.length === 0) warnings.push(`${pattern.id}/${option.id}: no sources`);
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

function main() {
  const snapshotBytes = readFileSync(SNAPSHOT_PATH, "utf8");
  const catalogue = JSON.parse(snapshotBytes);
  const provenance = JSON.parse(readFileSync(PROVENANCE_PATH, "utf8"));
  const spine = JSON.parse(readFileSync(SPINE_PATH, "utf8"));
  const result = validateRepairCatalogueAgainstSpine({ catalogue, provenance, spine, snapshotBytes });
  console.log(JSON.stringify({
    valid: result.valid,
    errors: result.errors,
    warnings: result.warnings,
    patterns: catalogue.patterns.map((pattern) => pattern.id),
    sourceCommit: catalogue.source.commit,
    licence: catalogue.source.licence
  }, null, 2));
  if (!result.valid) process.exitCode = 1;
}

if (import.meta.url === `file://${process.argv[1]}`) main();
