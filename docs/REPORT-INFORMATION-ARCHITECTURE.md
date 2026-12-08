# Report information architecture: remediation first

**Status:** Phase 1 implemented on `feat/remediation-first-report`.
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
| Engine accordions | All findings (interim) | `#accordion-*` retained; cross-engine grouping is Phase 2. |
| Native warnings | Supporting technical evidence | `#engine-warnings` retained. |
| AI remediation suggestions | Supporting technical evidence | `#remediation-heading` retained when present. |
| Replication instructions | Supporting technical evidence | `#section-replication` retained. |
| New | Priority fixes, shared fixes, beyond AA, manual priorities, reliability note | `#priority-fixes`, `#shared-fixes`, `#improvements`, `#human-assessment`. |

All old anchors that had a real target remain. `#section-issues` remains on the
"All findings" heading; the new section wrapper uses `#issues`.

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
- 45 actionable groups (3 exist only on unreliable pages);
- priority counts: P0 5, P1 9, P2 24, P3 7;
- 32 groups with at least two reliable pages.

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
| HTML bytes | 1,493,043 | 1,524,934 | +31,891 (+2.14%) |
| DOM elements | 12,665 | 13,115 | +450 (+3.55%) |
| Inline JavaScript bytes | 109,022 | 109,700 | +678 (+0.62%) |
| Fixture generation time (single run) | 86.7 ms | 36.5 ms | not a benchmark |

The report remains a single static HTML file. No client framework, report API
or extra scan step was added. Generation time is reported for transparency, not
as a performance claim; single runs vary with machine load.

## Accessibility and verification

Added tests:

- `tests/unit/remediation-priority.test.mjs` — priority rules, AAA handling,
  unknown values, page-count exclusion, deterministic ordering.
- `tests/unit/remediation-view.test.mjs` — overview, action titles, escaping,
  shared-fix hypotheses, beyond-AA wording, manual priorities table.
- `tests/unit/report-remediation-first.test.mjs` — integration order, real
  overview counts, challenge exclusion, nav resolution, unique IDs, no score.
- `tests/unit/interactive-report.test.mjs` — updated section-order and anchor
  expectations.

The report-related suite passed locally: **197 tests, 0 failures** across the
interactive report, assessment report, correlation report, index generator and
the three new test files. `actionlint` was used for the workflow changes in the
preceding queue PR; the report change does not alter workflows or scan behavior.

Not performed in this session: real browser/assistive-technology testing,
axe-core on the generated fixture, forced-colours and print rendering, and the
task-based developer usability evaluation. These remain required before the
redesign can be called complete.

## Unresolved limitations and next phases

1. **Cross-engine remediation groups.** The priority list is one group per
   native rule. `link-name` and `SIA-R11` still appear separately. Phase 2 should
   merge related findings without double-counting distinct targets.
2. **Markdown issue exports and remediation backlog JSON.** Phase 4.
3. **ARRM responsibility filter UI.** The report shows primary/supporting roles
   but does not yet filter by them. Phase 4.
4. **AAA opportunities.** Phase 1 lists them; Phase 5 should add evidence-based
   design-token/component guidance.
5. **Challenge classification.** The current 403/429/503 + title rule is
   conservative but not authoritative. Phase 6 should add response/body and
   redirect evidence without bypassing protections.
6. **Supporting-evidence heading hierarchy.** Several supporting sections still
   expose h2 headings under the supporting-evidence h2. Phase 1 avoided a large
   renderer rewrite; later work should demote them consistently.
7. **Historical data.** Compact reports omit pattern/change data; the before/after
   fixture is honest about that. A full-evidence rerun would exercise those paths.
