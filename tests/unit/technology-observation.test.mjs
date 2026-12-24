import test from "node:test";
import assert from "node:assert/strict";

import {
  TECHNOLOGY_DETECTOR_VERSION,
  TECHNOLOGY_OBSERVATION_LIMITS,
  TECHNOLOGY_OBSERVATION_SCHEMA_VERSION,
  buildTechnologyObservationArtifact
} from "../../scanner/technology-observation.mjs";
import {
  TECHNOLOGY_SIGNATURE_CATALOGUE,
  TECHNOLOGY_SIGNATURE_CATALOGUE_DIGEST,
  TECHNOLOGY_SIGNATURE_CATALOGUE_VERSION
} from "../../scanner/technology-signatures.mjs";
import { makeSyntheticTechnologyInput } from "../fixtures/technology-observation/synthetic-scan.mjs";
import { buildDomIndex } from "../../scanner/dom-index.mjs";
import { redactStringsDeep } from "../../scanner/redact-secrets.mjs";
import { readFileSync } from "node:fs";

function build(overrides = {}) {
  const input = makeSyntheticTechnologyInput();
  return buildTechnologyObservationArtifact({
    summary: input.summary,
    observations: input.observations,
    domSnapshots: input.domSnapshots,
    generatedAt: input.summary.scannedAt,
    ...overrides
  });
}

function byUrl(artifact, url) {
  return artifact.pageExposures.find((exposure) => exposure.url === url);
}

function obs(artifact, id) {
  return artifact.observations.find((entry) => entry.observationId === id);
}

test("the versioned signature catalogue is the single shared source", () => {
  assert.equal(TECHNOLOGY_OBSERVATION_SCHEMA_VERSION, "a11y-technology-observation/1");
  assert.equal(TECHNOLOGY_SIGNATURE_CATALOGUE.schemaVersion, "open-scans-technology-signature-catalogue/1");
  assert.match(TECHNOLOGY_SIGNATURE_CATALOGUE_VERSION, /@/);
  assert.equal(/^[a-f0-9]{64}$/.test(TECHNOLOGY_SIGNATURE_CATALOGUE_DIGEST), true);
  const signals = TECHNOLOGY_SIGNATURE_CATALOGUE.technologies.flatMap((technology) => technology.signals ?? []);
  assert.ok(signals.some((signal) => signal.id === "drupal-generator-meta"));
  assert.ok(signals.some((signal) => signal.id === "govuk-class-prefix"));
  assert.ok(signals.some((signal) => signal.excludedFromObservation === true));
  assert.ok(TECHNOLOGY_SIGNATURE_CATALOGUE.technologies.every((technology) => Array.isArray(technology.signals)));
});

test("detects multiple technologies and layers on the same page without choosing one owner", () => {
  const artifact = build();
  const pageA = byUrl(artifact, "https://site-a.example.invalid/article");
  assert.equal(pageA.status, "detected");
  assert.deepEqual(pageA.detectedTechnologies.map((entry) => entry.technologyId), ["drupal", "govuk-frontend"]);
  const drupal = pageA.detectedTechnologies.find((entry) => entry.technologyId === "drupal");
  assert.equal(drupal.kind, "cms");
  assert.equal(drupal.version, "11");
  assert.equal(drupal.versionStatus, "observed");
  assert.ok(drupal.matchedSignals.some((signal) => signal.signalId === "drupal-generator-meta"));
  const govuk = pageA.detectedTechnologies.find((entry) => entry.technologyId === "govuk-frontend");
  assert.equal(govuk.kind, "design-system");
  assert.equal(govuk.version, null);
  assert.equal(govuk.versionStatus, "unknown");
  // The class prefix alone is insufficient for this catalogue entry; the
  // asset path is the second independent signal.
  assert.equal(govuk.matchedSignals.length >= 2, true);

  const pageB = byUrl(artifact, "https://site-b.example.invalid/home");
  assert.deepEqual(
    pageB.detectedTechnologies.map((entry) => entry.technologyId).sort(),
    ["govuk-frontend", "react", "vue"]
  );
  assert.deepEqual(
    pageB.detectedTechnologies.map((entry) => entry.kind).sort(),
    ["design-system", "ui-framework", "ui-framework"]
  );
  assert.equal(pageB.detectedTechnologies.every((entry) => entry.status === "detected"), true);
});

test("a versionless path marker is detected without inventing a version", () => {
  const artifact = build();
  const pageC = byUrl(artifact, "https://site-c.example.invalid/post");
  const wordpress = pageC.detectedTechnologies.find((entry) => entry.technologyId === "wordpress");
  assert.ok(wordpress);
  assert.equal(wordpress.version, null);
  assert.equal(wordpress.versionStatus, "unknown");
  assert.equal(wordpress.versionSourceSignalId, null);
  assert.equal(wordpress.matchedSignals.some((signal) => signal.signalId === "wp-content"), true);
});

