/**
 * SYNTHETIC offline fixture for the optional EARL 1.0 JSON-LD export.
 *
 * URLs use example.invalid. This is not a real accessibility evaluation and
 * none of its result values, documents or engine outcomes should be reused as
 * evidence or benchmark data. It exists to exercise: explicit failure,
 * explicit pass, cantTell, inapplicable, untested, counts-only aggregate
 * passes, same-target multi-engine reports, same-selector distinct targets,
 * unresolved targets, colour-scheme context, ACT mapping evidence, and an
 * advisory observation that must not become a pass or failure.
 */
export const SYNTHETIC_SCAN_DATE = "2026-01-02T03:04:05.000Z";
export const SYNTHETIC_FORM_URL = "https://example.invalid/form";
export const SYNTHETIC_ENGINE_VERSIONS = Object.freeze({
  axe: "4.14.1",
  alfa: "0.84.2",
  accesslint: "0.17.0",
  sa11y: "5.1.0"
});
export const SYNTHETIC_SCAN_CONTEXT = Object.freeze({
  browser: "chromium",
  viewport: { width: 1280, height: 800 },
  colorScheme: "light"
});
export const SYNTHETIC_CAPTURE = Object.freeze({
  axe: "captured",
  alfa: "captured",
  accesslint: "aggregate-only",
  sa11y: "captured"
});

function mapping(status, { actRuleIds = [], verifiedActRuleIds = [], candidateActRuleIds = [], versionAligned = null } = {}) {
  return {
    source: "scanner/data/act-registry.json",
    status,
    verified: status === "verified",
    evidence: status,
    actRuleIds,
    verifiedActRuleIds,
    candidateActRuleIds,
    versionAligned,
    provenance: {
      status,
      actRuleIds,
      verifiedActRuleIds,
      candidateActRuleIds,
      versionAligned
    }
  };
}

function contextKey(scanContext) {
  return `${scanContext.browser}|${scanContext.viewport.width}x${scanContext.viewport.height}|${scanContext.colorScheme}`;
}

function observation({
  id,
  engine = "axe",
  ruleId = "button-name",
  outcome = "failed",
  message = "Synthetic engine message.",
  url = SYNTHETIC_FORM_URL,
  xpath = "/html[1]/body[1]/button[1]",
  locatorType = "xpath",
  resolution = "resolved",
  resolvedTargetId = "dom:v1:synthetic-document-a:/html[1]/body[1]/button[1]",
  documentHash = "synthetic-document-a",
  colorScheme = "light",
  mappingValue = mapping("unmapped"),
  standardsReferences = ["4.1.2"],
  htmlEvidence = "<button></button>"
}) {
  const scanContext = { ...SYNTHETIC_SCAN_CONTEXT, colorScheme };
  return {
    schemaVersion: "a11y-observation/1",
    observationId: id,
    engine: {
      name: engine,
      label: engine === "equalAccess" ? "Equal Access" : engine === "accesslint" ? "AccessLint" : engine === "alfa" ? "ALFA" : engine === "sa11y" ? "Sa11y" : engine,
      version: SYNTHETIC_ENGINE_VERSIONS[engine] ?? "0.0.0-synthetic",
      ruleId,
      originalRuleId: ruleId,
      originalOutcome: outcome === "advisory" ? "warning" : "failed",
      originalSeverity: "serious",
      originalMessage: message,
      documentationUrl: null,
      standardsReferences,
      confidence: null,
      nativeClassification: outcome === "advisory" ? "advisory" : "violation",
      engineConfiguration: null
    },
    outcome,
    nativeOutcome: outcome === "advisory" ? "warning" : "failed",
    normalizedOutcome: outcome === "advisory" ? "advisory" : outcome === "cantTell" ? "cantTell" : "reported-failure",
    normalizedClassification: outcome === "advisory" ? "advisory" : outcome === "cantTell" ? "needs-review" : "reported-failure",
    url,
    testContext: {
      browser: scanContext.browser,
      viewport: scanContext.viewport,
      colorScheme: scanContext.colorScheme,
      contextKey: contextKey(scanContext)
    },
    target: {
      nativeLocator: xpath,
      nativeLocatorField: xpath ? (locatorType === "css" ? "selector" : "xpath") : null,
      locatorType: xpath ? locatorType : "none",
      specificLocator: false,
      resolution,
      resolutionMethod: resolution === "resolved" ? (locatorType === "css" ? "css" : "xpath") : "none",
      matchedElements: resolution === "resolved" ? 1 : 0,
      resolvedTargetId: resolution === "resolved" ? resolvedTargetId : null,
      candidates: resolution === "resolved" ? [resolvedTargetId] : [],
      confidence: resolution === "resolved" ? "high" : "none",
      ambiguity: resolution === "resolved" ? null : "missing-locator",
      framePath: null,
      note: resolution === "resolved" ? null : "Synthetic unresolved target retained as uncertainty."
    },
    document: {
      hash: documentHash,
      available: true,
      source: "axe.renderedHtml",
      comparableAcrossEngines: "unverified"
    },
    htmlEvidence,
    message,
    actRuleIds: mappingValue.actRuleIds,
    mapping: mappingValue,
    fingerprints: {
      legacy: `synthetic-legacy-${id}`,
      occurrence: { value: `synthetic-occurrence-${id}`, displayId: `A11Y-SYN${id.slice(-2).toUpperCase()}` },
      pattern: { value: `synthetic-pattern-${ruleId}`, displayId: "A11Y-SYNP" }
    },
    firstSeenAt: null,
    lastSeenAt: null,
    interactionState: null,
    wcagSc: standardsReferences,
    severity: "serious",
    rawEvidenceRef: `report.json#/results/0/${engine}/failures/${id}`,
    executionStatus: "executed",
    fixtureId: null,
    relations: []
  };
}

