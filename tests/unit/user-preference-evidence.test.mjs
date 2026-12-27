import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import {
  USER_PREFERENCE_EVIDENCE_SCHEMA_VERSION,
  USER_PREFERENCE_IDS,
  USER_PREFERENCE_REGISTRY,
  USER_PREFERENCE_REGISTRY_DIGEST,
  USER_PREFERENCE_REGISTRY_VERSION,
  computeUserPreferenceObservationId,
  computeUserPreferenceRegistryDigest,
  createUserPreferenceObservation,
  normalizeUserPreferenceEvidence,
  sanitizeUserPreferenceEvidenceUrl,
  validateUserPreferenceEvidence,
  validateUserPreferenceRegistry
} from "../../scanner/user-preference-evidence.mjs";

const registrySchema = JSON.parse(
  readFileSync(new URL("../../scanner/data/user-preferences.schema.json", import.meta.url), "utf8")
);
const evidenceSchema = JSON.parse(
  readFileSync(new URL("../../scanner/schemas/user-preference-evidence.schema.json", import.meta.url), "utf8")
);
const sample = JSON.parse(
  readFileSync(new URL("../../docs/examples/user-preference-evidence/sample.json", import.meta.url), "utf8")
);
const baseline = JSON.parse(
  readFileSync(new URL("../../docs/examples/user-preference-evidence/baseline.json", import.meta.url), "utf8")
);

/**
 * Validator for the JSON Schema keywords used by these two project schemas.
 * It is intentionally limited: the project does not carry a general JSON
 * Schema dependency, and the runtime module enforces the cross-record rules.
 */
