import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";

import {
  asksForMoreContrast,
  cssRespondsToMoreContrast,
  describeContrastPreference,
  detectContrastPreference,
  measureTextBelowAaa,
  renderContrastPreferenceHtml,
  renderContrastPreferenceMarkdown,
  summarizeContrastPreference,
  watchContrastPreference
} from "../../scanner/contrast-preference.mjs";
import { resolvePlaywrightExecutable } from "../../scanner/playwright-executable.mjs";
import { escapeMarkdown } from "../../scanner/run-scan.mjs";

const escapeHtml = (value) => String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

test("only queries that match a request for more contrast count", () => {
  for (const query of ["(prefers-contrast: more)", "(prefers-contrast:more)", "(prefers-contrast)", "screen and (PREFERS-CONTRAST: MORE)"]) {
    assert.equal(asksForMoreContrast(query), true, query);
  }
  for (const query of ["(prefers-contrast: less)", "(prefers-contrast: custom)", "(prefers-contrast: no-preference)", "(forced-colors: active)", ""]) {
    assert.equal(asksForMoreContrast(query), false, query);
  }
  assert.equal(cssRespondsToMoreContrast("a{}@media screen and (prefers-contrast:more){a{color:#000}}"), true);
  assert.equal(cssRespondsToMoreContrast("/* @media (prefers-contrast: more) {} */ a{}"), false);
});

const axePass = (target, contrastRatio, expectedContrastRatio = "4.5:1", fgColor = "#666666") => ({
  target: [target],
  any: [{ id: "color-contrast", data: { contrastRatio, expectedContrastRatio, fgColor, bgColor: "#ffffff" } }]
});

test("text below AAA uses the large-text threshold and groups colour pairs", () => {
  const text = measureTextBelowAaa([{
    id: "color-contrast",
    nodes: [
      axePass(".a", 5.74), axePass(".b", 5.74),
      axePass("h1", 5.74, "3:1"),
      axePass("h2", 3.5, "3:1", "#888888"),
      axePass("p", 12, "4.5:1", "#222222"),
      { target: ["i"], any: [{ id: "color-contrast", data: null }] }
    ]
  }], "light");
  assert.equal(text.measured, 5);
  assert.equal(text.belowAaa, 3);
  assert.deepEqual(text.pairs.map(({ selector, elements, required }) => [selector, elements, required]), [[".a", 2, 7], ["h2", 1, 4.5]]);
});

const page = (status, belowAaa = 0, url = `https://example.com/${status}`) => ({
  finalUrl: url,
  axe: {
    contrastPreference: {
      status,
      text: [{
        mode: "light", measured: 10, belowAaa,
        pairs: belowAaa ? [{ mode: "light", foreground: "#666666", background: "#ffffff", ratio: 5.74, required: 7, elements: belowAaa, selector: "a[title=\"<b>|`\"]" }] : []
      }]
    }
  }
});

test("missing support is recommended, and never described as a failure", () => {
  const summary = summarizeContrastPreference([page("missing", 4), page("missing", 2, "https://example.com/b"), page("unknown"), { axe: null }]);
  assert.deepEqual(summary.pages, { supported: 0, missing: 2, review: 0, unknown: 1 });
  assert.equal(summary.notChecked, 1);
  assert.equal(summary.pairs[0].elements, 6);
  assert.equal(summary.pairs[0].pages, 2);
  const bothModes = page("missing", 3);
  const [light] = bothModes.axe.contrastPreference.text;
  bothModes.axe.contrastPreference.text.push({ ...light, mode: "dark", pairs: light.pairs.map((pair) => ({ ...pair, mode: "dark" })) });
  const [merged, ...others] = summarizeContrastPreference([bothModes]).pairs;
  assert.deepEqual([merged.modes, merged.elements, merged.pages, others.length], [["light", "dark"], 3, 1, 0]);
  const html = renderContrastPreferenceHtml(summary, escapeHtml);
  assert.match(html, /Recommendation: add support for <code>prefers-contrast: more<\/code>/);
  assert.match(html, /6 of 20 text elements/);
  assert.match(html, /not counted as a failure/);
  assert.ok(!html.includes("<b>"));
  const markdown = renderContrastPreferenceMarkdown(summary, escapeMarkdown);
  assert.match(markdown, /\| `a\[title="<b>\\\|'"\]` \|/);
});