function explicit({
  outcome,
  engine = "axe",
  ruleId,
  message = "Synthetic explicit engine outcome.",
  locator = null,
  locatorType = "none",
  resolution = "unresolved",
  resolvedTargetId = null,
  documentHash = null,
  colorScheme = "light",
  standardsReferences = [],
  sourceEvidenceRef = `report.json#/results/0/${engine}`
}) {
  return {
    outcome,
    url: SYNTHETIC_FORM_URL,
    engine,
    engineVersion: SYNTHETIC_ENGINE_VERSIONS[engine] ?? "0.0.0-synthetic",
    ruleId,
    message,
    locator,
    locatorType,
    locatorField: locator ? (locatorType === "css" ? "selector" : "xpath") : null,
    specificLocator: false,
    resolution,
    resolutionMethod: resolution === "resolved" ? locatorType : "none",
    resolvedTargetId,
    resolutionConfidence: resolution === "resolved" ? "high" : "none",
    targetCandidates: resolution === "resolved" && resolvedTargetId ? [resolvedTargetId] : [],
    ambiguity: resolution === "resolved" ? null : "missing-locator",
    documentHash,
    documentSnapshotAvailable: true,
    browser: "chromium",
    viewport: { width: 1280, height: 800 },
    colorScheme,
    contextKey: `chromium|1280x800|${colorScheme}`,
    framePath: null,
    interactionState: null,
    standardsReferences,
    sourceEvidenceRef
  };
}

/**
 * @returns {{summary: object, observations: object, explicitOutcomes: object[], capture: object, maxAssertions: number}}
 */
