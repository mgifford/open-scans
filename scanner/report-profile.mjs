/**
 * Report profiles.
 *
 * The default compact profile keeps the evidence needed to review failures
 * (observations, locators, engine failures, counts and coverage) while moving
 * the full rendered DOM out of report.json and dropping derived projections.
 *
 * The full profile is opt-in for a scan where someone explicitly needs every
 * artifact and the rendered HTML inline.
 *
 * @module report-profile
 */

import { gzipSync } from "node:zlib";

export const COMPACT_REPORT_PROFILE = "compact";
export const FULL_REPORT_PROFILE = "full";

/**
 * Build the JSON summary for a report profile.
 *
 * This does not mutate the input summary. The caller can still render
 * report.html from the full summary before writing the compact JSON.
 *
 * @param {object} summary
 * @param {{fullEvidence?: boolean}} [options]
 * @returns {{profile: string, summary: object, domSnapshots: Record<string,string>|null, domBytes: number}}
 */
export function buildReportProfile(summary, { fullEvidence = false } = {}) {
  if (fullEvidence) {
    return {
      profile: FULL_REPORT_PROFILE,
      summary: { ...summary, reportProfile: FULL_REPORT_PROFILE },
      domSnapshots: null,
      domBytes: 0
    };
  }

  const compact = structuredClone(summary);
  const dom = {};
  let domBytes = 0;

  for (const result of compact.results ?? []) {
    const renderedHtml = result.axe?.renderedHtml;
    if (typeof renderedHtml === "string" && renderedHtml.length > 0) {
      const page = result.finalUrl || result.submittedUrl || `page-${Object.keys(dom).length + 1}`;
      dom[page] = renderedHtml;
      domBytes += Buffer.byteLength(renderedHtml);
      delete result.axe.renderedHtml;
    }
  }

  // These are projections/derived views. They remain available in the full
  // profile, the rendered HTML, or can be regenerated from observations.
  delete compact.patternInventory;
  delete compact.changeTracking;
  delete compact.accessibilityContext;

  compact.reportProfile = COMPACT_REPORT_PROFILE;
  compact.domSnapshots = {
    artifact: "dom-snapshots.json.gz",
    pages: Object.keys(dom).length,
    uncompressedBytes: domBytes
  };

  return {
    profile: COMPACT_REPORT_PROFILE,
    summary: compact,
    domSnapshots: dom,
    domBytes
  };
}

/**
 * Serialize DOM snapshots as a gzip sidecar. Returns the compressed bytes.
 *
 * @param {Record<string,string>} domSnapshots
 * @returns {Buffer}
 */
export function serializeDomSnapshots(domSnapshots) {
  return gzipSync(JSON.stringify(domSnapshots ?? {}));
}
