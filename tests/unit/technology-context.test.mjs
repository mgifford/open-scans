import test from "node:test";
import assert from "node:assert/strict";

import {
  buildTechnologyContextMap,
  detectTechnologyContext,
  getTechnologyContextForPages
} from "../../scanner/technology-context.mjs";

const sharePointHtml = `<!doctype html><html><head>
<meta name="MicrosoftSharePointTeamServices" content="16.0.0.1036">
<link rel="stylesheet" href="/_layouts/15/1033/styles/Themable/corev15.css">
<script>var g_SPOffSwitches={};</script>
</head><body><div class="modal fade" role="dialog"></div></body></html>`;

test("SharePoint identity and version are separate observations", () => {
  const context = detectTechnologyContext({ html: sharePointHtml, url: "https://example.gov/page" });
  assert.equal(context.technology, "SharePoint");
  assert.equal(context.identityStatus, "detected");
  assert.equal(context.version, "16.0.0.1036");
  assert.equal(context.versionStatus, "detected");
  assert.equal(context.componentOwnership, "unknown");
  assert.ok(context.evidenceReferences.length >= 2);
  assert.equal(context.retrievalContext.frameworks[0].name, "sharepoint");
  assert.deepEqual(context.missingContext, ["component-source"]);
});

test("identity without a version remains unknown and useful", () => {
  const context = detectTechnologyContext({
    html: "<html><body><link href=\"/_layouts/15/core.css\"></body></html>",
    url: "https://example.gov/page"
  });
  assert.equal(context.technology, "SharePoint");
  assert.equal(context.identityStatus, "detected");
  assert.equal(context.version, null);
  assert.equal(context.versionStatus, "unknown");
  assert.ok(context.missingContext.includes("framework-version"));
  assert.equal(context.componentOwnershipStatus, "unknown");
});

test("Drupal indicators are detected without inventing a version", () => {
  const context = detectTechnologyContext({
    html: `<html><head><meta name="Generator" content="Drupal 11"></head><body data-drupal-selector="edit-form"></body></html>`
  });
  assert.equal(context.technology, "Drupal");
  assert.equal(context.version, "11");
  assert.equal(context.retrievalContext.frameworks[0].name, "drupal");
});

test("unknown evidence stays explicitly unknown", () => {
  const noHtml = detectTechnologyContext({});
  assert.equal(noHtml.identityStatus, "unknown");
  assert.equal(noHtml.technology, "unknown");
  assert.deepEqual(noHtml.missingContext, ["rendered-html", "component-source", "framework-version"]);

  const unknown = detectTechnologyContext({ html: "<html><body><main>No framework marker</main></body></html>" });
  assert.equal(unknown.identityStatus, "unknown");
  assert.equal(unknown.versionStatus, "unknown");
  assert.equal(unknown.componentOwnership, "unknown");
});

test("page maps use existing captured HTML and mixed contexts are not guessed", () => {
  const map = buildTechnologyContextMap({
    results: [{ finalUrl: "https://example.gov/a", axe: { renderedHtml: sharePointHtml } }],
    domSnapshots: { "https://example.gov/b": "<html><body><main>Plain page</main></body></html>" }
  });
  assert.equal(map.summary.pages, 2);
  assert.equal(map.summary.detected, 1);
  assert.equal(map.summary.unknown, 1);
  assert.equal(map.pages["https://example.gov/a"].technology, "SharePoint");
  assert.equal(map.pages["https://example.gov/b"].technology, "unknown");
  assert.equal(getTechnologyContextForPages(map.pages, ["https://example.gov/a/"]).technology, "SharePoint");
  const mixed = getTechnologyContextForPages(map.pages, ["https://example.gov/a", "https://example.gov/b"]);
  assert.equal(mixed.identityStatus, "unknown");
  assert.match(mixed.limitations[0], /different technology indicators/i);
});
