import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { runAxeAudit } from "../../scanner/run-scan.mjs";
import {
  startUserPreferenceScriptSourceCapture,
  startUserPreferenceStyleSourceCapture
} from "../../scanner/user-preference-response-source-capture.mjs";
import {
  USER_PREFERENCE_PAGE_EVIDENCE,
  USER_PREFERENCE_PASSIVE_FILE,
  USER_PREFERENCE_PASSIVE_LIMITS,
  USER_PREFERENCE_PASSIVE_PREFERENCES,
  passivePreferencesInQuery,
  passiveSignalForDeclaration,
  passiveSignalsForDeclaration,
  buildFailedUserPreferenceEvidenceArtifact,
  buildUserPreferenceEvidenceArtifact,
  buildUserPreferenceEvidenceCollection,
  collectUserPreferenceEvidenceFromPage,
  partitionUserPreferenceEvidenceResults,
  validateUserPreferenceEvidenceCollection,
  writeUserPreferenceEvidenceCollection
} from "../../scanner/user-preference-passive.mjs";
import {
  USER_PREFERENCE_REGISTRY_DIGEST,
  validateUserPreferenceEvidence
} from "../../scanner/user-preference-evidence.mjs";

const FIXTURE_HTML = readFileSync(
  new URL("../../scanner/data/user-preference-passive-fixture.html", import.meta.url),
  "utf8"
);
const PASSIVE_SAMPLE = JSON.parse(
  readFileSync(new URL("../../docs/examples/user-preference-evidence/passive-sample.json", import.meta.url), "utf8")
);
const PASSIVE_MEASUREMENT = JSON.parse(
  readFileSync(new URL("../../docs/examples/user-preference-evidence/passive-measurement.json", import.meta.url), "utf8")
);

function coverage(overrides = {}) {
  return {
    sheetsListed: 1,
    sheetsRead: 1,
    rulesVisited: 4,
    declarationsExamined: 10,
    styleAttributesSeen: 0,
    cssomDeniedSheets: 0,
    ruleReadErrors: 0,
    limitsReached: [],
    timeBudgetReached: false,
    ...overrides
  };
}

function baseRaw(overrides = {}) {
  return {
    pageUrl: "https://example.invalid/page",
    mediaSignals: [],
    declarations: [],
    coverage: coverage(),
    ...overrides
  };
}

function build(raw, options = {}) {
  return buildUserPreferenceEvidenceArtifact(raw, {
    pageUrl: "https://example.invalid/page",
    browser: "chromium",
    browserVersion: "test-version",
    viewport: { width: 1280, height: 800 },
    requestedPreferenceProfile: "color-scheme:light",
    generatedAt: "2026-12-27T00:00:00.000Z",
    ...options
  });
}

function byPreference(artifact, id) {
  return artifact.inspections.find((entry) => entry.preferenceId === id);
}

async function startServer(handler) {
  const server = createServer(handler);
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  return {
    server,
    url: `http://127.0.0.1:${server.address().port}/`,
    close: () => new Promise((resolve) => server.close(resolve))
  };
}

async function launchChromium(t) {
  let chromium;
  try {
    ({ chromium } = await import("playwright"));
  } catch (error) {
    t.skip(`Skipping passive browser test: ${error.message}`);
    return null;
  }
  try {
    const browser = await chromium.launch({ headless: true });
    return { browser, chromium };
  } catch (error) {
    t.skip(`Skipping passive browser test: ${error.message}`);
    return null;
  }
}

test("media feature recognition is boundary-aware and case-insensitive", () => {
  assert.deepEqual(passivePreferencesInQuery("( PREFERS-COLOR-SCHEME : DARK )"), ["colorScheme"]);
  assert.deepEqual(passivePreferencesInQuery("(prefers-contrast: no-preference)"), ["contrast"]);
  assert.deepEqual(passivePreferencesInQuery("(prefers-reduced-motion: reduce)"), ["reducedMotion"]);
  assert.deepEqual(passivePreferencesInQuery("(forced-colors: active)"), ["forcedColors"]);
  assert.deepEqual(
    passivePreferencesInQuery("(prefers-reduced-transparency: reduce)"),
    ["reducedTransparency"]
  );
  assert.deepEqual(passivePreferencesInQuery("(prefers-reduced-data: reduce)"), ["reducedData"]);
  assert.deepEqual(passivePreferencesInQuery("(monochrome: 1)"), ["monochrome"]);
  assert.deepEqual(
    passivePreferencesInQuery("(prefers-color-scheme: dark) and (prefers-contrast: more)"),
    ["colorScheme", "contrast"]
  );
  assert.deepEqual(passivePreferencesInQuery("not-prefers-color-scheme"), []);
  assert.deepEqual(passivePreferencesInQuery("--prefers-reduced-motion"), []);
  assert.deepEqual(passivePreferencesInQuery("prefers-color-scheme-extra"), []);
  assert.deepEqual(passivePreferencesInQuery("prefers-contrastx"), []);
  assert.deepEqual(passivePreferencesInQuery(""), []);
  assert.deepEqual(
    USER_PREFERENCE_PASSIVE_PREFERENCES.map((entry) => entry.id),
    [
      "colorScheme",
      "forcedColors",
      "reducedMotion",
      "reducedTransparency",
      "reducedData",
      "monochrome",
      "contrast",
      "focus"
    ]
  );
});

