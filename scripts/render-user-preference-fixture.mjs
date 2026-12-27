#!/usr/bin/env node
/**
 * Render the synthetic P0 user-preference evidence fixture.
 *
 * This does not inspect a page or call the scanner. It exercises the published
 * contract with a stable example, including a partial inspection, an override
 * candidate, a native-environment omission and a completed no-signal scope.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

import {
  USER_PREFERENCE_EVIDENCE_SCHEMA_VERSION,
  USER_PREFERENCE_REGISTRY_DIGEST,
  USER_PREFERENCE_REGISTRY_VERSION,
  createUserPreferenceObservation,
  normalizeUserPreferenceEvidence
} from "../scanner/user-preference-evidence.mjs";

const output =
  process.argv[2] ||
  fileURLToPath(new URL("../docs/examples/user-preference-evidence/sample.json", import.meta.url));

const observationOne = createUserPreferenceObservation({
  preferenceId: "forcedColors",
  inspectionId: "insp-forced-colors-external-css",
  signalKind: "override-candidate",
  confidence: "candidate",
  mechanism: "css-declaration",
  value: "forced-color-adjust: none",
  source: {
    url: "https://fixture-user:fixture-password@example.invalid/styles/theme.css?cache=fixture#theme",
    framePath: [],
    selector: ".swatch",
    condition: "(forced-colors: active)"
  },
  limitations: [
    "The declaration alone does not show that it applies to a visible element or why the colour was preserved.",
    "Essentiality has not been reviewed."
  ]
});

const observationTwo = createUserPreferenceObservation({
  preferenceId: "forcedColors",
  inspectionId: "insp-forced-colors-inline",
  signalKind: "implementation",
  confidence: "observed",
  mechanism: "css-media",
  value: "@media (forced-colors: active)",
  source: {
    url: "https://example.invalid/guide",
    framePath: [],
    selector: null,
    condition: "(forced-colors: active)"
  },
  limitations: [
    "An observed declaration does not establish that the enclosed rules apply or remain usable."
  ]
});

const draft = {
  schemaVersion: USER_PREFERENCE_EVIDENCE_SCHEMA_VERSION,
  registryVersion: USER_PREFERENCE_REGISTRY_VERSION,
  registryDigest: USER_PREFERENCE_REGISTRY_DIGEST,
  synthetic: true,
  generatedAt: "2026-12-26T00:00:00.000Z",
  collector: {
    id: "open-scans-user-preference-p0-example",
    version: "0.0.0"
  },
  context: {
    url: "https://example.invalid/guide?campaign=fixture#section",
    browser: "chromium",
    browserVersion: "not-run",
    viewport: { width: 1280, height: 800 },
    requestedPreferenceProfile: "forced-colors-active",
    verifiedPreferenceProfile: null,
    provenance: "synthetic example; no collector implementation"
  },
  inspections: [
    {
      inspectionId: "insp-forced-colors-external-css",
      preferenceId: "forcedColors",
      scope: "external stylesheets available through CSSOM",
      outcome: "partial",
      reason: "A cross-origin stylesheet's CSSOM was not readable and no response body was captured.",
      limitations: [
        "Rules that were not readable cannot be observed in this scope.",
        "Partial coverage does not establish absence."
      ]
    },
    {
      inspectionId: "insp-forced-colors-inline",
      preferenceId: "forcedColors",
      scope: "inline style declarations in the existing page",
      outcome: "observed",
      reason: null,
      limitations: []
    },
    {
      inspectionId: "insp-reduced-motion-static",
      preferenceId: "reducedMotion",
      scope: "inline styles and static source tokens in the existing page",
      outcome: "not-observed",
      reason: null,
      limitations: [
        "No animation was exercised and the scope did not include external resources."
      ]
    }
  ],
  observations: [observationOne, observationTwo],
  limitations: [
    "Synthetic example only; it is not a scan result or evidence about a real page.",
    "Only the listed inspection scopes were covered. Uninspected scopes remain unknown.",
    "An override-candidate observation is a review prompt, not a failure. Essentiality has not been decided."
  ],
  redaction: {
    applied: true,
    removed: ["userinfo", "query", "fragment"]
  }
};

const normalized = normalizeUserPreferenceEvidence(draft);
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, `${JSON.stringify(normalized, null, 2)}\n`);
console.error(`Wrote synthetic user-preference evidence fixture: ${output}`);
