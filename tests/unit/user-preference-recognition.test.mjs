import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

import {
  USER_PREFERENCE_RECOGNITION_VERSION,
  recognizeUserPreferenceCssSource,
  recognizeUserPreferenceRecord
} from "../../scanner/user-preference-recognition.mjs";
import {
  createUserPreferencePageKey,
  buildUserPreferenceEvidenceArtifact
} from "../../scanner/user-preference-passive.mjs";
import { validateUserPreferenceEvidence } from "../../scanner/user-preference-evidence.mjs";
import {
  USER_PREFERENCE_BATCH_LIMITS,
  recognizeUserPreferenceBatchLine,
  runUserPreferenceRecognitionBatch
} from "../../scripts/recognize-user-preferences-batch.mjs";

const vectors = JSON.parse(
  readFileSync(new URL("../../scanner/data/user-preference-recognition-vectors.json", import.meta.url), "utf8")
);
const batchScript = fileURLToPath(
  new URL("../../scripts/recognize-user-preferences-batch.mjs", import.meta.url)
);

function coverage() {
  return {
    sheetsListed: 1,
    sheetsRead: 1,
    rulesVisited: 1,
    declarationsExamined: 1,
    styleAttributesSeen: 0,
    cssomDeniedSheets: 0,
    ruleReadErrors: 0,
    limitsReached: [],
    timeBudgetReached: false
  };
}

test("the recognition module is dependency-free and all golden vectors match", () => {
  const source = readFileSync(
    new URL("../../scanner/user-preference-recognition.mjs", import.meta.url),
    "utf8"
  );
  assert.doesNotMatch(source, /^\s*import\s/m, "the pure recognizer must not import files, Node APIs or Playwright");
  assert.equal(vectors.recognitionVersion, USER_PREFERENCE_RECOGNITION_VERSION);
  assert.ok(vectors.vectors.length >= 6);

  for (const vector of vectors.vectors) {
    const actual = recognizeUserPreferenceRecord(vector.input);
    assert.equal(actual.ok, vector.expected.ok, vector.id);
    assert.deepEqual(actual.errors, [], vector.id);
    assert.deepEqual(actual.matches, vector.expected.matches, vector.id);
  }
});

test("animation API tokens require a reduced-motion query in the same script", () => {
  const withoutQuery = recognizeUserPreferenceRecord({
    scriptSource: "requestAnimationFrame(render); document.body.getAnimations();"
  });
  assert.deepEqual(withoutQuery, { ok: true, errors: [], matches: [] });
});

test("recognition rejects malformed and oversized inputs instead of silently dropping them", () => {
  assert.equal(recognizeUserPreferenceRecord(null).ok, false);
  assert.equal(recognizeUserPreferenceRecord({ id: "not-allowed" }).ok, false);
  assert.equal(recognizeUserPreferenceRecord({ media: "not-an-array" }).ok, false);
  assert.equal(recognizeUserPreferenceRecord({ declarations: [null] }).ok, false);
  assert.equal(
    recognizeUserPreferenceRecord(
      { media: ["(prefers-color-scheme: dark)", "(prefers-contrast: more)"] },
      { limits: { maxMediaItems: 1 } }
    ).ok,
    false
  );
  assert.equal(
    recognizeUserPreferenceRecord(
      { declarations: [{ property: "color", value: "light-dark(#111, #eee)" }] },
      { limits: { maxDeclarations: 0 } }
    ).ok,
    false
  );
  assert.equal(recognizeUserPreferenceRecord({ cssSource: null }).ok, false);
  assert.equal(recognizeUserPreferenceRecord({ cssSource: "/* unterminated" }).ok, false);
  assert.equal(recognizeUserPreferenceRecord({ scriptSource: null }).ok, false);
  assert.equal(recognizeUserPreferenceRecord({ scriptSource: "/* unterminated" }).ok, false);
  assert.equal(recognizeUserPreferenceRecord({ controls: "not-an-array" }).ok, false);
  assert.equal(recognizeUserPreferenceRecord({ controls: [{ labels: [""] }] }).ok, false);
  assert.equal(
    recognizeUserPreferenceRecord(
      { cssSource: "@media (prefers-color-scheme: dark) {}" },
      { limits: { maxCssSourceLength: 10 } }
    ).ok,
    false
  );
  assert.equal(
    recognizeUserPreferenceRecord(
      { scriptSource: 'window.matchMedia("(prefers-color-scheme: dark)")' },
      { limits: { maxScriptSourceLength: 10 } }
    ).ok,
    false
  );
});