test("declaration signals distinguish implementation, override candidate and a focus weak signal", () => {
  assert.deepEqual(passiveSignalForDeclaration("color-scheme", "light dark"), {
    preferenceId: "colorScheme",
    signalKind: "implementation",
    confidence: "observed"
  });
  assert.deepEqual(passiveSignalForDeclaration("forced-color-adjust", "none"), {
    preferenceId: "forcedColors",
    signalKind: "override-candidate",
    confidence: "candidate"
  });
  assert.equal(passiveSignalForDeclaration("forced-color-adjust", "auto"), null);
  assert.deepEqual(passiveSignalForDeclaration("outline-style", "none"), {
    preferenceId: "focus",
    signalKind: "weak-signal",
    confidence: "candidate"
  });
  assert.deepEqual(passiveSignalForDeclaration("outline", "0"), {
    preferenceId: "focus",
    signalKind: "weak-signal",
    confidence: "candidate"
  });
  assert.equal(passiveSignalForDeclaration("outline", "2px solid currentColor"), null);
  assert.equal(passiveSignalForDeclaration("outline-width", "2px"), null);
  assert.equal(passiveSignalForDeclaration("background", "dark"), null);

  assert.deepEqual(passiveSignalsForDeclaration("color", "light-dark(#111, #eee)"), [
    { preferenceId: "colorScheme", signalKind: "implementation", confidence: "observed" }
  ]);
  assert.deepEqual(passiveSignalsForDeclaration("border-color", "CanvasText"), [
    { preferenceId: "forcedColors", signalKind: "implementation", confidence: "observed" }
  ]);
  assert.deepEqual(
    passiveSignalsForDeclaration("background", "light-dark(Canvas, CanvasText)"),
    [
      { preferenceId: "colorScheme", signalKind: "implementation", confidence: "observed" },
      { preferenceId: "forcedColors", signalKind: "implementation", confidence: "observed" }
    ]
  );
  assert.deepEqual(passiveSignalsForDeclaration("content", '"light-dark(Canvas, CanvasText)"'), []);
  assert.deepEqual(
    passiveSignalsForDeclaration("background-image", 'url("data:image/svg+xml,<svg fill=\\"Canvas\\"></svg>")'),
    []
  );
});

test("P1b media features and token declarations produce separate implementation observations", () => {
  const artifact = build(
    baseRaw({
      mediaSignals: [
        {
          text: "(prefers-reduced-transparency: reduce)",
          url: "https://example.invalid/page",
          selector: null,
          mechanism: "css-media",
          condition: "(prefers-reduced-transparency: reduce)"
        },
        {
          text: "(prefers-reduced-data: reduce)",
          url: "https://example.invalid/page",
          selector: null,
          mechanism: "css-media",
          condition: "(prefers-reduced-data: reduce)"
        },
        {
          text: "(monochrome: 1)",
          url: "https://example.invalid/page",
          selector: null,
          mechanism: "css-media",
          condition: "(monochrome: 1)"
        }
      ],
      declarations: [
        {
          property: "color",
          value: "light-dark(#111, #eee)",
          selector: ".info",
          url: "https://example.invalid/style.css",
          condition: null
        },
        {
          property: "border-color",
          value: "CanvasText",
          selector: ".info",
          url: "https://example.invalid/style.css",
          condition: null
        },
        {
          property: "content",
          value: '"light-dark(Canvas, CanvasText)"',
          selector: ".info",
          url: "https://example.invalid/style.css",
          condition: null
        }
      ]
    })
  );
  assert.deepEqual(validateUserPreferenceEvidence(artifact), { ok: true, errors: [] });
  assert.equal(byPreference(artifact, "reducedTransparency").outcome, "observed");
  assert.equal(byPreference(artifact, "reducedData").outcome, "observed");
  assert.equal(byPreference(artifact, "monochrome").outcome, "observed");
  assert.equal(byPreference(artifact, "colorScheme").outcome, "observed");
  assert.equal(byPreference(artifact, "forcedColors").outcome, "observed");
  assert.equal(artifact.observations.length, 5);
  assert.equal(
    artifact.observations.some((entry) => entry.value.includes("content:")),
    false,
    "lookalike text in a non-colour property is not evidence"
  );
});

test("the raw builder produces explicit coverage, candidate semantics and stable deduped observations", () => {
  const artifact = build(
    baseRaw({
      mediaSignals: [
        {
          text: "(PREFERS-COLOR-SCHEME: dark)",
          url: "https://example.invalid/page",
          selector: null,
          mechanism: "css-media",
          condition: "(PREFERS-COLOR-SCHEME: dark)"
        },
        {
          text: "(PREFERS-COLOR-SCHEME: dark)",
          url: "https://example.invalid/page",
          selector: null,
          mechanism: "css-media",
          condition: "(PREFERS-COLOR-SCHEME: dark)"
        },
        {
          text: "(prefers-contrast: no-preference)",
          url: "https://example.invalid/style.css",
          selector: null,
          mechanism: "css-media",
          condition: "(prefers-contrast: no-preference)"
        },
        {
          text: "(prefers-contrast: no-preference)",
          url: "https://example.invalid/page",
          selector: "source",
          mechanism: "html-attribute",
          condition: "(prefers-contrast: no-preference)"
        }
      ],
      declarations: [
        {
          property: "forced-color-adjust",
          value: "none",
          selector: ".swatch",
          url: "https://example.invalid/style.css",
          condition: "(forced-colors: active)"
        },
        {
          property: "outline",
          value: "none",
          selector: "button:focus",
          url: "https://example.invalid/style.css",
          condition: null
        },
        {
          property: "outline",
          value: "2px solid currentColor",
          selector: "button:focus-visible",
          url: "https://example.invalid/style.css",
          condition: null
        },
        {
          property: "color-scheme",
          value: "light dark",
          selector: ":root",
          url: "https://example.invalid/style.css",
          condition: null
        }
      ]
    })
  );

  assert.deepEqual(validateUserPreferenceEvidence(artifact), { ok: true, errors: [] });
  assert.equal(artifact.registryDigest, USER_PREFERENCE_REGISTRY_DIGEST);
  assert.equal(byPreference(artifact, "colorScheme").outcome, "observed");
  assert.equal(byPreference(artifact, "contrast").outcome, "observed");
  assert.equal(byPreference(artifact, "forcedColors").outcome, "observed");
  assert.equal(byPreference(artifact, "focus").outcome, "observed");
  assert.equal(byPreference(artifact, "reducedMotion").outcome, "not-observed");

  const colorObs = artifact.observations.filter((entry) => entry.preferenceId === "colorScheme");
  assert.equal(colorObs.filter((entry) => entry.mechanism === "css-media").length, 1, "exact duplicate signal deduped");
  assert.equal(colorObs.filter((entry) => entry.mechanism === "css-declaration").length, 1);
  assert.equal(artifact.observations.filter((entry) => entry.preferenceId === "contrast").length, 2, "two provenances retained");
  const override = artifact.observations.find((entry) => entry.signalKind === "override-candidate");
  assert.ok(override);
  assert.equal(override.confidence, "candidate");
  assert.equal(override.preferenceId, "forcedColors");
  assert.equal(artifact.observations.some((entry) => "verdict" in entry || "outcome" in entry), false);
});

