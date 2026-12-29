import test from "node:test";
import assert from "node:assert/strict";
import { EventEmitter } from "node:events";

import {
  startUserPreferenceScriptSourceCapture,
  startUserPreferenceStyleSourceCapture
} from "../../scanner/user-preference-response-source-capture.mjs";

function response(url, { resourceType = "stylesheet", headers = {}, text = "", fail = false } = {}) {
  return {
    url: () => url,
    request: () => ({ resourceType: () => resourceType }),
    headers: () => headers,
    text: async () => {
      if (fail) throw new Error("body unavailable");
      return text;
    }
  };
}

test("stylesheet capture ignores non-stylesheets, duplicates and post-finish events", async () => {
  const page = new EventEmitter();
  const capture = startUserPreferenceStyleSourceCapture(page);
  page.emit("response", response("https://example.invalid/style.css", {
    resourceType: "image",
    text: "@media (prefers-color-scheme: dark) {}"
  }));
  page.emit("response", response("https://example.invalid/a.css", { text: "@media (prefers-reduced-motion: reduce) {}" }));
  page.emit("response", response("https://example.invalid/a.css", { text: "duplicate" }));
  const result = await capture.finish();
  page.emit("response", response("https://example.invalid/late.css", { text: "late" }));

  assert.deepEqual(result.documents.map((entry) => entry.url), ["https://example.invalid/a.css"]);
  assert.equal(result.stats.capturedDocuments, 1);
  assert.equal(result.issues.length, 0);
  assert.deepEqual(result.documents, await capture.finish().then((next) => next.documents));
});

test("stylesheet capture enforces sheet, per-sheet and total byte limits", async () => {
  const sheetPage = new EventEmitter();
  const sheetCapture = startUserPreferenceStyleSourceCapture(sheetPage, {
    limits: { maxStyleSourceSheets: 1 }
  });
  sheetPage.emit("response", response("https://example.invalid/a.css", { text: "a" }));
  sheetPage.emit("response", response("https://example.invalid/b.css", { text: "b" }));
  const sheetResult = await sheetCapture.finish();
  assert.equal(sheetResult.documents.length, 1);
  assert.ok(sheetResult.issues.some((issue) => /maxStyleSourceSheets/.test(issue)));

  const sizePage = new EventEmitter();
  const sizeCapture = startUserPreferenceStyleSourceCapture(sizePage, {
    limits: { maxStyleSourceBytesPerSheet: 10, maxStyleSourceTotalBytes: 12 }
  });
  sizePage.emit("response", response("https://example.invalid/ok.css", { text: "12345" }));
  sizePage.emit("response", response("https://example.invalid/big.css", { text: "12345678901" }));
  sizePage.emit("response", response("https://example.invalid/total.css", { text: "12345678" }));
  const sizeResult = await sizeCapture.finish();
  assert.deepEqual(sizeResult.documents.map((entry) => entry.url), ["https://example.invalid/ok.css"]);
  assert.ok(sizeResult.issues.some((issue) => /maxStyleSourceBytesPerSheet/.test(issue)));
  assert.ok(sizeResult.issues.some((issue) => /maxStyleSourceTotalBytes/.test(issue)));
  assert.equal(sizeResult.stats.skippedDocuments, 2);
});

test("stylesheet capture reports a failed response body without rejecting the scan", async () => {
  const page = new EventEmitter();
  const capture = startUserPreferenceStyleSourceCapture(page);
  page.emit("response", response("https://example.invalid/broken.css", { fail: true }));
  const result = await capture.finish();
  assert.deepEqual(result.documents, []);
  assert.ok(result.issues.some((issue) => /body could not be captured/.test(issue)));
});