test("CSS source scanning ignores comments and quoted examples but keeps bounded local matches", () => {
  const css = [
    "/* @media (prefers-color-scheme: dark) { .fake { color-scheme: dark; } } */",
    ".quoted::before { content: \"@media (prefers-contrast: more)\"; }",
    "@media (prefers-reduced-motion: reduce) { .motion { animation: none; } }",
    ".root { color-scheme: light dark; forced-color-adjust: none; }"
  ].join("\n");
  const result = recognizeUserPreferenceCssSource(css);
  assert.equal(result.ok, true);
  assert.deepEqual(result.mediaQueries.map((entry) => entry.rule), ["@media"]);
  assert.equal(result.mediaQueries[0].query, "(prefers-reduced-motion: reduce)");
  assert.deepEqual(
    result.matches.map((entry) => [entry.preferenceId, entry.signalKind]),
    [
      ["reducedMotion", "implementation"],
      ["colorScheme", "implementation"],
      ["forcedColors", "override-candidate"]
    ]
  );
  assert.ok(result.matches.every((entry) => Number.isInteger(entry.sourceOffset)));

  const batch = recognizeUserPreferenceBatchLine(
    JSON.stringify({ id: "css-page", cssSource: "@media (prefers-color-scheme: dark) {}" }),
    1
  );
  assert.equal(batch.ok, true);
  assert.equal(batch.matches[0].input, "cssSource");
});

test("header recognition rejects malformed input and never echoes unrelated header values", () => {
  assert.equal(recognizeUserPreferenceRecord({ requestHeaders: [] }).ok, false);
  assert.equal(recognizeUserPreferenceRecord({ responseHeaders: { Vary: 42 } }).ok, false);
  assert.equal(
    recognizeUserPreferenceRecord(
      { requestHeaders: { "Sec-CH-Prefers-Color-Scheme": "dark" } },
      { limits: { maxHeaderEntries: 0 } }
    ).ok,
    false
  );
  const ignored = recognizeUserPreferenceRecord({
    requestHeaders: { Cookie: ["session=do-not-leak", "x".repeat(3000)] },
    responseHeaders: { "Set-Cookie": ["secret=value"], Vary: "*" }
  });
  assert.equal(ignored.ok, true);
  assert.deepEqual(ignored.matches, []);
  assert.equal(JSON.stringify(ignored).includes("do-not-leak"), false);
});

test("header observations preserve environment and negotiation metadata as separate evidence", () => {
  const artifact = buildUserPreferenceEvidenceArtifact(
    {
      pageUrl: "https://example.invalid/page",
      mediaSignals: [],
      declarations: [],
      requestHeaders: {
        "Sec-CH-Prefers-Color-Scheme": "dark",
        "Save-Data": "on",
        Cookie: "session=do-not-leak"
      },
      responseHeaders: {
        "Accept-CH": "Sec-CH-Prefers-Color-Scheme",
        "Vary": "Sec-CH-Prefers-Color-Scheme, Save-Data"
      },
      coverage: coverage()
    },
    {
      pageUrl: "https://example.invalid/page",
      browser: "chromium",
      browserVersion: "test",
      viewport: { width: 1280, height: 800 },
      generatedAt: "2026-12-28T00:00:00.000Z"
    }
  );
  assert.deepEqual(validateUserPreferenceEvidence(artifact), { ok: true, errors: [] });
  const request = artifact.observations.find((entry) => entry.mechanism === "http-request"
    && entry.preferenceId === "colorScheme");
  assert.equal(request.signalKind, "environment");
  assert.equal(request.confidence, "observed");
  assert.equal(request.value, "request header sec-ch-prefers-color-scheme");
  assert.equal(request.source.condition, "request header sec-ch-prefers-color-scheme");
  const metadata = artifact.observations.filter((entry) => entry.mechanism === "http-response"
    && entry.preferenceId === "colorScheme");
  assert.equal(metadata.length, 2);
  assert.ok(metadata.every((entry) => entry.signalKind === "metadata" && entry.confidence === "candidate"));
  assert.ok(artifact.observations.some((entry) => entry.preferenceId === "reducedData"
    && entry.mechanism === "http-request"));
  assert.equal(JSON.stringify(artifact).includes("do-not-leak"), false);
});