test("partial CSSOM and caps stay partial rather than becoming absence", () => {
  const partial = build(baseRaw({ coverage: coverage({ cssomDeniedSheets: 1 }) }));
  assert.equal(partial.inspections.every((entry) => entry.outcome === "partial"), true);
  assert.equal(partial.inspections.every((entry) => /CSSOM/.test(entry.reason)), true);
  assert.equal(partial.observations.length, 0);

  const capped = build(
    baseRaw({
      mediaSignals: [
        "(prefers-color-scheme: dark)",
        "(prefers-color-scheme: no-preference)",
        "(prefers-reduced-motion: reduce)"
      ].map((text, index) => ({
        text,
        url: `https://example.invalid/${index}.css`,
        selector: null,
        mechanism: "css-media",
        condition: text
      }))
    }),
    { limits: { ...USER_PREFERENCE_PASSIVE_LIMITS, maxObservationsPerPreference: 1 } }
  );
  assert.equal(byPreference(capped, "colorScheme").outcome, "partial");
  assert.equal(capped.observations.filter((entry) => entry.preferenceId === "colorScheme").length, 1);
  assert.match(byPreference(capped, "reducedMotion").reason, /observation cap|Collection caps/);

  const malformed = build({ pageUrl: "https://example.invalid/page" });
  assert.equal(malformed.inspections.every((entry) => entry.outcome === "partial"), true);
  assert.match(malformed.inspections[0].reason, /No valid passive capture coverage/);
});

test("delivered script source tokens become candidate observations without execution claims", () => {
  const artifact = build(
    baseRaw({
      scriptSourceDocuments: [
        {
          url: "https://example.invalid/theme.js?token=fixture",
          text: [
            "// window.matchMedia('(prefers-reduced-motion: reduce)')",
            'window.matchMedia("(prefers-color-scheme: dark)");',
            "if (navigator.connection) { void navigator.connection.saveData; }"
          ].join("\n")
        }
      ]
    })
  );

  assert.deepEqual(validateUserPreferenceEvidence(artifact), { ok: true, errors: [] });
  const observations = artifact.observations.filter((entry) => entry.mechanism === "script-token");
  assert.equal(observations.length, 2);
  assert.ok(observations.some((entry) =>
    entry.preferenceId === "colorScheme"
    && entry.signalKind === "implementation"
    && entry.confidence === "candidate"
    && entry.source.url === "https://example.invalid/theme.js"
    && entry.source.origin === "https://example.invalid"
    && entry.source.sameOrigin === true
    && /JavaScript source at offset \d+ \(matchMedia\)/.test(entry.value)
  ));
  assert.ok(observations.some((entry) =>
    entry.preferenceId === "reducedData"
    && entry.value.includes("navigator.connection.saveData")
  ));
  assert.ok(observations.every((entry) =>
    entry.limitations.some((limitation) => /execution, listener registration and runtime effect/.test(limitation))
  ));
  assert.equal(observations.some((entry) => entry.value.includes("prefers-reduced-motion")), false);
  assert.deepEqual(artifact.redaction, { applied: true, removed: ["query"] });
});

test("preference API and direct matchMedia listener tokens stay candidate evidence", () => {
  const artifact = build(
    baseRaw({
      scriptSourceDocuments: [
        {
          url: "https://example.invalid/preferences.js",
          text: [
            'navigator.preferences.colorScheme.requestOverride("dark");',
            'window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", () => {});'
          ].join("\n")
        }
      ]
    })
  );

  assert.deepEqual(validateUserPreferenceEvidence(artifact), { ok: true, errors: [] });
  const observations = artifact.observations.filter((entry) => entry.mechanism === "script-token");
  assert.equal(observations.length, 4);
  const api = observations.find((entry) =>
    entry.preferenceId === "colorScheme"
    && entry.signalKind === "implementation"
    && entry.value.includes("navigator.preferences.colorScheme")
  );
  assert.ok(api);
  assert.ok(api.limitations.some((limitation) => /User Preferences API is experimental/.test(limitation)));
  const override = observations.find((entry) => entry.signalKind === "override-candidate");
  assert.ok(override);
  assert.equal(override.preferenceId, "colorScheme");
  assert.equal(override.confidence, "candidate");
  assert.match(override.value, /\(navigator\.preferences\.colorScheme\.requestOverride\)/);
  const listener = observations.find((entry) =>
    entry.preferenceId === "reducedMotion" && entry.value.includes("(matchMedia-listener)")
  );
  assert.ok(listener);
  assert.equal(listener.signalKind, "implementation");
  assert.equal(listener.confidence, "candidate");
  assert.ok(listener.limitations.some((limitation) => /directly chained listener token/.test(limitation)));
});

test("theme-attribute script tokens are candidate color-scheme evidence", () => {
  const artifact = build(
    baseRaw({
      scriptSourceDocuments: [
        {
          url: "https://example.invalid/theme.js",
          text: [
            'document.documentElement.dataset.theme = "dark";',
            'document.documentElement.setAttribute("data-theme", "light");'
          ].join("\n")
        }
      ]
    })
  );

  assert.deepEqual(validateUserPreferenceEvidence(artifact), { ok: true, errors: [] });
  const observations = artifact.observations.filter((entry) => entry.mechanism === "script-token");
  assert.equal(observations.length, 2);
  assert.ok(observations.every((entry) =>
    entry.preferenceId === "colorScheme"
    && entry.signalKind === "implementation"
    && entry.confidence === "candidate"
    && entry.limitations.some((limitation) => /theme-state attribute token is a candidate site mechanism/.test(limitation))
  ));
  assert.ok(observations.some((entry) => entry.value.includes("(dataset.theme)")));
  assert.ok(observations.some((entry) => entry.value.includes("(data-theme)")));
});