export function makeSyntheticEarlInput() {
  const verifiedAxeMapping = mapping("verified", {
    actRuleIds: ["97a4e1", "m6b1q3"],
    verifiedActRuleIds: ["97a4e1", "m6b1q3"],
    versionAligned: false
  });
  const candidateAxeMapping = mapping("candidate", {
    actRuleIds: ["afw4f7"],
    candidateActRuleIds: ["afw4f7"]
  });
  const unmappedAxeMapping = mapping("unmapped");

  const observationRecords = [
    observation({
      id: "obs-axe-failure-button-name-light",
      ruleId: "button-name",
      message: "Button has no accessible name.",
      xpath: "/html[1]/body[1]/button[1]",
      resolvedTargetId: "dom:v1:synthetic-document-a:/html[1]/body[1]/button[1]",
      documentHash: "synthetic-document-a",
      mappingValue: verifiedAxeMapping
    }),
    observation({
      id: "obs-alfa-failure-same-target",
      engine: "alfa",
      ruleId: "https://alfa.siteimprove.com/rules/sia-r12",
      message: "The image does not have an accessible name.",
      xpath: "/html[1]/body[1]/button[1]",
      resolvedTargetId: "dom:v1:synthetic-document-a:/html[1]/body[1]/button[1]",
      documentHash: "synthetic-document-a"
    }),
    observation({
      id: "obs-axe-same-selector-target-one",
      ruleId: "link-name",
      message: "Link has no discernible text (first synthetic target).",
      xpath: "img",
      locatorType: "css",
      resolution: "resolved",
      resolvedTargetId: "dom:v1:synthetic-document-a:/html[1]/body[1]/img[1]",
      documentHash: "synthetic-document-a"
    }),
    observation({
      id: "obs-axe-same-selector-target-two",
      ruleId: "link-name",
      message: "Link has no discernible text (second synthetic target).",
      xpath: "img",
      locatorType: "css",
      resolution: "resolved",
      resolvedTargetId: "dom:v1:synthetic-document-b:/html[1]/body[1]/img[2]",
      documentHash: "synthetic-document-b"
    }),
    observation({
      id: "obs-axe-failure-button-name-dark",
      ruleId: "button-name",
      message: "Button has no accessible name in dark colour scheme.",
      xpath: "/html[1]/body[1]/button[1]",
      resolvedTargetId: "dom:v1:synthetic-document-a:/html[1]/body[1]/button[1]",
      documentHash: "synthetic-document-a",
      colorScheme: "dark"
    }),
    observation({
      id: "obs-axe-unresolved",
      ruleId: "link-name",
      message: "Synthetic target could not be resolved.",
      xpath: "/html[1]/body[1]/section[1]/a[1]",
      resolution: "unresolved",
      resolvedTargetId: null,
      documentHash: "synthetic-document-a"
    }),
    observation({
      id: "obs-axe-candidate-mapping",
      ruleId: "color-contrast",
      message: "Synthetic contrast candidate mapping observation.",
      resolvedTargetId: "dom:v1:synthetic-document-a:/html[1]/body[1]/p[1]",
      mappingValue: candidateAxeMapping
    }),
    observation({
      id: "obs-axe-unmapped",
      ruleId: "region",
      message: "Synthetic unmapped rule observation.",
      resolvedTargetId: "dom:v1:synthetic-document-a:/html[1]/body[1]/main[1]",
      mappingValue: unmappedAxeMapping
    }),
    observation({
      id: "obs-axe-advisory",
      ruleId: "aria-allowed-attr",
      outcome: "advisory",
      message: "Synthetic advisory observation that must not be coerced into pass/failure.",
      resolvedTargetId: "dom:v1:synthetic-document-a:/html[1]/body[1]/div[1]"
    })
  ];

  const explicitOutcomes = [
    explicit({
      outcome: "passed",
      engine: "axe",
      ruleId: "image-alt",
      message: "Image has an accessible name.",
      locator: "img",
      locatorType: "css",
      resolution: "resolved",
      resolvedTargetId: "dom:v1:synthetic-document-a:/html[1]/body[1]/img[1]",
      documentHash: "synthetic-document-a"
    }),
    explicit({
      outcome: "cantTell",
      engine: "axe",
      ruleId: "color-contrast",
      message: "Synthetic engine could not determine contrast.",
      locator: "p",
      locatorType: "css",
      resolution: "resolved",
      resolvedTargetId: "dom:v1:synthetic-document-a:/html[1]/body[1]/p[1]",
      documentHash: "synthetic-document-a"
    }),
    explicit({
      outcome: "inapplicable",
      engine: "axe",
      ruleId: "aria-allowed-attr",
      message: "Synthetic rule has no applicable subject.",
      documentHash: "synthetic-document-a"
    }),
    explicit({
      outcome: "untested",
      engine: "axe",
      ruleId: "heading-order",
      message: "Synthetic explicitly untested result (not emitted by the current axe adapter).",
      documentHash: "synthetic-document-a"
    }),
    explicit({
      outcome: "passed",
      engine: "alfa",
      ruleId: "https://alfa.siteimprove.com/rules/sia-r10",
      message: "Synthetic ALFA pass with XPath.",
      locator: "/html[1]/body[1]/main[1]",
      locatorType: "xpath",
      resolution: "resolved",
      resolvedTargetId: "dom:v1:synthetic-document-a:/html[1]/body[1]/main[1]",
      documentHash: "synthetic-document-a",
      standardsReferences: ["1.3.1"]
    }),
    explicit({
      outcome: "passed",
      engine: "sa11y",
      ruleId: "IMG_ALT",
      message: "Synthetic Sa11y good result.",
      locator: "/html[1]/body[1]/img[1]",
      locatorType: "xpath",
      resolution: "resolved",
      resolvedTargetId: "dom:v1:synthetic-document-a:/html[1]/body[1]/img[1]",
      documentHash: "synthetic-document-a"
    })
  ];

  const counts = {
    axe: { passed: 1, failed: 7, cantTell: 1, inapplicable: 1 },
    alfa: { passed: 1, failed: 1, cantTell: 0, inapplicable: 0 },
    accesslint: { passed: 3, failed: 0, cantTell: 0, inapplicable: 0 },
    sa11y: { passed: 1, failed: 0, cantTell: 0, inapplicable: 0, warnings: 2 }
  };

  const results = [{
    submittedUrl: SYNTHETIC_FORM_URL,
    finalUrl: SYNTHETIC_FORM_URL,
    redirected: false,
    statusCode: 200,
    ok: true,
    error: null,
    scanContext: SYNTHETIC_SCAN_CONTEXT,
    axe: { executed: true, counts: counts.axe, failures: [] },
    alfa: { executed: true, counts: counts.alfa, failures: [] },
    accesslint: { executed: true, counts: counts.accesslint, failures: [] },
    sa11y: { executed: true, counts: counts.sa11y, failures: [] }
  }];

  const engineExecution = Object.fromEntries(
    Object.keys(counts).map((engine) => [engine, { status: "executed", error: null, executedRuns: 1, failedRuns: 0 }])
  );

  const summary = {
    issueNumber: 9999,
    scanTitle: "SYNTHETIC EARL fixture — not a real scan",
    scannedAt: SYNTHETIC_SCAN_DATE,
    engines: ["axe", "alfa", "accesslint", "sa11y"],
    scanContext: SYNTHETIC_SCAN_CONTEXT,
    totalSubmitted: 1,
    acceptedCount: 1,
    scannedCount: 1,
    rejectedCount: 0,
    interrupted: false,
    skippedDueToTimeout: 0,
    skippedDueToPageCap: 0,
    skippedDueToErrAborted: 0,
    scanUrlCap: 500,
    engineVersions: SYNTHETIC_ENGINE_VERSIONS,
    engineExecution,
    results
  };

  const observationsArtifact = {
    schemaVersion: "a11y-observation/1",
    generatedAt: "2026-01-02T03:05:00.000Z",
    issueNumber: 9999,
    scanTitle: "SYNTHETIC EARL fixture — not a real scan",
    scan: {
      scannedAt: SYNTHETIC_SCAN_DATE,
      scanContext: SYNTHETIC_SCAN_CONTEXT,
      enginesRequested: summary.engines,
      engineExecution,
      engineVersions: SYNTHETIC_ENGINE_VERSIONS
    },
    documents: [
      {
        url: SYNTHETIC_FORM_URL,
        available: true,
        documentHash: "synthetic-document-a",
        nodes: 24
      },
      {
        url: SYNTHETIC_FORM_URL,
        available: true,
        documentHash: "synthetic-document-b",
        nodes: 24
      }
    ],
    counts: {
      rawFailures: 8,
      observations: 9,
      byEngine: { axe: 8, alfa: 1 }
    },
    reconciliation: {
      rawFailuresEqualObservations: true,
      groupingPreservesObservations: true,
      crossEngineEquivalentVerified: false
    },
    observations: observationRecords
  };

  return {
    summary,
    observations: observationsArtifact,
    explicitOutcomes,
    capture: { ...SYNTHETIC_CAPTURE },
    maxAssertions: 10000
  };
}

export const SYNTHETIC_FIXTURE_NOTES = Object.freeze([
  "Every URL uses example.invalid.",
  "This is not a real accessibility evaluation; its values are not evidence.",
  "The explicit untested record exercises exporter vocabulary only; no current adapter emits untested.",
  "The accesslint passed count is a synthetic counts-only aggregate and must create zero named pass assertions."
]);
