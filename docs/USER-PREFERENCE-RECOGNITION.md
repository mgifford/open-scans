# P1c: dependency-free preference recognition and bounded JSONL

**Status:** merged in [#573](https://github.com/mgifford/open-scans/pull/573). This is the shared-consumer slice requested by
the downstream note on [#556](https://github.com/mgifford/open-scans/issues/556#issuecomment-8109425623).
It did not add a report field and does not make Playwright a requirement for
consumers. P3a now adds an optional report summary and supporting section from
the evidence it collects; see [USER-PREFERENCE-REPORT.md](USER-PREFERENCE-REPORT.md).

## Pure module

[`scanner/user-preference-recognition.mjs`](../scanner/user-preference-recognition.mjs)
has **no imports, no filesystem access, no browser APIs and no model call**.
It owns the feature-name and token boundary rules so the Playwright wrapper
and other consumers do not fork them.

Exports:

- `passivePreferencesInQuery(query)` — media-feature names in an already
  extracted CSS media-query string.
- `passiveSignalsForDeclaration(property, value)` — all signals in an extracted
  CSS property/value pair; one declaration can return more than one.
- `passiveSignalForDeclaration(property, value)` — the first signal, kept for
  existing wrapper callers.
- `recognizeUserPreferenceRecord(record)` — validates and recognizes a bounded
  object with `media` and `declarations` arrays.
- The boundary-aware source patterns and recognition version constants.

The input is **already-extracted CSSOM-style data**, not raw HTML or arbitrary
CSS text:

```js
{
  media: ["(prefers-color-scheme: dark)"],
  declarations: [{ property: "forced-color-adjust", value: "none" }]
}
```

This distinction matters. The module is not a CSS/HTML parser and does not claim
to handle comments, escaped code samples or prose in raw source; those remain a
later static-source slice. Passing raw source to these functions would not be a
valid use of the contract.

Golden expectations are in
[`scanner/data/user-preference-recognition-vectors.json`](../scanner/data/user-preference-recognition-vectors.json).
They include boundary/lookalike feature names, override-only input, combined
queries, colour declarations, string/url lookalikes and focus weak signals.
Override-only `forced-color-adjust: none` produces an `override-candidate`, not
an `implementation` signal.

## Bounded JSONL batch interface

```sh
printf '%s\n' \\
  '{"id":"page-1","media":["(prefers-color-scheme: dark)"],"declarations":[{"property":"forced-color-adjust","value":"none"}]}' \\
  | npm run --silent recognize:user-preferences-batch
```

Each non-empty input line is one JSON object with a required `id` (non-empty
string or integer), optional `media` string array and optional `declarations`
`{ property, value }` array. Output is one object per non-empty line on stdout;
nothing is written to stdout for diagnostics.

```json
{
  "schemaVersion": "user-preference-recognition-batch/1",
  "recognitionVersion": "open-scans-user-preference-recognition/1",
  "line": 1,
  "id": "page-1",
  "ok": true,
  "matches": [
    {"input":"media","index":0,"preferenceId":"colorScheme","signalKind":"implementation","confidence":"observed"},
    {"input":"declaration","index":0,"preferenceId":"forcedColors","signalKind":"override-candidate","confidence":"candidate"}
  ],
  "errors": []
}
```

Limits in this version:

- 500 non-empty records per invocation; 65,536 UTF-8 bytes per line;
- `id` up to 256 characters;
- 500 media strings and 500 declarations per record;
- 8,192 characters per media string or declaration value;
- 128 characters per property name.

A malformed, oversized or invalid record returns `ok: false` with `errors` and
keeps the process available for later lines. The CLI exits nonzero if any
record failed or the record cap was exceeded. It never invokes the browser or
fetches a URL.

The pure core takes only the recognition part of the record. An error is not a
silent zero-match result, and clients must keep `ok` separate from coverage or
conformance state.

## Page identity and source provenance

Two additive optional fields were added to `user-preference-evidence/1`; old
documents remain valid and omitted fields mean unknown, not first-party.

- `context.pageKey` — an opaque stable page identity for correlation, separate
  from the redacted evidence URL. Open Scans derives it as
  `open-scans-page/1:` plus the sha-256 of the canonical unredacted URL with the
  userinfo and fragment removed (addressing query parameters retained). The
  hash does not reveal the URL in evidence output. Downstream keys can instead
  be supplied by a caller; the field is an opaque key, not an authorization
  capability.
- `source.origin` — the source URL's actual origin (scheme, host and effective
  port), not its full path or query.
- `source.sameOrigin` — `true` when the source origin equals the page origin in
  this artifact, `false` when different and `null` when unknown. This is an
  origin comparison, not a legal ownership/third-party classification.
- `collection.notCollected[].pageKey` can identify a page whose evidence was
  not collected, including checkpoint-reused pages.

The evidence `context.url` and `source.url` remain redacted (userinfo, query and
fragment removed), with `redaction.removed` recorded. Do not replace `pageKey`
with the redacted URL when correlating query-addressed pages.

## Verification

```sh
node --test tests/unit/user-preference-recognition.test.mjs
node --test tests/unit/user-preference-passive.test.mjs
node --test tests/unit/user-preference-evidence.test.mjs
npm run lint
```

The tests check a dependency-free source module, every golden vector, malformed
and oversized input, batch ordering/exit status, the 500-record cap, page-key
stability, origin attribution and unchanged P0 schema validation for old
documents.

## Not in this slice

Static raw-HTML/CSS source scanning, DOM control-label matching, HTTP-header
recognition, JS/runtime instrumentation, frames, shadow roots, platform
verification, broader report aggregation and browser-profile execution remain
later slices. P1c itself added no report field, browser work or network request.