test("the need is lower when text already reaches AAA, and unclear pages are not called missing", () => {
  assert.match(describeContrastPreference(summarizeContrastPreference([page("missing", 0)])).need, /the need is lower/);
  for (const status of ["unknown", "review"]) {
    const text = describeContrastPreference(summarizeContrastPreference([page(status)]));
    assert.equal(text.needsWork, false);
    assert.match(text.headline, /manual check/);
  }
  assert.match(describeContrastPreference(summarizeContrastPreference([page("supported")])).headline, /Every checked page/);
  assert.equal(describeContrastPreference(summarizeContrastPreference([])), null);
  assert.equal(renderContrastPreferenceHtml(undefined, escapeHtml), "");
});

test("detection in a browser", async (t) => {
  let browser;
  try {
    const { chromium } = await import("playwright");
    browser = await chromium.launch({ executablePath: resolvePlaywrightExecutable("chromium") });
  } catch {
    t.skip("Chromium is not available");
    return;
  }
  const more = "@media (prefers-contrast: more) { body { color: #000 } }";
  const css = {
    "/more.css": more,
    "/plain.css": "body { color: #333 }",
    "/import.css": "@import url(/more.css);"
  };
  const requests = [];
  const serve = (request, response) => {
    requests.push(request.url);
    if (css[request.url]) return response.writeHead(200, { "content-type": "text/css" }).end(css[request.url]);
    response.writeHead(request.url === "/gone.css" ? 404 : 200, { "content-type": "text/html" }).end("");
  };
  const other = createServer(serve);
  await new Promise((resolve) => other.listen(0, "127.0.0.1", resolve));
  const cdn = `http://127.0.0.1:${other.address().port}`;
  const link = (path) => `<link rel="stylesheet" href="${cdn}${path}">`;
  const cases = [
    ["nested rule", `<style>@supports (color: red) { @layer a { ${more} } }</style>`, "supported"],
    ["media attribute", `<style media="(prefers-contrast: more)">p{}</style>`, "supported"],
    ["shadow root", `<div><template shadowrootmode="open"><style>${more}</style></template></div>`, "supported"],
    ["other origin", link("/more.css"), "supported"],
    ["import inside another origin", link("/import.css"), "supported"],
    ["other origin without it", link("/plain.css"), "missing"],
    ["less only", "<style>@media (prefers-contrast: less) { p { color: #444 } }</style>", "missing"],
    ["script only", "<script>matchMedia('(prefers-contrast: more)')</script>", "review"]
  ];
  let body = "";
  const site = createServer((request, response) => response.writeHead(200, { "content-type": "text/html" }).end(body));
  await new Promise((resolve) => site.listen(0, "127.0.0.1", resolve));
  const url = `http://127.0.0.1:${site.address().port}/`;
  try {
    for (const [name, html, expected] of cases) {
      body = `<!doctype html><title>t</title>${html}<p>Text</p>`;
      const tab = await browser.newPage();
      const responses = await watchContrastPreference(tab);
      await tab.goto(url, { waitUntil: "load" });
      const before = requests.length;
      assert.equal((await detectContrastPreference(tab, responses)).status, expected, name);
      assert.equal(requests.length, before, `${name}: no extra request`);
      if (name === "other origin") {
        assert.equal((await detectContrastPreference(tab)).status, "unknown", "an unreadable stylesheet is not called missing");
      }
      await tab.close();
    }
  } finally {
    await browser.close();
    site.close();
    other.close();
  }
});