test("ambiguous lookalike evidence stays unknown and the blocked page is unobserved", () => {
  const artifact = build();
  const lookalike = byUrl(artifact, "https://site-d.example.invalid/lookalike");
  assert.equal(lookalike.status, "unknown");
  assert.equal(lookalike.detectedTechnologies.length, 0);
  assert.equal(lookalike.unresolvedSignals.length, 1);
  assert.equal(lookalike.unresolvedSignals[0].technologyId, "govuk-frontend");
  assert.match(lookalike.unresolvedSignals[0].reason, /requires at least 2 independent signals/);

  const blocked = byUrl(artifact, "https://site-e.example.invalid/blocked");
  assert.equal(blocked.status, "unobserved");
  assert.equal(blocked.snapshotAvailable, false);
  assert.equal(blocked.detectedTechnologies.length, 0);
  assert.match(blocked.statusReasons.join(" "), /not absence of technology/);
  assert.equal(blocked.contexts.length, 0);
});

test("every observation links to one page/run/state technology observation and keeps IDs separate", () => {
  const artifact = build();
  assert.equal(artifact.observations.length, artifact.summary.observations);
  assert.equal(artifact.coverage.sourceObservations, 10);
  assert.equal(artifact.coverage.includedObservations, 10);
  assert.equal(artifact.summary.observationsWithTechnologyObservationRef, 10);
  const exposureIds = new Set(artifact.pageExposures.map((entry) => entry.technologyObservationId));

  for (const association of artifact.observations) {
    assert.ok(exposureIds.has(association.technologyObservationRef));
    assert.equal(association.engine.name.length > 0, true);
    assert.equal(typeof association.engine.nativeRuleId, "string");
    assert.ok(Array.isArray(association.sourceHypothesisIds));
    assert.ok(association.sourceHypothesisIds.length > 0);
    assert.ok(Array.isArray(association.componentCandidateIds));
    assert.equal(typeof association.fingerprintContext.observed.patternFingerprint, "string");
    assert.equal(association.fingerprintContext.reconstructed, false);
    assert.deepEqual(association.fingerprintContext.profiles, ["a11y/pattern/v1", "a11y/occurrence/v1"]);
    assert.ok(association.fingerprintContext.missingInputs.includes("fingerprint.inputs.canonicalized_payload"));
  }

  const a1 = obs(artifact, "obs-a-govuk-button-one");
  const fixtureObservation = makeSyntheticTechnologyInput().observations.observations
    .find((entry) => entry.observationId === "obs-a-govuk-button-one");
  assert.equal(a1.fingerprintContext.observed.patternDisplayId, fixtureObservation.fingerprints.pattern.displayId);
  assert.equal(a1.fingerprintContext.observed.occurrenceDisplayId, fixtureObservation.fingerprints.occurrence.displayId);
  assert.equal(a1.context.colorScheme, "light");
  assert.equal(a1.stateKey.includes("chromium|1280x800|light"), true);
});

test("a page-stack association is not turned into a component candidate for unrelated content", () => {
  const artifact = build();
  const unrelated = obs(artifact, "obs-a-plain-content-axe");
  assert.equal(unrelated.componentCandidateIds.length, 0);
  const hypotheses = artifact.sourceHypotheses.filter((entry) => entry.observationId === unrelated.observationId);
  assert.ok(hypotheses.some((entry) => entry.relationshipStatus === "associated"));
  assert.ok(hypotheses.some((entry) => entry.relationshipStatus === "unknown"));
  assert.equal(hypotheses.some((entry) => entry.relationshipStatus === "candidate-component"), false);

  const button = obs(artifact, "obs-a-govuk-button-one");
  assert.deepEqual(button.componentCandidateIds.sort(), [
    "source:component:drupal:drupal-data-attribute",
    "source:component:govuk-frontend:govuk-component-class"
  ]);
  assert.equal(button.componentCandidateIds.includes("source:component:drupal:drupal-data-attribute"), true);
});

