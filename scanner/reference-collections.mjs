/**
 * Minimal adapter boundary for independently authored educational collections.
 *
 * The Goose Sighting control contract is one implementation. Other
 * collections may publish prose, a spreadsheet, HTML annotations or a
 * different JSON shape. This module lets a small caller-supplied adapter
 * normalise that material into the same evidence dimensions without requiring
 * the collection to adopt the Goose schema.
 *
 * It is deliberately small: one validated shape, one converter, no plugin
 * registry and no network access.
 *
 * @module reference-collections
 */
import { normalizeReferenceExpectation } from "./evidence-model.mjs";

export const EXTERNAL_COLLECTION_SCHEMA_VERSION = "external-reference-collection/1";

export const EXTERNAL_EXPECTATION_OUTCOMES = Object.freeze([
  "passed",
  "failed",
  "inapplicable",
  "context-dependent",
  "unresolved",
  "unknown"
]);

const COLLECTION_ID_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const REQUIREMENT_TYPES = Object.freeze(["wcag", "act", "project"]);

function isHttpsUrl(value) {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

export function validateExternalCollection(collection) {
  const errors = [];
  if (!collection || typeof collection !== "object") return ["collection must be an object"];
  if (!COLLECTION_ID_PATTERN.test(collection.collectionId ?? "")) errors.push("collectionId is required and must be kebab-case");
  if (typeof collection.title !== "string" || collection.title.trim().length === 0) errors.push("title is required");
  if (typeof collection.publisher !== "string" || collection.publisher.trim().length === 0) errors.push("publisher is required");
  if (!isHttpsUrl(collection.sourceUrl)) errors.push("sourceUrl must be an HTTPS URL");
  if (typeof collection.revision !== "string" || collection.revision.trim().length === 0) errors.push("revision is required");
  if (typeof collection.attribution !== "string" || collection.attribution.trim().length === 0) errors.push("attribution is required");
  if (!Array.isArray(collection.targets) || collection.targets.length === 0) {
    errors.push("targets must be a non-empty array");
  } else {
    for (const [index, target] of collection.targets.entries()) {
      if (!isHttpsUrl(target?.url)) errors.push(`targets[${index}]: url must be HTTPS`);
    }
  }
  if (!Array.isArray(collection.expectations) || collection.expectations.length === 0) {
    errors.push("expectations must be a non-empty array");
    return errors;
  }
  const ids = new Set();
  for (const [index, expectation] of collection.expectations.entries()) {
    const where = `expectations[${index}]`;
    if (!COLLECTION_ID_PATTERN.test(expectation?.id ?? "")) errors.push(`${where}: invalid id`);
    if (ids.has(expectation?.id)) errors.push(`${where}: duplicate id`);
    ids.add(expectation?.id);
    if (!isHttpsUrl(expectation?.targetUrl)) errors.push(`${where}: targetUrl must be HTTPS`);
    if (!REQUIREMENT_TYPES.includes(expectation?.requirement?.type)) errors.push(`${where}: requirement.type is invalid`);
    if (typeof expectation?.requirement?.id !== "string" || expectation.requirement.id.trim().length === 0) {
      errors.push(`${where}: requirement.id is required`);
    }
    if (!EXTERNAL_EXPECTATION_OUTCOMES.includes(expectation?.outcome)) errors.push(`${where}: invalid outcome`);
    if (expectation?.reviewed === true) {
      if (!expectation?.reviewProvenance?.reviewedBy) errors.push(`${where}: a reviewed expectation needs reviewedBy`);
      if (!expectation?.reviewProvenance?.reviewedAt) errors.push(`${where}: a reviewed expectation needs reviewedAt`);
    }
  }
  return errors;
}

/**
 * Normalise one collection into the comparison model.
 *
 * `unknown` stays unresolved; it is never converted into a pass. A collection
 * that does not publish machine-readable expectations can still describe them
 * through an adapter, but it must mark the unknown ones explicitly.
 */
export function normalizeExternalCollection(collection) {
  const errors = validateExternalCollection(collection);
  if (errors.length > 0) {
    const error = new Error(`External collection is not usable:\n${errors.join("\n")}`);
    error.errors = errors;
    throw error;
  }

  const expectations = collection.expectations.map((expectation) => {
    const reviewed = expectation.reviewed === true;
    return {
      id: `external:${collection.collectionId}:${expectation.id}`,
      source: "external-collection",
      sourceId: expectation.id,
      kind: "control",
      collection: collection.collectionId,
      title: expectation.title ?? expectation.id,
      url: expectation.targetUrl,
      fragment: null,
      classification: expectation.outcome === "failed" ? "publisher-declared-failure" : "publisher-declared-conformance",
      expected: expectation.outcome,
      referenceExpectation: normalizeReferenceExpectation(expectation.outcome),
      reviewStatus: reviewed ? "reviewed" : "unreviewed",
      reviewNote: expectation.reviewProvenance?.note ?? null,
      requirement: {
        actRuleIds: expectation.requirement.type === "act" ? [expectation.requirement.id] : [],
        wcagCriteria: expectation.requirement.type === "wcag" ? [expectation.requirement.id] : [],
        projectId: expectation.requirement.type === "project" ? expectation.requirement.id : null
      },
      actRules: expectation.requirement.type === "act"
        ? [{ ruleId: expectation.requirement.id, status: expectation.outcome, ruleUrl: null }]
        : [],
      locators: expectation.locator
        ? [{
            type: expectation.locator.type ?? "css",
            value: expectation.locator.value ?? null,
            role: expectation.locator.role ?? null,
            framePath: null,
            shadowPath: null,
            phase: "either"
          }]
        : [],
      interactionSteps: expectation.executionConstraints?.interactionSteps ?? [],
      environment: expectation.executionConstraints?.environment ?? null,
      preconditions: [],
      fingerprint: null,
      controlFixtureId: null,
      provenance: {
        origin: "external-adapter",
        derivedFrom: [collection.sourceUrl],
        note: collection.attribution
      },
      detection: null,
      sourceRecord: expectation
    };
  });

  const reference = {
    project: collection.collectionId,
    schemaVersion: EXTERNAL_COLLECTION_SCHEMA_VERSION,
    registryVersion: collection.revision,
    siteUrl: collection.sourceUrl,
    datasetDigest: null,
    referenceDigest: null,
    sourceDigests: {},
    fixtureManifestDigest: null,
    provenanceDigest: null,
    repositoryCommit: null,
    reviewIndexDigest: null,
    controlManifestDigest: null,
    controlManifestSchemaVersion: EXTERNAL_COLLECTION_SCHEMA_VERSION,
    controlManifestStatus: "external-collection-adapted",
    controlRegistryVersion: collection.revision,
    controlCounts: {
      curated: collection.expectations.length,
      actExamples: 0,
      comparisonControls: 0,
      curatedExpectations: collection.expectations.length
    },
    controls: [],
    actExampleLinks: [],
    comparisonControls: [],
    syntheticControlData: false,
    snapshot: null,
    externalReviewDigest: null,
    collection: {
      id: collection.collectionId,
      title: collection.title,
      publisher: collection.publisher,
      sourceUrl: collection.sourceUrl,
      revision: collection.revision,
      attribution: collection.attribution,
      machineReadable: collection.machineReadable === true,
      targets: collection.targets,
      executionConstraints: collection.executionConstraints ?? null
    }
  };

  return { reference, expectations };
}
