# AI Usage History

This document records how generative AI tools have contributed to the development and maintenance of [Open Scans](https://github.com/mgifford/open-scans).

Open Scans uses AI-assisted development while maintaining a distinction between AI-generated suggestions, automated scanner observations, independently reviewed evidence, and decisions made by project maintainers.

This history was consolidated from the project's original README AI disclosure on November 20, 2026.

## Purpose

AI transparency is part of the project's commitment to openness, accountability, accessibility, and digital sustainability.

This document provides a historical record of significant AI-assisted development, including the tools used, their contributions, and the periods in which they were used.

It is not an independent audit of every contribution. Records reflect previously documented AI involvement. Git history, pull requests, tests, and review evidence remain the authoritative sources for individual changes.

The [README](../README.md) provides a concise public disclosure. This document contains the more detailed history.

## How AI has been used

Generative AI has assisted with:

- Developing and maintaining accessibility scanning modules.
- Implementing multi-engine testing, ACT mappings, and cross-engine comparisons.
- Creating and improving accessibility reports and visualizations.
- Developing performance investigation and evidence-reuse capabilities.
- Writing tests, debugging failures, and reviewing changes.
- Drafting and improving documentation.
- Developing GitHub Actions workflows and automation.
- Reviewing dependencies, security practices, and accessibility requirements.
- Investigating integrations with related open-source projects.

AI assistance does not imply that generated code or documentation has been independently verified.

## AI used during operation

Open Scans distinguishes AI-assisted development from AI used while the software is running.

### Standard accessibility scanning

Normal accessibility scans use established accessibility testing engines, including:

- axe-core
- Siteimprove ALFA
- IBM Equal Access Checker
- AccessLint

The standard scanning pipeline does not require a generative AI model.

Scanner findings must retain their source, rule identifiers, testing context, and supporting evidence.

### Optional AI-assisted analysis

The project has documented optional AI functionality, including:

- The `REMEDIATE` keyword in scan requests.
- The on-demand AI Accessibility Review workflow.

These features have used the GitHub Models API with `gpt-4o-mini` to generate natural-language findings and remediation suggestions.

They are designed to be explicitly activated rather than automatically invoked during ordinary scanning.

Model choices and operational capabilities may change. The current implementation and workflow configuration should be consulted before making claims about which models are deployed.

AI-generated explanations are not equivalent to independently verified accessibility findings.

### Browser-based AI

The project has not enabled built-in browser AI features such as the Chrome AI APIs as part of its standard operation.

Future runtime AI features should require explicit activation and follow the project's [sustainability policy](../SUSTAINABILITY.md).

## Historical development records

The following records are retained from the original README AI disclosure. They describe previously reported contributions, including work involving tools, dependencies, or features that may subsequently have changed.

These records preserve the original model/tool names, reported activities, and development periods.

| Model / tool | Contribution | When used |
|---|---|---|
| GitHub Copilot Coding Agent (GPT-5.4 mini) | Report taxonomy updates, ACT alignment dedupe, interactive report rendering, and unit test adjustments | June 2026 |
| GitHub Copilot (GPT-4-class via OpenAI Codex) | Code generation, CI workflow authoring, documentation drafting | Throughout development |
| GitHub Copilot Chat (GPT-4-class) | Code review, debugging, policy drafting, iterative PR feedback | Throughout development |
| GitHub Copilot Coding Agent (Claude Sonnet 4.5) | Automated PR implementation; AI disclosure instructions in `AGENTS.md` and the original README | March 2026 |
| GitHub Copilot Coding Agent (claude-sonnet-4.5) | Cross-engine deduplication, WCAG overlap display, issue fingerprinting for historical tracking | March 2026 |
| OpenAI API assistant | Documentation drafting and editing for the scan report Definition of Done in `FEATURES.md` | May 2026 |
| GitHub Copilot Coding Agent (Claude Sonnet 5) | Accessibility engine dependency upgrades involving axe-core, accessibility-checker, AccessLint, and QualWeb packages | August 2026 |
| GitHub Copilot Coding Agent (claude-sonnet-4.6) | Accessibility-first Copilot prompt files and `AGENTS.md` documentation | March 2026 |
| GitHub Copilot Coding Agent (claude-sonnet-4.6) | Visible Bug ID display in HTML reports | April 2026 |
| GitHub Copilot Coding Agent (claude-sonnet-4.6) | README improvements, badges, Mermaid diagram, table of contents, engine table, development section, and URL limit fix | April 2026 |
| GitHub Copilot Coding Agent (claude-sonnet-4.6) | Related Projects section and o-hat-scanner feature comparison | April 2026 |
| GitHub Copilot Coding Agent (claude-sonnet-4.6) | Accessibility tools navigation connecting Top Task Finder, Open Scans, and Alt Text Scan | April 2026 |
| GitHub Copilot Coding Agent (claude-sonnet-4.6) | AI Accessibility Review workflow and `scanner/review-source.mjs`, inspired by GitHubNext daily-accessibility-review | April 2026 |
| GitHub Copilot Task Agent (GPT-5-class) | Dark-mode report link contrast improvements and unit tests | May 2026 |
| GitHub Copilot Coding Agent (GPT-5-class) | Generic Playwright accessibility tests using `@axe-core/playwright` | May 2026 |
| GitHub Copilot Task Agent (GPT-5-class) | Dedicated Playwright testing command and workflow integration | May 2026 |
| GitHub Copilot Task Agent (GPT-5-class) | Reproducible scan context supporting viewport, colour scheme, and browser selection | May 2026 |
| GitHub Copilot Task Agent (GPT-5-class) | Workflow trend persistence and generated `trends.json` files | May 2026 |
| GitHub Copilot Task Agent (GPT-5-class) | BDD acceptance tests using Gherkin, Cucumber, Playwright, and CI quality gates | May 2026 |
| GitHub Copilot Coding Agent (GPT-5.4 mini) | Playwright upgrade to address browser installation problems | June 2026 |
| GitHub Copilot Coding Agent (GPT-5.4 mini) | QualWeb runtime module resolution and dependency correction | June 2026 |
| GitHub Copilot Coding Agent (GPT-5-class) | Additional QualWeb dependency resolution and regression tests | July 2026 |
| Claude Code (claude-sonnet-5) | ALFA rule metadata verification and correction against installed packages and published rule descriptions; dependency upgrades and engine-version monitoring | July 2026 |
| Claude Code (claude-sonnet-5) | Duplicate page title analysis, scan summaries, Markdown reporting, and unit tests | July 2026 |
| Claude Code (claude-sonnet-5) | Versioned cross-project accessibility fingerprints and replacement of misleading resolved-issue terminology with `notObserved` semantics | July 2026 |
| big-pickle (opencode) | Secret redaction in scan artifacts, regression tests, and GitHub push-protection safeguards | September 2026 |

### December 2026: independent export evaluation (follow-up to #526/#527)

Development was assisted by DeepSeek Harness (`deepseek-flash`) under human
maintainer review.

| Work | Contribution |
|---|---|
| Independent evaluators | Added `scripts/evaluate-earl-export.mjs` and `scripts/evaluate-technology-observation.mjs` that consume only published artifacts and source evidence, expand JSON-LD with remote loading blocked, and recompute references/counts/denominators |
| Real-evidence run | Evaluated stored evidence for issue-521, issue-473 and the capped issue-436 case; recorded machine-readable results under `docs/evaluations/2026-12-25/` |
| Defect found and fixed | Found that EARL coverage included every installed engine version as if requested; scoped coverage to requested/observed engines, added a regression test, re-exported and re-evaluated (21/21 checks on both reports) |
| Gaps recorded | Historical exports lack explicit outcomes; no real-report component candidates were produced; default-cap artifact size reached 50.7 MB; no live opt-in scan or blind Goose-lab comparison was performed |
| Live follow-up (2026-12-26) | A two-page all-engine opt-in scan produced 3,199 EARL assertions, including 2,700 explicit outcomes; the independent evaluator passed 20/20 applicable checks and an export-off control matched counts and IDs |

### December 2026: scanner workflow and target-boundary hardening (PR #575)

Development was assisted by DeepSeek Harness (`deepseek-flash`) under human
maintainer review.

| Work | Contribution |
|---|---|
| Workflow separation | Split `scan-request.yml` and `performance-scan.yml` into read-only scan jobs and separate write-capable publish jobs, using short-lived artifacts and job outputs; scan checkouts do not persist credentials |
| Private-address policy | Blocked the reported IPv4/IPv6 and hostname bypasses, added DNS-validated target checks, and made scan/crawl fetches and Playwright navigation revalidate redirect targets |
| Browser sandbox | Removed `--no-sandbox` and `--disable-setuid-sandbox` from QualWeb and Lighthouse launch flags |
| Verification | Added security-boundary tests for job permissions, bypasses, DNS failures, every-hop redirect checks and the browser guard; full suite and lint are recorded in the PR and handoff |

Residual browser/subresource and DNS-rebinding limits are documented in
[SCANNER-SECURITY-BOUNDARIES.md](SCANNER-SECURITY-BOUNDARIES.md). The read-only
job and artifact boundary, not a claim of a complete network sandbox, are the
primary containment for a browser process handling an untrusted page.

### December 2026: user-preference P1o reduced-motion-gated animation API weak signals (#556, PR #591)

Development was assisted by DeepSeek Harness (`deepseek-flash`) under human
maintainer review.

| Work | Contribution |
|---|---|
| Gated motion tokens | Records `getAnimations()` and `requestAnimationFrame()` as reduced-motion weak signals only when the same script source has a literal reduced-motion `matchMedia()` query |
| False-positive boundaries | Animation API usage alone, comments and quoted examples do not match; the token does not prove motion is gated, necessary or problematic |
| Evidence honesty | Added an explicit limitation, collector 1.12.0 and regenerated sample/measurement |
| Verification | Added golden-vector and passive-builder coverage plus the existing Chromium suite; full results are in the PR and handoff |

This remains static source-token evidence only. It does not execute scripts,
observe animations, or prove runtime or applied behaviour.

### December 2026: user-preference P1n preference-associated storage tokens (#556, PR #590)

Development was assisted by DeepSeek Harness (`deepseek-flash`) under human
maintainer review.

| Work | Contribution |
|---|---|
| Storage-key tokens | Added candidate tokens for direct `localStorage`/`sessionStorage` `getItem`, `setItem`, `removeItem` calls and dot-property access with static preference-related key names |
| Preference mapping | Maps a small English-first term list to `colorScheme`, `contrast`, `reducedMotion`, `reducedTransparency`, `reducedData` or `monochrome`; unrelated storage keys do not match and stored values are never read |
| Evidence honesty | Records that key-name matching is a heuristic and does not prove a stored value, user choice or applied preference; collector 1.11.0 and regenerated sample/measurement |
| Verification | Added golden-vector and passive-builder coverage plus the existing Chromium suite; full results are in the PR and handoff |

This remains static source-token evidence only. It does not execute scripts,
read storage values, or prove runtime or applied behaviour.

### December 2026: user-preference P1m theme-attribute source tokens (#556, PR #586)

Development was assisted by DeepSeek Harness (`deepseek-flash`) under human
maintainer review.

| Work | Contribution |
|---|---|
| Theme-state tokens | Added candidate `colorScheme` tokens for `dataset.theme`, static `data-theme` attribute calls and `data-theme` selectors |
| False-positive boundaries | Comments, quoted examples, ordinary object keys, unrelated attributes and unrelated selectors do not match; optional chaining is accepted |
| Evidence honesty | Added a limitation that theme state does not prove a chosen preference or presentation change; collector 1.10.0 and regenerated sample/measurement |
| Verification | Added golden-vector and passive-builder coverage, including Chromium execution of the existing browser suite; full results are in the PR and handoff |

This remains static source-token evidence only. It does not execute scripts,
inspect computed style, or prove runtime or applied behaviour.

### December 2026: user-preference P1l preference API and listener tokens (#556, PR #585)

Development was assisted by DeepSeek Harness (`deepseek-flash`) under human
maintainer review.

| Work | Contribution |
|---|---|
| Preference API tokens | Added static `navigator.preferences` property matches for five experimental preference properties, including optional chaining; directly chained `requestOverride`/`clearOverride` calls become override-candidate tokens |
| Direct listener tokens | Added `matchMedia-listener` candidates for directly chained `addEventListener("change", ...)` and legacy `addListener(...)` calls |
| Boundaries | Comments, quoted examples, unknown properties, non-change events and separately held MediaQueryList listeners do not match; candidates do not prove the API exists, listener registration or an effect |
| Verification | Added/extended golden vectors and passive evidence tests, including real Chromium coverage; collector 1.9.0 and regenerated sample/measurement; full results are in the PR and handoff |

This remains static source-token evidence only. It does not execute scripts,
call the User Preferences API, observe listeners, or prove runtime or applied
behaviour.

### December 2026: user-preference P1k inline JavaScript source tokens (#556, PR #584)

Development was assisted by DeepSeek Harness (`deepseek-flash`) under human
maintainer review.

| Work | Contribution |
|---|---|
| Inline capture | Reads bounded `textContent` from classic and module inline `<script>` elements already in the top-level document; skips `src`, empty and non-JavaScript script blocks |
| Static token evidence | Reuses the P1i recognizer for `script-token` candidate implementation observations with page URL, script selector, token and source offset |
| Coverage honesty | Adds inline script count and character caps and records limits, read failures and malformed text as partial coverage; collector 1.8.0 and regenerated fixture/sample/measurement |
| Verification | Added provenance, type-filter and cap tests, including real Chromium coverage; full results are in the PR and handoff |

This is static source-token evidence only. It does not execute scripts, inspect
inline event-handler attributes, observe listeners, or prove runtime or applied
behaviour.

### December 2026: user-preference P1j delivered-script source capture (#556, PR #583)

Development was assisted by DeepSeek Harness (`deepseek-flash`) under human
maintainer review.

| Work | Contribution |
|---|---|
| Bounded capture | Generalized the response-source capture helper to record up to 32 script response bodies from the existing navigation, with per-script and total byte caps and a timeout; no extra request |
| Static token evidence | Passed captured text through the P1i recognizer and recorded `script-token` candidate implementation observations with source URL, origin, token and offset |
| Coverage honesty | Recorded capture cap, timeout and malformed/unreadable body issues as partial coverage; collector 1.7.0 and regenerated sample/measurement |
| Verification | Added resource-separation, cap, failure and Chromium navigation tests; full results are in the PR and handoff |

This is static source-token evidence only. It does not execute scripts, inspect
inline script text, observe listeners, or prove runtime or applied behaviour.

### December 2026: user-preference P1i literal JavaScript source tokens (#556, PR #581)

Development was assisted by DeepSeek Harness (`deepseek-flash`) under human
maintainer review.

| Work | Contribution |
|---|---|
| Script-source recognizer | Added dependency-free literal matchMedia query and navigator.connection.saveData recognition, masked comments and quoted examples, and retained source offsets |
| Shared input | Added optional scriptSource to record/JSONL input with a 60,000-character cap; candidates are confidence candidate, not runtime evidence |
| Verification | Added a golden vector with comment/string/dynamic-query negatives and malformed-input tests; full suite result is in the PR and handoff |

This is lexical script-source scanning only. It does not execute or instrument
scripts, capture script bodies or prove listener/effect behaviour.

### December 2026: user-preference P1h color-scheme meta evidence (#556, PR #580)

Development was assisted by DeepSeek Harness (`deepseek-flash`) under human
maintainer review.

| Work | Contribution |
|---|---|
| Meta evidence | Reads bounded `meta[name="color-scheme"]` content in the existing passive page pass and reuses the existing light/dark declaration classifier |
| Evidence shape | Adds `html-attribute` implementation observations with selector provenance, explicit read-error coverage and an eight-entry cap; collector 1.6.0 |
| Verification | Extends the Chromium passive test and regenerates sample/measurement; full suite result is recorded in the PR and handoff |

Meta content is declaration evidence, not proof that the presentation or
preference behaviour follows it. Other meta, HTML/script bodies and runtime
signals remain later.

### December 2026: user-preference P1g preference-control label candidates (#556, PR #579)

Development was assisted by DeepSeek Harness (`deepseek-flash`) under human
maintainer review.

| Work | Contribution |
|---|---|
| Pure control classifier | Added `classifyUserPreferenceControlLabels()` for already-extracted control descriptors and optional controls input to records/JSONL; English-first lexical matches with candidate confidence |
| Passive DOM collection | Collected bounded interactive controls and label-related text including aria-label, aria-labelledby, associated labels, visible text, values, alt text and placeholders; retained selector provenance |
| Verification | Added golden lookalike-negative coverage and real Chromium tests for aria-labelledby and associated labels; collector 1.5.0 fixtures regenerated |

This is not an accessible-name computation or behavioural verification.
Localized labels, control reachability and actual preference effects remain
later work.

### December 2026: user-preference P1f stylesheet source fallback (#556, PR #578)

Development was assisted by DeepSeek Harness (`deepseek-flash`) under human
maintainer review.

| Work | Contribution |
|---|---|
| Bounded capture | Added a navigation response listener for stylesheet bodies with sheet/total byte caps and a timeout; no new request is made |
| CSSOM fallback | Match denied stylesheet URLs to captured bodies, use the P1d CSS source recognizer, retain source URL/offset and candidate confidence; readable CSSOM is not duplicated |
| Coverage honesty | Oversized, unreadable and timed-out capture becomes a coverage limitation; pages with denied CSSOM remain partial; collector 1.4.0 |
| Verification | Added capture cap/failure tests and a Chromium cross-origin fallback assertion; full suite result is in the PR and handoff |

Only CSSOM-denied stylesheet bodies are used. HTML, scripts, other resources,
subresource headers, runtime signals, controls and platform settings remain
later work.

### December 2026: user-preference P1e navigation preference headers (#556, PR #577)

Development was assisted by DeepSeek Harness (`deepseek-flash`) under human
maintainer review.

| Work | Contribution |
|---|---|
| Pure header classifier | Added exact-name classification for two Sec-CH preference hints, Save-Data: on, and response Accept-CH/Critical-CH/Vary metadata with candidate confidence |
| Passive capture | Wired existing navigation request/response headers into evidence as http-request environment and http-response metadata observations; unrelated headers and cookie values are ignored; collector version 1.3.0 |
| Verification | Added header golden vectors, malformed-input/privacy tests and a Chromium navigation-header integration assertion; full suite result is in the PR and handoff |

Scope is limited to the main navigation's selected headers. Subresource
headers, response-body capture, runtime signals, controls and platform
settings remain later work.

### December 2026: user-preference P1d CSS source recognition (#556, PR #576)

Development was assisted by DeepSeek Harness (`deepseek-flash`) under human
maintainer review.

| Work | Contribution |
|---|---|
| Pure CSS-source scanner | Extended the dependency-free recognizer to mask comments, quoted strings and url() payloads, then scan @media/@import preludes and declaration-shaped CSS with source offsets |
| Shared input | Added optional `cssSource` to records and the JSONL contract with a 60,000-character cap and malformed-CSS errors; existing media/declaration inputs are unchanged |
| Verification | Added a comments/strings/offsets golden vector and malformed/oversized tests; full suite result is recorded in the PR and handoff |

This is a lexical scanner only; selectors, cascade/applicability/syntax, HTML,
headers, controls, runtime calls and browser response-body capture remain later
work.

### December 2026: user-preference P3a optional report summary (#556, PR #574)

Development was assisted by DeepSeek Harness (`deepseek-flash`) under human
maintainer review.

| Work | Contribution |
|---|---|
| Page-count summary | Added a versioned additive `userPreferenceEvidence` report summary derived only from the optional passive collection; distinct pages, outcomes and signal kinds stay separate and unknown pages are not zero |
| Accessible report | Added a static supporting-evidence heading and captioned table to HTML/Markdown, a failure note, a relative artifact link and a visible focus outline for scrollable table regions |
| Compatibility | Left legacy media-query fields, counts, paths, navigation order and anchors unchanged; reports without the field keep no section |
| Verification | Added summary/count/render integration tests, a report fixture option and summary example; Chromium validation and report size metrics are recorded in docs/REPORT-INFORMATION-ARCHITECTURE.md |

No score, conformance percentage, new browser work or model call was added.
This is reference/report integration only; broader source, language, platform
and profile work remains later.

### December 2026: user-preference P1c shared recognizer and provenance (#556, PR #573)

Development was assisted by DeepSeek Harness (`deepseek-flash`) under human
maintainer review.

| Work | Contribution |
|---|---|
| Dependency-free recognizer | Moved media-feature, declaration and token recognition into a module with no imports, browser APIs or filesystem access; kept the passive wrapper as a compatibility re-export |
| Bounded JSONL batch | Added a readline CLI that accepts parsed media/declaration records, preserves ids and ordering, reports malformed/oversized inputs, caps records and exits nonzero after errors |
| Golden vectors | Added hand-written vectors for boundaries, override-only input, multi-signal declarations, lookalike strings/urls and focus weak signals |
| Page provenance | Added an opaque URL-derived `pageKey` distinct from the redacted evidence URL, `source.origin`/`sameOrigin` attribution and `notCollected` page keys as additive optional fields |
| Verification | Added pure, CLI, provenance and compatibility tests; full lint and suite results are recorded in the pull request and session handoff |

Pure recognition handles already-extracted CSSOM-style inputs only. Static
raw-source scanning, headers/control labels, report integration and profile
execution remain later slices.

### December 2026: user-preference evidence P1b and P1a calibration (#556, PR #571)

Development was assisted by DeepSeek Harness (`deepseek-flash`) under human
maintainer review.

| Work | Contribution |
|---|---|
| P1a calibration | Ran the opt-in collector on five public Maryland Department of Health pages and recorded the bounded collection, source check and limitations; one site is not an accuracy or conformance sample |
| P1b coverage | Extended the same passive path to `prefers-reduced-transparency`, `prefers-reduced-data`, `monochrome`, `light-dark()` and system-colour keyword use with collector version 1.1.0 |
| Precision guardrails | Kept token matching to colour-bearing declarations, removed quoted/URL lookalikes, and retained separate implementation observations per relevant signal |
| Tests and artefacts | Updated the committed fixture, browser and pure tests, sample and measurement; added negative token cases and a calibration record |
| Verification | Pure and real Chromium checks, lint and full-suite results are recorded in the pull request and session handoff |

The calibration result and its scope limits are in
`docs/evaluations/2026-12-27/user-preference-p1a/`. No report field, schedule,
network fetch, preference emulation or conformance claim was added.

### December 2026: user-preference evidence P1a passive collector (#556, PR #569)

Development was assisted by DeepSeek Harness (`deepseek-flash`) under human
maintainer review.

| Work | Contribution |
|---|---|
| Passive source collector | Added an opt-in inspection of the existing page visit's accessible main-document CSSOM, inline style attributes and media attributes; no extra launch, navigation, request, interaction or emulation |
| Narrow preference slice | Records media/declaration evidence for colour scheme, forced colours, reduced motion and contrast, plus forced-colour opt-outs and outline-suppression candidates that require review |
| Explicit coverage | Reuses the P0 evidence contract with observed/no-signal/partial/error inspections, caps, time budget, redaction and a `notCollected` record for checkpoint-reused or skipped pages |
| Separate artifact | Added the versioned `user-preference-evidence-collection/1` schema and standalone `user-preference-evidence.json`; the hidden page channel stays out of report JSON, HTML, checkpoints and public outputs |
| Observable cost | Added a committed local Chromium fixture, generated example, repeatable timing/request measurement and no-extra-request browser tests |
| Verification | Pure and Chromium tests cover feature boundaries, declaration candidates, partial CSSOM, caps, malformed capture, redaction, collection validation and legacy field parity; results are recorded in the pull request and session handoff |

The collector is opt-in by CLI flag or environment variable only. It does not
add report fields, schedule changes, prototype code reuse or conformance
claims.

### December 2026: user-preference evidence P0 contract (#555, PR #567)

Development was assisted by DeepSeek Harness (`deepseek-flash`) under human
maintainer review.

| Work | Contribution |
|---|---|
| Research registry | Added 20 stable preference rows with probe/source vocabularies, platform limitations, positive and negative controls and separate WCAG/WSG guidance; EN 301 549 clause 9.7 is recorded once as clause-wide context |
| Evidence contract | Added the versioned `user-preference-evidence/1` JSON Schema and pure validator/normalizer with explicit inspection outcomes, observed vs candidate confidence, scoped no-signal states, URL redaction and native-accommodation evidence |
| Stable identity | Added a separate content-based observation identity and documented that existing `a11y/*` finding fingerprints must not change |
| Inventory and migration | Audited the existing media-query fields, consumers, report profile, ACT/EARL/technology boundaries and #546 timeout constraints; documented P1–P3 compatibility and proposed budgets |
| Provenance and boundaries | Verified the pinned prototype SHA-256, recorded its unresolved licence status, reused no prototype code, and kept the contract repository-local without claiming a shared package |
| Verification | Added pure Node tests, a synthetic evidence fixture and a reproducible baseline measurement of the committed issue-461 report; lint and test results are recorded in the pull request and session handoff |

The change adds no collector, browser run, external request, model call,
report field, schedule or conformance claim.

### December 2026: optional EARL 1.0 JSON-LD export (#526)

Development was assisted by DeepSeek Harness (`deepseek-flash`) under human
maintainer review.

| Work | Contribution |
|---|---|
| Export graph | Added a deterministic, opt-in EARL 1.0 JSON-LD exporter using the official EARL namespace, local pinned JSON-LD context and project extension namespace for provenance |
| Capture inventory | Inventoried explicit engine outcomes; captured axe passes/incomplete/inapplicable, ALFA non-failure outcomes, Sa11y good entries and Equal Access non-failure levels without changing default report counts or behaviour |
| Honest reconciliation | Added a coverage manifest for scope, execution, versions, explicit vs aggregate-only counts, caps, unresolved targets and source accounting; AccessLint counts-only passes create zero named pass assertions |
| Opt-in and publication | Added flag/environment/scan-issue settings, conditional HTML/Markdown download links, visible export failure handling, and optional artifact persistence in the scan workflows |
| Historical path | Added an offline CLI that exports from stored report/observation evidence without a rescan |
| Verification | Unit tests with an independent offline JSON-LD decoder (jsonld 9.0.0), synthetic worked example, capture/schema/opt-in/CLI/workflow tests, lint and the repository test suite recorded in the pull request and handoff |

The export remains a W3C Working Group Note-based interchange format, not a
WCAG conformance claim. No live scan, default schedule, dependency upgrade or
automatic external reporting was added.

### December 2026: technology and component evidence (#527)

Development was assisted by DeepSeek Harness (`deepseek-flash`) under human
maintainer review.

| Work | Contribution |
|---|---|
| Shared catalogue | Moved the existing technology indicators into one versioned signature catalogue (`open-scans-technology-signature-catalogue/1`) used by both the legacy report context and the opt-in observation detector |
| Detector | Added bounded page-level technology detection from already-captured rendered HTML with matched signal ids, safe redacted evidence, observed vs inferred versions and layer kinds; no extra request, browser or script interaction |
| Observation join | Added a versioned `a11y-technology-observation/1` artifact with a stable technology observation id per URL/document, per-observation links, preserved pattern/occurrence/fingerprint context and explicit missing markers |
| Component/source hypotheses | Added separate local component candidates, page-stack/local-content alternatives, stable source candidates and candidate groups with distinct-site/state counts; no ownership or causation claim |
| Opt-in and publication | Added flag/environment/issue settings, conditional HTML/Markdown link, visible failure note, offline historical CLI and optional workflow persistence |
| Verification | Synthetic fixture (Drupal, GOV.UK Frontend, React, Vue, WordPress, lookalike, blocked, iframe/shadow-root, unrelated-defect and cross-site cases), schema, tests, lint and the repository suite recorded in the pull request and handoff |

The Record a Goose Sighting blind comparison, reviewed confirmed/rejected
statuses and full fleet analytics were not performed or claimed. No live scan,
default schedule or external reporting was added.

### December 2026: conforming controls and false-positive investigation

Development was assisted by DeepSeek Harness (`deepseek-flash`) under human
maintainer review.

| Work | Contribution |
|---|---|
| Published control contract | Fetched and validated `known-controls-published/1`, `known-controls/1`, the control schema and the five supporting endpoints before implementation |
| Manifest ingestion | Added `controls[]`, `actExamples[]` and `comparisonControls[]` with distinct meanings, per-requirement expectations, ACT fixture de-duplication and relationship resolution |
| Snapshot provenance | Added allowlisted HTTPS retrieval, redirect/size/timeout policy, SHA-256 digests, ETag/Last-Modified, validation status and explicit cached/unavailable states |
| Conservative comparison | Added direct-WCAG versus ACT mapping provenance, explicit execution records, derived silence, interaction-state requirements and ambiguous-locator handling |
| Reporting | Added the conforming-control outcome matrix, per-requirement cells with evidence links, the finding-volume explanation and illustrative-data labelling |
| Review and history | Added review binding to the reference revision and a longitudinal control-evidence comparison with confounders |
| External collections | Added a small adapter boundary and handover for future educational collections without adopting the Goose schema |
| Verification | Unit tests for ingestion, matching, classification, matrix, snapshots, history and the adapter; live snapshot capture; report generation and browser checks recorded in the session handoff |

No production scan was launched, no upstream issue was submitted and the Goose
repository was not modified.

### December 2026: accessibility evidence, false positives and ACT alignment

Development was assisted by DeepSeek Harness (`deepseek-flash`) under human
maintainer review.

| Work | Contribution |
|---|---|
| Evidence model | Four separate evidence dimensions, comparison classification, review-provenance validation and transparent report counts |
| Report language | Purpose statement, automated-finding limitations, finding-volume explanation and methodology links |
| Methodology page | False-positive and false-negative explanations, public test collection limitations, accessible hypothetical charts and an investigation-cost calculator |
| Original claim preservation | Engine rule, outcome, severity, message, documentation, standards references, confidence, native classification and mapping provenance retained in observations |
| ACT laboratory | Outcome matrix, expected inapplicable comparison, mapping provenance, explicit-pass/non-reporting separation and insufficient-evidence status |
| Goose Sighting integration | Offline defect/fixture/review consumer, dataset digests, synthetic control contract and comparison CLI |
| History and collaboration | Comparability confounders, change classification, false-positive resolution history, engine profiles and upstream workflow |
| Verification | Unit tests, lint, Chromium/axe report validation, methodology/ACT page validation and no-JS checks |

Limitations are recorded in the session handoff. No production scan or upstream
issue submission was performed.

### November 2026: Accessibility comparison and reporting

The following development was attributed to DeepSeek Harness (`deepseek-flash`).

| Work | Contribution |
|---|---|
| Phase A | Baseline-to-comparison accessibility reports, identity matching, page mapping, coverage classifications, exports, fixtures, tests, and documentation |
| Phase B | Optimization accessibility investigation, scenarios, concern mapping, manual verification, schemas, and conformance boundaries |
| Phase C | Component and semantic-region evidence, explicit identifier preservation, selector-derived region candidates, ACT rule IDs, indexes, and exports |
| Phase D | Optional external investigation references, validation, linkage, metadata boundaries, schemas, and tests |
| Phase E | Accessible comparison report interface, section navigation, summaries, evidence disclosures, and manual verification |
| Phase F | Complete comparison exports, CSV metadata, compatibility, formula-injection protection, tests, and documentation |
| Pattern inventory | Unique accessibility pattern grouping, semantic container candidates, and JSON, Markdown, HTML, and CSV exports |
| Locator coverage | Equal Access DOM locator retention, coverage metrics, tests, and documentation |
| Accessibility context | Occurrence-level evidence for Firefox Energy Scanner integration |
| Selector types | Explicit selector types, engine-aware classification, and tests |
| Performance execution | Issue-driven dispatcher, GitHub Actions workflow, local validation, and documentation |
| Session handoff | Cross-project development context and lessons for future AI work |

### November 2026: Performance investigation

The following development was attributed to DeepSeek Harness (`deepseek-flash`).

| Work | Contribution |
|---|---|
| Phase 0 | Repository/provider assessment, architecture decision record, `PERF:` request contract, deterministic parser, schema, issue template, validation workflow, and tests |
| PR 2 | `performance-evidence/1` schema, evidence merging and validation, provider adapters, safe evidence loader, reuse-only runner, fixtures, tests, and documentation |
| PR 3 | Pinned Lighthouse provider, bounded page selection, family coverage, evidence reuse, DNS/redirect preflight, artifact retention, and cost reporting |
| PR 4 | Targeted Sitespeed Docker provider, sustainable parsing, bounded investigations, CO2 provenance, safety limits, tests, and documentation |
| PR 5 | Cross-page investigation schema and engine, observation deduplication, phase classification, candidate ranking, bidirectional indexes, tests, and documentation |

### November 2026: Cross-project integration

The following work was attributed to DeepSeek Harness (`deepseek-flash`).

- Reviewed and merged Firefox Energy Scanner PRs #63 and #64.
- Accepted PR #62 as an opt-in preview.
- Documented the same-viewport protocol and component-attribution policy.
- Investigated a Playwright dependency installation failure on Ubuntu 26.04 runners.
- Recorded the runner-image pin and CI troubleshooting guidance.
- Later removed the temporary Ubuntu 24.04 pin after verifying browser installation and launch on Ubuntu 26.04.

### November 2026: Multi-engine evidence

The following development was attributed to DeepSeek Harness (`deepseek-flash`).

| Phase | Contribution |
|---|---|
| P0 | Normalized `a11y-observation/1` model, conservative repeat detection, Equal Access and AccessLint observations, evidence reprocessing, schema, and tests |
| P1 | Deterministic DOM index, target resolution, CSS/XPath/HTML locator handling, ambiguity reporting, and document hashing |
| P2 | Rule-semantics registry, provenance-aware ACT mapping, cross-engine correlation, disagreement classifications, and stable issue identity |
| P3 | ACT registry, verified versus candidate mappings, engine-version alignment, metadata provenance, ACT 1.1 rule types, and correlation-derived consensus |
| P4 | Accessible Markdown and HTML evidence reports, engine matrices, disclosures, filtering, explicit empty states, and injection-safe rendering |
| P5 | Historical comparison, change attribution, `not-observed` semantics, and ACT laboratory cohort tracking |
| P6 | Version-controlled manual review format, validation, CLI application, unmatched-decision reporting, schema, and tests |
| P7 | ACT laboratory per-target outcomes, declared-target resolution, reviewed/unreviewed distinctions, browser-context limitations, and tests |
| P8 | ACT rule coverage reports, W3C rule links, engine mappings, missing observations, review flags, and `act-coverage.json` |
| P9 | ALFA EARL parsing for absolute XPath targets, text-node resolution, engine messages, and tests against the actual ALFA CLI |
| P10 | Retired QualWeb from reports, added an accessible on-this-page navigation, and reordered the evidence sections after the summary |
| P11 | Verified ACT mappings from the W3C implementation reports for Alfa, AccessLint, and Equal Access, registered report-only ACT rules, and removed candidate mappings contradicted by those reports |
| P12 | Sa11y engine integration: pinned headless adapter, native rule and classification preservation, engine selection, report and ACT-mapping integration, tests and limitations documentation |
| P13 | Evidence reporting for silence and scope: mapped-but-silent engines, single-engine findings, unmapped native rules, preserved axe frame paths, and the frame-scope caveat |
| P14 | Committed, reproducible extraction of W3C report-derived ACT mappings: fail-closed refresh, deterministic sorted overlays, added/removed diff summary, offline HTML fixtures, and refresh documentation |
| P15 | Browser-executable scoping: Chromium's Puppeteer path no longer leaks into WebKit/Firefox Playwright launches, restoring axe-core and Sa11y for random-browser scans |

### November 2026: Assessment coverage and manual assessment (Phase 1)

The following development was attributed to DeepSeek Harness (`deepseek-flash`).

| Work | Contribution |
|---|---|
| Phase 0 | Audit of the existing scanner and report pipeline, engine evidence, ACT registry and baseline performance; upstream Accessibility Insights licence and rule-configuration review at commit `97ad835`; reuse manifest and outstanding-review list |
| Catalogue | Vendored, versioned and content-hashed WCAG Spine snapshot, strict validation, fail-closed refresh script, provenance record, catalogue projection |
| Rule execution manifest | Per-engine execution status, outcome counts, observed and failing rule identifiers, rule-granularity limits, frame and resource limitations, built from existing artifacts only |
| Coverage | Per-criterion coverage model, automation limitations, explicit-denominator counts, report section with filters and target-level rows |
| Manual assessment | 20 independently authored procedures across three pathways, manual barrier recording, professional and experiential evaluation records |
| Portability | `a11y-assessment-document/1` schema and validator, local storage adapter with honest failure states, JSON export, validated import, merge with conflict preservation, per-report reset |
| Issue reporting | Record-to-Markdown and JSON issue reports with explicit placeholders, snippet redaction, clipboard and fallback actions |
| Report integrity | One `<main>` landmark fix, escaped scan title in both HTML and inline JSON, `<`-escaped embedded JSON |
| Verification | 1092 unit tests, 1 pre-existing ISO-week failure; real `file://` WebKit validation with axe (0 violations after the landmark fix), save/restore, and no-JavaScript contract |
| Documentation | Architecture, data schema, manual assessment, resource budget, attribution and VITAL handoff documents |

Limitations recorded in this work:

- No Accessibility Insights code was imported, and the assessment definitions and
  injected keyboard modules were not inspected.
- Assisted collectors, keyboard/focus assessment and user journey UI are not
  implemented.
- The axe-tag comparison (`wcag22aa`) has not been performed.
- The report's own axe scan still returns two *incomplete* checks that were not manually
  verified: `aria-prohibited-attr` on `.stat-inline`, and `color-contrast` on short count
  text.
- Chromium and Firefox were not validated for the assessment workspace; only WebKit was
  exercised from `file://`.

#### Assisted collectors (Phase 3a)

Design and implementation in PR #438 on `docs/assessment-phase-3-design`. The work is
opt-in and does not change the default scan.

| Work | Contribution |
|---|---|
| Design | `docs/ASSESSMENT-ASSISTED-COLLECTORS.md`: why capture is a separate pass, the `a11y-assisted-collectors/1` contract, the AccName 1.2 subset, a signal catalogue with "does not mean" lines, caps, budget targets, failure and exit-code rules, and the 3a/3b/3c rollout |
| Capture | Browser extractor for headings, images, links and the `aria-labelledby` graph; sequential capture; duplicate-final-URL handling; `assessment-collectors.json` written beside the Phase 1 artifacts |
| Gate | `--assisted` / `OPEN_SCANS_ASSISTED` opt-in with positional arguments preserved; no browser, navigation or artifact without it |
| Validation | Contract validator that rejects verdict fields, unknown signal ids, malformed or duplicate ids and false completion; fixture runner asserting names, signals, caps and id stability |
| Verification | 15 unit tests; two-page WebKit fixture run (7 headings, 6 images, 7 links, 13 signals); full suite 1109 tests with the known ISO-week failure unchanged |
| Boundaries | No report surface (3b), no workflow opt-in (3c), no overhead measurement, WebKit only |

### November 2026: Assessment quality gate

The following development was attributed to DeepSeek Harness (`deepseek-flash`).

| Work | Contribution |
|---|---|
| Weekly trend correctness | ISO week grouping now uses the UTC calendar date of the `scannedAt` instant instead of local calendar fields; the bucket label is formatted in UTC, so the weekly view no longer shifts west of UTC |
| Regression test | A child-process test runs the same reports under `TZ=UTC` and `TZ=America/Toronto` and requires identical buckets, week keys and labels |
| CI gate | `.github/workflows/unit-tests.yml` runs `npm run lint` and `npm test` on every pull request and on `main`, with read-only permissions and run cancellation; browser-dependent tests skip by design and the skip count stays visible |

Verified in CI on 2026-11-26: workflow run `45923187615` passed in 2m53s, including
the Chromium install and the full suite. Limitations recorded: the opt-in browser
validators are not part of the gate; the full suite still scans the repository's
committed report artifacts (about 3.7 GB), which is slow but bounded by the job timeout.

### November 2026: Assisted element inventory (Phase 3b)

The following development was attributed to DeepSeek Harness (`deepseek-flash`).

| Work | Contribution |
|---|---|
| Inventory | Per-page headings, images and links rendered inside the manual assessment section, with accessible names, deterministic signals and stated limits; readable without JavaScript |
| Record link | Per-row prefill of page, locator, name, snippet, collector item id and suggested procedure; `elementIdentity.collectorItemId` added as an optional validated field |
| Report integration | Atomic post-collection re-render of `report.html`, one `report.md` line, redaction of the artifact before it is written, honest no-capture state |
| Verification | 9 unit tests, a committed WebKit validator (`validate:assessment-inventory`), a full-suite run and a measured overhead |
| Measurement | 6 pages: 13.5 s added (5.8% of the reference scan against a 5% target), 1,254 items, 1.85 MB artifact, +1.53 MB report |

Limitations recorded: the 5% wall-clock target is missed and the budget decision is left
to the maintainer; 25-page runs, Chromium/Firefox and memory are unmeasured.

### November 2026: Collector name-graph fix

| Work | Contribution |
|---|---|
| Defect | A 200-node name-graph cap blanked every name after the 200th item on a page; 393 of 742 signals on the measured six-page artifact were false `link-name-empty` signals |
| Name capture | Every collected item now gets a name node; only nodes first reached through `aria-labelledby` are capped. Missing names are `captured: false` / `not-captured`, not empty |
| Accessible names | `aria-labelledby` reads an image's `alt` and concatenates all references; text and name truncation is recorded |
| Capture state | A total-item-cap trim is `partial`; duplicate and cap shortfalls are reported separately |
| Report | Single colour scheme and name-graph caps are stated; `report.md` only claims an inventory when the HTML re-render succeeded |
| Publish path | All three scan workflows copy `assessment-coverage.json` and `assessment-collectors.json` when present |
| Verification | 1124 tests, 1123 pass, 0 fail, 1 skipped; WebKit inventory and collector validators pass; a 250-link fixture page and a synthetic 252-link page resolve every name |
| Measurement | 6 pages: 1,253 items, 349 signals, 1.95 MB artifact, 14.5–16.7 s at the default settle |

Limitations recorded: the 25-page targets, JS-heavy pages, Chromium/Firefox collector
runs and peak memory remain unmeasured.

### November 2026: Phase 3c assisted-scan opt-in

| Work | Contribution |
|---|---|
| Opt-in | Issue-template checkbox, `ASSISTED:` title keyword and `Assisted: yes` body line parse to `request.assisted`; a colon is required for the title keyword so an ordinary title does not opt in |
| Gate | `run-scan` reads the parsed request alongside the CLI flag and environment variable; the default scan stays unchanged and launches no collector browser |
| Cost note | The issue template states 5 s per captured page (about 30 s for six pages; the production reference run measured 4.8 s/page) and about 1.95 MB, the top-document and no-interaction limits, and that the inventory is not a finding or conformance result |
| Verification | Lint, 1131 tests (1130 pass), 4/4 BDD scenarios, and 83 parse-issue tests covering the checkbox, title keyword, body line, default false, no-colon false positive and non-boolean validation |

Limitations recorded: no real production assisted issue has run yet; 25-page runs,
JS-heavy pages, peak memory and Firefox remain unmeasured.

### November 2026: first assisted production retry

| Work | Contribution |
|---|---|
| Redaction crash | The first real assisted scan held a frozen caps object in the artifact and the in-place redaction pass wrote every property back; the pass now writes only changed strings, and `buildCollectorArtifact` snapshots caps |
| Report push | Discovered that required status checks block `GITHUB_TOKEN` report pushes (`GH006`); the required check was removed, force-push and deletion protection remain, and the handoff records the safe re-enable path |
| Verification | Lint; 1133 local tests (1128 pass, 0 fail, 5 environment skips); regression tests for frozen-object redaction and frozen-caps artifacts |

Limitations recorded: issue #446 still needs a rerun after the fix; the 25-page
measurement, JS-heavy pages, peak memory and Firefox remain unmeasured.

### November 2026: first real assisted production run

| Work | Contribution |
|---|---|
| Run | Issue #446 (six reference URLs, assisted checkbox, Chromium) completed and closed; the report, `assessment-coverage.json` and `assessment-collectors.json` are published together |
| Result | 6/6 pages, 1,249 items, 349 signals, 1.95 MB artifact, 0 blank accessible names, 0 false `link-name-empty` signals |
| Cost correction | The assisted pass took 29,025 ms for six pages (4,838 ms/page) because the engines' adaptive page-load delays (3.7–6.3 s per page) were honoured. The 13.5 s figure was a whole-scan fixture (2.25 s/page), not a per-page budget. The accepted nominal budget was updated to 5 s per captured page (30 s for six pages); the issue-template cost note now says that |
| Fixes found by the run | Frozen-caps redaction crash (PR #447) and report-push blocking by required status checks (removed; force/deletion protection remains) |

Limitations recorded: the 25-page measurement, JS-heavy pages, peak memory and Firefox
remain unmeasured; Phase 2 is not started.

### November 2026: two-hour scan policy and URL cap

| Work | Contribution |
|---|---|
| Limits | `scan-policy.mjs` centralises a 2-hour scan ceiling, a 15-minute write/report buffer and a 100-URL hard cap; the scanner stops starting new URLs at 1h45 and records `skippedDueToPageCap` |
| Workflows | `scan-request` has a 120-minute job timeout; all three scan workflows set the timeout, buffer and cap |
| Reporting | `report.md`, the report summary and issue comments state timeout and URL-cap skips; the issue template documents the limits |
| Rationale | The six-page report is about 13 MB; a 100-URL cap keeps individual files below GitHub's 100 MB limit and limits Pages/repo growth |
| Verification | 1140 tests (1135 pass, 0 fail, 5 environment skips), including 6 scan-policy tests |

Limitations recorded: no 100-URL or 2-hour production scan yet; the report-size estimate
is extrapolated from the six-page reference. A 20–50-page scan should run before the cap
is treated as safe.

### November 2026: 20-page and 100-page scan verification

| Work | Contribution |
|---|---|
| 20-page scan | Issue #450: 20/20 URLs, 9.5 min scan / 12m47s workflow, 3.5 MB report (2.0 MB report.json), no timeout or URL-cap skip |
| 100-page scan | Issue #451: 100/100 URLs, 52.4 min scan / 1h10m25s workflow, 56 MB report (25 MB report.json), no timeout or URL-cap skip; 1h45 cutoff not reached |
| Assisted on 100 pages | Collector was partial: 25/100 pages by the default `maxPages` cap, 2,573 items, 217 signals, 3.3 MB; no name-graph cap and no text-bearing item with a blank name |
| Limits | The 2-hour/100-URL policy is live; the 100 cap is safe at 100 pages, and a >100-URL run is still needed to see `skippedDueToPageCap` in production |

Limitations recorded: the 2-hour cutoff is unexercised; a complete assisted inventory on a
100-page scan needs split scans or a raised collector cap; Phase 2 samples remain missing.

### November 2026: full 100-page assisted rerun

| Work | Contribution |
|---|---|
| Run | Issue #451 reopened after the 100-page cap change; workflow succeeded in 1h05m35s |
| Scan | 100/100 URLs, 46.5 min scan; no timeout or URL-cap skip |
| Collector | 98/100 pages captured (2 duplicate final URLs), 4,000 items, 335 signals, 5.1 MB artifact; 16.9 min assisted pass; no name-graph or blank-name regression |
| Report | 27 MB total, 7.3 MB report.json, 6.1 MB report.html |
| Budget | Artifact target (20 MB) met; 25% wall-clock target missed at 36.3%; the 2-hour job still fits |

Limitations recorded: the 100/100 collection needs duplicate final URLs removed; the
wall-clock target needs accept-or-lower-cap decision; Phase 2 samples remain missing.

### November 2026: collector cap raised to 100 pages

| Work | Contribution |
|---|---|
| Cap | Collector `maxPages` raised from 25 to **100** (hard 100); `maxItemsTotal` from 3,000 to **12,000** (hard 20,000); per-kind remains 300/500 |
| Budget | Artifact target **20 MB at 100 pages / 12,000 items**; accepted assisted cost **5–10 s/page** (5 s Chromium, up to 10 s WebKit) |
| Issue template | Assisted inventory now states 5–10 s/page, up to 100 pages and 13–20 MB, and remains opt-in |
| Robustness | A URL timeout no longer crashes the per-engine totals loop; missing engines contribute zero |
| Verification | 1140 tests, 1135 pass, 0 fail, 5 skipped; cap unit tests cover 100/12,000 defaults and clamps |

Limitations recorded: the full 100-page assisted run is now done (98/100 pages, 5.1 MB,
36.3% wall-clock; see the entry above). The 20 MB artifact target was met; the 25%
wall-clock target was missed and needs an accept-or-lower-cap decision. The earlier
2026-11-30 100-page scan was assisted-cap partial at 25/100 because the cap was still 25.

### November 2026: report retention stage 1

| Work | Contribution |
|---|---|
| Footprint | `reports/` 4.05 GB / 431 directories; keeping the newest 5 per issue leaves 308 live and 123 candidates / 1.27 GB |
| Planner | `scanner/report-archive.mjs` selects old timestamp directories while protecting the newest 5 per issue; `scripts/archive-old-reports.mjs` is read-only, with optional local `.tar.gz` and SHA-256 manifest |
| Policy | `docs/REPORT-RETENTION.md`: 60-day cutoff, keep 5, release-asset archive, manifest, deletion gate, trend/index constraints, GitHub-history caveat |
| Verification | 1144 tests, 1139 pass, 0 fail, 5 skipped; 4 archive-selection tests |

Limitations recorded: no report uploaded or deleted; no archive index or release assets;
history rewrite and Pages-from-Actions migration are not implemented.

### November 2026: compact report profile

| Work | Contribution |
|---|---|
| Default | Compact `report.json` removes inline rendered HTML, full accessibility-context JSON/CSV and pattern/change JSON; static `report.html` is generated before compaction |
| Size | 100-page assisted report measured 27.84 MB → 20.62 MB (**25.9% saved**); rendered DOM kept compressed in `dom-snapshots.json.gz` (467 KB) |
| Evidence | Observations, XPaths, failed engine evidence, passed-rule IDs/counts, coverage, collectors and CSV artifacts remain |
| Opt-in | Full evidence via issue checkbox, `FULL-EVIDENCE:` title, `Full evidence: yes`, `--full-evidence` or `OPEN_SCANS_FULL_EVIDENCE=1` |
| Docs | `docs/REPORT-PROFILES.md` and retention-policy cross-link |
| Verification | 1152 tests, 1147 pass, 0 fail, 5 skipped; compact and full profile unit tests, parser/scan-arg tests, compact end-to-end fixture |

Limitations recorded: no 100-page production scan has used compact yet; issue-driven
full-evidence path is untested end-to-end; full scanner logs remain in Actions, not a
durable archive; hybrid JS rendering is not implemented.

### December 2026: compact profile workflow repair

| Work | Contribution |
|---|---|
| Failure | Scans #456 (DEPA) and #457 (Thailand) completed scanning, then failed because all three workflows copied the now-optional `accessibility-context.json/csv` unconditionally |
| Repair | #458 made context copies and comment links conditional and copied `dom-snapshots.json.gz` when present |
| Lesson | An output profile is an interface; generation tests do not cover the publication path |
| Verification | Workflow YAML parses; PR CI passed; test baseline 1152/1147/0/5 |
| Follow-up | Reruns #456/#457 were in progress/queued at wrap-up; a workflow-contract smoke test is still needed |

See [`LESSONS-LEARNED.md`](LESSONS-LEARNED.md).

### December 2026: remediation-first report Phase 1

| Work | Contribution |
|---|---|
| Tool / model | DeepSeek Harness coding agent (`deepseek-flash` model) |
| Contribution | Information-architecture audit; new provisional remediation priority model; overview, priority fixes, shared-fix hypotheses, beyond-AA and manual-priority views; reliability classification for challenge/error pages; before/after fixture and documentation |
| Preservation | Native engine observations, correlation, ACT mappings, pattern inventory and assessment coverage remain in supporting evidence; old section anchors remain valid |
| Verification | 197 report-related unit tests pass; issue #461 fixture rendered before/after; HTML/DOM/JS measurements recorded in `docs/REPORT-INFORMATION-ARCHITECTURE.md` |
| Limitations | Browser, assistive-technology, forced-colours/print and task-based usability evaluation not performed; compact `report.json` lacks pattern/change data; cross-engine remediation grouping is Phase 2 |
| PR | Merged as `c5452d80` (#467) |

AI assistance proposed the redesign and implementation; maintainers remain responsible
for review, accessibility verification and acceptance.

### December 2026: cross-engine remediation groups (Phase 2)

| Work | Contribution |
|---|---|
| Tool / model | DeepSeek Harness coding agent (`deepseek-flash` model) |
| Contribution | Explicit semantic remediation families; cross-engine grouping with native member evidence; distinct-page union instead of summing; member priority preservation; relationship caveat; report rendering of "Reported by" and supporting native rules |
| Preservation | Every native rule remains a member with its own rule-card anchor; engine-specific detail and correlation remain in supporting evidence |
| Verification | 212 report-related tests (211 pass, 1 skipped); issue #461 fixture now 26 semantic groups / 25 actionable; merge tests cover cross-engine and same-engine grouping and distinct-page deduplication |
| Limitations | Semantic grouping does not prove equivalent defects; family-specific guidance is still lead-member generic; browser/AT/print/forced-colours/task usability not verified |
| PR | Merged as `69b321ba` (#469) |

AI assistance proposed the grouping model and implementation; maintainers remain
responsible for review and accessibility verification.

### December 2026: remediation backlog, filters and exports (Phase 4)

| Work | Contribution |
|---|---|
| Tool / model | DeepSeek Harness coding agent (`deepseek-flash` model) |
| Contribution | `remediation-export.mjs`; copyable/downloadable Markdown issues; versioned JSON backlog; stable group anchors; ARRM responsibility, priority, WCAG-level, shared-fix and page filters with URL state; progressive enhancement and no-JavaScript full-list fallback |
| Preservation | All exports are generated from the structured remediation groups; native rule anchors, member evidence and uncertainty remain linked; no new scan, auth, integration or model call |
| Verification | 219 report-related tests (218 pass, 1 skipped), including export schema/content, filtering markup, no-JS visibility and inline-script parsing; `npm run lint` passes |
| Limitations | Real-browser filter/keyboard/screen-reader behaviour, data-URI downloads, clipboard fallback, AT and print are unverified; assessment-status and component filters deferred; report grew to 1,997,443 bytes |
| PR | Merged as `1eabca3e` (#470) |

AI assistance proposed the export/filter implementation; maintainers remain
responsible for review, browser/AT verification and acceptance.

### December 2026: browser and reflow evaluation

| Work | Contribution |
|---|---|
| Tool / model | DeepSeek Harness coding agent (`deepseek-flash` model) |
| Contribution | Reusable Playwright validator; browser checks for filters, URL state, no-JS fallback, exports, clipboard, axe light/dark, 320px reflow, print and forced colours; fixes for count-button contrast, a prohibited ARIA label, and several narrow-width table/form/grid overflows |
| Verification | `npm run validate:remediation-report` passed on issue #461 in Chrome 158: axe 0 violations light/dark; 25 groups; filters and reload; JSON/Markdown exports; no-JS 25 cards; 320px reflow; print and forced colours |
| Limitations | No actual screen-reader, Firefox/WebKit, scanned-site axe, task usability or forced-colours print run; report is roughly 2 MB; Chromium verification is not AT verification |
| PR | Pending at the time of this record |

AI assistance implemented the validation and fixes; a human still needs to
perform the assistive-technology and keyboard-only usability pass.

### December 2026: deterministic dialog and form-label repair guidance

| Work | Contribution |
|---|---|
| Tool / model | DeepSeek Harness coding agent (`deepseek-flash` model) |
| Contribution | Deterministic resolver from `dialog-name` and `form-control-name` to the ACCESSIBILITY.md repair catalogue; vendored MIT snapshot/retrieval with provenance; technology-context detection from captured DOM; canonical repair options; planned verification plan; report/Markdown/JSON integration |
| Preservation | Native observations and remediation groups unchanged; guidance is a separate derived record with explicit source commit, applicability, missing context and limitations |
| Verification | 236 report-related tests (235 pass, 1 skipped); provenance/WCAG Spine validation; issue #461 report/browser validation; `npm run lint` |
| Limitations | Two families only; no source ownership or component API; verification is planned, not executed; no AT/cross-browser/task usability review; roughly 96 KB report growth |
| PR | Pending at the time of this record |

AI assistance implemented the vertical slice; the canonical guidance remains
owned upstream, and a human must review developer usefulness and the proposed
upstream contract changes before wider expansion.

### December 2026: action-first report IA

| Work | Contribution |
|---|---|
| Tool / model | DeepSeek Harness coding agent (`deepseek-flash` model) |
| Contribution | Reordered the report around action: compact priority cards with direct evidence links, a top Most common issues (axe) table, a top Pages to check table, collapsed shared-fix/backlog/beyond sections, decoded page titles, and removal of the empty Expected Behaviour copy placeholder |
| Preservation | Native evidence and anchors remain; secondary content is progressive disclosure and deep links open it; no score or conformance claim added |
| Verification | 236 report-related tests (235 pass, 1 skipped); Chromium validation of issue #473 at 320px (320/320), collapsed secondary sections, browser validator pass; issue #461 HTML 2,055,109 bytes/gzip 187,003 |
| Limitations | No actual screen-reader/Firefox/WebKit/task-usability review; the new IA still needs developer review |
| PR | Pending at the time of this record |

AI assistance implemented the IA revision; a human still needs to judge whether
the action-first order improves real investigation tasks.

### December 2026: site-wide display preference

| Work | Contribution |
|---|---|
| Tool / model | DeepSeek Harness coding agent (`deepseek-flash` model) |
| Contribution | Replaced the per-page theme toggles and the `open-scans-theme`/`report-theme` keys with one versioned system-aware preference (`open-scans-display.v1`); shared `site-preferences.js` for the home page, reports index and trends page; inlined the same script into generated reports; native System/Light/Dark select with a status region; storage validation, denial handling and a real System reset |
| Preservation | Reports stay self-contained (no new network request); the change is presentation only and does not alter scan evidence, findings, priorities, exports or the manual-assessment record; no score or conformance claim added |
| Verification | `npm run validate:display-preferences` passed on four surfaces (System default and no boot write, persistence/reset, live OS follow, invalid value, 320px, axe light/dark, storage denial, forced colours); `npm run validate:remediation-report` passed on the regenerated issue #461 fixture; `npm run lint` passed; `npm test` 1,236 pass / 1 skip / 0 fail on the first full run, with a later unrelated live-scan failure in `run-scan-output.test.mjs` |
| Limitations | Chromium/Playwright only; no screen-reader, real-OS, Firefox or WebKit pass; `prefers-contrast: less` could not be emulated; old theme keys are ignored rather than migrated, so users start in System |
| PR | #475 |

AI assistance implemented the preference contract and validation; maintainers
remain responsible for review, cross-browser/AT verification and acceptance.

### December 2026: Functional Performance Criteria attribution

| Work | Contribution |
|---|---|
| Tool / model | DeepSeek Harness coding agent (`deepseek-flash` model) |
| Contribution | Corrected the “Who is affected” mapping: contrast and text-sizing success criteria now map to Limited Vision rather than Without Vision; Use of Color is the colour-perception case. Added functional definitions (including legal blindness versus no functional vision), a scope/prevalence note, and primary sources (Section 508 FPC 302; CDC VEHSS 2024; ACS 2023; Colour Blind Awareness). Replaced the user-facing “Functional Performance Specifications” wording with Functional Performance Criteria |
| Preservation | No finding, severity, priority, export or assessment record changed; the section remains context and does not claim that prevalence equals benefit; no score or conformance claim added |
| Verification | 1,240 unit tests pass / 1 skip; `npm run lint` pass; `npm run validate:remediation-report` pass; `npm run validate:display-preferences` pass; issue #461 fixture 2,091,136 bytes (gzip 194,308), 14,175 elements |
| Limitations | Non-vision figures are ACS proxies; CDC vision estimates are acuity-based and exclude contrast-sensitivity and visual-field loss; the mapping is a communication aid, not an official crosswalk; historical published reports are not regenerated |
| PR | #476 |

AI assistance implemented the mapping and definitions; maintainers remain
responsible for review of the public-health wording and the mapping choices.

### December 2026: consolidated issue reporting and report summary

DeepSeek Harness (`deepseek-flash`) assisted with a multi-PR reporting
consolidation: a shared report summary model, fingerprint-based historical
comparison, real and mixed engine-version capture, concise SCAN/AUDIT issue
comments with trends, canonical report artifacts, grouped editorial advisories,
and the supporting tests, fixtures and documentation.

Verification was recorded in the pull requests and in `npm test` on
`main` (1539 pass, 1 skip, 0 fail on 2026-12-13), plus a Chromium Playwright
validation of the #401 report. The work did not establish WCAG conformance, and
screen-reader/cross-browser verification was not performed.

### December 2026: screen reader checks with Guidepup

| Work | Contribution |
|---|---|
| Tool | Claude Code |
| Contribution | Simulator, VoiceOver and NVDA checks of the Open Scans interface (#552); announced messages on the submit form (#553); optional simulated transcript of scanned pages (#563, #566, #570) |
| Verification | VoiceOver and NVDA passed 6 of 6 tasks each in GitHub Actions; three real scans published transcripts; 1,668 unit tests passed at #570 |
| Limitations | No testing with screen reader users; the transcript is a simulation and adds no findings or conformance result; no AI runs during a scan |

See [`LESSONS-LEARNED-2026-12-27.md`](LESSONS-LEARNED-2026-12-27.md).

## Accountability and verification

AI-generated content must be treated as proposed work rather than authoritative evidence.

### Accessibility

- AI must not independently declare WCAG conformance.
- Automated scanner findings must retain their original provenance.
- Suspected false positives and false negatives require supporting evidence.
- ACT rule mappings must distinguish verified mappings from inferred or candidate mappings.
- Missing scanner findings must not be interpreted as passing results.
- Human review records must identify the method, observation, and limitations.
- Test expectations must not be modified simply to make automated tests pass.

### Performance and sustainability

- Distinguish measured energy from modelled emissions and transfer estimates.
- Preserve measurement environments, tool versions, and collection conditions.
- Avoid unsupported claims about energy savings or environmental benefits.
- Reuse existing evidence where appropriate rather than repeating expensive measurements.
- Do not combine accessibility, performance, and environmental evidence into an unsupported aggregate score.

### Security and privacy

- Do not include credentials, tokens, or other secrets in prompts, generated code, logs, or public reports.
- Treat scanned websites and third-party content as untrusted inputs.
- Review generated code for unsafe execution patterns, dependency risks, and data disclosure.
- Apply the same review and testing expectations to AI-assisted and human-authored contributions.

See [SECURITY.md](../SECURITY.md), [ACCESSIBILITY.md](../ACCESSIBILITY.md), and [SUSTAINABILITY.md](../SUSTAINABILITY.md).

## Maintaining this history

This document is intended to provide transparency without becoming a transcript of every AI interaction.

### When to update it

Update this file when:

1. A new AI tool or model materially contributes to a significant capability.
2. A substantial AI-assisted development milestone is completed.
3. Runtime AI capabilities, providers, or activation requirements materially change.
4. A previously published disclosure is found to be incorrect.
5. Significant new governance or verification practices are introduced.

Routine AI-assisted edits do not require a separate historical entry when their use is already adequately disclosed in the relevant pull request.

### What to record

For new historical records, include:

- **Tool or model:** Name and version when known.
- **Date or period:** When the contribution occurred.
- **Contribution:** What changed and why.
- **References:** Relevant pull requests, commits, or documentation when available.
- **Verification:** Tests or review evidence, where applicable.

Do not invent unavailable details.

### Corrections

Do not silently rewrite historical records to imply that earlier work used newer tools, models, or methods.

If a record is inaccurate, correct it transparently and reference the relevant evidence.

Historical entries may refer to features or dependencies that are no longer active. Their inclusion does not establish current operational support.

### Responsibility

AI agents and contributors should disclose substantive AI assistance in pull requests, following [AGENTS.md](../AGENTS.md).

Maintainers decide when the project history needs updating.

The README should remain concise and should link here rather than duplicate this historical record.

## Related documentation

- [README](../README.md): Public project introduction and AI disclosure.
- [AGENTS.md](../AGENTS.md): Instructions for AI-assisted contributions.
- [AI Session Handoff](AI-SESSION-HANDOFF.md): Current technical context and development handoff.
- [Multi-engine Evidence](multi-engine-evidence.md): Evidence integrity, scanner comparisons, and uncertainty.
- [Product Direction](PRODUCT-DIRECTION.md): Responsibilities and boundaries between related projects.
- [Sustainability Policy](../SUSTAINABILITY.md): Environmental and computational considerations.
- [Accessibility Policy](../ACCESSIBILITY.md): Accessibility requirements and development expectations.

## License

Open Scans is licensed under the [GNU Affero General Public License v3.0](../LICENSE).