function validateSchema(value, node, root, path = "$") {
  const errors = [];

  if (node.$ref) {
    const target = node.$ref
      .replace(/^#\//, "")
      .split("/")
      .reduce((acc, key) => acc?.[key], root);
    return validateSchema(value, target, root, path);
  }

  const actual = value === null ? "null" : Array.isArray(value) ? "array" : typeof value;
  if (node.type) {
    const allowed = Array.isArray(node.type) ? node.type : [node.type];
    if (!allowed.includes(actual) && !(actual === "number" && allowed.includes("integer"))) {
      errors.push(`${path}: expected ${allowed.join("|")}, found ${actual}`);
      return errors;
    }
  }
  if (Object.hasOwn(node, "const") && value !== node.const) {
    errors.push(`${path}: expected const ${JSON.stringify(node.const)}`);
  }
  if (node.enum && !node.enum.includes(value)) {
    errors.push(`${path}: not in enum`);
  }
  if (typeof value === "string") {
    if (node.minLength !== undefined && value.length < node.minLength) errors.push(`${path}: shorter than minLength`);
    if (node.maxLength !== undefined && value.length > node.maxLength) errors.push(`${path}: longer than maxLength`);
    if (node.pattern && !new RegExp(node.pattern).test(value)) errors.push(`${path}: pattern mismatch`);
  }
  if (typeof value === "number" && node.minimum !== undefined && value < node.minimum) {
    errors.push(`${path}: below minimum`);
  }
  if (Array.isArray(value)) {
    if (node.minItems !== undefined && value.length < node.minItems) errors.push(`${path}: fewer than minItems`);
    if (node.items) {
      value.forEach((entry, index) => errors.push(...validateSchema(entry, node.items, root, `${path}[${index}]`)));
    }
  }
  if (value && typeof value === "object" && !Array.isArray(value)) {
    for (const key of node.required ?? []) {
      if (!(key in value)) errors.push(`${path}: missing required ${key}`);
    }
    for (const [key, entry] of Object.entries(value)) {
      const child = node.properties?.[key];
      if (child) {
        errors.push(...validateSchema(entry, child, root, `${path}.${key}`));
      } else if (node.additionalProperties === false) {
        errors.push(`${path}: unexpected property ${key}`);
      }
    }
  }
  return errors;
}

function withObservation(change) {
  const draft = structuredClone(sample);
  draft.observations[0] = { ...draft.observations[0], ...change };
  draft.observations[0].observationId = computeUserPreferenceObservationId(draft.observations[0]);
  return draft;
}

test("registry validates, has every P0 preference and exposes a stable digest", () => {
  const result = validateUserPreferenceRegistry(USER_PREFERENCE_REGISTRY);
  assert.deepEqual(result, { ok: true, errors: [] });
  assert.deepEqual(validateSchema(USER_PREFERENCE_REGISTRY, registrySchema, registrySchema), []);

  assert.equal(USER_PREFERENCE_REGISTRY_VERSION, "user-preferences/1");
  assert.equal(USER_PREFERENCE_REGISTRY_DIGEST, computeUserPreferenceRegistryDigest(USER_PREFERENCE_REGISTRY));
  assert.deepEqual(USER_PREFERENCE_IDS, [
    "colorScheme",
    "forcedColors",
    "contrast",
    "reducedMotion",
    "reducedTransparency",
    "reducedData",
    "monochrome",
    "typography",
    "zoom",
    "textSpacing",
    "focus",
    "pointer",
    "textCursor",
    "colorFilters",
    "autoplay",
    "language",
    "regionalFormatting",
    "units",
    "readingMode",
    "personalization"
  ]);
  assert.equal(new Set(USER_PREFERENCE_IDS).size, 20);
  for (const preference of USER_PREFERENCE_REGISTRY.preferences) {
    assert.ok(preference.controls.positive.length > 0, `${preference.id}: positive control`);
    assert.ok(preference.controls.negative.length > 0, `${preference.id}: negative control`);
    assert.equal(preference.reviewRequired, true);
  }
});

test("the stored pre-collection baseline is internally consistent with its named report fixture", () => {
  assert.equal(baseline.measurementVersion, "user-preference-baseline/1");
  assert.equal(baseline.report.profile, "compact");
  assert.equal(baseline.report.issueNumber, 461);
  assert.equal(baseline.report.acceptedCount, 50);
  assert.equal(baseline.report.scannedCount, 50);
  assert.equal(baseline.report.resultRecords, 50);
  assert.match(baseline.source.sha256, /^[a-f0-9]{64}$/);
  assert.equal(baseline.source.bytes, 4765847);
  assert.equal(baseline.existingPreferenceSurface.summary.reducedMotionUrlCount, 44);
  assert.equal(baseline.existingPreferenceSurface.summary.darkModeUrlCount, 20);
  assert.equal(baseline.existingPreferenceSurface.recomputed.resultsWithMediaQuerySupport, 49);
  assert.equal(baseline.parseTiming.runs, 9);
  assert.ok(baseline.parseTiming.medianMs > 0);
});

test("EN 301 549 is clause-wide context, not a per-preference requirement", () => {
  const context = USER_PREFERENCE_REGISTRY.normativeContext;
  assert.equal(context.clause, "9.7");
  assert.equal(context.assessmentProcedure, "C.9.7");
  assert.match(context.quotation, /shall not block/);
  assert.match(context.quotation, /unless this is essential/);
  assert.match(context.interpretation.join(" "), /not a per-feature checklist/);

  for (const preference of USER_PREFERENCE_REGISTRY.preferences) {
    for (const mapping of preference.standards) {
      assert.ok(["WCAG", "WSG"].includes(mapping.framework));
      assert.notEqual(mapping.framework, "EN 301 549");
      if (mapping.framework === "WCAG") {
        assert.equal(mapping.relationship, "related-criterion-not-signal-verdict");
      } else {
        assert.equal(mapping.relationship, "related-guideline-not-accessibility-requirement");
      }
    }
  }
  const reducedData = USER_PREFERENCE_REGISTRY.preferences.find((entry) => entry.id === "reducedData");
  assert.match(reducedData.description, /not a per-feature EN 301 549 clause 9.7 requirement/);
  assert.deepEqual(reducedData.standards.map((entry) => entry.framework), ["WSG"]);
});

test("the synthetic example validates against both schemas and keeps evidence free of verdicts", () => {
  assert.deepEqual(validateUserPreferenceEvidence(sample), { ok: true, errors: [] });
  assert.deepEqual(validateSchema(sample, evidenceSchema, evidenceSchema), []);
  assert.equal(sample.schemaVersion, USER_PREFERENCE_EVIDENCE_SCHEMA_VERSION);
  assert.equal(sample.registryDigest, USER_PREFERENCE_REGISTRY_DIGEST);
  assert.equal(sample.synthetic, true);

  assert.ok(sample.inspections.some((entry) => entry.outcome === "partial"));
  assert.ok(sample.inspections.some((entry) => entry.outcome === "not-observed"));
  const kinds = new Set(sample.observations.map((entry) => entry.signalKind));
  assert.ok(kinds.has("implementation"));
  assert.ok(kinds.has("override-candidate"));
  assert.ok(sample.observations.some((entry) => entry.confidence === "observed"));
  assert.ok(sample.observations.some((entry) => entry.confidence === "candidate"));
  assert.equal(sample.observations.some((entry) => "outcome" in entry || "verdict" in entry), false);
});

test("a native accommodation is valid without any author implementation signal", () => {
  const draft = structuredClone(sample);
  draft.inspections.push({
    inspectionId: "insp-reduced-motion-native",
    preferenceId: "reducedMotion",
    scope: "browser-native reduced-motion control behaviour",
    outcome: "observed",
    reason: null,
    limitations: ["Synthetic native control; no real platform was run."]
  });
  draft.observations.push(
    createUserPreferenceObservation({
      preferenceId: "reducedMotion",
      inspectionId: "insp-reduced-motion-native",
      signalKind: "native-accommodation",
      confidence: "observed",
      mechanism: "manual-observation",
      value: "native control honored reduce without an author query",
      source: {
        url: "https://example.invalid/guide",
        framePath: [],
        selector: "#native-control",
        condition: "prefers-reduced-motion: reduce"
      },
      limitations: ["Synthetic example only."]
    })
  );
  const result = validateUserPreferenceEvidence(draft);
  assert.deepEqual(result, { ok: true, errors: [] });
  const native = draft.observations.at(-1);
  assert.equal(native.signalKind, "native-accommodation");
  assert.equal(
    draft.observations.some((entry) => entry.preferenceId === "reducedMotion" && entry.signalKind === "implementation"),
    false
  );
});

test("unknown vocabulary, malformed fields and verdict-like fields are rejected", () => {
  const unknown = withObservation({
    preferenceId: "notARealPreference",
    signalKind: "supports",
    confidence: "probable",
    mechanism: "guess"
  });
  const result = validateUserPreferenceEvidence(unknown);
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes("unknown preference id")));
  assert.ok(result.errors.some((error) => error.includes("unknown signal kind")));
  assert.ok(result.errors.some((error) => error.includes("unknown confidence")));
  assert.ok(result.errors.some((error) => error.includes("unknown mechanism")));

  const verdict = withObservation({ outcome: "failure" });
  const verdictResult = validateUserPreferenceEvidence(verdict);
  assert.equal(verdictResult.ok, false);
  assert.ok(verdictResult.errors.some((error) => error.includes("unexpected property 'outcome'")));

  const noReason = structuredClone(sample);
  noReason.inspections[0].reason = "";
  const noReasonResult = validateUserPreferenceEvidence(noReason);
  assert.equal(noReasonResult.ok, false);
  assert.ok(noReasonResult.errors.some((error) => error.includes("required for outcome 'partial'")));
});

