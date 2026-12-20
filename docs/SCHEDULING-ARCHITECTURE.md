# Scheduling architecture: deadline-aware, recoverable audits

**Status:** PR #480 (`dba5aa95`), Stage A as PR #483 (`c4642e2d`) and the
lease/replay follow-up as PR #484 (`3db256e6`) are merged. Stage B (acknowledged
remote checkpoints) is PR #485; Stage C1 (independent engine retries) plus
local scheduling time, issue-edit dispatch and Node 26 are stacked on it as
PR #486. The fixed scheduler completed controlled and scheduled audits end to
end. There is not yet a multi-week series. Operational claims are labelled as
such.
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

### 1.1 Post-scan replay (2026-12-10)

The issue #401 report from 2026-11-22 (49 URLs, 3.6 MB `report.json`, 1.3 MB
accessibility context, 2 MB observations) was replayed through the current
report stages on a developer machine:

| Stage | Time |
| --- | --- |
| `toMarkdownReport` | 62 ms (722 KB) |
| `generateInteractiveHtml` | 65 ms (2.3 MB) |
| `buildPatternInventory` | 23 ms |
| `buildAccessibilityContext` | 10 ms |
| `buildObservationArtifact` | 4 ms |
| `correlateObservations`, `buildActCoverage` | < 1 ms |
| `buildAssessmentCoverage` | 4 ms |
| `redactStringsDeep` on observations | < 1 ms |
| `buildReportProfile` (compact) | 7 ms |

Reproduce with:

```bash
node scripts/replay-report-stages.mjs reports/issues/issue-401/2026-11-22T06-58-06-833Z/report.json
```

This is evidence that the historical hang is **not reproduced** by the current
report code on that evidence. It does not prove the historical stage: the
2026-12-06/07 code predates the report redesign, and the 2026-12-09 run's
in-memory result set is not retained. The last historical log is
`Successfully scanned`, and the first log that follows in that commit is
`[history]`, so the hang was between summary construction and the history
comparison. The new phase markers and the diagnostics file now record that
region stage by stage.

### 1.2 Production run of the merged scheduler (2026-12-10)