test("script capture ignores non-scripts, duplicates and post-finish events", async () => {
  const page = new EventEmitter();
  const capture = startUserPreferenceScriptSourceCapture(page);
  page.emit("response", response("https://example.invalid/logo.png", {
    resourceType: "image",
    text: 'window.matchMedia("(prefers-color-scheme: dark)")'
  }));
  page.emit("response", response("https://example.invalid/theme.js", {
    resourceType: "script",
    text: 'window.matchMedia("(prefers-reduced-motion: reduce)")'
  }));
  page.emit("response", response("https://example.invalid/theme.js", {
    resourceType: "script",
    text: "duplicate"
  }));
  const result = await capture.finish();
  page.emit("response", response("https://example.invalid/late.js", {
    resourceType: "script",
    text: 'window.matchMedia("(prefers-color-scheme: dark)")'
  }));

  assert.deepEqual(result.documents.map((entry) => entry.url), ["https://example.invalid/theme.js"]);
  assert.equal(result.stats.scriptResponsesSeen, 1);
  assert.equal(result.stats.capturedDocuments, 1);
  assert.equal(result.issues.length, 0);
  assert.deepEqual(result.documents, await capture.finish().then((next) => next.documents));
});

test("stylesheet and script capture keep their resource types separate", async () => {
  const page = new EventEmitter();
  const styleCapture = startUserPreferenceStyleSourceCapture(page);
  const scriptCapture = startUserPreferenceScriptSourceCapture(page);
  page.emit("response", response("https://example.invalid/theme.css", {
    resourceType: "stylesheet",
    text: "@media (prefers-color-scheme: dark) {}"
  }));
  page.emit("response", response("https://example.invalid/theme.js", {
    resourceType: "script",
    text: 'window.matchMedia("(prefers-color-scheme: dark)")'
  }));

  const [styleResult, scriptResult] = await Promise.all([styleCapture.finish(), scriptCapture.finish()]);
  assert.deepEqual(styleResult.documents.map((entry) => entry.url), ["https://example.invalid/theme.css"]);
  assert.deepEqual(scriptResult.documents.map((entry) => entry.url), ["https://example.invalid/theme.js"]);
});

test("script capture enforces response, per-script and total byte limits", async () => {
  const responsePage = new EventEmitter();
  const responseCapture = startUserPreferenceScriptSourceCapture(responsePage, {
    limits: { maxScriptSourceResponses: 1 }
  });
  responsePage.emit("response", response("https://example.invalid/a.js", {
    resourceType: "script",
    text: "a"
  }));
  responsePage.emit("response", response("https://example.invalid/b.js", {
    resourceType: "script",
    text: "b"
  }));
  const responseResult = await responseCapture.finish();
  assert.equal(responseResult.documents.length, 1);
  assert.ok(responseResult.issues.some((issue) => /maxScriptSourceResponses/.test(issue)));

  const sizePage = new EventEmitter();
  const sizeCapture = startUserPreferenceScriptSourceCapture(sizePage, {
    limits: { maxScriptSourceBytesPerScript: 10, maxScriptSourceTotalBytes: 12 }
  });
  sizePage.emit("response", response("https://example.invalid/ok.js", {
    resourceType: "script",
    text: "12345"
  }));
  sizePage.emit("response", response("https://example.invalid/big.js", {
    resourceType: "script",
    text: "12345678901"
  }));
  sizePage.emit("response", response("https://example.invalid/total.js", {
    resourceType: "script",
    text: "12345678"
  }));
  const sizeResult = await sizeCapture.finish();
  assert.deepEqual(sizeResult.documents.map((entry) => entry.url), ["https://example.invalid/ok.js"]);
  assert.ok(sizeResult.issues.some((issue) => /maxScriptSourceBytesPerScript/.test(issue)));
  assert.ok(sizeResult.issues.some((issue) => /maxScriptSourceTotalBytes/.test(issue)));
  assert.equal(sizeResult.stats.skippedDocuments, 2);
});

test("script capture reports a failed response body without rejecting the scan", async () => {
  const page = new EventEmitter();
  const capture = startUserPreferenceScriptSourceCapture(page);
  page.emit("response", response("https://example.invalid/broken.js", {
    resourceType: "script",
    fail: true
  }));
  const result = await capture.finish();
  assert.deepEqual(result.documents, []);
  assert.ok(result.issues.some((issue) => /body could not be captured/.test(issue)));
});