test("page keys preserve addressing queries as opaque identity while evidence URLs stay redacted", () => {
  const first = createUserPreferencePageKey(
    "https://Example.COM/path?key=SiteNotices_CookiesPolicy#section"
  );
  const sameWithoutFragment = createUserPreferencePageKey(
    "https://example.com/path?key=SiteNotices_CookiesPolicy#other"
  );
  const differentQuery = createUserPreferencePageKey(
    "https://example.com/path?key=OtherPage"
  );
  assert.match(first, /^open-scans-page\/1:[a-f0-9]{64}$/);
  assert.equal(first, sameWithoutFragment);
  assert.notEqual(first, differentQuery);
  assert.equal(first.includes("SiteNotices"), false);
  assert.equal(
    createUserPreferencePageKey("https://user:pass@example.com/path?key=SiteNotices_CookiesPolicy#section"),
    first
  );

  const artifact = buildUserPreferenceEvidenceArtifact(
    {
      pageUrl: "https://example.invalid/guide",
      mediaSignals: [
        {
          text: "(prefers-color-scheme: dark)",
          url: "https://cdn.example.net/theme.css",
          selector: null,
          mechanism: "css-media",
          condition: "(prefers-color-scheme: dark)"
        },
        {
          text: "(prefers-color-scheme: dark)",
          url: "https://example.invalid/guide?cache=fixture",
          selector: null,
          mechanism: "css-media",
          condition: "(prefers-color-scheme: dark)"
        }
      ],
      declarations: [],
      coverage: coverage()
    },
    {
      pageUrl: "https://example.invalid/guide",
      browser: "chromium",
      browserVersion: "test",
      viewport: { width: 1280, height: 800 },
      generatedAt: "2026-12-27T00:00:00.000Z"
    }
  );
  assert.deepEqual(validateUserPreferenceEvidence(artifact), { ok: true, errors: [] });
  assert.match(artifact.context.pageKey, /^open-scans-page\/1:/);
  const remote = artifact.observations.find((entry) => entry.source.url === "https://cdn.example.net/theme.css");
  const local = artifact.observations.find((entry) => entry.source.url === "https://example.invalid/guide");
  assert.ok(remote);
  assert.equal(remote.source.origin, "https://cdn.example.net");
  assert.equal(remote.source.sameOrigin, false);
  assert.ok(local);
  assert.equal(local.source.origin, "https://example.invalid");
  assert.equal(local.source.sameOrigin, true);
});

test("the JSONL line contract returns matches, keeps ids, and reports malformed lines", () => {
  const valid = recognizeUserPreferenceBatchLine(
    JSON.stringify({
      id: "page-1",
      media: ["(prefers-color-scheme: dark)"],
      declarations: [{ property: "forced-color-adjust", value: "none" }]
    }),
    1
  );
  assert.equal(valid.ok, true);
  assert.equal(valid.id, "page-1");
  assert.equal(valid.matches.length, 2);
  assert.equal(valid.matches[0].input, "media");
  assert.equal(valid.matches[1].signalKind, "override-candidate");

  const malformed = recognizeUserPreferenceBatchLine("{not json", 2);
  assert.equal(malformed.ok, false);
  assert.equal(malformed.id, null);
  assert.match(malformed.errors[0], /invalid JSON/);

  const missingId = recognizeUserPreferenceBatchLine(JSON.stringify({ media: [] }), 3);
  assert.equal(missingId.ok, false);
  assert.match(missingId.errors[0], /id must be/);

  const long = recognizeUserPreferenceBatchLine("x".repeat(USER_PREFERENCE_BATCH_LIMITS.maxLineBytes + 1), 4);
  assert.equal(long.ok, false);
  assert.match(long.errors[0], /exceeds/);
});

test("the CLI processes JSONL in order, keeps stdout clean and exits nonzero after bad records", () => {
  const lines = [
    JSON.stringify({ id: "ok-1", media: ["(prefers-reduced-data: reduce)"] }),
    "{not json",
    JSON.stringify({ id: 2, declarations: [{ property: "color-scheme", value: "dark" }] })
  ].join("\n") + "\n";
  const child = spawnSync(process.execPath, [batchScript], {
    input: lines,
    encoding: "utf8"
  });
  assert.equal(child.status, 1);
  assert.equal(child.stderr, "");
  const rows = child.stdout.trim().split("\n").map((line) => JSON.parse(line));
  assert.equal(rows.length, 3);
  assert.deepEqual(rows.map((row) => [row.line, row.id, row.ok]), [
    [1, "ok-1", true],
    [2, null, false],
    [3, 2, true]
  ]);
  assert.equal(rows[0].matches[0].preferenceId, "reducedData");
  assert.equal(rows[2].matches[0].preferenceId, "colorScheme");
});

test("the batch runner caps record counts without continuing to read unbounded input", async () => {
  const { Readable } = await import("node:stream");
  const input = Readable.from(
    Array.from({ length: USER_PREFERENCE_BATCH_LIMITS.maxRecords + 1 }, (_, index) =>
      `${JSON.stringify({ id: index + 1, media: [] })}\n`
    )
  );
  const writes = [];
  const output = { write(value) { writes.push(JSON.parse(value)); } };
  const outcome = await runUserPreferenceRecognitionBatch(input, output);
  assert.equal(outcome.processed, USER_PREFERENCE_BATCH_LIMITS.maxRecords + 1);
  assert.equal(outcome.hadError, true);
  assert.equal(writes.length, USER_PREFERENCE_BATCH_LIMITS.maxRecords + 1);
  assert.equal(writes.at(-1).ok, false);
  assert.match(writes.at(-1).errors[0], /exceeds 500 records/);
});
