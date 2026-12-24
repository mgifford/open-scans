/**
 * SYNTHETIC offline fixture for the opt-in technology observation artifact.
 *
 * Every URL uses example.invalid. This is not a real accessibility evaluation.
 * It deliberately includes:
 * - a Drupal page with a GOV.UK Frontend design-system layer (two layers)
 * - a page with React, Vue and GOV.UK Frontend in one document
 * - a versionless WordPress path marker
 * - a GOV.UK-looking class without the other required sign (ambiguous -> unknown)
 * - a blocked page with no HTML snapshot
 * - a framework page with an unrelated content finding
 * - an iframe-scoped and a shadow-root-scoped observation
 * - the same site/state observation repeated, plus a second site for one
 *   shared component candidate and a different component with the same rule
 */
import { buildDomIndex } from "../../../scanner/dom-index.mjs";
import { resolveTarget } from "../../../scanner/target-resolution.mjs";
import { isSpecificLocator } from "../../../scanner/observations.mjs";

export const SYNTHETIC_TECH_SCAN_DATE = "2026-02-03T04:05:06.000Z";
export const SYNTHETIC_TECH_SCAN_CONTEXT = Object.freeze({
  browser: "chromium",
  viewport: { width: 1280, height: 800 },
  colorScheme: "light"
});
export const SYNTHETIC_TECH_ENGINE_VERSIONS = Object.freeze({
  axe: "4.14.1",
  alfa: "0.84.2"
});

const PAGE_A = "https://site-a.example.invalid/article";
const PAGE_A_FRAME = "https://site-a.example.invalid/frame";
const PAGE_A_SHADOW = "https://site-a.example.invalid/shadow";
const PAGE_B = "https://site-b.example.invalid/home";
const PAGE_C = "https://site-c.example.invalid/post";
const PAGE_D = "https://site-d.example.invalid/lookalike";
const PAGE_E = "https://site-e.example.invalid/blocked";

const HTML_A = `<!doctype html><html lang="en"><head>
<meta name="Generator" content="Drupal 11">
<link rel="stylesheet" href="/sites/default/files/css/theme.css?cache=1">
<link rel="stylesheet" href="/themes/custom/acme/govuk-frontend-5.4.0.min.css">
</head><body>
<header data-drupal-selector="header"><nav class="govuk-header" data-module="govuk-header" data-drupal-selector="nav">Navigation</nav></header>
<main data-drupal-selector="main">
  <button class="govuk-button" data-module="govuk-button" data-drupal-selector="button">Continue</button>
  <p id="plain-copy">Plain content with an unrelated issue</p>
  <a class="not-present">This anchor is present but its class is only in another synthetic locator</a>
</main>
</body></html>`;

const HTML_A_FRAME = `<!doctype html><html><head>
<meta name="Generator" content="Drupal 11">
<link rel="stylesheet" href="/sites/default/files/css/theme.css">
</head><body data-drupal-selector="body"><iframe id="frame" src="https://frame.example.invalid/widget"></iframe></body></html>`;

const HTML_A_SHADOW = `<!doctype html><html><head>
<meta name="Generator" content="Drupal 11">
<link rel="stylesheet" href="/sites/default/files/css/theme.css">
</head><body data-drupal-selector="body"><button>Shadow host button</button></body></html>`;

const HTML_B = `<!doctype html><html><head>
<link rel="stylesheet" href="https://cdn.example.invalid/assets/govuk-frontend-5.4.0.min.css">
</head><body>
<button class="govuk-button" data-reactroot data-v-abc123>Continue</button>
</body></html>`;

const HTML_C = `<!doctype html><html><head>
<link rel="stylesheet" href="/wp-content/themes/custom/style.css?ver=2">
</head><body>
<button class="wp-block-button__link">Read more</button>
</body></html>`;

const HTML_D = `<!doctype html><html><body>
<button class="govuk-lookalike-button">Looks similar, has no separate sign</button>
</body></html>`;

const PAGES = [
  { url: PAGE_A, html: HTML_A },
  { url: PAGE_A_FRAME, html: HTML_A_FRAME },
  { url: PAGE_A_SHADOW, html: HTML_A_SHADOW },
  { url: PAGE_B, html: HTML_B },
  { url: PAGE_C, html: HTML_C },
  { url: PAGE_D, html: HTML_D },
  { url: PAGE_E, html: null }
];

function message(id) {
  return `Synthetic message for ${id}.`;
}

/**
 * @returns {{summary: object, observations: object, domSnapshots: Record<string,string>}}
 */
