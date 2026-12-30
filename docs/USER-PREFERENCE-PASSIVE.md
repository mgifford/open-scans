# P1a–P1o: opt-in passive user-preference evidence

**Status:** implemented in the opt-in scanner path. P1a merged in
[#569](https://github.com/mgifford/open-scans/pull/569), P1b merged in
[#571](https://github.com/mgifford/open-scans/pull/571). P1c provided the shared
pure recognizer, batch interface and page/origin provenance. P1d added bounded
CSS source text recognition, P1e added selected navigation preference headers,
and P1f added bounded stylesheet source fallback for CSSOM-denied sheets. P1g
added preference-control label candidates in
[#579](https://github.com/mgifford/open-scans/pull/579); P1h adds
`meta[name="color-scheme"]` content; P1i added literal script-source token
recognition; P1j wired that recognizer to bounded script response bodies
delivered by the existing navigation. This slice adds bounded inline
JavaScript text from the top-level document. P1l adds static User Preferences
API and direct `matchMedia()` change-listener tokens. P1m adds static
theme-attribute access tokens. P1n adds preference-associated storage-key
tokens. P1o adds a reduced-motion-gated animation-API weak signal. The full
[#556](https://github.com/mgifford/open-scans/issues/556) remains broader.
The passive collector is version `1.12.0`.

**Contract:** [P0 registry and evidence model](USER-PREFERENCE-EVIDENCE.md) · [ADR-001](adr/ADR-001-user-preference-evidence-contract.md)
**Shared consumer interface:** [P1c recognition and JSONL](USER-PREFERENCE-RECOGNITION.md)

## What this slice does

When explicitly requested, the existing Playwright page visit is inspected after
its normal load/settle and **before** the legacy dark-mode emulation runs. The
collector reads:

- the top-level document's accessible CSSOM: `document.styleSheets` and
  `document.adoptedStyleSheets`;
- nested rules reachable through CSSOM, including grouping rules, `@layer`,
  `@supports`, nested rules and accessible `@import` stylesheets;
- `color-scheme`, `forced-color-adjust` and outline-suppression declarations in
  CSS rules and inline `style` attributes;
- `meta[name="color-scheme"]` content, classified with the same positive
  `light`/`dark` declaration logic;
- `light-dark()` and system-colour keywords in colour-bearing declarations;
- `media` attributes on `link`, `style` and `source` elements where they are
  not already represented by an accessible stylesheet;
- media-feature names in all seven registered media families:
  `prefers-color-scheme`, `forced-colors`, `prefers-contrast`,
  `prefers-reduced-motion`, `prefers-reduced-transparency`,
  `prefers-reduced-data` and `monochrome`.
- selected navigation request/response preference headers:
  `Sec-CH-Prefers-Color-Scheme`, `Sec-CH-Prefers-Reduced-Motion`,
  `Accept-CH`, `Critical-CH`, `Vary` entries for those hints or `Save-Data`,
  and `Save-Data: on`.
- bounded response bodies of stylesheets that the existing navigation delivered
  but whose CSSOM rules were denied; these use the P1d source recognizer only
  as a fallback.
- bounded source text of script responses already delivered by the existing
  navigation, using the P1i static source recognizer.
- bounded text of inline classic and module scripts already present in the
  top-level document, using the same P1i recognizer.
- visible and associated label text of interactive controls whose wording
  suggests a preference control (for example “Dark mode” or “Reduce motion”).

It records `outline: none`-style declarations as **weak signals for a later
keyboard/focus test**, not as focus failures. `forced-color-adjust: none` is an
`override-candidate` with `confidence: candidate`; essentiality and the
affected control still need review. `color-scheme` and matched media rules are
`implementation` observations, not proof that a rule applies or works.

The output is a standalone collection at `<output-dir>/user-preference-evidence.json`.
Its page documents are **not** embedded in `report.json`, `report.html`, the
Markdown report, CSV, checkpoints or EARL/technology output. P3a adds only a
bounded page-count summary and a supporting-evidence section when the optional
flag is on; see [USER-PREFERENCE-REPORT.md](USER-PREFERENCE-REPORT.md). Existing
`mediaQuerySupport` booleans, `darkModeScanned`, summary counts and scan modes
are unchanged.

## Enable

Pass the flag or set the environment variable:

```sh
node scanner/run-scan.mjs scan-event.json report-output --user-preference-evidence
OPEN_SCANS_USER_PREFERENCE_EVIDENCE=1 node scanner/run-scan.mjs scan-event.json report-output
```

The opt-in is deliberately command-line/environment-only in this slice. There is no
issue form checkbox, issue-title keyword or workflow change yet. A page reused
from a checkpoint is listed in `notCollected` rather than receiving fabricated
evidence.

The output is a `user-preference-evidence-collection/1` envelope validated by
[the collection schema](../scanner/schemas/user-preference-evidence-collection.schema.json).
Every object in `pages` is a `user-preference-evidence/1` document validated by
[the P0 validator](../scanner/user-preference-evidence.mjs).
`summary.pagesRequested` counts represented result records (pages with evidence
plus `notCollected`), not every accepted URL; scan-level skips remain in the
normal report.

## What a page records

Every page has inspections for these eight preferences only:

| Preference | Implementation or risk evidence in this slice |
|---|---|
| `colorScheme` | matching `prefers-color-scheme` query; positive `light`/`dark` `color-scheme` declaration or meta content; `light-dark()` in a colour value; request hint environment or response negotiation metadata |
| `forcedColors` | matching `forced-colors` query; `forced-color-adjust: none` as an override candidate; system-colour keyword use |
| `reducedMotion` | matching `prefers-reduced-motion` query; request hint environment or response negotiation metadata |
| `reducedTransparency` | matching `prefers-reduced-transparency` query |
| `reducedData` | matching `prefers-reduced-data` query; `Save-Data: on` environment or `Vary: Save-Data` metadata |
| `monochrome` | matching `monochrome` query |
| `contrast` | matching `prefers-contrast` query |
| `focus` | obvious `outline`/`outline-style: none` or zero-width suppression as a weak signal |

Other registry preferences are **not inspected in this slice** and are absent, not
reported as `not-observed`. A page document also records:

- the top-level URL with query, fragment and user information removed;
- browser name/version and viewport;
- `requestedPreferenceProfile`: the initial context colour scheme
  (`color-scheme:light` or `color-scheme:dark`) before legacy emulation. A scan
  request of `both` still starts its first context in light;
- `verifiedPreferenceProfile: null`: this slice does not verify a media query or
  emulate a platform feature;
- source URL, source origin, same-origin comparison, selector,
  media-condition chain and bounded value;
- a separate opaque `pageKey` derived from the unredacted page URL (fragment
  removed, addressing query retained); the evidence URL itself remains
  redacted;
- limitations and a redaction record.

Inspection outcomes use the P0 contract's seven-value vocabulary. `observed`
requires at least one observation. `not-observed` means only that the inspected
material contained no passive-source signal. If any CSSOM read is denied, a rule read
fails, or a cap/time budget is reached, **all** inspection outcomes on that
page become `partial` with the shared reason; positive observations are still
retained.
A failed capture produces valid `error` inspections and no observations. A page
reused from checkpoint or skipped before passive capture appears in the
collection's `notCollected` list.

### Navigation preference headers

The collector reads the existing navigation response's request and response
headers for the small preference-hint surface only. Request
`Sec-CH-Prefers-Color-Scheme` / `Sec-CH-Prefers-Reduced-Motion` and
`Save-Data: on` are `environment` observations with `confidence: observed`.
Response `Accept-CH`, `Critical-CH` and `Vary` entries are `metadata`
observations with `confidence: candidate`; they do not show that a
preference-specific response was served or used. Other headers, including
cookies and authorization values, are ignored and are not copied into the
evidence or logs.

### Stylesheet source fallback

When the opt-in is enabled, a response listener records bounded CSS response
bodies for stylesheets loaded by the existing page navigation. This adds no
request. The body is used only when the corresponding stylesheet could not be
read through CSSOM (for example a cross-origin sheet), so source fallback does
not duplicate readable CSSOM observations. These observations use
`mechanism: css-source`, `confidence: candidate`, the actual stylesheet URL
and a source offset; selectors/cascade/applicability are not validated. The
page remains `partial` because CSSOM rules were denied.

Capture caps are 32 stylesheet responses, 60,000 bytes per sheet, 480,000 bytes
total and 5 seconds; timeouts, oversized bodies and unreadable responses are
recorded as coverage limitations. Only `resourceType: stylesheet` responses
are considered.

### Script source tokens

When the opt-in is enabled, a response listener records bounded body text for
script responses loaded by the existing navigation. The in-page traversal also
reads bounded `textContent` from classic and module inline `<script>` elements
already present in the top-level document. It skips elements with `src`, empty
blocks and non-JavaScript types such as JSON data blocks. Neither path adds a
request or executes a script.

Both kinds of text pass through the P1i recognizer for literal `matchMedia()`
queries and `navigator.connection.saveData` references. P1l also recognizes
directly chained `matchMedia()` `change` listeners as `matchMedia-listener`
tokens and static `navigator.preferences` properties. `requestOverride` and
`clearOverride` calls directly following a recognized property become
`override-candidate` evidence with candidate confidence. P1m recognizes
`data-theme` attribute access, `data-theme` selectors and `dataset.theme`
access as candidate color-scheme mechanism tokens. P1n recognizes direct
`localStorage`/`sessionStorage` `getItem`, `setItem`, `removeItem` calls and
property access only when a static key name contains a controlled
preference-related term such as theme, contrast, reduced motion,
transparency, save data or monochrome. Unrelated storage keys do not match and
stored values are never read. Matches become
`script-token` observations with `confidence: candidate`, a source offset and
source provenance. External scripts retain their response URL; inline scripts
use the page URL and script selector. P1o records `getAnimations()` and
`requestAnimationFrame()` as `reducedMotion` weak signals only when the same
source contains a literal reduced-motion query. Comments and quoted examples
are ignored.

This is a lexical scan, not a JavaScript parser, and it does not execute
scripts, observe listener registration or callbacks, or prove that a preference
effect exists. Listeners registered through a separately held variable are not
matched. The User Preferences API is experimental; a token does not prove it
is available or successful. A theme-attribute token does not show that a user
preference chose the theme or that presentation changed. A storage key match
is an English-first name heuristic and does not prove a stored value, user
choice or applied preference. Animation API usage is only a weak candidate when
paired with a reduced-motion query and does not show that motion is gated,
necessary or problematic. Inline event-handler attributes are not inspected.

Capture caps are 32 script responses, 60,000 bytes per script, 480,000 bytes
total and 5 seconds; timeouts, oversized bodies and unreadable responses are
recorded as coverage limitations. Only `resourceType: script` responses are
considered.

Inline script caps are 32 scripts, 60,000 characters per script and 480,000
characters total, within the shared in-page time budget. Reaching a cap is
recorded as a coverage limitation.

### Preference-control label candidates

The collector reads a bounded set of interactive controls (button, input,
select, option, summary and common control roles) and records label text from
`aria-label`, `title`, `aria-labelledby` targets, associated `<label>` text,
visible text, button values, alt text and placeholders. The pure
`classifyUserPreferenceControlLabels()` matcher applies English-first lexical
patterns to those labels and records `mechanism: html-control`,
`signalKind: preference-control` and `confidence: candidate` observations.

This is **not** an accessible-name computation and does not prove that a
control is reachable, named correctly or changes a preference. Generic and
unrelated wording is not matched, and non-English/localised word patterns are a
later language slice. The caps are 200 controls, eight label strings per
control and 200 characters per label. Label text is treated as untrusted data
and serialized only after the normal evidence string bounds.

### Deliberate boundaries

This collector does **not** inspect frames, open or closed shadow roots, closed shadow
contents, script execution, runtime calls, HTTP headers beyond that selected
preference-hint surface, source bodies beyond the captured CSSOM-denied
stylesheet fallback and captured delivered-script responses, inline script
event-handler attributes, image/font downloads, user-agent interface chrome,
custom controls' behavior, or real OS/assistive-technology settings. It does not call
`matchMedia`, emulate a preference, click a control or fetch another resource.
Those limitations are recorded on every page and collection; they are not
evidence of absence.

The collection has no pass/fail, score, compliance percentage or whole-clause
verdict. EN 301 549 clause 9.7 is still the clause-wide context described in
the [P0 guide](USER-PREFERENCE-EVIDENCE.md).

## Caps and cost

The page collector is bounded by
`USER_PREFERENCE_PASSIVE_LIMITS` in [the collector module](../scanner/user-preference-passive.mjs):

- 64 stylesheets, 4,000 rules, 20,000 declarations examined and 500 style
  attributes;
- 500 media entries, 500 declaration entries and 60 observations per
  preference;
- 200 request or response header entries and 2,048 characters per header value
  in the shared header classifier;
- 500 characters per source string;
- a 1.5-second in-page time budget with a 5-second Node-side safety timeout.
- 32 stylesheet and 32 script response bodies, 60,000 bytes per body, 480,000
  bytes total and a 5-second capture timeout for each resource kind.
- 32 inline scripts, 60,000 characters per script and 480,000 characters total.

Reaching a limit sets the affected page's inspections to `partial`; nothing is
silently promoted to `not-observed`.

The [committed measurement](examples/user-preference-evidence/passive-measurement.json)
ran the real collector five times against the
[local fixture](../scanner/data/user-preference-passive-fixture.html) in Chromium
161.0.8219.4 on Node v22.23.5:

- capture plus contract normalization: **3.326 ms median**
  (2.694–21.784 ms across the five runs);
- **zero network requests during capture**;
- 23,650-byte collection, one page, eight inspections (7 observed, 1 not
  observed) and 16 observations.

This is a local fixture measurement, not a full scan or a public-site benchmark.
The default-off path adds no `page.evaluate`, browser launch, navigation, request
or file write; it only checks the explicit option. A default scan result is
unchanged. The P0 baseline remains [the issue-461 measurement](examples/user-preference-evidence/baseline.json).

## Reproduce and verify

```sh
npm run render:user-preference-passive-fixture
npm run measure:user-preference-passive -- --runs=5
node --test tests/unit/user-preference-passive.test.mjs
```

The test file includes pure vocabulary/declaration/builder/cap tests and real
Chromium tests for no extra requests, cross-origin CSSOM denial, delivered and
inline script source limits, type filtering, and the `runAxeAudit` integration,
plus media-attribute provenance. It checks that the default path has no page
evidence and that legacy media-query fields remain unchanged when capture is
enabled. A machine without Chromium skips only the browser cases with an
explicit skip message.

## Next steps

- Review the [P1a calibration](evaluations/2026-12-27/user-preference-p1a/README.md):
  five pages from one site produced complete coverage and two implementation
  signals per page. It is not a general accuracy claim.
- P1o adds a reduced-motion-gated animation-API weak signal. A later slice can
  add JS/runtime signals and richer response capture while preserving this
  contract's coverage and review boundaries.
- P3a now adds the compact additive report reference/summary and accessible
  rendering, derived from this shared structured evidence. Old reports with no
  field stay unavailable, not zero; see
  [USER-PREFERENCE-REPORT.md](USER-PREFERENCE-REPORT.md).
- Independent review remains a gate before opt-in profile execution (#560).