test("preference-associated storage key tokens remain candidate evidence", () => {
  const artifact = build(
    baseRaw({
      scriptSourceDocuments: [
        {
          url: "https://example.invalid/preferences.js",
          text: [
            'localStorage.getItem("theme");',
            'sessionStorage.getItem("consent");'
          ].join("\n")
        }
      ]
    })
  );

  assert.deepEqual(validateUserPreferenceEvidence(artifact), { ok: true, errors: [] });
  const observations = artifact.observations.filter((entry) => entry.mechanism === "script-token");
  assert.equal(observations.length, 1);
  assert.equal(observations[0].preferenceId, "colorScheme");
  assert.equal(observations[0].signalKind, "implementation");
  assert.equal(observations[0].confidence, "candidate");
  assert.match(observations[0].value, /localStorage\.getItem/);
  assert.match(observations[0].value, /getItem\("theme"\)/);
  assert.ok(observations[0].limitations.some((limitation) =>
    /English-first key-name heuristic/.test(limitation)
  ));
});

test("motion API tokens are weak reduced-motion evidence only beside a query", () => {
  const artifact = build(
    baseRaw({
      scriptSourceDocuments: [
        {
          url: "https://example.invalid/motion.js",
          text: [
            'window.matchMedia("(prefers-reduced-motion: reduce)");',
            "requestAnimationFrame(render);"
          ].join("\n")
        }
      ]
    })
  );

  assert.deepEqual(validateUserPreferenceEvidence(artifact), { ok: true, errors: [] });
  const weak = artifact.observations.find((entry) =>
    entry.preferenceId === "reducedMotion"
    && entry.signalKind === "weak-signal"
    && entry.value.includes("requestAnimationFrame")
  );
  assert.ok(weak);
  assert.equal(weak.confidence, "candidate");
  assert.ok(weak.limitations.some((limitation) =>
    /Animation API usage is only a weak candidate/.test(limitation)
  ));
});

test("inline script source tokens keep the top-level page URL and selector provenance", () => {
  const artifact = build(
    baseRaw({
      inlineScripts: [
        {
          text: 'window.matchMedia("(prefers-reduced-motion: reduce)")',
          selector: "html > head > script:nth-of-type(1)"
        }
      ]
    })
  );

  assert.deepEqual(validateUserPreferenceEvidence(artifact), { ok: true, errors: [] });
  const observation = artifact.observations.find((entry) => entry.mechanism === "script-token");
  assert.ok(observation);
  assert.equal(observation.preferenceId, "reducedMotion");
  assert.equal(observation.signalKind, "implementation");
  assert.equal(observation.confidence, "candidate");
  assert.equal(observation.source.url, "https://example.invalid/page");
  assert.equal(observation.source.selector, "html > head > script:nth-of-type(1)");
  assert.match(observation.value, /^Inline JavaScript source at offset \d+ \(matchMedia\)/);
  assert.match(observation.source.condition, /^Inline JavaScript source at offset \d+$/);
  assert.ok(observation.limitations.some((limitation) =>
    /static inline JavaScript source token from the top-level document/.test(limitation)
  ));
});

test("a malformed captured script document makes coverage partial instead of claiming absence", () => {
  const artifact = build(
    baseRaw({
      scriptSourceDocuments: [
        { url: "https://example.invalid/broken.js", text: 'window.matchMedia("unterminated' }
      ]
    })
  );
  assert.equal(artifact.inspections.every((entry) => entry.outcome === "partial"), true);
  assert.match(artifact.inspections[0].reason, /captured script source document could not be recognized/);
  assert.equal(artifact.observations.length, 0);
});

test("a malformed inline script document makes coverage partial instead of claiming absence", () => {
  const artifact = build(
    baseRaw({
      inlineScripts: [
        { text: 'window.matchMedia("unterminated', selector: "html > body > script:nth-of-type(1)" }
      ]
    })
  );
  assert.equal(artifact.inspections.every((entry) => entry.outcome === "partial"), true);
  assert.match(artifact.inspections[0].reason, /captured inline script source document could not be recognized/);
  assert.equal(artifact.observations.length, 0);
});

test("failed capture is a validated error document with explicit coverage outcomes", () => {
  const failed = buildFailedUserPreferenceEvidenceArtifact(new Error("evaluate failed"), {
    pageUrl: "https://example.invalid/page",
    browser: "chromium",
    browserVersion: "test-version",
    viewport: { width: 1280, height: 800 },
    generatedAt: "2026-12-27T00:00:00.000Z"
  });
  assert.deepEqual(validateUserPreferenceEvidence(failed), { ok: true, errors: [] });
  assert.equal(failed.inspections.every((entry) => entry.outcome === "error"), true);
  assert.equal(failed.observations.length, 0);
});