test("completed no-signal inspections cannot carry observations; observed inspections require one", () => {
  const contradictory = structuredClone(sample);
  contradictory.observations[0].inspectionId = "insp-reduced-motion-static";
  contradictory.observations[0].preferenceId = "reducedMotion";
  contradictory.observations[0].observationId = computeUserPreferenceObservationId(contradictory.observations[0]);
  const result = validateUserPreferenceEvidence(contradictory);
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes("'not-observed' cannot have linked observations")));

  const observedWithoutObservation = structuredClone(sample);
  observedWithoutObservation.inspections.find((entry) => entry.outcome === "observed").outcome = "observed";
  observedWithoutObservation.observations = observedWithoutObservation.observations.filter(
    (entry) => entry.inspectionId !== "insp-forced-colors-inline"
  );
  const missing = validateUserPreferenceEvidence(observedWithoutObservation);
  assert.equal(missing.ok, false);
  assert.ok(missing.errors.some((error) => error.includes("'observed' requires at least one observation")));
});

test("mixed sources keep distinct stable observation identities without entering finding fingerprints", () => {
  assert.deepEqual(
    sample.observations.map((entry) => entry.mechanism),
    ["css-declaration", "css-media"]
  );
  assert.notEqual(sample.observations[0].observationId, sample.observations[1].observationId);
  const first = sample.observations[0];
  const reordered = Object.fromEntries(Object.entries(first).reverse());
  assert.equal(computeUserPreferenceObservationId(reordered), first.observationId);
  assert.notEqual(
    computeUserPreferenceObservationId({ ...first, value: "forced-color-adjust: auto" }),
    first.observationId
  );
  assert.equal("fingerprint" in first, false);
  assert.equal("patternFingerprint" in first, false);
});

