import test from "node:test";
import assert from "node:assert/strict";

import { browsersToInstall } from "../../scanner/browser-install.mjs";
import { extractRequestedBrowser } from "../../scanner/parse-issue.mjs";

const FORM_BODY = `### URLs

https://example.com

### Browser

*VALUE*
`;

function formBody(value) {
  return FORM_BODY.replace("*VALUE*", value);
}

test("extractRequestedBrowser reads the issue-form Browser section", () => {
  assert.equal(extractRequestedBrowser(formBody("Random browser (one per scan)")), "random");
  assert.equal(extractRequestedBrowser(formBody("Chromium")), "chromium");
  assert.equal(extractRequestedBrowser(formBody("Firefox")), "firefox");
  assert.equal(extractRequestedBrowser(formBody("WebKit (Safari-like)")), "webkit");
});

test("extractRequestedBrowser reads inline and title overrides", () => {
  assert.equal(extractRequestedBrowser("Browser: firefox\n\nhttps://example.com"), "firefox");
  assert.equal(extractRequestedBrowser("", "SCAN: example BROWSER: webkit"), "webkit");
  assert.equal(extractRequestedBrowser("", "SCAN: example"), null);
});

test("random browser requests install both non-Chromium browsers", () => {
  assert.deepEqual(browsersToInstall(formBody("Random browser (one per scan)")), ["firefox", "webkit"]);
  assert.deepEqual(browsersToInstall("Browser: random"), ["firefox", "webkit"]);
});

test("specific browser requests install only that browser", () => {
  assert.deepEqual(browsersToInstall(formBody("Firefox")), ["firefox"]);
  assert.deepEqual(browsersToInstall(formBody("WebKit (Safari-like)")), ["webkit"]);
});

test("Chromium and unspecified requests need no extra install", () => {
  assert.deepEqual(browsersToInstall(formBody("Chromium")), []);
  assert.deepEqual(browsersToInstall("https://example.com"), []);
});

test("the issue #401 body installs both browsers for its random scan", () => {
  const body = `### URLs

https://mgifford.github.io/record-a-goose-sighting/

### Accessibility engines

Default (axe + one random engine)

### Viewport

Default (1280×800 desktop)

### Color scheme

Auto-detect (run both if page supports dark mode)

### Browser

Random browser (one per scan)

### Report

Engines executed: axe, ALFA, Equal Access, AccessLint`;

  assert.deepEqual(browsersToInstall(body, "SUNDAY: ALL Complete audit - Report a Goose"), ["firefox", "webkit"]);
});
