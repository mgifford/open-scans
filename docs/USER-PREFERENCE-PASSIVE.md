# P1a: opt-in passive user-preference evidence

**Status:** implemented in the opt-in scanner path. This is the first narrow
collector slice proposed in [#556](https://github.com/mgifford/open-scans/issues/556);
the full issue remains broader.

**Contract:** [P0 registry and evidence model](USER-PREFERENCE-EVIDENCE.md) · [ADR-001](adr/ADR-001-user-preference-evidence-contract.md)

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
- `media` attributes on `link`, `style` and `source` elements where they are
  not already represented by an accessible stylesheet;
- media-feature names in the four feature families represented by the legacy
  booleans: `prefers-color-scheme`, `forced-colors`, `prefers-contrast` and
  `prefers-reduced-motion`.

It records `outline: none`-style declarations as **weak signals for a later
keyboard/focus test**, not as focus failures. `forced-color-adjust: none` is an
`override-candidate` with `confidence: candidate`; essentiality and the
affected control still need review. `color-scheme` and matched media rules are
`implementation` observations, not proof that a rule applies or works.

The output is a standalone collection at `<output-dir>/user-preference-evidence.json`.
It is **not** added to `report.json`, `report.html`, the Markdown report, CSV,
checkpoints or EARL/technology output. Existing `mediaQuerySupport` booleans,
`darkModeScanned`, summary counts and scan modes are unchanged.

## Enable

Pass the flag or set the environment variable:

```sh
node scanner/run-scan.mjs scan-event.json report-output --user-preference-evidence
OPEN_SCANS_USER_PREFERENCE_EVIDENCE=1 node scanner/run-scan.mjs scan-event.json report-output
```

The opt-in is deliberately command-line/environment-only in P1a. There is no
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

Every page has inspections for these five preferences only:

| Preference | Implementation or risk evidence in P1a |
|---|---|
| `colorScheme` | matching `prefers-color-scheme` query; positive `light`/`dark` `color-scheme` declaration |
| `forcedColors` | matching `forced-colors` query; `forced-color-adjust: none` as an override candidate |
| `reducedMotion` | matching `prefers-reduced-motion` query |
| `contrast` | matching `prefers-contrast` query |
| `focus` | obvious `outline`/`outline-style: none` or zero-width suppression as a weak signal |

Other registry preferences are **not inspected in P1a** and are absent, not
reported as `not-observed`. A page document also records:

- the top-level URL with query, fragment and user information removed;
- browser name/version and viewport;
- `requestedPreferenceProfile`: the initial context colour scheme
  (`color-scheme:light` or `color-scheme:dark`) before legacy emulation. A scan
  request of `both` still starts its first context in light;
- `verifiedPreferenceProfile: null`: P1a does not verify a media query or
  emulate a platform feature;
- source URL, selector, media-condition chain and bounded value;
- limitations and a redaction record.

Inspection outcomes use the P0 contract's seven-value vocabulary. `observed`
requires at least one observation. `not-observed` means only that the inspected
material contained no P1a signal. If any CSSOM read is denied, a rule read
fails, or a cap/time budget is reached, **all** P1a inspection outcomes on that
page become `partial` with the shared reason; positive observations are still
retained.
A failed capture produces valid `error` inspections and no observations. A page
reused from checkpoint or skipped before passive capture appears in the
collection's `notCollected` list.

### Deliberate P1a boundaries

P1a does **not** inspect frames, open or closed shadow roots, closed shadow
contents, script execution, runtime calls, HTTP headers, source bodies that were
not already in CSSOM, image/font downloads, user-agent interface chrome, custom
controls' behavior, or real OS/assistive-technology settings. It does not call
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
- 500 characters per source string;
- a 1.5-second in-page time budget with a 5-second Node-side safety timeout.

Reaching a limit sets the affected page's inspections to `partial`; nothing is
silently promoted to `not-observed`.

The [committed measurement](examples/user-preference-evidence/passive-measurement.json)
ran the real collector five times against the
[local fixture](../scanner/data/user-preference-passive-fixture.html) in Chromium
161.0.8219.4 on Node v22.23.5:

- capture plus contract normalization: **4.667 ms median**
  (3.493–61.783 ms across the five runs);
- **zero network requests during capture**;
- 11,494-byte collection, one page, five inspections and seven observations.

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
Chromium tests for no extra requests, cross-origin CSSOM denial, and the
`runAxeAudit` integration, plus media-attribute provenance. It checks that the
default path has no page evidence and that legacy media-query fields remain
unchanged when capture is enabled. A machine without Chromium skips only the
browser cases with an explicit skip message.

## Next steps

- Review P1a evidence on a small, controlled sample before widening detection.
- P1b can evaluate source-text fallback, broader declarations, additional
  preferences and richer source attribution. It must preserve this contract's
  coverage and review boundaries.
- P3 can add a compact additive report reference/summary and accessible
  rendering, deriving it from this shared structured evidence. Old reports with
  no field stay unavailable, not zero.
- Independent review remains a gate before opt-in profile execution (#560).