test("component candidate groups keep observations separate, count distinct sites, and split same-rule components", () => {
  const artifact = build();
  assert.equal(artifact.observations.length, 10);
  const govukGroup = artifact.candidateGroups.find((group) =>
    group.componentCandidateId === "source:component:govuk-frontend:govuk-component-class");
  assert.ok(govukGroup);
  assert.deepEqual(govukGroup.observationIds, [
    "obs-a-govuk-button-one",
    "obs-a-govuk-button-repeat",
    "obs-b-shared-govuk-button"
  ]);
  assert.equal(govukGroup.siteCount, 2);
  assert.equal(govukGroup.pageCount, 2);
  assert.equal(govukGroup.observationCount, 3);
  assert.equal(govukGroup.stateCount, 2);
  assert.equal(govukGroup.status, "candidate-group-only");
  assert.equal(govukGroup.ownershipEstablished, false);
  assert.equal(govukGroup.mechanism.key, "act:97a4e1+m6b1q3");

  const reactGroup = artifact.candidateGroups.find((group) =>
    group.componentCandidateId === "source:component:react:react-root-attribute");
  assert.ok(reactGroup);
  assert.equal(reactGroup.mechanism.key, govukGroup.mechanism.key);
  assert.notEqual(reactGroup.groupId, govukGroup.groupId);
  assert.equal(reactGroup.siteCount, 1);
  assert.deepEqual(reactGroup.observationIds, ["obs-b-shared-govuk-button"]);

  // The repeated site/state observation remains a separate observation row and
  // does not increase the distinct-site denominator.
  const a1 = obs(artifact, "obs-a-govuk-button-one");
  const a2 = obs(artifact, "obs-a-govuk-button-repeat");
  assert.notEqual(a1.observationId, a2.observationId);
  assert.equal(a1.stateKey, a2.stateKey);
  assert.equal(artifact.candidateGroups.some((group) => group.componentCandidateId === "source:component:react:react-root-attribute"
    && group.observationIds.includes("obs-a-govuk-button-one")), false);
});

test("iframe and shadow-root evidence never inherits the top-level framework as a component", () => {
  const artifact = build();
  for (const [id, scope] of [["obs-a-frame", "frame"], ["obs-a-shadow", "shadow-root"]]) {
    const association = obs(artifact, id);
    assert.equal(association.targetContext.scope, scope);
    assert.equal(association.componentCandidateIds.length, 0);
    assert.equal(association.targetContext.domContext, null);
    const hypotheses = artifact.sourceHypotheses.filter((entry) => entry.observationId === id);
    assert.equal(hypotheses.length, 1);
    assert.equal(hypotheses[0].sourceCandidateId.startsWith("source:local-content:"), true);
    assert.equal(hypotheses[0].relationshipStatus, "unknown");
    assert.match(association.targetContext.contextLimitations.join(" "), /frame|shadow-root/);
  }
  // The top-level page exposure still exists, but it is not propagated into
  // the unrelated frame/shadow context.
  assert.equal(byUrl(artifact, "https://site-a.example.invalid/frame").detectedTechnologies.some((entry) => entry.technologyId === "drupal"), true);
  assert.equal(byUrl(artifact, "https://site-a.example.invalid/shadow").detectedTechnologies.some((entry) => entry.technologyId === "drupal"), true);
});

test("an unresolved target keeps page-level association and adds no local component candidate", () => {
  const artifact = build();
  const association = obs(artifact, "obs-a-unresolved");
  assert.equal(association.targetContext.resolution, "unresolved");
  assert.equal(association.componentCandidateIds.length, 0);
  assert.equal(association.targetContext.domContext, null);
  const hypotheses = artifact.sourceHypotheses.filter((entry) => entry.observationId === association.observationId);
  assert.equal(hypotheses.some((entry) => entry.relationshipStatus === "associated"), true);
  assert.equal(hypotheses.some((entry) => entry.relationshipStatus === "candidate-component"), false);
  assert.match(association.targetContext.contextLimitations.join(" "), /did not resolve/);
});

test("caps bound pages, observations, evidence and report the omissions", () => {
  const artifact = build({
    caps: {
      maxObservations: 3,
      maxTechnologiesPerPage: 1,
      maxSignalsPerTechnology: 1,
      maxEvidenceEntries: 2
    }
  });
  assert.equal(artifact.observations.length, 3);
  assert.equal(artifact.caps.truncated, true);
  assert.equal(artifact.caps.limits.maxObservations, 3);
  assert.equal(artifact.caps.observations.candidates, 10);
  assert.equal(artifact.caps.observations.omitted, 7);
  assert.ok(artifact.caps.pageTechnologiesOmitted > 0);
  assert.ok(artifact.caps.pageSignalsOmitted > 0);
  assert.equal(artifact.caps.evidenceEntries.used <= 2, true);
  assert.equal(artifact.caps.evidenceEntries.limitReached, true);
  assert.equal(artifact.reconciliation.observationsAccountedFor, true);
  for (const exposure of artifact.pageExposures) {
    assert.equal(exposure.detectedTechnologies.length <= 1, true);
    assert.equal(exposure.observationIds.length <= 3, true);
  }
  assert.ok(artifact.sourceHypotheses.every((hypothesis) => artifact.observations.some((entry) => entry.observationId === hypothesis.observationId)));
  assert.ok(artifact.sourceCandidates.every((candidate) => candidate.sourceCandidateId.startsWith("source:")));
});

