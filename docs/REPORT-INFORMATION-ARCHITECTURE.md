# Report information architecture: remediation first

**Status:** Phase 1 merged in `c5452d80` (#467); Phase 2 merged in `69b321ba` (#469); Phase 4 merged in `1eabca3e` (#470); browser validation (#471), repair-guidance slices (#472), and the action-first IA revision (#473) are open in a stack. Current work is on `feat/report-action-first-ia`, stacked on `feat/repair-guidance-dialog`, which is stacked on `feat/report-browser-validation`.
**Fixture:** issue #461, Maryland Department of Health, scan `2026-12-07T17-54-56-766Z`.

This document records the current report architecture, the Phase 1 redesign, the
provisional priority model, the scan-reliability rules and the measurements from
the before/after fixture. It is the durable map for later phases; it is not a
claim that the report is accessible or that the scanned site conforms to WCAG.

## Why the report is changing

The existing report is rich in evidence but opens like a technical assessment:
changes first, then a summary of counts, then cross-engine correlation, ACT
coverage, pattern inventory and engine-specific rule lists. A developer has to
understand the scanner's architecture before finding the first thing to fix.

The redesign changes the default reading order to:

1. What should I fix first?
2. Who is affected and how?
3. Where does it occur?
4. Can I fix it once across pages?
5. How do I fix and verify it?
6. What evidence supports the finding?

The native engine evidence remains available. It is moved later, not removed.

## Current architecture (audit)

| Piece | Location | Role |
| :--- | :--- | :--- |
| Scan orchestration | `scanner/run-scan.mjs` | Builds the summary, enhanced findings, correlation, ACT coverage, pattern inventory and report artifacts. |
| HTML report | `scanner/interactive-report.mjs` | Renders the report from the in-memory summary; owns section HTML, CSS and filter JavaScript. |
| Assessment coverage | `scanner/assessment/coverage.mjs` | Derives criteria coverage from scan artifacts and the WCAG Spine catalogue. |
| Assessment workspace | `scanner/assessment/render.mjs` | Renders manual procedures, recorded assessments and the local-only workspace. |
| Correlation | `scanner/correlation-report.mjs` | Renders cross-engine evidence and disagreements. |
| ACT coverage | `scanner/act-coverage.mjs` | Renders ACT rule coverage. |
| Pattern inventory | `scanner/interactive-report.mjs` + scanner artifacts | Renders selector/container-derived pattern candidates. |
| Report index | `scanner/generate-reports-html.mjs` | Builds `reports.html`, `stats.json` and `trends.html`. |
| Tests | `tests/unit/interactive-report.test.mjs`, `assessment-report.test.mjs`, `generate-reports-html.test.mjs` | Existing regression coverage for sections, anchors, tables and assessment behavior. |

The report is generated at build time from scanner artifacts. There is no report
server or client-side application; the interactive behavior is limited to
native disclosures, filters, copy buttons and the local assessment workspace.

### Previous section order

1. Header and "On this page".
2. Changes since the last scan.
3. Summary (level/version/severity/role counts).
4. Assessment coverage.
5. Multi-engine correlation.
6. ACT rule coverage.
7. Pattern and container inventory.
8. Pages with most errors, reflow, filters, engine accordions, native warnings.
9. AI remediation suggestions.
10. Manual assessment workspace.
11. Trend history and replication (order varied with renderers).

The evidence sections dominated the first screen, and the action-oriented
content was spread across engine accordions.

## Phase 1 section map

| Previous content | Phase 1 location | Anchor / note |
| :--- | :--- | :--- |
| Header, metadata, TOC | Report overview header + report-sections nav | New `h1`; `#toc-heading` retained. |
| Changes since last scan | Changes and progress | `#change-tracking-heading` retained; wrapped by `#changes`. |
| Trend history | Changes and progress | `#trend-heading` retained. |
| Summary counts | Supporting technical evidence | `#section-summary` retained as "Assessment summary". |
| Assessment coverage | Human assessment | `#assessment-coverage` retained; heading demoted to h3. |
| Manual assessment workspace | Human assessment | `#manual-assessment` retained; heading demoted to h3. |
| Multi-engine evidence | Supporting technical evidence | `#multi-engine-evidence` retained. |
| ACT rule coverage | Supporting technical evidence | `#act-rule-coverage` retained. |
| Pattern and container inventory | Supporting technical evidence | `#section-patterns` retained. |
| Pages with most errors | Supporting technical evidence | `#priority-heading` retained. |
| Reflow risk | All findings | `#reflow-heading` retained. |
| Engine accordions | All findings (interim) | `#accordion-*` retained; the semantic group in Priority fixes links to these native rule cards. |
| Native warnings | Supporting technical evidence | `#engine-warnings` retained. |
| AI remediation suggestions | Supporting technical evidence | `#remediation-heading` retained when present. |
| Replication instructions | Supporting technical evidence | `#section-replication` retained. |
| New | Priority fixes, shared fixes, beyond AA, manual priorities, reliability note | `#priority-fixes`, `#shared-fixes`, `#improvements`, `#human-assessment`. |

All old anchors that had a real target remain. `#section-issues` remains on the
"All findings" heading; the new section wrapper uses `#issues`.

## Phase 2: cross-engine remediation groups

Phase 2 adds an explicit semantic grouping layer above the native rule groups.
The mapping lives in `scanner/remediation-priority.mjs` as `FAMILY_BY_RULE`;
unknown rules stay in their own family rather than being guessed into a group.

Examples of merged families:

| Family | Native rules |
| :--- | :--- |
| `link-accessible-name` | axe `link-name`, ALFA `SIA-R11` |
| `image-text-alternative` | axe `image-alt`, ALFA `SIA-R2` |
| `form-control-name` | axe `aria-input-field-name`, ALFA `SIA-R8`, axe `select-name` |
| `text-contrast-aa` | axe `color-contrast`, ALFA `SIA-R69` |
| `aria-attribute-validity` | axe `aria-valid-attr`, `aria-prohibited-attr`, `aria-allowed-attr`, ALFA `SIA-R18`, `SIA-R20` |
| `main-landmark` | axe `region`, `landmark-one-main`, ALFA `SIA-R57` |

Each merged group:

- keeps a `members` array with every native rule, its priority, page count and
  rule anchor;
- unions **distinct page URLs** instead of summing counts (related findings on
  the same page do not inflate the page count);
- sums native observations as `observationCount`, explicitly labelled as native
  observations rather than a distinct-defect count;
- takes the highest member priority, preserves member priorities in the members
  list, and explains that a semantic group combines rules;
- carries an `evidenceRelationship` of `single-rule`, `semantic-grouping` or
  `semantic-grouping-across-engines`;
- states that cross-engine rules may describe related observations, not a
  verified equivalent defect;
- links every member to its native rule card in supporting evidence.

`REMEDIATION_GROUPING_VERSION` is `1.0.0`. The priority model version remains
`1.0.0`; grouping and priority are versioned separately.

For issue #461, the 48 native groups become **26 semantic groups**, of which
**25 are actionable** after excluding groups found only on unreliable pages:
**P0 3, P1 7, P2 13, P3 2**, with **17 groups** affecting at least two reliable
pages. The top priority groups are form-control names, link names, image
alternatives, frame titles and target size.

## Phase 4: remediation backlog, filters and exports

The report now has a dedicated **Remediation backlog** section (`#remediation-backlog`) after the priority and shared-fix views. It lists every actionable semantic group in priority order, not the top five.

### Filters

The backlog has native `<select>` controls for:

- ARRM responsibility (the group's primary/supporting display names);
- remediation priority (P0–P3);
- WCAG level (A, AA, AAA, best practice, no verified mapping);
- shared-fix signal (potential/unknown);
- affected page.

The controls are progressively enhanced: without JavaScript the filter bar is hidden and every group remains visible and usable. With JavaScript, filtering updates a visible count in a live region, persists the selection in query parameters (`?role=…&priority=…`), and does not require a server. The filter logic itself is not browser-verified in this change.

Assessment status, component/container and change-status filters are not included because the compact report does not carry reliable per-group data for them. They remain future work rather than guessed filters.

### Exports

Each backlog group has:

- a stable anchor, `#remediation-<family-key>`;
- a copyable/downloadable **Markdown issue** containing the problem, user impact, provisional priority and reasons, affected pages, standard and ACT mappings, native rule members, remediation guidance, acceptance criteria and evidence;
- a link to the native evidence card.

The section also provides:

- **Download remediation backlog (JSON)** using schema `open-scans-remediation-backlog/1`, with report metadata, `PRIORITY_MODEL_VERSION`, `REMEDIATION_GROUPING_VERSION` and the structured groups;
- **Download all issues (Markdown)** as a client-side bundle assembled from the per-group descriptions. The per-group downloads work without JavaScript; the bundle button is a JavaScript convenience, with a visible no-script note.

No authentication, integration, model call, browser launch or extra scan step is required. Exports are generated from the same structured group data as the report. Scanned strings are placed in indented code blocks in Markdown so they are not interpreted as Markdown/HTML.

The JSON data URI is the largest single addition to the report. The all-issues Markdown is deliberately not embedded as a second data URI; it is assembled from the per-group textareas to avoid duplicate payloads.

## Priority model (provisional, version 1.0.0)

Implemented in `scanner/remediation-priority.mjs`; rendered by
`scanner/remediation-view.mjs`. The model is deterministic and explainable. It
does not replace native severity.

| Priority | Meaning | Main rule |
| :--- | :--- | :--- |
| P0 | Potential task blocker | Critical native severity on an A/AA rule, or task-blocking metadata on an A/AA rule. |
| P1 | Significant barrier | Serious native severity on an A/AA rule, or high-impact blocking AAA/best-practice. |
| P2 | Planned remediation | A/AA findings without the P0/P1 conditions, or unknown WCAG mapping. |
| P3 | Additional improvement | AAA and best-practice findings. |

Within a priority, the model prefers rules that directly affect interactive
controls or navigation, then distinct reliable pages, then occurrence count.
The tie-breaker is deliberately small: it prevents hundreds of presentation
observations from hiding a single control-name finding.

Every group exposes:

- `status: "provisional"`, `modelVersion`, `humanVerified: false`;
- visible reasons (native severity, WCAG mapping, page count, task-blocking
  metadata, interactive-path weighting);
- `evidenceConfidence: "unknown"`;
- `taskImpact: "potential"` or `"unknown"`;
- primary and supporting responsibilities from the existing rule metadata;
- distinct reliable page count, with `null` for unknown (not zero);
- a shared-fix hypothesis when at least two distinct reliable pages are affected.

Guardrails:

- AAA and best-practice findings are never described as AA failures.
- A single-engine finding is not penalized.
- URL/business importance is not inferred.
- No accessibility score, compliance percentage or conformance claim is produced.
- A human assessment can override the recommendation in the assessment workspace;
  the report keeps the automated recommendation and the human provenance separate.

## Reliability and challenge pages

`scanner/interactive-report.mjs` classifies unreliable pages before building the
actionable groups:

- **Possible anti-bot challenge:** HTTP 403/429/503 **and** a title such as
  "Just a moment…", "Attention Required", "Access Denied" or "Verify you are
  human". The status is required so a title alone cannot classify a page.
- **Error page:** other 4xx/5xx, a page-level error, or `ok === false`.
- **Non-HTML/unknown:** any other page that did not load as HTML.

Findings from these pages remain in the native evidence and the engine rule
cards, but their pages are removed from the priority and shared-fix counts. The
overview says how many pages were excluded and why. This prevents a Cloudflare
challenge from becoming a false remediation backlog item.

For the issue #461 fixture:

- 50 accepted and processed URLs;
- 35 reliably assessed pages;
- 13 possible anti-bot challenge pages (HTTP 429, "Just a moment...");
- 2 error pages (HTTP 404);
- 48 native consolidated rule groups;
- 26 semantic remediation groups after Phase 2 grouping;
- 25 actionable groups (1 exists only on unreliable pages);
- priority counts: P0 3, P1 7, P2 13, P3 2;
- 17 semantic groups with at least two reliable pages.

The compact `report.json` profile does not contain `patternInventory` or
`changeTracking`; the fixture does not invent them. It uses the available
`report.json`, `correlation.json`, `observations.json`, `act-coverage.json` and
`trends.json`. Missing sections degrade to honest "not included / unavailable"
states.

## Before/after fixture

Reproduce both reports from the same saved scan:

```bash
# Before (pre-redesign generator; run before the Phase 1 change or from a
# checkout of the previous commit)
node scripts/render-report-fixture.mjs \
  --report-dir=reports/issues/issue-461/2026-12-07T17-54-56-766Z \
  --out=docs/report-redesign/before-issue-461.html

# After (current generator)
node scripts/render-report-fixture.mjs \
  --report-dir=reports/issues/issue-461/2026-12-07T17-54-56-766Z \
  --out=docs/report-redesign/after-issue-461.html
```

The fixture rebuilds the page counts that the compact `report.json` loses when
`Map` values are serialized. It does not add missing pattern/change data.

### Measurements

| Measure | Before | After | Change |
| :--- | ---: | ---: | ---: |
| HTML bytes | 1,493,195 | 2,055,109 | +561,914 (+37.63%) |
| Gzipped HTML bytes | 124,822 | 187,003 | +62,181 (+49.82%) |
| DOM elements | 12,665 | 14,015 | +1,350 (+10.66%) |
| Inline JavaScript bytes | 109,022 | 113,827 | +4,805 (+4.41%) |
| Fixture generation time (5-run median) | 86.7 ms (single run) | 53.0 ms | not a controlled benchmark |

The report remains a single static HTML file. No client framework, report API
or extra scan step was added. Generation time is reported for transparency, not
as a performance claim; single runs vary with machine load.

### Display-preference update (2026-12-09)

The report head now inlines the shared `site-preferences.js` before the
stylesheet, and the sun/moon button is replaced by a labelled native
System/Light/Dark select. Re-rendering the same issue #461 fixture:

| Measure | Value |
| :--- | ---: |
| HTML bytes | 2,057,864 |
| Gzipped HTML bytes | 189,298 |
| DOM elements | 14,016 |
| Inline JavaScript bytes | 111,562 |
| Fixture generation time | 91.6 ms (single run; not a controlled benchmark) |

Against the previous fixture at `HEAD` (2,055,109 bytes, 188,439 gzipped,
14,012 elements, 109,491 inline JavaScript bytes) this is +2,755 bytes
(+0.13%), +859 gzipped, +4 elements and +2,071 JavaScript bytes. The script
adds no network request to a report; the home page, reports index and trends
page load the same 3,214-byte file from the site root.

### Functional Performance Criteria correction (2026-12-09)

The "Who is affected" section now carries functional definitions, a
scope/prevalence note and source links, and uses precise FPC mapping for
contrast and text-sizing success criteria (see
[`FUNCTIONAL-PERFORMANCE-CRITERIA.md`](FUNCTIONAL-PERFORMANCE-CRITERIA.md)).

| Measure | Value |
| :--- | ---: |
| HTML bytes | 2,091,136 |
| Gzipped HTML bytes | 194,308 |
| DOM elements | 14,175 |
| Inline JavaScript bytes | 111,562 |
| Fixture generation time | 67.8 ms (single run; not a controlled benchmark) |

Against the display-preference fixture (2,057,864 bytes, 189,298 gzipped,
14,016 elements, 111,562 inline JavaScript bytes) this is +33,272 bytes
(+1.62%), +5,010 gzipped and +159 elements. The growth is definitions, source
notes and links in 48 rule cards; JavaScript is unchanged.

## Repair-guidance vertical slices (dialogs and form labels)

The slices connect existing remediation groups to the upstream ACCESSIBILITY.md
repair catalogue. They add no scan, no new top-level report section and no
competing repair taxonomy.

### Baseline

Issue #461 contains a P2 `axe:aria-dialog-name` group on
`https://health.maryland.gov/preparedness/Pages/Home.aspx` and a P0
`form-control-name` group on `https://health.maryland.gov`. The dialog markup is
a Bootstrap/SharePoint-style `div.modal`; the form group is one page. Both were
previously limited to generic rule guidance.

### Canonical knowledge

The vendored subset contains the upstream `dialogs` and `forms` patterns at
ACCESSIBILITY.md commit `f2371e5d2d2084dc9c737a59938aa65dd039debb` (catalogue
1.0, MIT). It preserves barrier ids `dialog-unnamed` and `form-no-label`, repair
option ids, verification text, source references and provenance.

`scanner/repair-retrieval.mjs` is the upstream MIT retrieval module vendored
with attribution. Open Scans maps `dialog-name` and `form-control-name` to their
upstream patterns/barriers; unsupported families return no guidance rather than
invented wording.

### Technology context

`scanner/technology-context.mjs` reads rendered HTML already captured by the
scan. Both issue #461 groups are detected as **SharePoint** from `/_layouts/15/`
and SOD bootstrap evidence; version and component ownership remain unknown. The
context comes from the compact `dom-snapshots.json.gz` sidecar in the fixture
and from `results[].axe.renderedHtml` before compaction in a live scan. No
browser, navigation or network request is added. Page URL aliases (for example
with and without a trailing slash) are matched without guessing a different
page.

### Resolver and selection

`scanner/repair-guidance.mjs` returns `open-scans-repair-guidance/1` with the
canonical pattern/barrier and source commit, separate canonical WCAG
requirements, technology identity/version/ownership, repair options, a
**planned, not executed** verification plan, missing context and limitations.

For the dialog group, `existing-project-dialog` is `potential` and surfaced
first; native `<dialog>` is `conditional`. For the form group,
`existing-project-form-component` is `potential` and surfaced first; native form
controls are `conditional`. Framework options whose applicability is unknown are
not shown when stronger options exist. The upstream hierarchy and reasons remain
visible.

### Report and exports

Each guided group receives one “Repair guidance and verification” disclosure.
Markdown issues include a “Repair guidance” section; the JSON backlog includes
the optional `repairGuidance` field. No other groups receive guidance yet. The
two-family report grows by **95,952 bytes** and **19,855 gzipped bytes** over the
pre-guidance Phase 1–4 report. Generation makes **0 model calls, 0 network
requests, 0 additional browser launches and 0 additional navigations**; the
5-run median is 36.2 ms on this machine.

The contract is in [REPAIR-GUIDANCE.md](./REPAIR-GUIDANCE.md).

## Action-first IA revision (2026-12-09)

Review of issue #473 (`https://www.toronto.ca/`) found that the important axe
issues and priority actions were buried behind a long backlog and verbose
priority cards. The revision changes the reading order and disclosure:

1. overview;
2. compact priority fixes with direct evidence links;
3. **Most common issues (axe)** summary;
4. **Pages to check first** summary;
5. “Fix once” hypotheses (collapsed);
6. native findings by engine (engine accordions collapsed);
7. remediation backlog (collapsed secondary reference);
8. beyond-AA opportunities (collapsed);
9. changes and progress;
10. human assessment;
11. supporting evidence.

Changes:

- Priority cards now show the action title, page count, reporting engines and
  direct “Open evidence and affected pages”/“Issue template” links. Impact,
  standards, reasons, guidance and member evidence are inside one disclosure.
- New concise action titles cover common axe rules such as `meta-viewport`
  (“Allow text zooming”) and `html-has-lang` (“Set the page language”).
- **Most common issues (axe)** lists the top six axe rules by affected pages,
  with counts, severity and rule-evidence links. The old per-engine headings are
  renamed “All … findings” to avoid duplicate titles.
- **Pages to check first** lists the top five reliable pages by axe count, with
  page titles, URLs, totals and direct links for validation with another tool
  or assistive technology.
- Shared fixes, backlog and beyond-AA sections are native `<details>`
  disclosures. Deep links open them; without JavaScript they remain operable.
- The missing-manual-assessment notice moved from the top to the human
  assessment section.
- Copy-failure details no longer emit an empty “Expected Behaviour” placeholder.
- Page titles are decoded and whitespace-normalized before display.

The issue #473 fixture was checked in Chromium at 320px: `scrollWidth ===
clientWidth`, all secondary sections collapsed by default, and the browser
validator (filters, downloads, no-JS fallback, axe light/dark, print and forced
colours) passed. At the time of the redesign the issue #461 fixture measured
2,055,109 bytes (gzip 187,003), 14,015 elements and a 53.0 ms 5-run median; the
2026-12-09 display-preference update is measured above.

## Accessibility and verification

Added tests:

- `tests/unit/remediation-priority.test.mjs` — priority rules, AAA handling,
  unknown values, page-count exclusion, deterministic ordering.
- `tests/unit/remediation-view.test.mjs` — overview, action titles, escaping,
  shared-fix hypotheses, beyond-AA wording, manual priorities table and backlog
  filters/exports.
- `tests/unit/remediation-export.test.mjs` — issue Markdown sections, untrusted
  content containment, versioned JSON backlog, data URIs and repair-guidance
  export consistency.
- `tests/unit/technology-context.test.mjs` — observed/detected/unknown
  technology identity, separate version status, and mixed-page handling.
- `tests/unit/repair-guidance.test.mjs` — canonical pattern/barrier mapping,
  applicability filtering, unknown context, invalid snapshot, provenance and
  WCAG Spine validation.
- `tests/unit/report-remediation-first.test.mjs` — integration order, real
  overview counts, challenge exclusion, nav resolution, unique IDs, no score,
  backlog filters/exports and inline-script parsing.
- `tests/unit/interactive-report.test.mjs` — updated section-order and anchor
  expectations.

The report-related suite passed locally: **236 tests, 235 pass, 1 skipped**
across the interactive report, assessment report, correlation report, index
generator, repair-guidance and technology-context test files. `actionlint` was used for the workflow changes in the
preceding queue PR; the report change does not alter workflows or scan behavior.

## Browser validation

A real-browser validation pass was run on 2026-12-08 with Chrome 158 headless
through Playwright, opening the fixture from `file://`.

Run it with:

```bash
npm run validate:remediation-report -- --report=docs/report-redesign/after-issue-461.html --executable="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
```

The validator checks: page load and console errors; 25 backlog groups; all five
filter labels and controls; responsibility filtering and combined priority
filtering; URL state and reload; reset; JSON backlog download and schema; all
issues Markdown; per-group Markdown; clipboard feedback; axe-core in light and
dark themes; no-JavaScript fallback; 320px reflow; print media; and forced
colours.

Result: **passed**. Evidence:

- axe: **0 violations** in light and dark themes; one incomplete
  `color-contrast` item for an empty textarea and a non-text sort icon, which
  require manual review and are not counted as passes.
- Filters: 25 groups initially, 8 for Content Author, 3 for Content Author +
  P0; URL state survives reload; reset restores 25.
- No JavaScript: 25 groups visible; filter bar hidden; 25 per-group Markdown
  downloads present.
- Exports: JSON schema `open-scans-remediation-backlog/1`, 25 groups; all-issues
  Markdown has 25 issue sections; copy feedback reports “Copied!”.
- Reflow: `scrollWidth === clientWidth` at 320px.
- Print: filter bar hidden, 25 groups present.
- Forced colours: media query active.

The display-preference update was re-validated on 2026-12-09 with the same
Chromium validator and with `npm run validate:display-preferences`: axe reported
0 violations in light and dark on the home page, reports index, trends page and
the issue #461 report; all four surfaces had `scrollWidth === clientWidth` at
320px; the preference survived a page change, reset to System, followed a live
OS colour-scheme change and applied without breaking report filters when storage
was denied. The Functional Performance Criteria correction was re-checked with
`npm run validate:remediation-report` on the regenerated issue #461 fixture; it
passed (filters, exports, no-JS fallback, axe light/dark, print, forced colours
and 320px reflow).

Fixes made during this pass:

- `.count-btn` now uses the accessible link colour instead of the primary colour
  (the previous small-text contrast was 4.44:1).
- Removed a prohibited `aria-label` from a generic `<span>` in the total-issues
  summary.
- Wrapped the remaining correlation tables in `.table-scroll`, wrapped long
  correlation evidence code, and constrained the assessment form/table, the
  dashboard’s two-column card, `.rule-details`, the replication grid, the filter
  selects and the card headers at narrow widths.

Not performed: actual screen-reader testing (the accessible tree was inspected,
but no screen reader was driven), Firefox/WebKit, axe-core against the scanned
target pages, task-based developer usability, and forced-colours print
inspection. The report is roughly 2 MB; performance is measured but not yet
benchmarked.

## Unresolved limitations and next phases

1. **Equivalence and conflict evidence.** Semantic grouping is not verified
   equivalence. A later pass should use the existing correlation artifacts to
   state agreement, disagreement and independent-member relationships per group.
2. **Assessment-status and component/container filters.** The backlog filters by
   responsibility, priority, WCAG level, shared-fix signal and page. Assessment
   status and component data are not reliable per group in the compact report;
   add them when that data is available rather than guessing.
3. **Assistive technology and cross-browser verification.** Chromium browser
   checks now pass, but no real screen reader, Firefox or WebKit run was done.
   The accessible tree and live-region markup were inspected; actual screen
   reader announcement, keyboard-only task completion and cross-browser
   download/clipboard behaviour still need human verification.
4. **Repair-guidance coverage and verification.** Only the dialog family has
   canonical guidance. No source ownership, component API or targeted
   verification was established. Expand one family at a time after reviewing
   retrieval accuracy and the report's usability. Other groups still use the
   lead member's generic remediation text.
5. **AAA opportunities.** Phase 1 lists them; Phase 5 should add evidence-based
   design-token/component guidance.
6. **Challenge classification.** The current 403/429/503 + title rule is
   conservative but not authoritative. Phase 6 should add response/body and
   redirect evidence without bypassing protections.
7. **Supporting-evidence heading hierarchy.** Several supporting sections still
   expose h2 headings under the supporting-evidence h2. Phase 1 avoided a large
   renderer rewrite; later work should demote them consistently.
8. **Historical data.** Compact reports omit pattern/change data; the before/after
   fixture is honest about that. A full-evidence rerun would exercise those paths.

## Evidence and finding-volume additions (2026-12-11)

The report now adds two things without changing the remediation-first reading
order:

1. A compact **What these findings are** panel immediately after the overview
   header (`#evidence-summary`). It states that automated findings are potential
   issues, not a conformance assessment; shows engine observations, unique
   reported occurrences, unique remediation opportunities, potential failures,
   advisories, review items and unresolved observations; and says **Not
   independently assessed** for confirmed failures/false positives when no
   review exists. It does not print "0 confirmed false positives" as if every
   finding had been validated.
2. A short **More findings do not necessarily mean better testing** section
   (`#finding-volume`) between Changes and Human assessment. Ordinary reports
   get the short explanation and a methodology link; reports with ACT/educational
   evidence get the fuller factor list. The accessible charts and calculator
   live on the public methodology page, not in every report.

The Changes section also renders a compact history-comparison fragment when a
previous correlation artifact exists. It names comparability confounders and
says that not observed is not fixed.

### Fixture measurement

Fixture: issue #461, `reports/issues/issue-461/2026-12-07T17-54-56-766Z`.

| Measure | Previous action-first baseline | Current |
| :--- | ---: | ---: |
| HTML bytes | 2,057,864 | 2,098,024 |
| HTML gzip bytes | 189,298 | 194,850 |
| DOM elements | 14,016 | 14,230 |
| Inline JavaScript bytes | 111,562 | 114,468 |
| Generation time | not recorded for this fixture | 86.1 ms |

The fixture was regenerated with:

```bash
node scripts/render-report-fixture.mjs \
  --report-dir=reports/issues/issue-461/2026-12-07T17-54-56-766Z \
  --out=.tmp/report-preview/issue-461.html
```

On 2026-12-11 the finding-volume heading changed to **Reporting more errors does
not mean an accessibility engine is better.** Regenerating the same fixture
produced 2,098,042 bytes in 58.2 ms. DOM element count and inline JavaScript
bytes were not re-measured for this text-only change. The reference comparison
report is a separate generated document; its browser validation is recorded in
[AI-SESSION-HANDOFF.md](AI-SESSION-HANDOFF.md).

### Browser validation

`node scripts/validate-remediation-report.mjs --report=.tmp/report-preview/issue-461.html --browser=chromium`
passed: 25 backlog cards, five labelled filters, filter and URL-state checks,
JSON/Markdown downloads, no-JS backlog visibility, light and dark axe runs with
zero violations (2 incomplete contrast checks in each mode), 320px
`scrollWidth === clientWidth`, print and forced-colours checks.

This is Chromium + axe verification. It is not screen-reader, Firefox or WebKit
verification.

The new methodology page, ACT outcome page and synthetic Goose reference report
were also checked in Chromium: light/dark axe zero violations, 320px reflow,
forced-colours emulation, no-JS matrix/calculator and no-JS discrepancy records.
Those checks are recorded in `docs/AI-SESSION-HANDOFF.md`.

### Historical-report caveat

A historical `report.json` that predates `evidenceSummary` is rendered from its
existing observations/correlation when available. If no observation artifact
exists, the panel reports `Unavailable` rather than inventing zeroes. Existing
report anchors and the remediation-first order are retained.


## Advisory section validation (2026-12-13)

The Phase 4 advisory section was validated against the real #401 report with
the canonical summary attached:

- Generated HTML: 2,369,069 bytes, 67 remediation cards.
- Playwright Chromium: no axe violations in light or dark themes
  (`color-contrast` remained incomplete, not a pass).
- 320px reflow: `scrollWidth = clientWidth = 320`.
- No-JavaScript fallback: 67 cards and 67 Markdown group links.
- Filters, combined filters, JSON/Markdown downloads, copy feedback, print
  filters hidden, and forced-colours checks passed.
- The advisory table is wrapped in `.table-wrapper` so long native rule names
  scroll inside the table instead of widening the page.

The command used was:

```sh
node scripts/validate-remediation-report.mjs   --report=/tmp/open-scans-401-advisories.html   --browser=chromium
```

This validates Chromium only; no screen-reader or cross-browser claim is made.

## Equal Access review items (2026-12-25)

Equal Access potential violations and manual checks are listed by rule in a
disclosure under supporting evidence (`#equal-access-review`) and linked from the
"Manual testing needed" line. They are not in the priority, shared-fix or backlog
counts. Reports without review items have no such section.

Measured on the issue #461 fixture. "With items" adds the same 19 live review
items to every page, so its counts are synthetic.

| Measure | Before | After, no items | After, with items |
|---|---:|---:|---:|
| HTML bytes | 2,098,052 | 2,098,263 | 2,100,876 |
| HTML gzip bytes | 194,867 | 194,902 | 195,497 |
| DOM elements | 14,234 | 14,234 | 14,272 |
| Inline JavaScript bytes | 112,793 | 112,793 | 112,793 |
| Generation time, one run (ms) | 72.1 | 77.6 | 66.7 |

`scripts/validate-remediation-report.mjs` passed in Chromium on the "with items"
report. The new section had no axe violations in light, dark or 320px views,
`scrollWidth = clientWidth = 320`, and its disclosure opened from the keyboard
without JavaScript. No screen-reader or cross-browser check was done.

## User-preference evidence (2026-12-27)

The optional P3a section is rendered only when `summary.userPreferenceEvidence`
exists. It sits inside supporting evidence, after the optional transcript and
before Equal Access review items, as `<section id="user-preference-evidence">`.
The generated summary itself comes from `user-preference-evidence.json`; its
page objects, selectors and source URLs stay in that sidecar.

Measured on the issue #461 fixture with the synthetic
`report-summary-sample.json` summary (one page, eight preference rows).

| Measure | Before (no field) | With generated summary |
|---|---:|---:|
| HTML bytes | 2,098,358 | 2,102,799 |
| HTML gzip bytes | 194,912 | 195,638 |
| DOM elements | 14,230 | 14,326 |
| Inline JavaScript bytes | 115,699 | 115,699 |
| Generation time, 5-run median (ms) | 58.6 | 57.5 |

The delta is +4,441 HTML bytes (+0.21%), +726 gzip bytes (+0.37%) and +96 DOM
elements (+0.67%); JavaScript is unchanged. Generation timing is not a
controlled benchmark. Reports without the field are unchanged and get no
section.

`scripts/validate-remediation-report.mjs` passed in Chromium on the generated
report: 25 remediation cards, no axe violations in light/dark (two
`color-contrast` nodes incomplete), 320px reflow `scrollWidth = clientWidth =
320`, 25 cards and links without JavaScript, filters and downloads, print, and
forced-colours checks. This was Chromium only; no screen-reader or
cross-browser claim is made. The table is a named, keyboard-scrollable region
with caption, column headers and row headers.

## Anchor links beside headings (2027-01-02)

Screen reader transcripts showed section names such as "Start here: priority fixes
Link to Priority fixes section". The "#" anchor links now sit beside the headings
instead of inside them. Every anchor still works and the layout is unchanged.

Measured on the issue #401 fixture:

| Measure | Before | After |
|---|---:|---:|
| HTML bytes | 2,657,410 | 2,657,629 |
| HTML gzip bytes | 201,949 | 202,017 |
| DOM elements | 14,239 | 14,250 |
| Inline JavaScript bytes | 112,821 | 112,821 |
| Render script, 3-run median (ms) | 265 | 229 |

`scripts/validate-remediation-report.mjs` passed in Chromium. Orca announced the
section as "Start here: priority fixes region" in an automated local run. That is not a
session with a screen reader user.