test("collection wraps page documents, records missing pages honestly and writes atomically enough for tests", () => {
  const pageEvidence = build(
    baseRaw({
      mediaSignals: [
        {
          text: "(prefers-color-scheme: dark)",
          url: "https://example.invalid/page?token=fixture",
          selector: null,
          mechanism: "css-media",
          condition: "(prefers-color-scheme: dark)"
        }
      ]
    })
  );
  assert.equal(pageEvidence.observations[0].source.url, "https://example.invalid/page");
  assert.deepEqual(pageEvidence.redaction, { applied: true, removed: ["query"] });

  const collection = buildUserPreferenceEvidenceCollection({
    pages: [pageEvidence],
    notCollected: [
      { url: "https://example.invalid/cached?token=fixture", reason: "Page was reused from a checkpoint." }
    ],
    generatedAt: "2026-12-27T00:00:00.000Z",
    scan: {
      issueNumber: 1,
      issueUrl: "https://github.com/example/repo/issues/1",
      scanTitle: "Fixture scan",
      scannedAt: "2026-12-27T00:00:00.000Z",
      browser: "chromium",
      viewport: { width: 1280, height: 800 },
      colorScheme: "both",
      extra: "must not leak"
    }
  });
  assert.deepEqual(validateUserPreferenceEvidenceCollection(collection), { ok: true, errors: [] });
  assert.equal(collection.summary.pagesRequested, 2);
  assert.equal(collection.summary.pagesWithEvidence, 1);
  assert.equal(collection.summary.pagesNotCollected, 1);
  assert.equal(collection.summary.inspections, pageEvidence.inspections.length);
  assert.equal(collection.summary.observations, pageEvidence.observations.length);
  assert.equal(collection.notCollected[0].url, "https://example.invalid/cached");
  assert.equal("extra" in collection.scan, false);

  const directory = mkdtempSync(join(tmpdir(), "open-scans-user-preferences-"));
  try {
    const written = writeUserPreferenceEvidenceCollection(directory, collection);
    assert.equal(written.path, join(directory, USER_PREFERENCE_PASSIVE_FILE));
    assert.ok(written.bytes > 0);
    assert.deepEqual(JSON.parse(readFileSync(written.path, "utf8")), collection);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }

  const invalid = structuredClone(collection);
  invalid.pages[0].inspections = [];
  assert.equal(validateUserPreferenceEvidenceCollection(invalid).ok, false);
});

test("results without the hidden page channel are explicitly not collected", () => {
  const pageEvidence = build(baseRaw());
  const partition = partitionUserPreferenceEvidenceResults([
    { finalUrl: "https://example.invalid/page", axe: { [USER_PREFERENCE_PAGE_EVIDENCE]: pageEvidence } },
    {
      finalUrl: "https://example.invalid/skipped",
      error: "Initial fetch failed at https://example.invalid/page?token=fixture"
    },
    {
      finalUrl: "https://example.invalid/cached?token=fixture",
      axe: { error: "Skipped (not requested)" }
    }
  ]);
  assert.equal(partition.pages.length, 1);
  assert.equal(partition.pages[0], pageEvidence);
  assert.equal(partition.notCollected.length, 2);
  assert.match(partition.notCollected[0].reason, /Initial fetch failed/);
  assert.doesNotMatch(partition.notCollected[0].reason, /token=fixture/);
  assert.match(partition.notCollected[0].reason, /\[url\]/);
  assert.equal(partition.notCollected[1].url, "https://example.invalid/cached");
  assert.match(partition.notCollected[1].reason, /Skipped/);
});

test("Playwright passive capture uses the existing page and fetches nothing", async (t) => {
  const launched = await launchChromium(t);
  if (!launched) return;
  const { browser } = launched;
  let requests = 0;
  const site = await startServer((request, response) => {
    requests += 1;
    response.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    response.end(FIXTURE_HTML);
  });
  let context;
  try {
    context = await browser.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: "light" });
    const page = await context.newPage();
    await page.goto(site.url, { waitUntil: "load" });
    const requestsBefore = requests;
    const artifact = await collectUserPreferenceEvidenceFromPage(page, {
      pageUrl: site.url,
      browser: "chromium",
      browserVersion: browser.version(),
      viewport: { width: 1280, height: 800 },
      requestedPreferenceProfile: "color-scheme:light",
      generatedAt: "2026-12-27T00:00:00.000Z"
    });
    assert.equal(requests, requestsBefore, "passive capture adds no HTTP request");
    assert.deepEqual(validateUserPreferenceEvidence(artifact), { ok: true, errors: [] });
    assert.equal(byPreference(artifact, "colorScheme").outcome, "observed");
    assert.equal(byPreference(artifact, "forcedColors").outcome, "observed");
    assert.equal(byPreference(artifact, "reducedMotion").outcome, "not-observed");
    assert.ok(artifact.observations.some((entry) => entry.signalKind === "override-candidate"));
    assert.ok(artifact.observations.some((entry) => entry.signalKind === "weak-signal"));
  } finally {
    if (context) await context.close();
    await browser.close();
    await site.close();
  }
});

test("an inaccessible cross-origin stylesheet makes CSSOM coverage partial in a real browser", async (t) => {
  const launched = await launchChromium(t);
  if (!launched) return;
  const { browser } = launched;
  const stylesheet = await startServer((request, response) => {
    response.writeHead(200, { "content-type": "text/css; charset=utf-8" });
    response.end("@media (prefers-color-scheme: dark) { body { color: white; background: #111; } }");
  });
  const pageServer = await startServer((request, response) => {
    response.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    response.end(`<!doctype html><html lang="en"><head><title>cross-origin</title><link rel="stylesheet" href="${stylesheet.url}theme.css"></head><body><h1>Cross origin</h1></body></html>`);
  });
  let context;
  try {
    context = await browser.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: "light" });
    const page = await context.newPage();
    const capture = startUserPreferenceStyleSourceCapture(page);
    await page.goto(pageServer.url, { waitUntil: "load" });
    const captured = await capture.finish();
    const artifact = await collectUserPreferenceEvidenceFromPage(page, {
      pageUrl: pageServer.url,
      browser: "chromium",
      browserVersion: browser.version(),
      viewport: { width: 1280, height: 800 },
      requestedPreferenceProfile: "color-scheme:light",
      generatedAt: "2026-12-27T00:00:00.000Z",
      styleSourceDocuments: captured.documents,
      styleSourceIssues: captured.issues
    });
    assert.deepEqual(validateUserPreferenceEvidence(artifact), { ok: true, errors: [] });
    assert.equal(artifact.inspections.every((entry) => entry.outcome === "partial"), true);
    assert.ok(artifact.inspections.every((entry) => /CSSOM/.test(entry.reason)));
    const sourceObservation = artifact.observations.find((entry) => entry.mechanism === "css-source");
    assert.ok(sourceObservation);
    assert.equal(sourceObservation.preferenceId, "colorScheme");
    assert.equal(sourceObservation.signalKind, "implementation");
    assert.equal(sourceObservation.confidence, "candidate");
    assert.match(sourceObservation.source.url, /theme\.css$/);
  } finally {
    if (context) await context.close();
    await browser.close();
    await pageServer.close();
    await stylesheet.close();
  }
});