test("the artifact is deterministic, non-mutating and states there was no live request", () => {
  const input = makeSyntheticTechnologyInput();
  const summaryBefore = JSON.stringify(input.summary);
  const observationsBefore = JSON.stringify(input.observations);
  const first = buildTechnologyObservationArtifact({
    summary: input.summary,
    observations: input.observations,
    domSnapshots: input.domSnapshots,
    generatedAt: input.summary.scannedAt
  });
  const second = buildTechnologyObservationArtifact({
    summary: input.summary,
    observations: input.observations,
    domSnapshots: input.domSnapshots,
    generatedAt: input.summary.scannedAt
  });
  assert.deepEqual(first, second);
  assert.equal(JSON.stringify(input.summary), summaryBefore);
  assert.equal(JSON.stringify(input.observations), observationsBefore);
  assert.equal(first.detector.version, TECHNOLOGY_DETECTOR_VERSION);
  assert.equal(first.detector.networkRequests, 0);
  assert.equal(first.detector.browserLaunches, 0);
  assert.equal(first.detector.scriptInteraction, false);
  assert.equal(first.detector.userOrDeviceFingerprinting, false);
  assert.equal(first.schemaVersion, TECHNOLOGY_OBSERVATION_SCHEMA_VERSION);
  assert.equal(first.caps.limits.maxObservations, TECHNOLOGY_OBSERVATION_LIMITS.maxObservations);
});

test("raw script bodies, cookies and common secrets do not leak into the artifact", () => {
  const input = makeSyntheticTechnologyInput();
  const token = ["ghp", "0123456789abcdef0123456789abcdef0123"].join("_");
  const page = input.summary.results.find((result) => result.finalUrl === "https://site-a.example.invalid/article");
  page.axe.renderedHtml = page.axe.renderedHtml.replace(
    "</body>",
    `<script>window.__REACT_DEVTOOLS_GLOBAL_HOOK__={secret:"${token}"};document.cookie="session=abc";</script></body>`
  );
  // Rebuild the observation document hash for the changed synthetic snapshot.
  const index = buildDomIndex(page.axe.renderedHtml, { url: page.finalUrl });
  const document = input.observations.documents.find((entry) => entry.url === page.finalUrl);
  document.documentHash = index.documentHash;
  for (const entry of input.observations.observations.filter((entry) => entry.url === page.finalUrl)) {
    entry.document.hash = index.documentHash;
    const node = entry.target.resolvedTargetId?.split(`dom:v1:${index.documentHash}:`)[1];
    entry.target.resolvedTargetId = node ? `dom:v1:${index.documentHash}:${node}` : entry.target.resolvedTargetId;
  }
  input.domSnapshots[page.finalUrl] = page.axe.renderedHtml;
  const artifact = buildTechnologyObservationArtifact({
    summary: input.summary,
    observations: input.observations,
    domSnapshots: input.domSnapshots,
    generatedAt: input.summary.scannedAt
  });
  const redaction = { changed: 0 };
  redactStringsDeep(artifact, redaction);
  const serialized = JSON.stringify(artifact);
  assert.equal(serialized.includes(token), false);
  assert.equal(serialized.includes("document.cookie"), false);
  assert.equal(serialized.includes("window.__REACT_DEVTOOLS_GLOBAL_HOOK__"), false);
  assert.ok(serialized.length < 500000, "artifact stays bounded on the synthetic fixture");
});

test("the committed synthetic technology example matches the fixture renderer", () => {
  const artifact = JSON.parse(JSON.stringify(build({ synthetic: true })));
  const documented = JSON.parse(readFileSync(
    new URL("../../docs/examples/technology-observation/technology-observations.json", import.meta.url),
    "utf8"
  ));
  assert.deepEqual(documented, artifact);
  assert.equal(artifact.synthetic, true);
  assert.equal(artifact.status, "partial");
});

test("the artifact contains every top-level field required by the JSON Schema", () => {
  const schema = JSON.parse(readFileSync(
    new URL("../../scanner/data/technology-observation.schema.json", import.meta.url),
    "utf8"
  ));
  const artifact = build();
  for (const field of schema.required) {
    assert.equal(Object.hasOwn(artifact, field), true, `missing schema-required field ${field}`);
  }
  assert.equal(schema.properties.schemaVersion.const, artifact.schemaVersion);
  assert.equal(schema.properties.detector.properties.networkRequests.const, 0);
  assert.equal(schema.$defs.sourceHypothesis.properties.relationshipStatus.enum.includes("rejected"), true);
  assert.equal(schema.$defs.sourceHypothesis.properties.relationshipStatus.enum.includes("confirmed"), true);
});
