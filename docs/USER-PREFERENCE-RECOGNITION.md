# P1c–P1o: dependency-free preference recognition and bounded JSONL

**Status:** P1c merged in [#573](https://github.com/mgifford/open-scans/pull/573); the P1d CSS-source extension merged in
[#576](https://github.com/mgifford/open-scans/pull/576). The P1e header extension merged in
[#577](https://github.com/mgifford/open-scans/pull/577), and P1f merged in
[#578](https://github.com/mgifford/open-scans/pull/578). P1g preference-control
labels merged in [#579](https://github.com/mgifford/open-scans/pull/579), and P1h
merged in [#580](https://github.com/mgifford/open-scans/pull/580), and P1i
script source tokens merged in [#581](https://github.com/mgifford/open-scans/pull/581).
P1j (#583) and P1k (#584) wire it into the passive collector for delivered and
inline script text. P1l adds static User Preferences API property/override and
direct `matchMedia()` change-listener tokens. P1m adds static theme-attribute
access tokens. P1n adds preference-associated storage-key tokens. P1o adds a
reduced-motion-gated animation-API weak signal. This is the shared-consumer slice requested by
the downstream note on [#556](https://github.com/mgifford/open-scans/issues/556#issuecomment-8109425623).
It did not add a report field and does not make Playwright a requirement for
consumers. P3a now adds an optional report summary and supporting section from
the evidence it collects; see [USER-PREFERENCE-REPORT.md](USER-PREFERENCE-REPORT.md).
The P1d extension adds bounded CSS source-text recognition without changing
existing media/declaration semantics. P1e adds selected request/response
preference-header classification, P1f uses CSS source only for CSSOM-denied
stylesheets, P1g classifies preference-control label candidates, and P1i
recognizes literal matchMedia/saveData script tokens. P1l adds User Preferences
API and direct `matchMedia()` change-listener token candidates. P1m adds
`data-theme` and `dataset.theme` candidates. P1n adds storage-key candidates
for selected preference terms. P1o adds `getAnimations`/`requestAnimationFrame`
weak signals only when the same source has a reduced-motion query.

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
  object with `media`, `declarations`, optional `cssSource`, optional
  `requestHeaders` / `responseHeaders` maps, optional `controls`, and optional
  `scriptSource`.
- `recognizeUserPreferenceCssSource(cssSource)` — recognises bounded CSS source
  text and returns matches with character offsets.
- `classifyUserPreferenceHeaders(input)` — classifies the selected preference
  request hints, `Save-Data` and response negotiation metadata.
- `classifyUserPreferenceControlLabels(controls)` — matches English-first
  labels on already-extracted interactive controls as preference-control
  candidates.
- `recognizeUserPreferenceScriptSource(scriptText)` — recognises literal
  `matchMedia()` queries, direct `matchMedia()` change listeners,
  `navigator.connection.saveData` references, and static
  `navigator.preferences` property/override, theme-attribute and storage-key
  tokens, plus reduced-motion-gated animation API weak signals, in
  already-delivered JavaScript source.
- The boundary-aware source patterns and recognition version constants.

The original input remains **already-extracted CSSOM-style data**:

```js
{
  media: ["(prefers-color-scheme: dark)"],
  declarations: [{ property: "forced-color-adjust", value: "none" }]
}
```

The distinct P1d input is CSS text that the caller already obtained, for example
from a delivered stylesheet response:

```js
recognizeUserPreferenceCssSource("@media (prefers-reduced-motion: reduce) { ... }")
```

This is a conservative lexical scanner, not a CSS parser: comments, quoted
strings and `url()` payloads are ignored; `@media`/`@import` feature names and
declaration-shaped `property: value` pairs are retained with source offsets.
It does not validate selectors, at-rules, cascade, applicability or media-query
syntax. HTML, script text and arbitrary prose are still not accepted. A
comment or string in a caller's HTML is not the same as CSS text and must not
be passed as one. Malformed unterminated comments/strings and text beyond the
60,000-character CSS source cap return `ok: false`.

The P1e header input is a pair of name/value objects, for example:

```js
classifyUserPreferenceHeaders({
  requestHeaders: { "Sec-CH-Prefers-Color-Scheme": "dark" },
  responseHeaders: { "Accept-CH": "Sec-CH-Prefers-Color-Scheme" }
})
```

Request `Sec-CH-Prefers-Color-Scheme`, `Sec-CH-Prefers-Reduced-Motion` and
`Save-Data: on` are `environment` observations. Response `Accept-CH`,
`Critical-CH` and `Vary` entries for those hints (or `Vary: Save-Data`) are
`metadata` candidates. Other headers, including cookies and authorization, are
ignored and are never returned in matches. This says nothing about whether a
preference-specific response was served or used.

The P1g control input is an array of already-extracted control descriptors:

```js
classifyUserPreferenceControlLabels([
  { tag: "button", role: "switch", labels: ["Dark mode"], selector: "button#theme" }
])
```

Each descriptor needs a `labels` array; optional `tag`, `role` and `selector`
fields are retained by callers for provenance. Matching is English-first and
lexical. It is not an accessible-name computation and does not prove that a
control is reachable or changes a preference.

The P1i script-source input is JavaScript text, for example:

```js
recognizeUserPreferenceScriptSource(
  'window.matchMedia("(prefers-reduced-motion: reduce)").matches'
)
```

Comments, quoted examples, dynamic `matchMedia(variable)` calls, unknown
preference property names and listeners registered later through a separately
held `MediaQueryList` do not become source evidence. Literal single, double or
static-template query arguments and `navigator.connection.saveData` references
produce `implementation` candidates with source offsets and the token name.
A directly chained `.addEventListener("change", ...)` or legacy
`.addListener(...)` adds a `matchMedia-listener` candidate. The experimental
User Preferences API properties `colorScheme`, `contrast`, `reducedMotion`,
`reducedTransparency` and `reducedData` under `navigator.preferences` produce
implementation candidates; a directly following `.requestOverride(` or
`.clearOverride(` also produces an `override-candidate` with candidate
confidence. Optional chaining is accepted.

P1m also recognizes `dataset.theme` access and static `data-theme` names passed
to `get`, `set`, `remove`, `has` or `toggleAttribute` and to
`querySelector`/`querySelectorAll` selectors. These become candidate
`colorScheme` implementation tokens. Comments, quoted examples, object keys,
unrelated attributes and unrelated selectors do not match. A theme-attribute
token is a candidate site mechanism, not proof of a user preference or a
presentation change.

P1n recognizes direct `localStorage` and `sessionStorage` calls to `getItem`,
`setItem` and `removeItem` plus dot-property access when the static key name
contains a controlled English-first preference term for `colorScheme`,
`contrast`, `reducedMotion`, `reducedTransparency`, `reducedData` or
`monochrome`. Separators are normalized for matching. Comments, quoted
examples, unrelated storage keys and all storage use without a matching key are
ignored; static key strings longer than 200 characters are skipped and stored
values are never read. A matching key name is a candidate mechanism, not proof
of a stored value, user choice or applied preference.

P1o records `getAnimations()` and `requestAnimationFrame()` calls as
`weak-signal` candidates only when the same source has a literal reduced-motion
`matchMedia()` query. Animation API usage alone does not match. This is a
contextual candidate, not proof that the animation is gated or problematic.

This is lexical scanning only: it is not a JS parser, does not understand
regex literals, does not instrument or execute scripts and does not prove a
listener was registered or that an effect exists. A User Preferences API token
does not prove the experimental API is available, used or successful; the
scanner does not call it.

Golden expectations are in
[`scanner/data/user-preference-recognition-vectors.json`](../scanner/data/user-preference-recognition-vectors.json).
They include boundary/lookalike feature names, override-only input, combined
queries, colour declarations, string/url lookalikes, focus weak signals and a
CSS source vector with comments, quoted examples, offsets and declaration
matching.
The script-source vectors also cover ignored comment/string examples, a
dynamic query, a literal matchMedia query, `navigator.connection.saveData`,
User Preferences API properties and overrides, and direct change listeners.
They also cover theme-attribute access and its lookalike negatives.
Storage-key vectors cover matching calls/properties, multi-preference keys and
unrelated storage/code-example negatives.
The motion-API vector covers the required reduced-motion query, comment/string
negatives and the no-query negative.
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
`{ property, value }` array, optional `cssSource` string, and optional
`requestHeaders` / `responseHeaders`, `controls` arrays/objects and optional
`scriptSource` string. Output is one object per non-empty line on stdout;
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
- 60,000 characters per `cssSource` string;
- 60,000 characters per `scriptSource` string;
- 200 request or response header entries and 2,048 characters per header value
  per record;
- 200 control descriptors, eight label strings per control and 200 characters
  per label per record;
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

The tests check a dependency-free source module, every golden vector, CSS
source comments/strings and declaration behavior, malformed and oversized
input, batch ordering/exit status, the 500-record cap, page-key stability,
origin attribution and unchanged P0 schema validation for old documents.

## Not in this slice

Static raw-HTML scanning, JS runtime instrumentation, frames, shadow roots,
platform verification, broader report aggregation and browser-profile execution
remain later slices. This recognizer does not itself capture page source, does
not fetch styles or scripts, and adds no browser work or network request.