test("bounded delivered script responses provide candidate tokens in a real browser", async (t) => {
  const launched = await launchChromium(t);
  if (!launched) return;
  const { browser } = launched;
  let requests = 0;
  const site = await startServer((request, response) => {
    requests += 1;
    if (request.url === "/theme.js") {
      response.writeHead(200, { "content-type": "text/javascript; charset=utf-8" });
      response.end([
        "// window.matchMedia('(prefers-reduced-motion: reduce)')",
        'window.matchMedia("(prefers-color-scheme: dark)");',
        "if (navigator.connection) { void navigator.connection.saveData; }"
      ].join("\n"));
      return;
    }
    response.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    response.end("<!doctype html><html lang=\"en\"><head><title>script source</title><script src=\"/theme.js\"></script></head><body><h1>Script source</h1></body></html>");
  });
  let context;
  try {
    context = await browser.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: "light" });
    const page = await context.newPage();
    const capture = startUserPreferenceScriptSourceCapture(page);
    await page.goto(site.url, { waitUntil: "load" });
    const requestsAfterLoad = requests;
    const captured = await capture.finish();
    assert.equal(requests, requestsAfterLoad, "script capture adds no HTTP request");
    assert.equal(captured.documents.length, 1);
    assert.match(captured.documents[0].url, /theme\.js$/);
    assert.equal(captured.stats.capturedDocuments, 1);
    const artifact = await collectUserPreferenceEvidenceFromPage(page, {
      pageUrl: site.url,
      browser: "chromium",
      browserVersion: browser.version(),
      viewport: { width: 1280, height: 800 },
      requestedPreferenceProfile: "color-scheme:light",
      generatedAt: "2026-12-28T00:00:00.000Z",
      scriptSourceDocuments: captured.documents,
      scriptSourceIssues: captured.issues
    });
    assert.equal(requests, requestsAfterLoad, "passive collection adds no HTTP request");
    assert.deepEqual(validateUserPreferenceEvidence(artifact), { ok: true, errors: [] });
    const tokens = artifact.observations.filter((entry) => entry.mechanism === "script-token");
    assert.ok(tokens.some((entry) =>
      entry.preferenceId === "colorScheme"
      && entry.signalKind === "implementation"
      && entry.confidence === "candidate"
      && entry.source.url === `${site.url}theme.js`
    ));
    assert.ok(tokens.some((entry) =>
      entry.preferenceId === "reducedData"
      && entry.value.includes("navigator.connection.saveData")
    ));
    assert.equal(tokens.some((entry) => entry.value.includes("prefers-reduced-motion")), false);
  } finally {
    if (context) await context.close();
    await browser.close();
    await site.close();
  }
});

test("bounded inline JavaScript source is collected from the existing DOM", async (t) => {
  const launched = await launchChromium(t);
  if (!launched) return;
  const { browser } = launched;
  let requests = 0;
  const site = await startServer((request, response) => {
    requests += 1;
    if (request.url === "/empty.js") {
      response.writeHead(200, { "content-type": "text/javascript; charset=utf-8" });
      response.end("");
      return;
    }
    response.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    response.end(`<!doctype html><html lang="en"><head><title>inline scripts</title>
      <script>window.matchMedia("(prefers-reduced-motion: reduce)");</script>
      <script type="module">window.matchMedia("(monochrome: 1)");</script>
      <script type="application/json">{"example":"window.matchMedia(\\"(prefers-color-scheme: dark)\\")"}</script>
      <script type="text/x-template">window.matchMedia("(prefers-contrast: more)")</script>
      </head><body>
      <script src="/empty.js">window.matchMedia("(prefers-color-scheme: dark)")</script>
      <h1>Inline scripts</h1></body></html>`);
  });
  let context;
  try {
    context = await browser.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: "light" });
    const page = await context.newPage();
    await page.goto(site.url, { waitUntil: "load" });
    const requestsAfterLoad = requests;
    const artifact = await collectUserPreferenceEvidenceFromPage(page, {
      pageUrl: site.url,
      browser: "chromium",
      browserVersion: browser.version(),
      viewport: { width: 1280, height: 800 },
      requestedPreferenceProfile: "color-scheme:light",
      generatedAt: "2026-12-28T00:00:00.000Z"
    });
    assert.equal(requests, requestsAfterLoad, "inline script inspection adds no HTTP request");
    assert.deepEqual(validateUserPreferenceEvidence(artifact), { ok: true, errors: [] });
    const tokens = artifact.observations.filter((entry) => entry.mechanism === "script-token");
    assert.deepEqual(tokens.map((entry) => entry.preferenceId).sort(), ["monochrome", "reducedMotion"]);
    assert.ok(tokens.every((entry) =>
      entry.signalKind === "implementation"
      && entry.confidence === "candidate"
      && entry.source.url === site.url
      && /^Inline JavaScript source at offset /.test(entry.value)
      && /^html > head > script/.test(entry.source.selector)
    ));
  } finally {
    if (context) await context.close();
    await browser.close();
    await site.close();
  }
});

