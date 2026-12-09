import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import {
  PREFERENCE_STORAGE_KEY,
  THEME_VALUES,
  sanitizeTheme,
  sanitizeStoredPreferences,
  renderThemePreferenceHtml
} from "../../scanner/preferences.mjs";
import { generateReportsHtml } from "../../scanner/generate-reports-html.mjs";
import { generateTrendsHtml } from "../../scanner/generate-trends-html.mjs";

test("preference key is versioned and only theme values are accepted", () => {
  assert.equal(PREFERENCE_STORAGE_KEY, "open-scans-display.v1");
  assert.deepEqual([...THEME_VALUES], ["system", "light", "dark"]);

  assert.equal(sanitizeTheme("system"), "system");
  assert.equal(sanitizeTheme("light"), "light");
  assert.equal(sanitizeTheme("dark"), "dark");
  assert.equal(sanitizeTheme("sepia"), "system");
  assert.equal(sanitizeTheme(undefined), "system");
  assert.equal(sanitizeTheme(null), "system");
});

test("stored preferences are parsed and invalid data falls back to System", () => {
  assert.equal(sanitizeStoredPreferences('{"theme":"dark"}'), "dark");
  assert.equal(sanitizeStoredPreferences('{"theme":"light"}'), "light");
  assert.equal(sanitizeStoredPreferences('{"theme":"system"}'), "system");
  assert.equal(sanitizeStoredPreferences('{"theme":"sepia"}'), "system");
  assert.equal(sanitizeStoredPreferences('{"theme":"dark","extra":true}'), "dark");
  assert.equal(sanitizeStoredPreferences("dark"), "system", "legacy string values are ignored");
  assert.equal(sanitizeStoredPreferences("{not json"), "system");
  assert.equal(sanitizeStoredPreferences(""), "system");
  assert.equal(sanitizeStoredPreferences(null), "system");
});

test("the preference control is native and labelled", () => {
  const html = renderThemePreferenceHtml();
  assert.match(html, /<label for="theme-select">Theme<\/label>/);
  assert.match(html, /<select id="theme-select"/);
  assert.match(html, /<option value="system">System<\/option>/);
  assert.match(html, /<option value="light">Light<\/option>/);
  assert.match(html, /<option value="dark">Dark<\/option>/);
  assert.match(html, /id="theme-status"[^>]*role="status"/);
  assert.match(html, /id="theme-help"/);
  assert.doesNotMatch(html, /theme-toggle/);
});

test("generated site pages use the shared preference control", () => {
  const reports = generateReportsHtml([], null);
  assert.match(reports, /<script src="site-preferences\.js"><\/script>/);
  assert.match(reports, /id="theme-select"/);
  assert.match(reports, /color-scheme: light dark/);
  assert.doesNotMatch(reports, /id="theme-toggle"/);

  const trends = generateTrendsHtml([]);
  assert.match(trends, /<script src="site-preferences\.js"><\/script>/);
  assert.match(trends, /id="theme-select"/);
  assert.match(trends, /color-scheme: light dark/);
  assert.doesNotMatch(trends, /id="theme-toggle"/);
});

test("the client script never writes storage during boot and ignores legacy keys", () => {
  const script = readFileSync(new URL("../../site-preferences.js", import.meta.url), "utf8");
  assert.match(script, /open-scans-display\.v1/);
  assert.doesNotMatch(script, /open-scans-theme/);
  assert.doesNotMatch(script, /report-theme/);
  assert.match(script, /JSON\.parse/);
  assert.match(script, /removeAttribute\('data-theme'\)/);
  assert.match(script, /localStorage\.removeItem\(STORAGE_KEY\)/);
});
