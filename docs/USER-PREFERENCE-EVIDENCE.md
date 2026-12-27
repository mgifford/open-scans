# User-preference evidence: P0 contract and repository inventory

**Status:** P0 contract merged in
[#567](https://github.com/mgifford/open-scans/pull/567); the opt-in P1a–P1c
passive collector is documented in [USER-PREFERENCE-PASSIVE.md](USER-PREFERENCE-PASSIVE.md).
P1c did not add a report field. P3a now adds an optional, bounded
`userPreferenceEvidence` report summary; see
[USER-PREFERENCE-REPORT.md](USER-PREFERENCE-REPORT.md).

**Decision record:** [ADR-001](adr/ADR-001-user-preference-evidence-contract.md)

**Files**

- [Registry](../scanner/data/user-preferences.json) and [registry schema](../scanner/data/user-preferences.schema.json)
- [Validator/normalizer](../scanner/user-preference-evidence.mjs) and [evidence schema](../scanner/schemas/user-preference-evidence.schema.json)
- [Synthetic example](examples/user-preference-evidence/sample.json) and [measurement baseline](examples/user-preference-evidence/baseline.json)
- [P1a/P1b passive collector and its standalone artifact](USER-PREFERENCE-PASSIVE.md)
- [P1c dependency-free recognizer and bounded JSONL batch](USER-PREFERENCE-RECOGNITION.md)
- [P3a optional report summary and accessible section](USER-PREFERENCE-REPORT.md)
- [Tests](../tests/unit/user-preference-evidence.test.mjs)

## Scope and standards boundary

This is **research evidence about implementation and presentation**, not a
conformance assessment. The registry records one clause-wide context for
EN 301 549 v4.1.1 clause 9.7 / C.9.7. That clause addresses a page blocking a
user-agent preference mode, explicitly overriding a documented platform
accessibility feature, or doing so when the exception is not essential. It
does not require one implementation mechanism for every preference in this
registry.

A media query, a saved preference, a site control or a missing control cannot
by itself establish a 9.7 outcome. Nor does a native browser accommodation need
author CSS. WCAG and WSG entries are explicitly related guidance; WSG is not an
accessibility conformance standard. The registry records an empty `standards`
array where no defensible relationship was established.

Language, locale, units, reduced data and general personalization are retained
as research dimensions. They must not be used as a reason to block the core
9.7 work or as automatic clause 9.7 findings.

## Registry and vocabulary

The registry (`user-preference-registry/1`) contains 20 stable preference rows:

| Category | Preferences |
|---|---|
| `appearance` | `colorScheme`, `forcedColors`, `contrast`, `monochrome`, `colorFilters` |
| `motion` | `reducedMotion`, `reducedTransparency`, `autoplay` |
| `typography` | `typography`, `zoom`, `textSpacing` |
| `interaction` | `focus`, `pointer`, `textCursor` |
| `language-locale` | `language`, `regionalFormatting`, `units` |
| `data` | `reducedData` |
| `personalization` | `readingMode`, `personalization` |

Each row has its probe/source kinds, media-feature values where relevant,
candidate tokens, platform applicability, limitations, at least one positive
and one negative control, a manual-review flag, and any related standards
guidance. These controls are conceptual counterexamples for later fixtures,
not detector results.

The vocabularies are controlled in the registry and validated by
[the module](../scanner/user-preference-evidence.mjs):

- **Signal kind:** `implementation`, `metadata`, `environment`,
  `feature-present`, `weak-signal`, `override-candidate`,
  `blocker-candidate`, `native-accommodation`, `preference-control`,
  `site-personalization`.
- **Confidence:** `observed` or `candidate`. Confidence describes the evidence
  for that observation, not a probability or severity.
- **Inspection outcome:** `observed`, `not-observed`, `partial`, `not-run`,
  `unsupported`, `error`, `not-applicable`.
- **Mechanism:** CSS media/declaration/source, HTML attribute/control, script
  token, runtime call, HTTP request/response, browser environment, platform
  setting or manual observation.
- **Probe type:** passive page/response, opt-in behaviour, environment check,
  manual platform or not planned.

`observed` and `not-observed` describe a completed inspection of a declared
scope. In particular, `not-observed` is not a failure, a pass, or proof of
absence outside that scope. `partial`, `not-run`, `unsupported`, `error` and
`not-applicable` require a reason. A page can have several inspection scopes
for one preference.

## Evidence document

`user-preference-evidence/1` is a page-level document. It records a collector
identifier, page/context, requested and verified preference profile (or null),
inspections, observations, limitations and URL redaction. Every observation
retains its preference, inspection, signal kind, confidence, mechanism,
bounded value, source location (URL, frame path, selector, condition), and its
own limitations.

The schema has no pass, fail, score, severity, whole-clause verdict or human
decision field. `override-candidate` is only a review prompt. A swatch with an
explicit preserved colour can be essential; a declaration alone cannot decide
that. Native behaviour can be `observed` without an author `implementation`
observation.

See the [synthetic example](examples/user-preference-evidence/sample.json) for
a completed no-signal scope, a partial inspection, an inline implementation
signal, an external override candidate, and redacted URL query/fragment/user
information. It is not a scan result. Regenerate it with:

```sh
npm run render:user-preference-fixture
```

### Stable identity

`observationId` is a full sha-256 digest of
`user-preference-observation-identity/1`: preference, signal kind, confidence,
mechanism, value and safe source location. It is deterministic across object
key order and changes when the evidence or location changes. It is **not** a
finding fingerprint. Do not feed it into, replace, or alter any existing
`a11y/pattern/v1`, `a11y/occurrence/v1` or legacy finding fingerprint.

Browser, viewport, capture time, requested/verified profile and collector
version live outside that content key. A later comparison must group by
context and collector version instead of multiplying finding counts across
profiles. For cross-page storage, compound the content key with the page
identity and context; it is not a globally unique occurrence ID on its own.

## Current repository inventory

The following is the pre-change P0 inventory. None of these behaviours is
changed by this PR.

| Area | Existing behaviour and call sites | Compatibility decision |
|---|---|---|
| Scan request | [scan-context.js](../scan-context.js) accepts colour scheme `both` (default), `light` or `dark`; `both` auto-detects dark support. Browser also accepts Chromium, Firefox, WebKit or a random choice. | Preserve old inputs and meanings. Do not reinterpret `both` as a forced preference request. |
| Preference detector | [scanner/run-scan.mjs](../scanner/run-scan.mjs) `detectMediaQuerySupport()` looks at `document.styleSheets` top-level `rule.media.mediaText` for five strings. It catches sheet access failures and returns false. If dark is not found, it emulates dark, compares `document.body` background colour, then emulates light. | Preserve old fields for legacy consumers; do not treat any of these heuristics as verified support. A later collector records limitations and complete/partial scopes. |
| Scan modes | `getModesToRun()` returns dark when explicitly requested; with `both`, it runs light/dark only when detected. `darkModeScanned` means dark was attempted, not that a page passed. | Keep historical modes and `darkModeScanned` meaning. New profiles must be opt-in and independent of detected signals. |
| Per-page result | `axe.mediaQuerySupport` has `darkMode`, `reducedMotion`, `highContrast`, `forcedColors` and `reducedTransparency`; also `axe.darkModeScanned` and `requestedColorScheme` / `scanContext`. | These are legacy booleans. Do not rewrite them from new evidence. |
| Aggregate counts | [run-scan.mjs](../scanner/run-scan.mjs) increments `darkModeUrlCount`, `reducedMotionUrlCount`, `highContrastUrlCount`, `forcedColorsUrlCount`, `reducedTransparencyUrlCount` from those fields. It places them in the summary and Markdown. | Preserve counts. Its Markdown currently says “support”; P3 should change new-report wording without altering historic reports/counts. |
| Rendered report | [interactive-report.mjs](../scanner/interactive-report.mjs) reads the summary counts and shows mode chips; [the report profile module](../scanner/report-profile.mjs) clones the summary, strips DOM and derived views. | No change in P0. A future summary must be additive and handled by compact/full profiles; full raw evidence should be an optional sidecar, not copied into the compact report by default. |
| Fingerprints | [fingerprint-core.mjs](../scanner/fingerprint-core.mjs) and `observations.mjs` retain legacy/pattern/occurrence identifiers; the canonical profiles are frozen. | No change. New preference observations are separate and never enter those inputs. |
| ACT mappings | [act-mapping.mjs](../scanner/act-mapping.mjs), `act-registry.mjs` and `act-coverage.mjs` describe native engine rules and verified/candidate mappings. | No new ACT IDs or mappings in P0. Any future preference rule must be local and explicitly unapproved; no automatic conformance inference. |
| Technology evidence | [technology-observation.mjs](../scanner/technology-observation.mjs) uses its own `a11y-technology-observation/1` artifact and additive report reference. | Keep it independent. Do not merge preference evidence into technology or component hypotheses. |
| EARL | [earl-export.mjs](../scanner/earl-export.mjs) exports explicit engine outcomes and ACT evidence opt-in. The evaluation in [#533](https://github.com/mgifford/open-scans/issues/533) remains open for the blind Goose comparison/default-size decision. | Do not write preference candidates into EARL assertions in this phase. Review #533 first; use a separate evidence field or artifact. |
| Timing/reliability | [#546](https://github.com/mgifford/open-scans/issues/546) tracks leaked child processes after page timeouts. | No new default browser, listener, timer or navigation. Future optional collectors must respect cleanup/cancellation. |

### Current measurement baseline

The committed baseline fixture is the existing compact 50-page report for issue
461, `reports/issues/issue-461/2026-12-09T06-59-53-188Z/report.json`. No new
scan was run. The measurement recipe also records sibling artifact sizes.

```sh
npm run measure:user-preference-baseline -- --runs=9
```

The [stored result](examples/user-preference-evidence/baseline.json) was
measured with Node v22.23.5. Times vary by machine/load; they are a reference,
not a threshold or benchmark claim.

| Measurement | Current value |
|---|---:|
| `report.json` bytes (sha-256 `30a4e96d…40e7fc`) | 4,765,847 |
| 50 scanned URLs / result records | 50 |
| Results with an `axe.mediaQuerySupport` object | 49 |
| Existing summary: dark / reduced motion / high contrast / forced colours / reduced transparency | 20 / 44 / 0 / 0 / 0 |
| `darkModeScanned` | 20 |
| `observations.json` bytes | 7,434,764 |
| `report.html` bytes | 4,190,848 |
| `report.md` / `report.csv` bytes | 729,471 / 37,999 |
| `dom-snapshots.json.gz` bytes | 977,868 |
| JSON parse median over 9 runs | 10.073 ms (9.787–13.246 ms) |

The 0 values are existing false/default results from a heuristic, not evidence
that those pages lack the feature. `resultsWithMediaQuerySupport` (49) counts
objects, not true flags; 44 is the existing reduced-motion true count.

### Collection budgets for the next phase

Only **zero added work** is approved by P0: no added launch, navigation, asset
request, external request, model call, scheduled job or default renderer
change. P1 must measure its collection against the baseline above. The
provisional review thresholds in the ADR are 1% additional compact
`report.json` bytes for an opt-in additive summary, 5% additional wall time for
a comparable scan, and no workflow schedule change. They are proposals, not
measured facts: the JSON-parse timing above cannot establish scan overhead.
Full source evidence belongs in an opt-in sidecar with retention limits.

## Compatibility and migration plan

**P1a–P1c — passive collection and shared recognition (implemented opt-in).** Keep existing fields and
meaning. The bounded main-document CSSOM slice writes a standalone
`user-preference-evidence.json` collection only when explicitly requested.
Missing scopes are explicit `not-run`/`partial`; observed needs an observation;
no-signal needs a completed inspection. Do not fetch an already-delivered
resource again, execute remote code, or record secrets. P1c added no default
report field; P3a adds the optional summary described below. Exact scope, caps and usage are in
[USER-PREFERENCE-PASSIVE.md](USER-PREFERENCE-PASSIVE.md).

**P2 — broader preference research.** Language, locale, formatting, units,
reduced data and personalization can extend the research dimension without
turning every row into a 9.7 obligation. They are independent of the core
contract and must not gate P1 or the independent review.

**P3a — reporting (implemented optional summary).** Add an optional, versioned `userPreferenceEvidence`
summary/reference from the shared structured evidence. Old reports with no
field mean unavailable, not zero. Preserve legacy media-query fields and
historical counts; use “implementation signal observed” rather than “support”
for new descriptive labels. No conformance percentage or score. Validate the
report fixture and anchors before publishing. The page-count summary, HTML
supporting-evidence section and Markdown rendering are documented in
[USER-PREFERENCE-REPORT.md](USER-PREFERENCE-REPORT.md); broader aggregate,
historical and workflow reporting remains later work.

A breaking meaning/schema change requires a new version (`/2`), not an
in-place edit. Additive fields in version 1 require a schema update and new
tests. Stable preference IDs should not be renamed; add an alias/migration if
an ID must change.

## Verification and unresolved items

Run:

```sh
node --test tests/unit/user-preference-evidence.test.mjs
node --test tests/unit/user-preference-passive.test.mjs
npm run lint
```

The contract tests cover all 20 rows, schema/vocabulary validation, generated
example validity, native accommodation, unknown/malformed values, invalid
official-outcome mapping, mixed sources, redaction, deterministic identity,
malformed input and legacy fingerprint separation.

Unresolved before later implementation:

- The prototype archive has no recorded licence/permission. This PR does not
  reuse its code. A maintainer decision is required before any reuse.
- There is no published shared package or consumer API. EU Plus Government
  Scans and VITAL Core cannot yet pin this local module; ownership, versioning,
  release and Python consumption need separate review.
- P1a/P1b has an opt-in passive collector and standalone artifact, but there is no
  report integration, browser/profile probe, real-OS testing or user testing.
  The example is synthetic.
- Independent review must come before opt-in profile execution (#560); it is
  not something to defer to the final #562 phase.