test("inline script coverage caps stay partial rather than becoming absence", async (t) => {
  const launched = await launchChromium(t);
  if (!launched) return;
  const { browser } = launched;
  const site = await startServer((request, response) => {
    response.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    response.end(`<!doctype html><html lang="en"><head><title>inline caps</title>
      <script>window.matchMedia("(prefers-reduced-motion: reduce)");</script>
      <script>window.matchMedia("(prefers-contrast: more)");</script>
      </head><body><h1>Inline caps</h1></body></html>`);
  });
  let context;
  try {
    context = await browser.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: "light" });
    const page = await context.newPage();
    await page.goto(site.url, { waitUntil: "load" });
    const artifact = await collectUserPreferenceEvidenceFromPage(page, {
      pageUrl: site.url,
      browser: "chromium",
      browserVersion: browser.version(),
      viewport: { width: 1280, height: 800 },
      requestedPreferenceProfile: "color-scheme:light",
      generatedAt: "2026-12-28T00:00:00.000Z",
      limits: { maxInlineScripts: 1 }
    });
    assert.deepEqual(validateUserPreferenceEvidence(artifact), { ok: true, errors: [] });
    assert.equal(artifact.inspections.every((entry) => entry.outcome === "partial"), true);
    assert.match(artifact.inspections[0].reason, /maxInlineScripts/);
    assert.equal(artifact.observations.filter((entry) => entry.mechanism === "script-token").length, 1);

    const characterLimited = await collectUserPreferenceEvidenceFromPage(page, {
      pageUrl: site.url,
      browser: "chromium",
      browserVersion: browser.version(),
      viewport: { width: 1280, height: 800 },
      requestedPreferenceProfile: "color-scheme:light",
      generatedAt: "2026-12-28T00:00:00.000Z",
      limits: { maxInlineScriptCharacters: 10 }
    });
    assert.equal(characterLimited.inspections.every((entry) => entry.outcome === "partial"), true);
    assert.match(characterLimited.inspections[0].reason, /maxInlineScriptCharacters/);
    assert.equal(characterLimited.observations.filter((entry) => entry.mechanism === "script-token").length, 0);

    const totalLimited = await collectUserPreferenceEvidenceFromPage(page, {
      pageUrl: site.url,
      browser: "chromium",
      browserVersion: browser.version(),
      viewport: { width: 1280, height: 800 },
      requestedPreferenceProfile: "color-scheme:light",
      generatedAt: "2026-12-28T00:00:00.000Z",
      limits: { maxInlineScriptTotalCharacters: 10 }
    });
    assert.equal(totalLimited.inspections.every((entry) => entry.outcome === "partial"), true);
    assert.match(totalLimited.inspections[0].reason, /maxInlineScriptTotalCharacters/);
    assert.equal(totalLimited.observations.filter((entry) => entry.mechanism === "script-token").length, 0);
  } finally {
    if (context) await context.close();
    await browser.close();
    await site.close();
  }
});

test("media attributes on stylesheet, style and source elements are collected with provenance", async (t) => {
  const launched = await launchChromium(t);
  if (!launched) return;
  const { browser } = launched;
  const pixel = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";
  const site = await startServer((request, response) => {
    if (request.url === "/theme.css") {
      response.writeHead(200, { "content-type": "text/css; charset=utf-8" });
      response.end("body { color: #222; }");
      return;
    }
    response.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    response.end(`<!doctype html><html lang="en"><head><title>media attributes</title>
      <link rel="stylesheet" href="/theme.css" media="(prefers-color-scheme: dark)">
      <style media="(prefers-contrast: more)">body { background: white; }</style>
      </head><body><h1>Media attributes</h1>
      <picture><source media="(prefers-reduced-motion: reduce)" srcset="${pixel}">
      <img alt="pixel" src="${pixel}"></picture></body></html>`);
  });
  let context;
  try {
    context = await browser.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: "light" });
    const page = await context.newPage();
    await page.goto(site.url, { waitUntil: "load" });
    const artifact = await collectUserPreferenceEvidenceFromPage(page, {
      pageUrl: site.url,
      browser: "chromium",
      browserVersion: browser.version(),
      viewport: { width: 1280, height: 800 },
      requestedPreferenceProfile: "color-scheme:light",
      generatedAt: "2026-12-27T00:00:00.000Z"
    });
    assert.deepEqual(validateUserPreferenceEvidence(artifact), { ok: true, errors: [] });
    const colorObservation = artifact.observations.find((entry) => entry.preferenceId === "colorScheme");
    assert.equal(colorObservation.mechanism, "css-media");
    assert.equal(colorObservation.value, "(prefers-color-scheme: dark)");
    assert.equal(artifact.observations.find((entry) => entry.preferenceId === "contrast").mechanism, "css-media");
    const motionObservation = artifact.observations.find((entry) => entry.preferenceId === "reducedMotion");
    assert.equal(motionObservation.mechanism, "html-attribute");
    assert.match(motionObservation.source.selector, /source/);
  } finally {
    if (context) await context.close();
    await browser.close();
    await site.close();
  }
});

