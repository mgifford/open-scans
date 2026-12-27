# P3a: preference evidence in reports

**Status:** implemented in the additive P3a reporting slice. It follows the
separate opt-in P1a–P1c collection and does not change legacy finding counts,
media-query fields, checkpoints, CSV, EARL or technology output.

The report summary is built only from the optional
[`user-preference-evidence.json` collection](USER-PREFERENCE-PASSIVE.md). It
adds no browser launch, request, model call or preference result.

## What appears

When `--user-preference-evidence` or the environment opt-in is set and the
sidecar is written:

- **`report.json`** gets a top-level `userPreferenceEvidence` object (the same
  object appears in compact and full profiles).
- **`report.html`** gets a
  `<section id="user-preference-evidence">` heading and table inside the
  existing Supporting technical evidence section. Reports without the summary
  continue to have no such section. All existing anchors stay unchanged.
- **The Markdown report** gets a matching “User-preference implementation
  evidence” section appended at the end.
- A relative link points to the standalone `user-preference-evidence.json` for
  selectors, source URLs, coverage reasons, redactions and limitations.

If optional collection failed, `userPreferenceEvidence` is
`{ requested: true, generated: false, status: "failed", artifact: null,
error: "…" }` and the report shows a failure note. It does not show zero
coverage, and it does not suppress the ordinary report. If the flag is off, the
field and section are absent. Old reports without the field mean unavailable,
not zero.

## Contract

The machine summary is
[`user-preference-evidence-report/1`](../scanner/schemas/user-preference-evidence-report.schema.json).
A complete synthetic example is
[`report-summary-sample.json`](examples/user-preference-evidence/report-summary-sample.json).

Top-level fields are `requested`, `generated`, `schemaVersion`, `artifact`,
`artifactBytes`, `artifactSchemaVersion`, `registryVersion`, `registryDigest`,
`collector`, `coverage`, `preferences` and `limitations`.

`coverage` contains:

- `pagesRequested`, `pagesWithEvidence`, `pagesNotCollected` and
  `pagesWithIncompleteInspection`;
- `inspectionCount` with all seven `inspectionsByOutcome` states;
- `observationCount` with all ten `observationsBySignalKind` counts.

Each `preferences[]` row has its registry `id` and `label`, `pagesInspected`,
`observations`, `pagesByOutcome` (all seven outcomes), `pagesWithSignalKind`
(all ten kinds), `pagesWithOtherSignal` and
`pagesWithIncompleteInspection`.

### Counting rules

- Counts are **distinct result pages**, not declaration occurrences or repeat
  observations. The separate `observations` count can be larger than page
  counts; the HTML/Markdown table describes pages.
- The `observed` inspection outcome means a signal was recorded. It can include
  an `override-candidate` or `weak-signal`; it is **not** a support result.
  Implementation, override-candidate, weak-signal and other kinds are separated.
- A page can appear in more than one signal-kind column. “Other signals” is the
  distinct union of kinds not displayed separately in the table (`metadata`,
  `environment`, `feature-present`, blockers, native accommodations, controls
  or site personalization when present).
- “No signal” is the `not-observed` outcome only. A partial/error/not-run/
  unsupported page is not counted as no signal. Pages in `notCollected` remain
  unknown for every preference and are not zero.
- No percentage, score, pass/fail label or WCAG conformance conclusion is
  derived. The existing legacy `mediaQuerySupport` booleans are untouched.

## Accessibility and validation

The table has an explicit caption, `<thead>`, `<th>` and `scope` relationships;
its scroll wrapper is a named keyboard-focusable region with a visible
`focus-visible` outline. The table and notes are present without
JavaScript. Headings add `#user-preference-evidence` inside the existing
supporting-evidence section; they do not move the remediation-first order.

On the committed issue #461 report fixture with the synthetic summary attached,
Chromium validation passed: light/dark axe scans had no violations (two
`color-contrast` nodes were incomplete), 320px reflow stayed at 320px, no-JS
fallback held all 25 remediation cards and links, and filters/downloads, print
and forced-colours checks passed. This is Chromium-only validation, not a
screen-reader or cross-browser claim. Full measurements and before/after
generation times are recorded in
[REPORT-INFORMATION-ARCHITECTURE.md](REPORT-INFORMATION-ARCHITECTURE.md).

Reproduce:

```sh
npm run render:user-preference-report-summary
node scripts/render-report-fixture.mjs \
  --out=/tmp/p3a-with.html \
  --user-preference-summary=docs/examples/user-preference-evidence/report-summary-sample.json
node scripts/validate-remediation-report.mjs --report=/tmp/p3a-with.html --browser=chromium
```

## Deliberately still open

This is reference/report integration, not a broader evidence expansion.
Language and locale, headers, raw-source scanning, JS/runtime, frames, shadow
roots, real platform checks, profile execution and a conformance mapping remain
later slices. The larger #556 and #554 phases remain open.
