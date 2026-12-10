# Scheduling architecture: deadline-aware, recoverable audits

**Status:** merged as PR #480 (squash `dba5aa95`); not yet exercised by a real
scheduled deployment. Operational claims are labelled as such.
**Scope:** the timed-issue workflow (`WEEKLY:`, `MONTHLY:`, `QUARTERLY:`,
`MONDAY:` … `SUNDAY:`), the code that plans it, and the state it keeps.
**Not changed:** the scanning engines, ACT mappings, deduplication, report
schemas, report URLs, issue forms, and the `SCAN:`/`PERF:` issue paths.

---

## 1. What the historical failure actually was

Issue #401 (`ALL Complete audit - Report a Goose`) was selected by the timed
workflow and, on three occasions, produced no report and no issue comment.

| Run | Started (UTC) | Outcome | Last useful log line |
| --- | --- | --- | --- |
| [47622843976](https://github.com/mgifford/open-scans/actions/runs/47622843976) | 2026-12-06 07:26 | cancelled after 6 h | `Successfully scanned: 45/45 URLs` at 07:31 |
| [47776404909](https://github.com/mgifford/open-scans/actions/runs/47776404909) | 2026-12-07 08:00 | cancelled after 6 h | `Successfully scanned: 70/70 URLs` at 08:29 |
| [48289000840](https://github.com/mgifford/open-scans/actions/runs/48289000840) | 2026-12-09 11:13 | failed, exit 137 | `Successfully scanned: 45/45 URLs` at 11:48 |

Verified findings:

1. **Scanning finished.** Every run reached `Successfully scanned: N/N URLs`.
   The failures were *after* scanning and *before* report publication. The
   process then produced no further output for 5–6 hours.
2. **Exit 137 was an external timeout, not OOM.** The 2026-12-09 job had
   `timeout --signal=TERM --kill-after=30s 130m` around `run-scan.mjs`; the
   wrapper started at 11:16:18 and `Process completed with exit code 137`
   appeared at 13:26:48: 130 minutes plus the wrapper's 30-second kill-after.
   The 6-hour runs predate that wrapper; they were stopped by GitHub's job
   ceiling.
3. **No job ceiling at the time of the first two failures.** The workflow at
   those commits had no `timeout-minutes` on the scan job, so a hung
   post-processing stage could consume the full 6 hours.
4. **A scheduling label change had already happened.** The 2026-12-09 matrix job
   name is `WEDNESDAY: ALL Complete audit - Report a Goose`, while the issue was
   created as `SUNDAY:`. The issue was retitled between runs. The old scheduler
   matches the *current* weekday, so the same issue silently changed its due
   day.
5. **The crawl escaped the website.** The 2026-12-09 log shows
   `[34/45] Error scanning https://mgifford.github.io/dot-gov-scans/domains.html`
   and the same for `/dot-gov-scans/scan-progress.html`. Those pages belong to a
   different GitHub Pages project on the same origin. The crawler filtered by
   origin only.
6. **No durable identity, deadline, or recovery.** Selection was "is this issue
   due *today*". A missed Sunday was not recovered on Monday, and the issue had
   no record of which occurrence a run belonged to.

Not verified, and therefore not claimed:

- The exact stage that hung after `Successfully scanned`. The last logged
  milestone is summary finalisation; the next synchronous stage is report
  generation (`toMarkdownReport` → `generateInteractiveHtml`). It was not
  reproduced locally, so the cause remains open. The architecture no longer
  depends on that stage completing inside the scanning process.
- Whether any of the runs was near a runner memory limit. Exit 137 is SIGKILL;
  it does not by itself distinguish OOM from an external kill. The timing of the
  2026-12-09 kill matches the wrapper exactly, which is stronger evidence than
  the code alone.

## 2. Architecture assessment

### 2.1 Existing functionality reused

- **Issue parsing** (`scanner/parse-issue.mjs`): URL discovery input, engines,
  viewport, colour scheme, browser, crawl intent, validation. The scheduler
  parses once and freezes the result.
- **Target validation and SSRF protections** (`scanner/validate-targets.mjs`):
  unchanged; still runs on every accepted target.
- **Crawler** (`scanner/crawl-urls.mjs`): sitemap, robots.txt and breadth-first
  discovery. Extended with path-prefix scope; not replaced.
- **Scanner and engines** (`scanner/run-scan.mjs` and adapters): the actual
  accessibility work, findings, correlation, ACT coverage, assessment coverage,
  report generation and the existing report schemas.
- **Report storage and history** (`reports/issues/issue-N/<timestamp>/`),
  `reports.html`, `trends.html`, `stats.json`, `analyse-trends.mjs`: unchanged
  paths and formats.
- **Workflow steps**: dependency install, Chromium install, ALFA browser path,
  Playwright unit tests, report persistence, index regeneration, push-with-rebase
  retry, and issue comments.
- **`withTimeout`** for best-effort cleanup.

### 2.2 Existing functionality requiring modification

- **Due-issue selection**: replaced by occurrence-based planning that recovers
  the most recent missed occurrence and never duplicates an audit.
- **Workflow trigger and concurrency**: daily → hourly; workflow-level
  concurrency → job-level groups for the dispatcher and for each audit.
- **Post-scan handling**: publication is now a separate bounded process that can
  resume from checkpoints; `finalize` records honest coverage and publication.
- **Crawl scope**: origin-only filtering → origin + path prefix, including the
  project-level sitemap before the origin sitemap.
- **Issue comments**: one marker-identified status comment per audit, updated in
  place, instead of one comment per run.
- **Scan cancellation**: SIGTERM now stops new URLs and still publishes; per-URL
  results are checkpointed as they complete.

### 2.3 Missing functionality (deliberately deferred)

- Independent per-engine execution jobs and an engine capability registry
  (Phase 4). Engines still run together inside one URL evaluation; the design
  keeps per-URL checkpointing so a future split does not change the state model.
- Adaptive batch sizing from observed p95 durations (Phase 4). `scheduler.config.json`
  has the limits; no scheduler consumes them for sizing yet.
- A Pages-hosted scheduling dashboard (Phase 5). The dispatcher writes an
  accessible job summary instead.
- Reliability and resource metric collection (Phase 5). The fields are specified
  below; nothing publishes time series yet.
- Cross-run artifact download. Checkpoints are committed as one compressed file
  per audit, so a later job can restore them without artifact discovery.

### 2.4 Potential duplication to avoid

- No second accessibility result schema: checkpoints embed the existing per-URL
  result object unchanged.
- No second report generator or report path.
- No second crawler or URL validator.
- One prefix parser (`scanner/select-due-issues.mjs`) is shared by the old
  selector and the new planner.
- No new database, queue service, or hosting dependency.
- `scanner/run-scan.mjs` remains the only scanning entry point; the workflow
  calls it twice (scan, then publish) with the same flags.

### 2.5 Risks

- **A deterministic hang in report generation** would still exhaust the attempt
  budget. Evidence is preserved and the audit is visible, but no report is
  produced. Profiling `generateInteractiveHtml` for ALL-engine scans is the
  highest-value follow-up.
- **Repository growth** from `audit-state/` and one compressed checkpoint per
  audit. Terminal audits are pruned after `maxAuditStateAgeDays` (400).
- **Git push contention** between the dispatcher and workers on `main`. Both use
  pull-with-rebase and bounded retries; a failed dispatcher push refuses to
  dispatch rather than starting workers that cannot see state.
- **Lease TTL vs job ceiling**: the lease is 130 minutes and the job ceiling is
  150. A job that overruns its own ceiling is cancelled by GitHub; the lease
  expires and the next dispatcher recovers it.
- **Clock assumptions**: all scheduling is UTC; GitHub cron is UTC. Local
  maintainers must not interpret deadlines in local time.
- **First deployment**: the first hourly run may create one audit per timed
  issue that has no audit for its most recent occurrence. It does not backfill
  older occurrences.

### 2.6 Smallest viable implementation delivered

The change set is intentionally narrower than the full target:

1. Occurrence-based audit identity, deadlines, missed-occurrence recovery and
   duplicate prevention (Phase 1).
2. Durable manifests with leases, revisions, attempt budgets and publication
   status (Phase 1 + 2).
3. Per-URL checkpoints and `--resume`, so a killed worker republishes and later
   retries only missing work (Phase 2).
4. Website scope enforcement in discovery (Phase 1, security/correctness).
5. Hourly lightweight dispatcher and bounded worker jobs using the existing
   workflow and runner (Phase 3, without a separate per-engine worker pool).
6. One idempotent issue status comment and a dispatcher job summary (Phase 5
   slice).

---

## 3. Scheduling model

### 3.1 Occurrence and deadline

An occurrence is the most recent UTC instant matching the issue's prefix that is
not before the issue's creation day:

| Prefix | Occurrence |
| --- | --- |
| `SUNDAY:` … `SATURDAY:` (singular/plural) | most recent matching weekday, 00:00 UTC |
| `WEEKLY:` | most recent 00:00 UTC on the weekday the issue was created |
| `MONTHLY:` | most recent 1st of the month, 00:00 UTC |
| `QUARTERLY:` | most recent 1 Jan / 1 Apr / 1 Jul / 1 Oct, 00:00 UTC |

- `scheduledFor` is that instant, never "when the runner started".
- `deadlineAt = scheduledFor + scheduler.completionWindowHours` (24 h).
- A delayed or missed dispatch does **not** move the deadline.
- An issue created after an occurrence waits for the next one.
- An issue created on the occurrence day is eligible for that day, because the
  dispatch for that day may not have run yet.
- Manual dispatch creates a distinct `manual-<issue>-<timestamp>` audit; it is a
  deliberate new evaluation, not a scheduled occurrence.

### 3.2 Recovery policy

- Only the **most recent** occurrence is considered. No historical backlog is
  created when the scheduler is first deployed or after a long outage.
- If no audit exists for that occurrence, one is created, marked
  `recovered: true`, and keeps the original (possibly already passed) deadline.
- If an unfinished audit exists, it is resumed, not replaced.
- A completed audit is not run again until the next occurrence.
- A closed issue stops new audits; an unfinished audit on a closed issue is
  still resumed so its evidence is not discarded.
- Retrying stops when `execution.failures >= execution.maxAttempts`
  (`maxRetries + 1`), or when the recovery window (measured from the latest of
  deadline, creation and last attempt) has passed.
- A cancelled runner consumes an attempt but **not** a failure: the work is
  recovered, not retried. This is why a GitHub outage does not burn every
  audit's budget.
- After the budget is exhausted the audit stays visible as overdue; a manual
  dispatch can start a fresh evaluation.

### 3.3 Fairness

The dispatcher orders work manual-first, then by deadline, then by scheduled
time, and then round-robins across origins with
`scheduler.maxConcurrentWorkersPerOrigin` (default 1). One website cannot take
every slot in a dispatch. Fairness state is recomputed from manifests each hour,
so it survives a lost dispatcher run.

---

## 4. State and storage

```text
audit-state/
  issue-401/
    issue-401-2026-11-22T00-00-00-000Z/
      manifest.json
      checkpoints/
        checkpoint.ndjson.gz
```

- `manifest.json` is the durable queue entry: frozen scope, engines, resolved
  browser, deadlines, attempt counts, coverage, publication, lease and revision.
- The directory name replaces `:` and `.` with `-`; `auditId` inside stays
  canonical.
- `checkpoint.ndjson.gz` contains the existing per-URL result objects for every
  URL completed so far. It is rewritten once per attempt, not once per page.
- Writes are atomic (temp file, fsync, rename). Updates take a sibling directory
  lock, check an optional expected revision, and refuse to change identity
  fields. A stale attempt cannot overwrite a newer lease.
- The dispatcher reserves the attempt **before** dispatching and pushes state,
  so workers start from a committed reservation.
- Retention: terminal audits older than `scheduler.maxAuditStateAgeDays` are
  pruned during dispatch. Non-terminal audits are never pruned.
- Public state contains no secrets, tokens, or private page content; it holds
  the same public findings that reports already publish.

`audit-state/` is committed to the branch that triggered the run (`main` for
the schedule). The Pages deploy workflow only runs for report and site paths,
so state-only commits do not deploy.

---

## 5. Execution, checkpoints and publication

1. **Prepare** validates the lease, restores the previous checkpoint, and builds
   a frozen issue event from the manifest (later issue edits cannot change the
   dispatched audit).
2. **Scan** runs `run-scan.mjs` with a 90-minute scanner budget, a 10-minute
   write buffer and a 95-minute hard wrapper. Each completed URL is appended to
   `checkpoints/results.ndjson` and fsynced immediately.
3. **SIGTERM/SIGINT** stops acquiring new URLs, then lets the run publish what
   it has. SIGKILL cannot be handled; the checkpoint is already on disk.
4. **Publish** runs only when the scan step did not succeed and a checkpoint
   exists. It is a fresh process with a 20-minute bound and `--resume`, which
   skips every checkpointed URL.
5. **Persist** copies the existing report artifacts, rebuilds trends and
   `reports.html` when a report exists.
6. **Finalize** writes the compressed checkpoint, records completed/failed/
   pending URL evaluations and publication state, and releases the lease.
7. **Commit** pushes reports and audit state with pull-with-rebase retries.
8. **Comment** updates the single marker comment.

Coverage and publication are independent: complete coverage with an unpublished
report keeps the audit queued and retries publication from the checkpoint
without rescanning. An evaluation that is explicitly excluded (for example a
discovered URL that redirects outside the audit scope) is terminal: it is
counted as `excludedEvaluations`, never as a successful evaluation, and the
audit can finish with `coverage: partial` and no pending work.

### Timeout layers (current values)

| Layer | Value | Where |
| --- | --- | --- |
| Fetch | 30 s | `run-scan.mjs` |
| Single URL | 60 s | `run-scan.mjs` |
| ALFA command | 180 s | `run-scan.mjs` |
| Browser navigation | 30 s | `run-scan.mjs` |
| Whole scan (stop new URLs) | 2 h default; 90 min in the workflow | `scan-policy.mjs`, workflow |
| Scan wrapper | 95 min, TERM then KILL after 45 s | workflow |
| Publish wrapper | 20 min | workflow |
| Job | 150 min | workflow |

A timeout at one layer does not terminate the remaining work unless the browser
or process itself is unrecoverable. The 60-second per-URL race is unchanged in
this change; it still does not cancel the underlying browser work, which is why
the process can finish a URL after the timeout has been recorded.

---

## 6. Scope enforcement

`scanner/scope.mjs` derives `allowedOrigins` and `allowedPathPrefixes` from the
seed URL's directory:

- `https://mgifford.github.io/record-a-goose-sighting/` → origin
  `https://mgifford.github.io`, prefix `/record-a-goose-sighting/`
- `https://example.com/` → prefix `/`
- `https://example.com/project/report.html` → prefix `/project/`

Discovery filters both sitemap and crawled links. The crawler tries the
project-level sitemap before the origin sitemap. Explicit URLs typed into an
issue are still treated as authorised targets; scope applies to discovery.

Rejected: other origins, non-HTTP(S), credentials in the URL, encoded path
separators (`%2f`, `%5c`) and encoded dot segments. A discovered URL whose
final redirect target is outside the scope is recorded as excluded and is not
scanned or retried; explicit URLs typed into the issue are not restricted this
way. WHATWG URL normalisation
already resolves `%2e%2e`, so it cannot escape a prefix. Existing SSRF checks
stay in force.

Multi-origin audits can use `scope.origins` to associate prefixes with each
origin; the flat form is the default.

---

## 7. Reporting and status dimensions

An audit has four independent dimensions, never one ambiguous status:

- **Lifecycle:** `queued`, `running`, `finished`, `cancelled`.
- **Coverage:** `none`, `partial`, `complete` (URL evaluations completed).
- **Deadline:** `within-window`, `overdue`, `met`, `completed-late`.
- **Recovery:** `not-needed`, `pending`, `in-progress`, `exhausted`,
  `not-applicable`.

The issue comment is one comment per audit, found by
`<!-- open-scans-audit-status: AUDIT_ID -->`, updated at start, partial
publication, completion, overdue and exhaustion. It states that execution
coverage does not establish WCAG conformance and never invents per-engine
numbers.

The dispatcher writes a Markdown scheduling-health summary to the Actions job
summary: outstanding audits, coverage, deadline and recovery in text, plus
state changes and skipped reasons. No colour-only status, no auto-refresh.

---

## 8. Configuration

Central file: `scheduler.config.json`. Validated at dispatcher start; invalid
configuration stops dispatch with the full list of errors and no worker starts.

Documented environment overrides:

| Variable | Setting |
| --- | --- |
| `OPEN_SCANS_SCHEDULER_CONFIG` | path to a different config file |
| `OPEN_SCANS_SCHEDULER_ENABLED` | `scheduler.enabled` |
| `OPEN_SCANS_DISPATCH_INTERVAL_MINUTES` | `scheduler.dispatchIntervalMinutes` |
| `OPEN_SCANS_COMPLETION_WINDOW_HOURS` | `scheduler.completionWindowHours` |
| `OPEN_SCANS_RECOVERY_WINDOW_HOURS` | `scheduler.recoveryWindowHours` |
| `OPEN_SCANS_MAX_CONCURRENT_WORKERS` | `scheduler.maxConcurrentWorkers` |
| `OPEN_SCANS_MAX_JOBS_PER_DISPATCH` | `scheduler.maxJobsPerDispatch` |
| `OPEN_SCANS_RECOVER_MISSED_AUDITS` | `scheduler.recoverMissedAudits` |

`OPEN_SCANS_LEASE_TTL_MINUTES` (workflow only) sets the reservation lifetime.

The scanner's own runtime limits remain in `scanner/scan-policy.mjs` and its
existing `TOTAL_SCAN_TIMEOUT_MS` / `TOTAL_SCAN_TIMEOUT_BUFFER_MS` /
`MAX_URLS_PER_SCAN` variables. `schedulerBudgetErrors()` cross-checks a batch
budget against that policy so the two cannot silently disagree.

Settings that are declared but not yet enforced (they belong to Phases 3–4):
`batch.defaultUrlCount`, `batch.minUrlCount`, `batch.maxUrlCount`,
`batch.checkpointIntervalSeconds` (the scanner checkpoints after every URL,
which is stricter) and the `execution.*` flags. They are validated so a future
phase can consume them without a config migration, but changing them does not
change behaviour today. Partial reports are always published and labelled; a
withholding switch is intentionally not offered until there is an operational
reason to withhold evidence.

Defaults are proposed, not measured optima. Raising `maxConcurrentWorkers`
without raising the per-origin limit increases cost without improving fairness.

`scheduler.dispatchIntervalMinutes` documents the intended cadence and bounds
the missed-occurrence grace; the workflow's cron expression is still the actual
trigger. Change both together. A configuration that fails validation stops the
dispatcher before any state is written.

---

## 9. Operational metrics (specified, not yet collected)

Reliability: scheduled audits completed within 24 h; median/p95 completion time;
time to first published findings; coverage at deadline; overdue count and age;
recovery success rate; missed occurrences; timeout rate by engine and website.

Resources: runner minutes, browser installs/launches, page navigations, engine
and retry executions, reused evaluations, report rebuilds, artifact and repo
growth, network transfer where measurable.

The manifest already records what is needed for reliability metrics (occurrence,
deadline, attempts, failures, coverage, publication timestamps). A reporting
script that aggregates `audit-state/` into a versioned metrics file is the next
phase. Runner minutes must come from the Actions API, not be estimated. Nothing
here measures carbon, and no estimate should be derived from runner minutes.

Capacity: `remaining evaluations × observed seconds per evaluation` versus
`workers × remaining hours × utilisation`. The scheduler does not yet project
shortfalls; the job summary shows outstanding work instead of claiming a
prediction.

---

## 10. Acceptance criteria: honest status

| # | Criterion | Status |
| --- | --- | --- |
| 1 | Missed scheduled audit recovered automatically | Implemented; unit/integration tested with a fake clock |
| 2 | Stable identity and explicit 24 h deadline | Implemented and tested |
| 3 | Completes early without artificial delay | Yes: first hourly dispatch after due time |
| 4 | Multiple websites get capacity the same day | Round-robin across origins, tested |
| 5 | Failing engine does not discard other engines | Already true within a URL result; unchanged |
| 6 | Failing URL does not terminate the audit | Already true; 60 s per-URL race; now checkpointed |
| 7 | Cancellation does not restart completed work | Same-run resume and committed checkpoints; tested at module level |
| 8 | Partial findings published and labelled | Implemented; publication retried without rescan |
| 9 | Overdue audits visible and recoverable | Dashboard summary + attempt/recovery budget |
| 10 | Retry budgets stop loops | `maxAttempts` and failure counting, tested |
| 11 | Browser reuse does not compromise integrity | Not changed in this phase |
| 12 | Website scope enforced | Implemented and tested, including sibling projects |
| 13 | Historical reports remain available | Unchanged paths and generator |
| 14 | Existing scanning/reporting reused | Yes |
| 15 | Metrics make resources/reliability measurable | Partial: state fields exist; aggregation not built |
| 16 | New interfaces meet accessibility requirements | Job summary and issue comment are plain Markdown/tables; no colour-only status |
| 17 | Operable on Actions + Pages | Yes |
| 18 | Maintainers do not orchestrate batches | Yes; dispatcher and resume are automatic |

Not demonstrated: that scheduled audits now complete within 24 hours. That
requires deployed operational evidence over several weeks. This document must
not be read as that evidence.

---

## 11. Phases and migration

- **Phase 1 (this change):** scheduling reliability, identity, deadlines,
  recovery, duplicate prevention, scope, tests.
- **Phase 2 (this change, partial):** checkpoints, resume, partial publication,
  publication retry, timeout layers, SIGTERM handling.
- **Phase 3 (this change, partial):** hourly dispatch separated from bounded
  workers, leases, global/per-origin limits, fairness. A separate per-engine
  worker pool is not implemented.
- **Phase 4 (next):** engine compatibility registry, browser/page reuse
  measurement, adaptive batch sizes, isolation of failing engines.
- **Phase 5 (next):** Pages dashboard, reliability and resource metrics,
  capacity projection.

Migration and rollback:

- The old and new schedulers are not both enabled. The workflow is the only
  scheduler, and it calls the new planner.
- The dispatcher commits `audit-state/` to the branch that triggered the run
  (`main` for the hourly schedule) and workers check out that branch, so a
  manual run from a feature branch keeps its state on the branch instead of
  writing to `main`.
- `select-due-issues.mjs` remains for its tests and as the canonical timed
  prefix parser; it no longer selects work.
- To roll back, restore the previous workflow file and stop committing
  `audit-state/`. Existing manifests are inert JSON. Reports are unaffected.
- No data migration is needed: no audit existed before, so the first dispatch
  creates the current occurrence for each timed issue.
- `docs/AI-SESSION-HANDOFF.md` and `docs/RELIABILITY-HANDOVER.md` record the
  state and the next safe step.

---

## 12. Known limitations

1. Report generation is still one synchronous stage in one process. It is now
   bounded and retried, but a deterministic hang is not fixed.
2. A single audit is one worker job. Large audits (100 URLs, six engines) cannot
   finish in one 95-minute attempt and will use multiple attempts within the
   window; that is intended, but it is not measured yet.
3. The dispatcher runs on a shared GitHub runner and uses `gh issue list`; a
   GitHub API outage skips that hour (the next hour reconciles).
4. A commit-based state store serialises on `main`. Extreme push contention
   would surface as failed dispatcher pushes, not as duplicate work.
5. The 6-hour default recovery window is measured from the last activity, not
   from the deadline alone; a long outage that stops all dispatches for more
   than six hours after the last attempt leaves the audit exhausted and visible
   for manual dispatch.
6. For `ALL`-engine audits, per-engine completeness is not tracked separately;
   coverage is URL-level. The existing engine-execution artifacts still report
   engine failures per run.
7. Resume matches checkpointed results to the targets discovered by the new
   attempt. If discovery shrinks between attempts (a sitemap or robots change),
   results for URLs that are no longer discovered stay in the checkpoint but are
   not included in the regenerated report. The audit stays partial and visible;
   the evidence is not deleted.