test("runAxeAudit exposes passive evidence only when asked and keeps legacy media fields stable", async (t) => {
  const site = await startServer((request, response) => {
    if (request.url === "/prefs.js") {
      response.writeHead(200, { "content-type": "text/javascript; charset=utf-8" });
      response.end('window.matchMedia("(prefers-reduced-motion: reduce)");');
      return;
    }
    response.writeHead(200, {
      "content-type": "text/html; charset=utf-8",
      "Accept-CH": "Sec-CH-Prefers-Color-Scheme",
      "Vary": "Sec-CH-Prefers-Color-Scheme"
    });
    response.end(FIXTURE_HTML.replace("</body>", '<script src="/prefs.js"></script></body>'));
  });
  try {
    const scanContext = {
      viewport: { width: 1280, height: 800 },
      colorScheme: "light",
      browser: "chromium"
    };
    const off = await runAxeAudit(site.url, 0, scanContext, null, null, false, false);
    if (!off.executed) {
      t.skip("Chromium is not available for the runAxeAudit integration test");
      return;
    }
    assert.equal(off[USER_PREFERENCE_PAGE_EVIDENCE], undefined);

    const on = await runAxeAudit(site.url, 0, scanContext, null, null, false, true);
    assert.equal(on.executed, true);
    const evidence = on[USER_PREFERENCE_PAGE_EVIDENCE];
    assert.ok(evidence);
    assert.equal(evidence.context.browser, "chromium");
    assert.equal(evidence.context.requestedPreferenceProfile, "color-scheme:light");
    assert.equal(evidence.context.verifiedPreferenceProfile, null);
    assert.deepEqual(validateUserPreferenceEvidence(evidence), { ok: true, errors: [] });
    assert.ok(evidence.observations.some((entry) => entry.signalKind === "implementation"));
    assert.ok(evidence.observations.some((entry) => entry.signalKind === "override-candidate"));
    assert.ok(evidence.observations.some((entry) =>
      entry.mechanism === "http-response"
      && entry.signalKind === "metadata"
      && entry.preferenceId === "colorScheme"
    ));
    assert.ok(evidence.observations.some((entry) =>
      entry.mechanism === "script-token"
      && entry.signalKind === "implementation"
      && entry.confidence === "candidate"
      && entry.preferenceId === "reducedMotion"
    ));

    assert.deepEqual(on.mediaQuerySupport, off.mediaQuerySupport);
    assert.equal(on.darkModeScanned, off.darkModeScanned);
    assert.equal(on.requestedColorScheme, off.requestedColorScheme);
    assert.equal(JSON.stringify(on).includes("user-preference-evidence/1"), false, "symbol channel stays outside JSON");
  } finally {
    await site.close();
  }
});

test("the committed passive example and measurement satisfy the same collection contract", () => {
  assert.deepEqual(validateUserPreferenceEvidenceCollection(PASSIVE_SAMPLE), { ok: true, errors: [] });
  assert.equal(PASSIVE_SAMPLE.schemaVersion, "user-preference-evidence-collection/1");
  assert.equal(PASSIVE_SAMPLE.pages.length, 1);
  assert.equal(PASSIVE_SAMPLE.pages[0].synthetic, true);
  assert.equal(PASSIVE_SAMPLE.pages[0].context.url, "https://example.invalid/passive-fixture");
  assert.equal(PASSIVE_SAMPLE.collector.version, "1.12.0");
  assert.equal(PASSIVE_SAMPLE.summary.observations, 16);
  assert.equal(PASSIVE_SAMPLE.summary.inspectionsByOutcome.observed, 7);
  assert.equal(PASSIVE_SAMPLE.summary.inspectionsByOutcome["not-observed"], 1);
  assert.equal(PASSIVE_SAMPLE.pages[0].observations.some((entry) => entry.signalKind === "override-candidate"), true);
  assert.equal(PASSIVE_SAMPLE.pages[0].observations.some((entry) => entry.value.includes("light-dark(")), true);
  assert.equal(PASSIVE_SAMPLE.pages[0].observations.some((entry) =>
    entry.mechanism === "script-token"
    && entry.preferenceId === "colorScheme"
    && entry.source.selector.includes("script")
  ), true);

  assert.equal(PASSIVE_MEASUREMENT.measurementVersion, "user-preference-passive-measurement/1");
  assert.equal(PASSIVE_MEASUREMENT.networkRequestsDuringCapture, 0);
  assert.equal(PASSIVE_MEASUREMENT.artifact.pages, 1);
  assert.equal(PASSIVE_MEASUREMENT.artifact.inspections, 8);
  assert.equal(PASSIVE_MEASUREMENT.artifact.observations, 16);
  assert.equal(PASSIVE_MEASUREMENT.artifact.bytes, 23650);
  assert.ok(PASSIVE_MEASUREMENT.captureMs.median > 0);
});

test("visible preference-control labels become candidate observations with selectors", async (t) => {
  const launched = await launchChromium(t);
  if (!launched) return;
  const { browser } = launched;
  const site = await startServer((request, response) => {
    response.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    response.end(`<!doctype html><html lang="en"><head><title>controls</title>
      <meta name="color-scheme" content="light dark">
      </head><body>
      <label id="theme-label">Dark mode</label>
      <button id="theme-toggle" role="switch" aria-labelledby="theme-label">Toggle</button>
      <input id="motion-check" type="checkbox"><label for="motion-check">Reduce motion</label>
      <button id="lookalike">Dark chocolate recipe</button>
      <button id="plain">Continue</button>
    </body></html>`);
  });
  let context;
  try {
    context = await browser.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: "light" });
    const page = await context.newPage();
    await page.goto(site.url, { waitUntil: "load" });
    const artifact = await collectUserPreferenceEvidenceFromPage(page, {
      pageUrl: site.url,
      browser: "chromium",
      browserVersion: browser.version(),
      viewport: { width: 1280, height: 800 },
      requestedPreferenceProfile: "color-scheme:light",
      generatedAt: "2026-12-28T00:00:00.000Z"
    });
    assert.deepEqual(validateUserPreferenceEvidence(artifact), { ok: true, errors: [] });
    const candidates = artifact.observations.filter((entry) => entry.mechanism === "html-control");
    assert.ok(candidates.some((entry) => entry.preferenceId === "colorScheme"
      && entry.signalKind === "preference-control"
      && entry.confidence === "candidate"
      && entry.source.selector.includes("#theme-toggle")));
    assert.ok(candidates.some((entry) => entry.preferenceId === "reducedMotion"
      && entry.value.includes("Reduce motion")
      && entry.source.selector.includes("#motion-check")));
    const meta = artifact.observations.find((entry) => entry.mechanism === "html-attribute"
      && entry.preferenceId === "colorScheme");
    assert.ok(meta);
    assert.equal(meta.signalKind, "implementation");
    assert.match(meta.value, /meta color-scheme: light dark/);
    assert.equal(candidates.some((entry) => entry.value.includes("Dark chocolate")), false);
    assert.equal(candidates.some((entry) => entry.value.includes("Continue")), false);
  } finally {
    if (context) await context.close();
    await browser.close();
    await site.close();
  }
});