test("normalization removes URL secrets, preserves raw input and sorts by stable ids", () => {
  const raw = structuredClone(sample);
  raw.context.url = "https://fixture-user:fixture-password@example.invalid/guide?token=fixture#section";
  raw.observations[0] = createUserPreferenceObservation({
    ...raw.observations[0],
    source: {
      ...raw.observations[0].source,
      url: "https://fixture-user:fixture-password@example.invalid/styles/theme.css?token=fixture#theme"
    }
  });
  raw.observations.reverse();
  const before = structuredClone(raw);

  const normalized = normalizeUserPreferenceEvidence(raw);
  assert.deepEqual(raw, before, "the input must not be mutated");
  assert.equal(normalized.context.url, "https://example.invalid/guide");
  assert.equal(normalized.observations[0].source.url, "https://example.invalid/styles/theme.css");
  assert.equal(normalized.observations.some((entry) => entry.source.url.includes("fixture")), false);
  assert.equal(normalized.redaction.applied, true);
  assert.deepEqual(normalized.redaction.removed, ["fragment", "query", "userinfo"]);
  assert.deepEqual(
    normalized.observations.map((entry) => entry.observationId),
    raw.observations.map((entry) => entry.observationId).sort()
  );

  assert.equal(sanitizeUserPreferenceEvidenceUrl("https://user:pass@example.org/a?token=secret#frag"), "https://example.org/a");
  assert.equal(sanitizeUserPreferenceEvidenceUrl("javascript:alert(1)"), null);

  const relative = structuredClone(raw);
  relative.context.url = "https://example.invalid/guide";
  relative.observations[0].source.url = "/styles/theme.css?token=fixture";
  relative.observations[0].observationId = computeUserPreferenceObservationId({
    ...relative.observations[0],
    source: { ...relative.observations[0].source, url: "https://example.invalid/styles/theme.css" }
  });
  const relativeNormalized = normalizeUserPreferenceEvidence(relative);
  assert.equal(relativeNormalized.observations[0].source.url, "https://example.invalid/styles/theme.css");
  assert.throws(() => normalizeUserPreferenceEvidence(null), /must be an object/);
});

test("evidence rejects unsafe URLs, duplicate identity and broken inspection links", () => {
  const unsafe = structuredClone(sample);
  unsafe.context.url = "https://example.invalid/guide?token=secret";
  assert.equal(validateUserPreferenceEvidence(unsafe).ok, false);

  const unsafeSource = structuredClone(sample);
  unsafeSource.observations[0].source.url = "https://example.invalid/theme.css?token=secret";
  unsafeSource.observations[0].observationId = computeUserPreferenceObservationId(unsafeSource.observations[0]);
  const sourceResult = validateUserPreferenceEvidence(unsafeSource);
  assert.equal(sourceResult.ok, false);
  assert.ok(sourceResult.errors.some((error) => error.includes("query and fragment removed")));

  const duplicate = structuredClone(sample);
  duplicate.observations[1].observationId = duplicate.observations[0].observationId;
  const duplicateResult = validateUserPreferenceEvidence(duplicate);
  assert.equal(duplicateResult.ok, false);
  assert.ok(duplicateResult.errors.some((error) => error.includes("duplicate id")));

  const missingLink = structuredClone(sample);
  missingLink.observations[0].inspectionId = "insp-does-not-exist";
  missingLink.observations[0].observationId = computeUserPreferenceObservationId(missingLink.observations[0]);
  const linkResult = validateUserPreferenceEvidence(missingLink);
  assert.equal(linkResult.ok, false);
  assert.ok(linkResult.errors.some((error) => error.includes("unknown inspection id")));
});

test("registry rejects duplicate/unknown rows and invalid control or standards mappings", () => {
  const duplicate = structuredClone(USER_PREFERENCE_REGISTRY);
  duplicate.preferences[1].id = duplicate.preferences[0].id;
  const duplicateResult = validateUserPreferenceRegistry(duplicate);
  assert.equal(duplicateResult.ok, false);
  assert.ok(duplicateResult.errors.some((error) => error.includes("duplicate preference id")));

  const missing = structuredClone(USER_PREFERENCE_REGISTRY);
  missing.preferences = missing.preferences.filter((entry) => entry.id !== "forcedColors");
  const missingResult = validateUserPreferenceRegistry(missing);
  assert.equal(missingResult.ok, false);
  assert.ok(missingResult.errors.some((error) => error.includes("missing required preference 'forcedColors'")));

  const badStandard = structuredClone(USER_PREFERENCE_REGISTRY);
  badStandard.preferences[0].standards = [
    { framework: "WCAG", version: "2.2", reference: "1.4.3", relationship: "passes" }
  ];
  const badStandardResult = validateUserPreferenceRegistry(badStandard);
  assert.equal(badStandardResult.ok, false);
  assert.ok(badStandardResult.errors.some((error) => error.includes("unknown relationship")));

  const noControls = structuredClone(USER_PREFERENCE_REGISTRY);
  noControls.preferences[0].controls.negative = [];
  assert.equal(validateUserPreferenceRegistry(noControls).ok, false);

  const badFormat = structuredClone(sample);
  badFormat.generatedAt = "not-a-time";
  assert.equal(validateUserPreferenceEvidence(badFormat).ok, false);
});
