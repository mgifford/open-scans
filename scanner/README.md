# Scanner Module

This module contains issue parsing, URL safety checks, and scan execution/report generation.

## Files

- `parse-issue.mjs` - Parses issue bodies into normalized `ScanRequest` data.
- `parse-performance-issue.mjs` - Parses `PERF:` issue bodies into a validated `performance-request/1` object. Performs no browser work and no network access.
- `performance-evidence.mjs` - Assembles, merges and validates the common `performance-evidence/1` format.
- `performance-source-loader.mjs` - Loads repo/local/https evidence with DNS-aware and redirect-aware checks.
- `run-performance-reuse.mjs` - Reuse-only investigation runner; no browser launches.
- `performance-page-selection.mjs` - Bounded candidate selection, family coverage and Lighthouse reuse planning.
- `performance-lighthouse.mjs` - Pinned Lighthouse runner, raw JSON retention and evidence normalization.
- `run-performance-light.mjs` - Bounded light investigation runner with cost reporting.
- `performance-sitespeed.mjs` - Pinned Sitespeed Docker provider and analysisstorer/sustainable parser.
- `run-performance-deep.mjs` - Targeted Sitespeed deep-investigation runner.
- `run-performance-issue.mjs` - Dispatches a validated `PERF:` request to the reuse, Lighthouse or Sitespeed runner.
- `performance-investigation.mjs` - Cross-page component/resource grouping, deduplication and ranking.
- `run-performance-investigation.mjs` - Offline investigation package builder (no browser/network).
- `adapters/` - Adapters for Open Scans reports, Firefox Energy Scanner, Vital Core and Open Site Review.
- `validate-targets.mjs` - Validates URL syntax and blocks private/internal targets.
- `run-scan.mjs` - Fetches accepted URLs, runs the scan engines below, and generates reports.
- `observations.mjs` - Evidence-preserving normalization; retains the engine's original claim and target-resolution state.
- `evidence-model.mjs` - Four separate evidence dimensions, comparison classification, transparent counts and the illustrative investigation-cost function.
- `report-evidence.mjs` - Shared accessible evidence summary, finding-volume section, hypothetical SVG charts and the calculator UI.
- `goose-reference.mjs` - Offline consumer of Record a Goose Sighting defect, fixture, review and published conforming-control manifests. Keeps curated controls, derived ACT examples and comparison-control relationships distinct; expands each curated WCAG expectation and preserves reference provenance.
- `reference-snapshot.mjs` - Allowlisted HTTPS retrieval, redirect/size/timeout checks, SHA-256/ETag/Last-Modified provenance and explicit cached/unavailable/invalid states.
- `capture-reference.mjs` - CLI that captures and validates the published reference manifests into one versioned snapshot (network access; never part of a blind evaluation).
- `compare-reference.mjs` - CLI for offline reference-to-observation comparison; writes JSON plus optional accessible HTML/Markdown discrepancy reports; no network access when given a snapshot.
- `control-matrix.mjs` - Accessible conforming-control outcome matrix; per-requirement cells, engines alphabetical, multiple observations preserved and linked to evidence.
- `control-history.mjs` / `compare-control-history.mjs` - Longitudinal comparison of two existing control comparison artifacts with confounder attribution; no new archive.
- `reference-collections.mjs` - Small adapter boundary for future educational collections that do not publish the Goose schema.
- `false-positive-history.mjs` - Longitudinal view of reviewed incorrect findings and their resolution categories.
- `reflow-risk.mjs` - WCAG 1.4.10 reflow check (always runs; page-level indicator, not a rule engine).
- `semantica11y-audit.mjs` - Semantic HTML/ARIA suggestions via `semantica11y` (always runs; reuses axe's rendered HTML, no extra browser launch). Semantica11y 1.1.1 marks `aria-expanded` experimental and disables it by default, so Open Scans uses the upstream default; the same release adds decorative-image warnings.
- `resolve-browser.mjs` - Resolves which Playwright browser (chromium/firefox/webkit) a scan issue requested.
- `crawl-urls.mjs` - Discovers additional in-scope URLs to scan when requested (origin plus path prefix, project sitemap first).
- `scheduler-config.mjs` - Validates `scheduler.config.json` and the documented `OPEN_SCANS_*` overrides; cross-checks the batch budget against the scanner wall clock.
- `time-zone.mjs` - Local-midnight occurrence arithmetic, IANA zone validation and local timestamp formatting. GitHub cron stays UTC; occurrences use `scheduler.timeZone` (default `America/Toronto`).
- `engine-retry.mjs` - Classifies per-engine outcomes from an existing URL result, selects only retry-pending engines for a targeted retry, merges preserved results, and derives engine-level execution coverage. Adds stable evaluation identity.
- `scheduled-audit.mjs` - Occurrence and deadline rules, durable audit identity, missed-occurrence recovery, retry budget and fair dispatch ordering. Pure functions with an injectable clock.
- `audit-state-store.mjs` - Durable per-audit manifests under `audit-state/`: atomic writes, revision guard, leases and retention.
- `scan-checkpoint.mjs` - Per-URL checkpoints (`checkpoints/results.ndjson`) that let an interrupted scan resume without rescanning completed URLs; repairs a torn final record and a corrupted prefix, and builds/restores acknowledged segments.
- `publish-checkpoint.mjs` - Publishes immutable checkpoint segments to the run branch every `batch.checkpointIntervalSeconds` and advances only after a confirmed push, so a runner cancellation loses at most one interval.
- `scan-diagnostics.mjs` - Safe post-scan phase/memory/handle diagnostics written to `.scan-output/diagnostics/progress.ndjson` (no environment or page content).
- `scope.mjs` - Origin and path-prefix scope for discovered URLs, including encoded-path rejection.
- `plan-audits.mjs` - Hourly dispatcher CLI: plan, create, reserve, emit the workflow matrix and the scheduling-health summary.
- `audit-worker.mjs` - Worker `prepare`/`finalize` CLI: lease check, checkpoint restore, coverage and publication state.
- `audit-comment.mjs` - One marker-identified GitHub issue status comment per audit.
- `scheduling-health.mjs` - Accessible Markdown scheduling-health table for the Actions job summary.
- `compare-scans.mjs` - Compares two stored `report.json` files without rescanning; writes JSON, Markdown, CSV and accessible HTML. CSV preserves original columns and appends scan/source/condition, component/region, external-investigation and coverage metadata.
- `component-association.mjs` - Preserves explicit component ids and derives low-confidence semantic-region candidates from stable selectors.
- `external-investigations.mjs` - Validates and attaches optional FES/Vital Core investigation metadata; never fetches external URLs.
- `pattern-inventory.mjs` - Groups stable accessibility pattern IDs into semantic-container categories and writes `patterns.csv`.
- `accessibility-context.mjs` - Writes occurrence-level page/selector/pattern/container evidence for FES joins (`accessibility-context.json`/`.csv`).
- `optimization-investigation.mjs` - Maps comparison findings to optimization scenarios and accessibility concerns (no scanner).
- `run-optimization-investigation.mjs` - CLI for the opt-in optimization review; writes JSON, Markdown and accessible HTML.
- `schemas/scan-request.schema.json` - Canonical payload structure and constraints.
- `schemas/performance-request.schema.json` - Versioned `performance-request/1` contract for `PERF:` issues.
- `schemas/performance-evidence.schema.json` - Versioned `performance-evidence/1` common evidence contract.

## Scan engines

A scan runs the selected engines from `axe`, `alfa` (ALFA), `equalAccess`,
`accesslint` and `sa11y` (each with pass/fail/cantTell/inapplicable counts and
its own Playwright/CLI process), plus two always-on page-level indicators that
are kept separate from WCAG violation counts: `reflowRisk` and `semantica11y`.
`ALL` runs every operational engine. Scans with no engine information keep the
historical default of axe plus one randomly selected non-axe engine. QualWeb is
retired and is not selectable; legacy report fields remain readable. Engine
profiles are documented in `docs/ENGINE-PROFILES.md`.

### Sa11y

`sa11y` is an additional rule-based engine (display name **Sa11y**), selectable
through the issue form (`ALL` or an explicit `Engine: axe, sa11y` line) or the
`engines` request array. It is the shared checking technology behind Sa11y and
Editoria11y; Open Scans runs the published browser bundle headlessly on public
pages and does not need Drupal, a CMS, or Editoria11y's sync layer.

- Adapter: `scanner/sa11y.mjs`, pinned to the `sa11y` npm package (5.2.2).
- Findings: native test keys (`MISSING_ALT`, `HEADING_EMPTY`, …), native
  `error`/`warning`/`good` classification, absolute XPath and HTML evidence.
- Configuration: `{headless: true, checkRoot: "body", developerChecksOnByDefault: true}`.
  Developer checks are enabled because Sa11y 5.2.2 hides several ACT-mapped
  checks (for example `BTN_EMPTY`) behind that option; the upstream conformance
  suite does the same. `formLabelsPlugin` is **not** enabled, so form-label
  checks that need it do not run.
- ACT mappings: taken from Sa11y's published conformance mapping file and
  stored in the existing registry with `source` and version provenance. They are
  mapping evidence, not an Open Scans conformance claim.
- Default rollout: `ALL` and explicit engine lists include Sa11y; scans with no
  engine information keep the historical axe-plus-one-random-engine default.
  This project does not use a production scan to test report presentation.

A successful empty result (`executed: true`, zero findings) is different from an
engine error or timeout (`executed: false`, `error` set). Warnings are retained
in the raw result and counted, but are not treated as WCAG failures.

## Usage

- `npm run run:parse`
- `npm run run:validate`
- `npm run run:scan -- <issue-event-json-file> <output-dir>`
- `npm run compare:scans -- <baseline-report.json> <comparison-report.json> [--page-map <baseline-url>=<comparison-url>] [--external-references <file>] [--out <file>] [--summary <file>] [--csv <file>] [--html <file>]`
- `npm run investigate:optimization -- <comparison.json> [--scenario <kind>] [--request <request.json>] [--out <file>] [--summary <file>] [--html <file>]`
- `npm run run:parse-performance -- <issue-event-json-file>`
- `npm run run:performance-reuse -- <performance-request.json> --source <type>=<location> --allow-local --out <file>`
- `npm run run:performance-light -- <performance-request.json> [--out <file>] [--run-report <file>] [--artifacts-dir <dir>] [--chrome-path <file>]`
- `npm run run:performance-deep -- <performance-request.json> [--out <file>] [--run-report <file>] [--artifacts-dir <dir>]`
- `npm run run:performance-investigation -- <performance-evidence.json> [--out <file>] [--summary <file>]`

`parse-performance-issue.mjs` accepts `--out <file>`, `--summary <file>` and
`--allow-invalid`. It exits non-zero on an invalid request. `reuse` requests are
validated with zero Lighthouse and zero Sitespeed budget; no browser module is
imported.

`run-scan.mjs` generates:

- `report.json` - Full structured report including all engines' rule outcomes.
- `report.md` - Human-readable report summary.
- `report.html` - Self-contained accessible interactive report.
- `report.csv` - URL-level flat report export.
- `patterns.csv` - Unique accessibility patterns by semantic container.
- `accessibility-context.json` and `.csv` - Compact occurrence-level accessibility evidence for Firefox Energy Scanner joins, including explicit `selectorType`.
- `report-overlap.json` and `.md` - Cross-engine overlap evidence.

Scans with more than `LARGE_SCAN_URL_WARNING_THRESHOLD` accepted URLs (default 150)
get a soft warning in the log and report suggesting the URL list be split across
multiple issues; nothing is rejected or truncated by this warning alone.