export function makeSyntheticTechnologyInput() {
  const indices = new Map(PAGES.map((page) => [page.url, page.html ? buildDomIndex(page.html, { url: page.url }) : null]));
  const pagesByUrl = new Map(PAGES.map((page, index) => [page.url, { ...page, index }]));
  const evidenceCounters = new Map();

  const observations = [];
  const addObservation = ({
    id,
    url,
    engine = "axe",
    ruleId,
    locator,
    locatorType = "css",
    messageText = message(id),
    framePath = null,
    htmlEvidence = null,
    colorScheme = "light",
    interactionState = null
  }) => {
    const page = pagesByUrl.get(url);
    const index = indices.get(url);
    const resolution = resolveTarget(index, { locator, locatorType });
    const counterKey = `${page.index}:${engine}`;
    const failureIndex = evidenceCounters.get(counterKey) ?? 0;
    evidenceCounters.set(counterKey, failureIndex + 1);

    observations.push({
      schemaVersion: "a11y-observation/1",
      observationId: id,
      engine: {
        name: engine,
        label: engine === "alfa" ? "ALFA" : engine,
        version: SYNTHETIC_TECH_ENGINE_VERSIONS[engine] ?? "0.0.0-synthetic",
        ruleId,
        originalRuleId: ruleId,
        originalOutcome: "failed",
        originalSeverity: "serious",
        originalMessage: messageText,
        documentationUrl: null,
        standardsReferences: ["4.1.2"],
        confidence: null,
        nativeClassification: "violation",
        engineConfiguration: null
      },
      outcome: "failed",
      nativeOutcome: "failed",
      normalizedOutcome: "reported-failure",
      normalizedClassification: "reported-failure",
      url,
      testContext: {
        browser: "chromium",
        viewport: { width: 1280, height: 800 },
        colorScheme,
        contextKey: `chromium|1280x800|${colorScheme}`
      },
      target: {
        nativeLocator: locator,
        nativeLocatorField: locatorType === "css" ? "selector" : "xpath",
        locatorType,
        specificLocator: isSpecificLocator(locatorType, locator),
        resolution: resolution.resolution,
        resolutionMethod: resolution.method,
        matchedElements: resolution.matchedElements,
        resolvedTargetId: resolution.resolvedTargetId,
        candidates: resolution.candidates,
        confidence: resolution.confidence,
        ambiguity: resolution.resolution === "resolved" ? null : "synthetic-unresolved-or-unsupported",
        framePath,
        note: resolution.note ?? null
      },
      document: {
        hash: index?.documentHash ?? null,
        available: Boolean(index?.available),
        source: "axe.renderedHtml",
        comparableAcrossEngines: "unverified"
      },
      htmlEvidence,
      message: messageText,
      actRuleIds: [],
      mapping: {
        source: "scanner/data/act-registry.json",
        status: "unmapped",
        verified: false,
        evidence: "unmapped",
        actRuleIds: [],
        verifiedActRuleIds: [],
        candidateActRuleIds: [],
        versionAligned: null,
        provenance: {
          status: "unmapped",
          actRuleIds: [],
          verifiedActRuleIds: [],
          candidateActRuleIds: [],
          versionAligned: null
        }
      },
      fingerprints: {
        legacy: `synthetic-legacy-${id}`,
        occurrence: {
          value: `synthetic-occurrence-${id}`,
          displayId: `A11Y-OCC-${id.slice(-8).toUpperCase()}`
        },
        pattern: {
          value: `synthetic-pattern-${id}`,
          displayId: `A11Y-PAT-${id.slice(-8).toUpperCase()}`
        }
      },
      firstSeenAt: null,
      lastSeenAt: null,
      interactionState,
      wcagSc: ["4.1.2"],
      severity: "serious",
      rawEvidenceRef: `report.json#/results/${page.index}/${engine}/failures/${failureIndex}`,
      executionStatus: "executed",
      fixtureId: null,
      relations: []
    });
  };

  // A: Drupal + GOV.UK Frontend; duplicate same-site/same-state observation.
  addObservation({
    id: "obs-a-govuk-button-one",
    url: PAGE_A,
    ruleId: "button-name",
    locator: "button.govuk-button",
    htmlEvidence: '<button class="govuk-button" data-module="govuk-button" data-drupal-selector="button">Continue</button>'
  });
  addObservation({
    id: "obs-a-govuk-button-repeat",
    url: PAGE_A,
    ruleId: "button-name",
    locator: "button.govuk-button",
    htmlEvidence: '<button class="govuk-button" data-module="govuk-button" data-drupal-selector="button">Continue</button>'
  });
  addObservation({
    id: "obs-a-plain-content-axe",
    url: PAGE_A,
    ruleId: "color-contrast",
    locator: "#plain-copy",
    htmlEvidence: '<p id="plain-copy">Plain content with an unrelated issue</p>'
  });
  addObservation({
    id: "obs-a-plain-content-alfa",
    url: PAGE_A,
    engine: "alfa",
    ruleId: "https://alfa.siteimprove.com/rules/sia-r66",
    locator: "#plain-copy",
    htmlEvidence: '<p id="plain-copy">Plain content with an unrelated issue</p>'
  });
  addObservation({
    id: "obs-a-unresolved",
    url: PAGE_A,
    ruleId: "link-name",
    locator: "a.does-not-exist",
    htmlEvidence: '<a class="not-present">Synthetic unresolved target</a>'
  });

  // A frame-scoped target on a page whose top-level exposure is Drupal.
  addObservation({
    id: "obs-a-frame",
    url: PAGE_A_FRAME,
    ruleId: "button-name",
    locator: "iframe",
    htmlEvidence: "<iframe id=\"frame\"></iframe>",
    framePath: ["iframe", "#inside-frame-button"]
  });

  // A shadow-root locator cannot be resolved from the static snapshot.
  addObservation({
    id: "obs-a-shadow",
    url: PAGE_A_SHADOW,
    ruleId: "button-name",
    locator: ">>> button",
    locatorType: "css",
    htmlEvidence: "<button>Shadow host button</button>"
  });

  // B: React, Vue and GOV.UK Frontend on one page.
  addObservation({
    id: "obs-b-shared-govuk-button",
    url: PAGE_B,
    ruleId: "button-name",
    locator: "button.govuk-button",
    htmlEvidence: '<button class="govuk-button" data-reactroot data-v-abc123>Continue</button>'
  });

  // C: WordPress host path without a version.
  addObservation({
    id: "obs-c-wordpress-block",
    url: PAGE_C,
    ruleId: "button-name",
    locator: "button.wp-block-button__link",
    htmlEvidence: '<button class="wp-block-button__link">Read more</button>'
  });

  // D: a similar-looking class with only one weak sign must stay unknown.
  addObservation({
    id: "obs-d-lookalike",
    url: PAGE_D,
    ruleId: "button-name",
    locator: "button.govuk-lookalike-button",
    htmlEvidence: '<button class="govuk-lookalike-button">Looks similar, has no separate sign</button>'
  });

  const results = PAGES.map((page) => {
    const index = indices.get(page.url);
    return {
      submittedUrl: page.url,
      finalUrl: page.url,
      redirected: false,
      statusCode: page.html ? 200 : 403,
      ok: Boolean(page.html),
      error: page.html ? null : "Synthetic blocked page: HTTP 403 challenge response with no usable HTML",
      scanContext: SYNTHETIC_TECH_SCAN_CONTEXT,
      axe: {
        executed: Boolean(page.html),
        error: page.html ? null : "Synthetic blocked page: no HTML snapshot",
        counts: { passed: 0, failed: 0, cantTell: 0, inapplicable: 0 },
        renderedHtml: page.html
      },
      alfa: {
        executed: false,
        error: page.html ? "Skipped by synthetic fixture" : "Synthetic blocked page",
        counts: { passed: 0, failed: 0, cantTell: 0, inapplicable: 0 }
      }
    };
  });

  const documents = PAGES.map((page) => {
    const index = indices.get(page.url);
    return {
      url: page.url,
      available: Boolean(index?.available),
      documentHash: index?.documentHash ?? null,
      nodes: index?.nodes?.length ?? 0
    };
  });

  const summary = {
    issueNumber: 9527,
    scanTitle: "SYNTHETIC technology observation fixture — not a real scan",
    scannedAt: SYNTHETIC_TECH_SCAN_DATE,
    engines: ["axe", "alfa"],
    scanContext: SYNTHETIC_TECH_SCAN_CONTEXT,
    totalSubmitted: PAGES.length,
    acceptedCount: PAGES.length,
    scannedCount: PAGES.length,
    rejectedCount: 0,
    engineVersions: SYNTHETIC_TECH_ENGINE_VERSIONS,
    engineExecution: {
      axe: { status: "executed", error: null, executedRuns: 6, failedRuns: 0 },
      alfa: { status: "executed", error: null, executedRuns: 6, failedRuns: 0 }
    },
    results
  };

  const observationsArtifact = {
    schemaVersion: "a11y-observation/1",
    generatedAt: "2026-02-03T04:06:06.000Z",
    issueNumber: 9527,
    scanTitle: summary.scanTitle,
    scan: {
      scannedAt: SYNTHETIC_TECH_SCAN_DATE,
      scanContext: SYNTHETIC_TECH_SCAN_CONTEXT,
      enginesRequested: summary.engines,
      engineExecution: summary.engineExecution,
      engineVersions: SYNTHETIC_TECH_ENGINE_VERSIONS
    },
    documents,
    counts: {
      rawFailures: observations.length,
      observations: observations.length
    },
    observations
  };

  return {
    summary,
    observations: observationsArtifact,
    domSnapshots: Object.fromEntries(PAGES.filter((page) => page.html).map((page) => [page.url, page.html]))
  };
}