The first `workflow_dispatch` of the merged workflow
([run 48658576640](https://github.com/mgifford/open-scans/actions/runs/48658576640))
created a manual audit for issue #401, persisted and pushed its manifest with a
lease, and then **the scan job was never created**. The run failed with only the
`Plan due audits` job present.

A controlled probe isolated the cause: a `needs` output is a string, so
`max-parallel: ${{ needs.prepare.outputs.max_workers || 2 }}` is invalid and
GitHub drops the job at creation time. `max-parallel: 1` and
`fromJSON(needs.prepare.outputs.max_workers)` both work. The fix uses
`fromJSON`, and a structural test rejects the string form. This is exactly the
class of defect that only a real Actions run exposes.

### 1.3 Stage A verification run (2026-12-10)

After the fix, a controlled run on a throwaway branch
([run 48661678166](https://github.com/mgifford/open-scans/actions/runs/48661678166))
completed the full path for issue #401:

- `Plan due audits` created `manual-401-2026-12-10T22:23:08.605Z`, froze
  `browser: webkit`, `engines: all`, `needsCrawl: true` and the
  `/record-a-goose-sighting/` prefix, then persisted and pushed the lease
  **before** the worker job started.
- The matrix job was created and ran (numeric `max-parallel` accepted).
- The worker installed webkit, read the manifest, and logged
  `Using frozen engines: all`, `Using resolved browser: webkit`,
  `Using 1 frozen URL(s)`, and
  `Scope: https://mgifford.github.io /record-a-goose-sighting/`.
- Discovery excluded 44 root/sibling URLs (`https://mgifford.github.io/`,
  `activity.html`, `contributions.html`, …) and scanned 50 in-scope URLs.
- All 50 URL evaluations completed with 0 failed and 0 excluded; the audit is
  `finished`, coverage `complete`, publication `complete`, lease `null`,
  attempt 1, failures 0.
- The whole worker job took 35m24s (22:23:15–22:58:39 UTC). Post-scan phases
  were summary 513 ms, report generation 265 ms, run summary 2 ms and cleanup
  393 ms. The report was 2.2 MB JSON / 3.1 MB HTML; the compressed checkpoint
  was 119,531 bytes.
- A second dispatch during the scan
  ([run 48663038039](https://github.com/mgifford/open-scans/actions/runs/48663038039))
  skipped #401 as `lease-active` with `capacity=1/2` and did not create a
  duplicate audit or worker.
- The issue comment was created with the marker and updated to the final
  coverage; the marker comment from the throwaway branch was removed afterwards
  because its Pages links are only valid on `main`.

This is a single-audit verification, not yet evidence that the 24-hour objective
is met across scheduled audits. It does establish that the scheduler, lease,
frozen configuration, scope, worker, checkpoint, publication, comment and state
commit work together under real GitHub Actions.

### 1.4 First scheduled production run and cancellation recovery (2026-12-11)

The first hourly schedule under the merged scheduler
([run 48774570249](https://github.com/mgifford/open-scans/actions/runs/48774570249))
dispatched two audits at `capacity=2/2`:

- #189 `SUNDAY:` completed 45/45 URL evaluations in 30m21s and published.
- #68 `WEEKLY:` scanned 100/100 URLs; 99 completed and 1 failed. The audit is
  `partial`, published a partial report, released its lease and scheduled a
  retry after the backoff. It was not counted as complete.
- Post-scan phases stayed bounded at 100 URLs: summary 2.2 s, Markdown/HTML
  1.0 s, cleanup 92 ms. Peak RSS for the 100-URL audit was about 1.04 GB.

The Stage B cancellation test:

1. [Run 48677438816](https://github.com/mgifford/open-scans/actions/runs/48677438816)
   was cancelled after 10m29s with 3 acknowledged segments / 6 URL results.
2. The next dispatch released the lease from the run status, re-reserved the
   same audit as attempt 2, restored the segments and resumed.
3. [Run 48679772416](https://github.com/mgifford/open-scans/actions/runs/48679772416)
   completed 50/50 with `reusedEvaluations: 6`, `attempts: 2`, `failures: 0`,
   coverage and publication `complete`, lease `null`, `checkpointRef` `null`,
   and no checkpoint files left in the tree. Attempt 2 took 31m25s.
4. Segment results from attempt 2 contain none of the six acknowledged URLs.

Storage for this audit: 31 segment commits / 199,976 compressed bytes in Git
history; the last acknowledged raw checkpoint offset was 1,267,487 bytes. Git
history still contains the segment blobs after the tree deletion, so segment
publishing bounds *loss* but does not bound *history* growth. A dedicated state
branch, content-addressed segments or periodic compaction is Stage D work.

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
- **Lease TTL vs job ceiling**: `scheduler.leaseTtlMinutes` is 180 and the job
  ceiling is 150, so a slow dependency or browser install cannot let an active
  worker lose its reservation before GitHub cancels the job.
  `OPEN_SCANS_LEASE_TTL_MINUTES` can override it; a value below the job ceiling
  is not rejected by the scheduler, so keep the invariant.
- **Cancelled runs do not wait for the TTL.** The dispatcher asks the Actions
  API for each active lease's run. A `completed` run (success, failure or
  cancellation) releases the lease immediately; a queued/in-progress run keeps
  it. If the API is unavailable, the TTL remains the fallback. This is what
  prevents a cancelled worker from blocking its audit for three hours.
- **Clock assumptions**: occurrences are local midnights in
  `scheduler.timeZone`; deadlines are absolute instants. GitHub cron stays UTC
  and may be delayed. Manifests created before time-zone support remain UTC and
  display as UTC.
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

An occurrence is the most recent **local** midnight matching the issue's prefix
that is not before the issue's creation day, in `scheduler.timeZone`
(default `America/Toronto`, the maintainer's zone):

| Prefix | Occurrence |
| --- | --- |
| `SUNDAY:` … `SATURDAY:` (singular/plural) | most recent matching local weekday, 00:00 local |
| `WEEKLY:` | most recent 00:00 local on the local weekday the issue was created |
| `MONTHLY:` | most recent local 1st of the month, 00:00 |
| `QUARTERLY:` | most recent local 1 Jan / 1 Apr / 1 Jul / 1 Oct, 00:00 |

- `scheduledFor` is that instant in UTC, never "when the runner started"; the
  manifest also stores `timeZone` and `scheduledForLocalDate`.
- `America/Toronto` observes DST. Local midnight resolves to 05:00Z in EST and
  04:00Z in EDT; occurrence math uses local calendar dates and converts the
  local midnight to an instant, so "Sunday" stays Sunday across a DST change.
- GitHub cron is still UTC. It only decides when the dispatcher wakes; it does
  not define the occurrence, and a delayed run does not move the deadline.
  The workflow has two cron attempts per hour (`:15`, `:45`) because GitHub can
  delay or skip a slot; durable manifests make the extra attempt idempotent.
  Timed issue edits also dispatch directly.
- The issue comment and scheduling-health table display times in the audit's
  zone. Audits created before time-zone support keep UTC (they have no
  `timeZone`) rather than being reinterpreted.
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
  (`maxRetries + 1`). Wall-clock time is **not** a cutoff: an infrastructure
  outage longer than `scheduler.recoveryWindowHours` must not make an audit
  permanently unrecoverable.
- A reservation (`execution.attempts`) and a failure are different counters.
  A cancelled runner, a delayed dispatcher, an unallocated runner or a replaced
  pending workflow consumes a reservation but **not** a failure, because no
  evaluation failed. Only a worker that ran and did not reach complete,
  published coverage increments `execution.failures`.
- `scheduler.recoveryWindowHours` reserves capacity for overdue audits: an audit
  past its deadline but inside the window is ordered ahead of work that is merely
  approaching its deadline. It does not close recovery after the window.
- After the failure budget is exhausted the audit stays visible as overdue; a
  manual dispatch resumes it only if it is not terminal. There is no automatic
  infinite retry loop.

### 3.3 Fairness and capacity

The dispatcher orders work manual-first, then overdue work inside its recovery
window, then by deadline, then by scheduled time, and round-robins across
origins with `scheduler.maxConcurrentWorkersPerOrigin` (default 1).

Capacity is computed from **all active leases**, not just the current matrix:
`available = scheduler.maxConcurrentWorkers - active leases`. A matrix
`max-parallel` only limits one dispatch; without this calculation two hourly
dispatches could each start two workers and exceed the global limit. Per-origin
counts come from active leases too, so two projects on the same GitHub Pages
origin cannot be scanned concurrently by default.

An issue has at most **one unfinished audit**. A manual request, a new
occurrence, or a retry resumes that audit rather than creating a twin, unless
it is complete or its failure budget is exhausted. This prevents the
2026-12-10 pattern where a failed manual dispatch reserved a lease and the next
dispatch could have created a second audit for the same issue.

Fairness state is recomputed from manifests each hour, so it survives a lost
dispatcher run.

---

## 4. State and storage

```text
audit-state/
  issue-401/
    issue-401-2026-11-22T00-00-00-000Z/
      manifest.json
      checkpoints/
        segment-<timestamp>-<attempt>.ndjson.gz   # acknowledged during the scan
        checkpoint.ndjson.gz                      # consolidated at finalize
```

- `manifest.json` is the durable queue entry: frozen scope, engines, resolved
  browser, deadlines, attempt counts, coverage, publication, lease and revision.
- The directory name replaces `:` and `.` with `-`; `auditId` inside stays
  canonical.
- `checkpoint.ndjson.gz` contains the existing per-URL result objects for every
  URL completed so far. It is rewritten once per attempt, not once per page.
- `segment-*.ndjson.gz` files are immutable acknowledgements written during a
  long scan by `scanner/publish-checkpoint.mjs`. Each contains the header plus
  only the complete result lines produced since the previous acknowledged
  segment. Restore reads them in filename order; duplicate URLs are resolved by
  the existing last-wins rule. They are consolidated and deleted at finalize,
  and the whole checkpoint directory is removed after complete publication.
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
the schedule). The `Deploy Reports to GitHub Pages` workflow is path-filtered to
report and site paths, so state-only commits do not deploy. Repository Pages
must be configured with "Source: GitHub Actions" (API `build_type: workflow`);
the legacy "deploy from a branch" build ignores path filters and runs on every
push to `main`, including the per-minute checkpoint commits.

Pushes made with `GITHUB_TOKEN` do not trigger push-based workflows (a GitHub
recursion guard), so the report-publishing workflows (`scheduled-scan-queue`,
`scan-request`, `scan-issue-queue`, `act-lab-weekly`, `performance-scan` and
non-deployment-triggered `scan-github-pages`) request the deployment explicitly
with `gh workflow run deploy-pages.yml` (or the equivalent API call) and hold
`actions: write`. `workflow_dispatch` is a documented exception to the guard.
The scheduler chains on a successful `Deploy Reports to GitHub Pages` run, not
on the legacy `pages build and deployment` workflow.

---

## 5. Execution, checkpoints and publication

1. **Prepare** validates the lease, restores the previous checkpoint, and builds
   a frozen issue event from the manifest (later issue edits cannot change the
   dispatched audit).
2. **Scan** runs `run-scan.mjs` with a 90-minute scanner budget, a 10-minute
   write buffer and a 95-minute hard wrapper. Each completed URL is appended to
   `checkpoints/results.ndjson` and fsynced immediately. Before every append the
   last record boundary is verified: a valid final record without a newline is
   normalized, a torn final record is truncated, and corruption before the final
   record is reported and the verified prefix is rewritten. A new record is
   never concatenated with a damaged one.
   A second process, `publish-checkpoint.mjs`, runs alongside the scan. Every
   `batch.checkpointIntervalSeconds` (60) it copies new complete lines into an
   immutable segment, commits it and **confirms a push** to the run branch
   before advancing its byte offset. A failed push is retried before a new
   segment is built, so acknowledged results are not re-uploaded. The publisher
   re-reads the manifest after each rebase and stops if the lease no longer
   belongs to its attempt. Maximum work at risk is one interval plus push
   latency; the integration test clones the bare repository after a push and
   restores the segment in a fresh clone.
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

The report phase writes a low-overhead diagnostic to
`checkpoints`' sibling `.scan-output/diagnostics/progress.ndjson`: current phase,
phase duration, memory, active handle count and handle constructor names. It is
fsynced once per minute and on SIGTERM, and contains no environment variables,
page content or credentials. The scanner also logs a phase marker before and
after summary construction, Markdown/HTML generation, writes, the stdout
summary and browser cleanup, so a future post-scan hang identifies its stage.

Coverage and publication are independent: complete coverage with an unpublished
report keeps the audit queued and retries publication from the checkpoint
without rescanning. An evaluation that is explicitly excluded (for example a
discovered URL that redirects outside the audit scope) is terminal: it is
counted as `excludedEvaluations`, never as a successful evaluation, and the
audit can finish with `coverage: partial` and no pending work.

### Independent engine outcomes

Each URL result already contains one object per engine (`axe`, `alfa`,
`equalAccess`, `accesslint`, `sa11y`) plus the page-level `reflowRisk` and
`semantica11y` indicators. `scanner/engine-retry.mjs` classifies each object:

| Outcome | Meaning |
| --- | --- |
| `completed` | the engine executed and returned a result |
| `retry-pending` | timeout, browser crash, engine exception, fetch failure or missing engine field |
| `unsupported` | the page is a non-HTML document |
| `not-requested` | the engine was not part of the frozen configuration |
| `excluded` | the URL redirected outside the audit scope |
| `missing` | a legacy result has no object for a requested engine |

On `--resume`, a URL with a failed engine is not reused wholesale:

1. Fetch the page once.
2. Run only the `retry-pending` engines (and indicators); all other engine
   objects are copied from the preserved result.
3. Re-run duplicate, cross-engine and locator-corroboration passes.
4. Checkpoint the merged result.

The evaluation identity is
`sha256(auditId, urlId, engineId, browserProfileId, configurationHash)` and is
recorded in the checkpoint envelope. It is removed before report generation, so
the published report schema is unchanged. A URL with a pending engine is not a
completed URL evaluation; the manifest stores per-engine coverage and the issue
comment reports it separately from WCAG conformance.

Each new result stores a SHA-256 of the fetched HTML. When a targeted retry
finds different content from the preserved result, it re-runs **all** requested
engines rather than merging evidence from two page states. Results written
before this field existed have no fingerprint; for those, targeted retry cannot
detect a content change, which is a documented legacy limitation.

Real bounded URL batches are not implemented yet: `batch.defaultUrlCount`,
`batch.minUrlCount`, `batch.maxUrlCount` and `batch.maxDurationMinutes` remain
inactive. One worker job still scans all remaining URLs up to its budget, with
per-URL and per-engine recovery.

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

An issue can opt into an exact target list by declaring
`Scope: Explicit target page.` in its `Scan configuration` section. In that
mode only URLs in the dedicated `Target website` or `URLs` section are scan
targets: reference links elsewhere in the issue stay documentation, and
discovery is disabled even when the list contains a single URL. A declaration
whose list is missing, empty, invalid or conflicting is rejected instead of
falling back to the legacy whole-body parser. Issues without the declaration
keep that legacy behaviour, including single-URL crawl discovery.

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
| `OPEN_SCANS_TIME_ZONE` | `scheduler.timeZone` (IANA name; default `America/Toronto`) |
| `OPEN_SCANS_DISPATCH_INTERVAL_MINUTES` | `scheduler.dispatchIntervalMinutes` |
| `OPEN_SCANS_COMPLETION_WINDOW_HOURS` | `scheduler.completionWindowHours` |
| `OPEN_SCANS_RECOVERY_WINDOW_HOURS` | `scheduler.recoveryWindowHours` |
| `OPEN_SCANS_MAX_CONCURRENT_WORKERS` | `scheduler.maxConcurrentWorkers` |
| `OPEN_SCANS_MAX_JOBS_PER_DISPATCH` | `scheduler.maxJobsPerDispatch` |
| `OPEN_SCANS_RECOVER_MISSED_AUDITS` | `scheduler.recoverMissedAudits` |

| `OPEN_SCANS_LEASE_TTL_MINUTES` | `scheduler.leaseTtlMinutes` (default 180; must exceed the worker job ceiling) |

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
5. Recovery is bounded by the failure budget, not by time. An audit with
   failures left stays eligible after an arbitrarily long infrastructure
   outage; `scheduler.recoveryWindowHours` only gives overdue work scheduling
   priority. An audit that exhausted its *failure* budget stays visible but is
   not retried automatically.
6. For `ALL`-engine audits, per-engine completeness is not tracked separately;
   coverage is URL-level. The existing engine-execution artifacts still report
   engine failures per run.
7. Resume matches checkpointed results to the targets discovered by the new
   attempt. If discovery shrinks between attempts (a sitemap or robots change),
   results for URLs that are no longer discovered stay in the checkpoint but are
   not included in the regenerated report. The audit stays partial and visible;
   the evidence is not deleted.
8. Acknowledged checkpoints are committed to the run branch every 60 s. A hard
   runner cancellation loses at most the work completed since the last
   successful push (one interval plus push latency), not the whole attempt. This
   was verified by cancelling a real worker after 3 segments / 6 results and
   resuming to 50/50. Git history retains one commit and one compressed blob
   per interval (31 / ~200 KB for the 50-URL test); deleting the tree at
   finalize does not remove them from history. Bounding that growth needs a
   dedicated state branch, content-addressed segments or compaction (Stage D).
9. Git is the coordination layer between jobs. Local revision guards and lease
   checks prevent stale writes, but two successful pushes to the same manifest
   are settled by rebase/retry, not by a distributed compare-and-swap. A failed
   push leaves the previous attempt's state and the run is red. Stage A residual.
10. Engine-level identity and targeted retries are implemented. Per-engine
    retry budgets are not: the audit attempt budget bounds the whole audit.
    There is no engine capability registry, so shared browser/page execution
    compatibility is still established by the existing adapters only.
11. Logical URL batches (`batch.defaultUrlCount`, `minUrlCount`, `maxUrlCount`,
    `maxDurationMinutes`) are validated but not used for scheduling. One audit is
    one worker job. Stage C2.
12. The public scheduling dashboard, reliability metrics and resource
    measurements are not implemented. The Actions job summary is the current
    operational view. Stage D.
