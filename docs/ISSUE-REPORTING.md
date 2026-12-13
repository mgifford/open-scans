# Issue reporting architecture

**Status:** Phase 1–3 of the consolidated reporting work. The shared summary,
fingerprint comparison, engine-version collection and concise SCAN/AUDIT
comments are implemented. Full-report reordering and compatible-subset
comparison remain follow-ups.

## Why

Two issue comment formats had drifted apart:

- scheduled AUDIT comments reported lifecycle, recovery and a per-engine
  execution table but no findings or trends;
- SCAN comments were a list of export links with no assessment summary.

The AUDIT comment also reported **1,734 new unique issues** on both December
assessments even when aggregate counts were unchanged. The report's
`changeTracking` started from an empty fingerprint store on every run, so every
finding looked new.

## Shared model

`scanner/report-summary.mjs` builds one renderer-neutral summary from the
existing report data:

- remediation groups from `buildRemediationGroups()` (existing aggregation);
- raw observations from `observationSummary`;
- reflow and Sa11y warning counts from the existing totals;
- engine execution from `engineExecution` and installed versions from
  `engineVersions`;
- finding comparison from the fingerprints already attached to each native
  failure (`scanner/finding-keys.mjs`);
- previous scheduled periods from durable audit manifests.

`scanner/issue-summary-comment.mjs` renders that model for AUDIT and SCAN
comments. Neither renderer recalculates counts. `scanner/render-issue-comment.mjs`
is the CLI used by the SCAN workflow.

## Comparison

A previous report is read from the latest prior completed scheduled audit (or,
for a one-time SCAN, the previous report for that issue). Comparison uses
finding fingerprints, not aggregate counts:

- persistent
- newly detected
- no longer detected

A finding no longer detected is described as "not a verified fix". A baseline
is not described as all-new. If the engine set, browser, viewport or colour
scheme changed, the comparison is marked partially comparable and no
new/no-longer counts are claimed.

`run-scan` also accepts `--previous-report=` and seeds its fingerprint store from
that report, so the HTML/Markdown `changeTracking` section has a real baseline.
Workflows pass the previous report explicitly.

## Engine inventory

`getInstalledEngineVersions()` now falls back to the installed
`node_modules/<package>/package.json` when a package's exports map blocks
`require('<package>/package.json')`. This was why Equal Access and AccessLint
were reported as "unknown" even though both packages were installed.

`getEngineExecution()` now normalizes lowercase issue engine names
(`equalaccess`) to the result key (`equalAccess`). The #473 report showed only
axe as executed while containing 916 Equal Access findings; the cause was this
key mismatch. Historical reports are also read tolerantly: an engine with
non-zero totals is treated as executed even if the old `engineExecution` says
`notRun`.

Versions are omitted from comments when unknown; placeholder strings are never
rendered. The manifest and structured metadata retain missing values.

Checkpoint headers and the manifest keep every engine version observed across
recovery attempts (`engineVersionsObserved`). A mixed-version audit renders both
versions, for example `axe (4.14.0, 4.15.0)`, and excludes that engine from the
comparison rather than presenting the assessment as a single build.

## Comment lifecycle

- One AUDIT comment per assessment, updated in place using the existing
  `<!-- open-scans-audit-status: AUDIT_ID -->` marker.
- Retries and recovered checkpoints update the same comment.
- Historical comments are not rewritten.
- SCAN comments are created once per scan request.

## Links

Successful comments include exactly two report links:

- HTML report (GitHub Pages)
- Markdown report (GitHub)

CSV, pattern, overlap, accessibility-context, workflow and manifest links are
not repeated in routine comments. Operational failures still use the fallback
status comment, which may include the workflow and manifest links.

## Metrics

The comment uses **remediation opportunities** as the primary count, derived
from the existing actionable remediation groups. **Reported occurrences** are
raw failed observations. They are not the same metric and are never added
together. Advisory findings (for example Sa11y warnings) are not a WCAG failure
count and get no permanent table row.

## Known limitations

- Only completed, non-manual scheduled audits are used for the weekly history.
  Manual scans do not reset or populate the weekly trend.
- Comparison is per engine, so an unchanged engine can still be compared after
  another engine upgrades. Browser, viewport or colour-scheme changes make the
  whole assessment not comparable; rule-set changes are not yet tracked.
- Unknown engine versions allow comparison but are recorded as a limitation.
- SCAN comments build a trend from up to four earlier completed reports for the
  issue. Partial/interrupted reports are excluded.
- Existing published comments and reports are not rewritten.
- Engine versions are recorded for new runs; historical reports without the
  metadata show engine names only. Mixed versions are preserved when they are
  present in the manifest or checkpoint header.
- The full HTML/Markdown report ordering was not changed in this phase.

## Fixtures used

- AUDIT: issue #401, `reports/issues/issue-401/2026-12-13T10-33-29-109Z`
- SCAN: issue #473, `reports/issues/issue-473/2026-12-09T12-31-39-587Z`

The #401 report currently yields 67 remediation opportunities, 1,705 reported
occurrences, 3 reflow risks, 96 Sa11y warnings and 50/50 page coverage. The #473
report yields 39 remediation opportunities and 1,030 occurrences, and now
correctly shows both axe and Equal Access as executed.

## Compatibility and migration

The new reporting data is additive. Existing artifacts are not rewritten.

- **Existing AUDIT comments** keep their marker. A retry or later action on the
  same audit updates that comment in place; a finished comment is left as the
  historical record. Duplicate markers are reduced to one primary comment.
- **Existing SCAN comments** have no stable marker and are not edited. The next
  scan creates a new comment in the new format.
- **Existing reports** do not contain `reportSummary`, `engineVersionsObserved`
  or the new Markdown engine line. They remain readable; reports are not
  backfilled.
- **Comparison metadata** is enforced only when the previous report carries it.
  An old report with no fingerprint/grouping version does not automatically
  block comparison; the version guard starts once both sides carry the data.
- **Engine versions** appear for new runs. Historical reports without versions
  show engine names only.
- **Rollback** is renderer-only: remove the new comment/report rendering and the
  additive fields are ignored by older consumers. No migration writes to
  existing report files.

## Tests

- `tests/unit/report-summary.test.mjs` — metrics, fingerprints, baseline,
  stable, incomplete, engine formatting, advisory grouping, SCAN trend,
  comment links.
- `tests/unit/report-fixtures.test.mjs` — the real #401 and #473 reports:
  expected metrics, five/executed engines, the 82 LINK_IDENTICAL_NAME
  advisories, and SCAN history bounded to earlier reports.
- `tests/unit/change-tracking.test.mjs` — previous-report seeding.
- `tests/unit/engine-execution.test.mjs` — lowercase engine normalization.
- `tests/unit/observations.test.mjs` — installed engine versions with package
  export maps.
