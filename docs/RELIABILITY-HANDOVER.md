# Resilient scheduling: handover

**Status:** merged as [PR #480](https://github.com/mgifford/open-scans/pull/480)
(squash commit `dba5aa95` on `main`), 2026-12-10. Not yet exercised by a
scheduled deployment.
**Branch:** `feat/resilient-scheduling` (based on `origin/main` at `96d1a29b`,
rebased onto `bda662dc`); the remote branch is gone after the squash merge.
**Date:** 2026-12-10.
**Architecture and evidence:** [SCHEDULING-ARCHITECTURE.md](./SCHEDULING-ARCHITECTURE.md).

This is a handover for a reviewer, not a release note. It separates what was
verified from what was not.

---

## Stage A (2026-12-10): production blocker and recovery hardening

**PR:** #483, merged as `c4642e2d`. The lease guard, replay script and
verification evidence are in follow-up PR #484. **Operational status:** the
first production dispatch of #480 failed before any worker ran; the cause is
fixed. The first hourly scheduled run on `main`
([48774570249](https://github.com/mgifford/open-scans/actions/runs/48774570249))
then completed two audits concurrently — #189 at 45/45 complete and #68 at
99/100 with a queued partial retry — proving the global/per-origin capacity and
publication path at scheduled scale.

**Production evidence.** [Run 48658576640](https://github.com/mgifford/open-scans/actions/runs/48658576640)
created and pushed a manual audit for issue #401 with a lease, then the scan job
was never created; the run failed with only `Plan due audits` present. After the
fix, [run 48661678166](https://github.com/mgifford/open-scans/actions/runs/48661678166)
on a throwaway branch completed the audit: 50/50 URL evaluations, coverage
complete, publication complete, lease released, 35m24s. A dispatch during that
scan ([run 48663038039](https://github.com/mgifford/open-scans/actions/runs/48663038039))
skipped it as `lease-active` with `capacity=1/2` and created no duplicate. A
controlled probe showed that `max-parallel` with a string `needs` output is
rejected at job-creation time, while a literal or
`fromJSON(needs.prepare.outputs.max_workers)` works. The workflow now uses
`fromJSON`, and `tests/unit/workflow-artifacts.test.mjs` rejects the string form.

**Fixed in Stage A:**

- `max-parallel` type error (production blocker).
- Frozen manifests omitted the top-level `needsCrawl`/`crawlPageCount` parse
  results, so a single-URL audit resumed without discovery and scanned only the
  seed URL. Now frozen, with inference from `crawlBaseUrl`.
- One issue can have only one unfinished audit. Manual requests and new
  occurrences resume it instead of creating a twin. Capacity is computed from
  **all active leases** (global and per-origin), not just the current matrix.
- Recovery exhaustion now counts **failed attempts only**, never wall-clock
  time. A long GitHub outage cannot permanently exhaust an audit.
  `recoveryWindowHours` now gives overdue work scheduling priority.
- Checkpoint appends repair a torn final record before writing; a valid record
  without a newline is normalized; middle corruption is reported and the
  verified prefix is rewritten.
- Worker `finalize` uses a revision guard and re-reads/revalidates on conflict
  instead of retrying stale state.
- Post-scan phase diagnostics (`scanner/scan-diagnostics.mjs`) record phase,
  duration, memory and handle types every minute and on SIGTERM. No environment
  variables or page content are written.

**Not fixed / not implemented:** the precise historical hang was not
reproduced. Replaying the 49-URL 2026-11-22 evidence through the current report
stages took ~170 ms of computation plus file writes; see
[SCHEDULING-ARCHITECTURE.md](./SCHEDULING-ARCHITECTURE.md#11-post-scan-replay-2026-12-10).
Remote checkpoint acknowledgement, engine-level retries, real batches and the
public dashboard remain Stage B–D.

## Stage B (2026-12-10): acknowledged remote checkpoints

**Status:** in review. Builds on Stage A (`c4642e2d`) and the lease follow-up
(`3db256e6`).

**What changed:**

- `scanner/publish-checkpoint.mjs` runs beside the scan. Every
  `batch.checkpointIntervalSeconds` it copies new **complete** lines into an
  immutable `segment-<timestamp>-<attempt>.ndjson.gz` under the audit's
  `checkpoints/` directory, commits it and confirms a push to the run branch.
- The byte offset advances only after a successful push; a failed push is
  retried with the pending segment before new work is copied.
- After each `git pull --rebase`, the publisher re-reads the manifest and stops
  if the lease no longer belongs to its attempt, so stale work is not published.
- `audit-worker prepare` restores acknowledged segments in filename order into
  the local checkpoint and records the acknowledged offset, so run-scan's
  `--resume` reuses them.
- `finalize` consolidates segments into `checkpoint.ndjson.gz`, deletes the
  segments, and removes the whole checkpoint directory once the audit is
  complete **and** published. `checkpointRef` is cleared in that case.
- `batch.checkpointIntervalSeconds` is now operational; the workflow starts the
  publisher in the scan step and stops it before the final commit.
- The dispatcher reconciles every active lease against its Actions run
  (`actions: read`): a completed run — including a cancellation — releases the
  lease immediately; an in-progress run keeps it. The TTL is the fallback when
  the API is unavailable. Without this, a cancelled worker would block its audit
  for the full 180-minute lease.

**Maximum loss:** one checkpoint interval (60 s default) plus the push latency.
A crash after a push but before the offset write can create one duplicate
segment; results are de-duplicated by URL on restore.

**Verified locally:** a bare-repository integration test pushes a segment,
clones the repository fresh and restores both results through
`audit-worker prepare`; a stale attempt publishes nothing.

**Verified in GitHub Actions (2026-12-11):**

- [Run 48677438816](https://github.com/mgifford/open-scans/actions/runs/48677438816)
  was cancelled after 10m29s. It had already pushed **3 acknowledged segments
  containing 6 URL results** to the run branch.
- The next dispatch released the cancelled run's lease via the Actions API
  (`released=1`, `run-cancelled`), resumed the same audit as attempt 2 and
  restored the segments. The final manifest records `reusedEvaluations: 6`,
  `attempts: 2`, `failures: 0`, `coverage: complete`, `publication: complete`,
  50/50 URL evaluations, lease `null`, `checkpointRef: null`.
- Segments published during attempt 2 start after the six acknowledged URLs;
  none of them were re-evaluated.
- [Run 48679772416](https://github.com/mgifford/open-scans/actions/runs/48679772416)
  finished in 31m25s after resuming; `[audit-worker] audit complete and
  published; removed recovery checkpoints` confirms the checkpoint tree was
  removed.
- Storage for this 50-URL audit: **31 segment commits / 199,976 compressed
  bytes**; the consolidated checkpoint at the last acknowledgement was 1,267,487
  raw bytes. Git history retains those 31 blobs after the tree deletion (see
  limitations); the current tree is clean.

A hard **runner loss** (machine disappears without cancellation acknowledgement)
was not simulated; ordinary job cancellation was. Both rely on the same pushed
segment plus run-status reconciliation.

## Local scheduling time, issue-edit dispatch and Node 26 (2026-12-11)

**Why:** scheduling used UTC while the maintainer works in Ottawa, so a
"Sunday" audit could feel a day or half-day off and comments displayed UTC.
Editing a timed issue (#401, edited at 13:11 UTC) triggered only `Scan Request`
runs, which skipped it; it did not reach the timed dispatcher until the next
cron slot. Node 24 is now Maintenance LTS; Node 26 is the current Active LTS.

**What changed:**

- `scheduler.timeZone` defaults to `America/Toronto` (override with
  `OPEN_SCANS_TIME_ZONE`). Occurrences are local midnights; manifests store
  `timeZone` and `scheduledForLocalDate`; deadlines remain absolute instants.
  DST is handled by converting the local calendar date to the correct instant
  (05:00Z in EST, 04:00Z in EDT).
- Issue comments and the scheduling-health table render the audit's zone and
  label it. Manifests created before this change keep UTC rather than being
  reinterpreted.
- The dispatcher now also runs on `issues: [opened, edited, reopened]`, so a
  timed issue edit is planned immediately; durable manifests still prevent
  duplicate audits.
- Node 26 is used by every workflow, `.nvmrc`, `package.json` engines and the
  README. Node 20/24 are no longer selected.
- A legacy `needsCrawl: false` manifest with a `crawlBaseUrl` is treated as a
  crawl audit; that inconsistent pair came from the pre-#480 parser bug and
  would otherwise resume as a single-URL scan.

**Verified:** timezone/DST unit tests (including Toronto spring/fall
boundaries), configuration validation, comment/health rendering, workflow
structural tests for the issue trigger and Node 26, and the full suite.

**Not verified:** a real issue-edit dispatch and a Node 26 run in GitHub Actions
until this merges. The old #401 manual manifest predates the timezone change and
remains a UTC audit; once resumed it will use the legacy crawl inference.

## Stage C1 (2026-12-11): independent engine retries

**Status:** stacked on PR #485 (Stage B), PR #486. Not merged.

**What changed:**

- `scanner/engine-retry.mjs` classifies every engine from the existing per-URL
  result (`completed`, `retry-pending`, `unsupported`, `not-requested`,
  `excluded`, `missing`) and plans a retry for only the engines that failed.
- `run-scan --resume` no longer treats a URL with one failed engine as done.
  It fetches the page once, runs only the missing engines, and merges the new
  engine objects with the preserved successful ones. The existing duplicate,
  cross-engine and locator-corroboration passes run after the merge.
- Evaluation identity (`auditId`, `urlId`, `engineId`, `browserProfileId`,
  `configurationHash`) is recorded in the checkpoint envelope as
  `engineOutcomes`; it is removed before report generation so the published
  result schema is unchanged.
- A URL with a retry-pending engine is **not** counted as a completed URL
  evaluation. `audit-worker` derives engine coverage from the final results and
  stores it in `manifest.engineCoverage`; the issue comment renders per-engine
  planned/completed/retry-pending/unsupported counts.
- No new engine, report generator or finding schema. Shared browser execution is
  unchanged: the targeted retry uses the same one-browser-per-URL path for the
  engines it re-runs.

**Not in this PR:** real bounded URL batches and multiple logical batches per
worker (`batch.defaultUrlCount` etc. remain inactive), an engine capability
registry, per-engine retry budgets (the audit attempt budget still bounds the
whole audit), and adaptive batch sizing.

**Verified:** `engine-retry` unit tests (classification, selection, merge,
identity, coverage), worker coverage persistence, comment rendering, and the
full suite. **Not verified:** a live engine failure under GitHub Actions; the
retry path is exercised at module level and through the checker/comment tests,
not by forcing, for example, Equal Access to time out on a real page.

## What changed

### New modules

| File | Purpose |
| --- | --- |
| `scanner/scheduler-config.mjs` | Central config, full validation, documented env overrides, cross-check with scan policy |
| `scanner/scheduled-audit.mjs` | Occurrence/deadline math, audit identity, recovery and retry policy, fairness ordering, status dimensions |
| `scanner/audit-state-store.mjs` | Durable manifests, atomic writes, revision guard, leases, pruning |
| `scanner/scan-checkpoint.mjs` | Per-URL checkpoint append/read, torn-tail tolerance, issue/audit matching |
| `scanner/scope.mjs` | Origin + path-prefix scope, encoded-path rejection, multi-origin support |
| `scanner/plan-audits.mjs` | Hourly dispatcher CLI: plan, create, reserve, write matrix and job summary |
| `scanner/audit-worker.mjs` | Worker `prepare`/`finalize`: lease check, checkpoint restore, coverage, publication state |
| `scanner/audit-comment.mjs` | One marker-identified issue status comment |
| `scanner/scheduling-health.mjs` | Accessible Markdown health summary for the Actions job summary |
| `scheduler.config.json` | Default settings, validated at startup |

### Modified

| File | Change |
| --- | --- |
| `.github/workflows/scheduled-scan-queue.yml` | Hourly lightweight dispatcher + bounded worker jobs; job-level concurrency; frozen audit manifest; checkpoint resume; publish-even-on-failure; state commit; single issue comment; artifact upload; resolved-browser install |
| `scanner/run-scan.mjs` | `--audit-manifest=` and `--resume`; per-URL fsynced checkpoints; SIGTERM/SIGINT stop new URLs; reused-evaluation counts in summary/meta; frozen URLs and scope |
| `scanner/assessment/collectors/capture.mjs` | Recognises the two new scan flags |
| `scanner/crawl-urls.mjs` | Project sitemap first; scope filtering for sitemap, robots and breadth-first links |
| `scanner/select-due-issues.mjs` | Exports the shared weekday map; still the canonical timed-prefix parser |
| `package.json` | Lint includes the new modules |
| `tests/unit/workflow-artifacts.test.mjs` | Asserts the new scheduler contract instead of the old daily matrix |

### Added tests

`scope`, `scheduler-config`, `scheduled-audit`, `audit-state-store`,
`scan-checkpoint`, `audit-comment`, `scheduling-health`, and an integration
test (`audit-dispatch`) that drives the dispatcher and the worker CLI.

---

## Why

Issue #401 produced no report on three occasions. The verified sequence was:
scanning finished, then the process produced no output for 5–6 hours and was
cancelled or killed. The old scheduler also selected work by "is it due today",
so a missed Sunday was never recovered, and the crawler only filtered by origin,
so a sibling GitHub Pages project was scanned. Details and log evidence are in
[SCHEDULING-ARCHITECTURE.md](./SCHEDULING-ARCHITECTURE.md#1-what-the-historical-failure-actually-was).

---

## Existing functionality reused

- Issue parsing, URL validation/SSRF checks, crawler, all engines, correlation,
  ACT coverage, assessment coverage, report schemas, report paths, trends,
  `reports.html`, issue forms, commit/push retry and Pages deployment.
- No second result schema, report generator, scanner, queue service, database or
  hosting dependency.

## Removed or consolidated

- Daily "due today" selection as the scheduling mechanism (the module remains as
  the prefix parser and for its tests).
- Per-run issue comments from the scheduled workflow: one status comment per
  audit now.
- Workflow-level concurrency for this workflow: job-level dispatcher and
  per-audit groups, because a workflow group lets a long scan block dispatch.
- Per-issue browser discovery in the scheduled workflow: the dispatcher freezes
  the resolved browser and the worker installs exactly that browser.

## New dependencies

None. Node built-ins (`crypto`, `zlib`, `fs`, `path`) are used; no package was
added.

---

## Tests performed

The table records the command and the real result, not an expectation.

| Command | Result |
| --- | --- |
| `npm run lint` | PASS |
| `npm test` | 1385 pass, 1 skip, 0 fail (exit 0), with `PUPPETEER_EXECUTABLE_PATH` pointing at the installed Playwright Chromium, as the scheduled workflow does. Without that variable the pre-existing `run-scan-output` test fails because `accessibility-checker` cannot find its Puppeteer browser; the report is still written and the failure is in cleanup. |
| `node --test tests/unit/scope.test.mjs` | 14 pass |
| `node --test tests/unit/scheduler-config.test.mjs` | 10 pass |
| `node --test tests/unit/scheduled-audit.test.mjs` | 34 pass |
| `node --test tests/unit/audit-state-store.test.mjs` | 17 pass |
| `node --test tests/unit/scan-checkpoint.test.mjs` | 20 pass |
| `node --test tests/unit/audit-comment.test.mjs` | 8 pass |
| `node --test tests/unit/scheduling-health.test.mjs` | 4 pass |
| `node --test tests/unit/audit-dispatch.test.mjs` | 7 pass |
| `node --test tests/unit/scan-diagnostics.test.mjs` | 2 pass |
| `node --test tests/unit/checkpoint-publisher.test.mjs` | 2 pass (bare-repo push, fresh-clone restore, stale attempt) |
| `node --test tests/unit/time-zone.test.mjs` | 4 pass (Toronto DST, local dates, display, invalid zone) |
| `node --test tests/unit/engine-retry.test.mjs` | 9 pass (outcomes, targeted selection, merge, identity, coverage) |
| YAML parse of `.github/workflows/scheduled-scan-queue.yml` | PASS (PyYAML) |
| PR #480 CI (Lint and unit tests, bdd-acceptance, AccessLint) | PASS (3m37s / 2m34s / review) |
| PR #483 CI (Lint and unit tests, bdd-acceptance, AccessLint) | PASS (3m27s / 2m14s / review) |
| Replay of the 2026-11-22 issue #401 report | PASS, 172 ms total (`node scripts/replay-report-stages.mjs …`) |
| Controlled production run 48661678166 | PASS: 50/50 URL evaluations, coverage complete, publication complete, 35m24s |
| Overlapping dispatch 48663038039 | PASS: `lease-active`, `capacity=1/2`, no duplicate audit or worker |

## Tests not performed

- No multi-week operational series; the 24-hour completion objective is not
  demonstrated. There is one successful controlled run.
- No hard runner-cancellation test in GitHub Actions. Remote acknowledgement is
  covered by a local bare-repository push/fresh-clone/restore integration test;
  the Actions runner-loss path is not exercised.
- No engine-level retry test (one engine failing while others succeed); coverage
  is still URL-level. Stage C.
- No bounded-batch scheduling test; one audit is one worker job. Stage C.
- No concurrent-Git-clone integration test for two workers finalizing the same
  manifest.
- No screen-reader, forced-colours or cross-browser check of the new issue
  comment/job summary; they are Markdown tables with text statuses.
- The exact historical post-scan hang was not reproduced. Current-code replay
  and the 2026-12-10 production run both complete the post-scan stage in about
  a second.
- No browser, screen-reader or forced-colours run of the new issue comment or
  job summary. They are Markdown tables and text; that is not a substitute for
  an assistive-technology check.
- No measurement of runner minutes, browser launches, storage growth or
  completion time. The 24-hour objective is not claimed.
- The post-scan hang was not reproduced, so the report generator was not
  profiled or fixed.

---

## Remaining risks (highest first)

1. **Report generation can still hang.** It is now bounded and retried, and the
   evidence survives, but a deterministic hang means no report within the
   attempt budget. Profile `generateInteractiveHtml` for ALL-engine scans.
2. **Untested Actions semantics.** If `max-parallel` does not accept a `needs`
   output, the scan job fails to start. Fallback: hard-code `2` and document the
   config coupling. Verify on a branch run before merging.
3. **Push contention on `main`.** Dispatcher and workers all commit. Retries are
   bounded; a dispatcher push failure refuses to dispatch (safe) but skips that
   hour.
4. **Checkpoint size.** One compressed file per audit. Large audits may add
   several MB per attempt; prune runs only for terminal audits.
5. **A failed push after finalize.** Finalize updates the manifest locally
   before the commit step. If the report/state push then fails, the pushed
   manifest still describes the previous attempt, so the next dispatch resumes
   (possibly redoing unscanned work) and the run is red. The report link in the
   local comment can be briefly unavailable. Rerun or let the next dispatch
   recover.
6. **Recovery-window semantics.** Six hours from the latest activity. A total
   dispatch outage longer than that leaves an audit exhausted and visible for a
   manual run, which is intentional but should be reviewed against operational
   expectations.
7. **Title/prefix changes.** A retitled issue changes future occurrences. The
   already-created audit keeps its frozen scope and configuration. This is
   documented, but a maintainer may still be surprised.
8. **Publication without report URL.** A complete-coverage, unpublished audit
   updates the issue comment with "Scanning complete, publication retry
   pending"; there is no report link until publication succeeds.

---

## Measured performance

None. No runner minutes, wall-clock completion, storage delta or resource
comparison were measured. The only performance-relevant change that can be
stated without measurement is structural: a cancelled attempt no longer
rescans checkpointed URLs, and publication can run in a second process.

## Unverified assumptions

- That the post-scan hang is in report generation rather than somewhere else
  after `Successfully scanned`.
- That one 95-minute attempt is enough for the common audit size; large audits
  are expected to need multiple attempts.
- That committing state to `main` is acceptable at this repository's scale.
- That GitHub evaluates `strategy.max-parallel` with `needs` outputs.
- That the dispatcher's `gh issue list` plus state commit fits in 10 minutes.

## Recommended next steps

1. Watch the first hourly dispatcher run on `main` (or dispatch one issue with
   `workflow_dispatch`) and inspect: the manifest, the lease, the checkpoint,
   the comment, and the job summary. The first run may dispatch up to
   `scheduler.maxJobsPerDispatch` audits, one per timed issue with no audit for
   its most recent occurrence.
2. Profile the report generator with the issue #401 checkpoint; bound or stream
   the expensive stage.
3. Add a metrics script that aggregates `audit-state/` (completion time,
   coverage at deadline, retries, reused evaluations) and publish it as a
   versioned JSON/Markdown file.
4. Exercise a deliberate cancellation: cancel the scan job mid-run, confirm the
   lease expires, the next dispatch resumes, and the comment reflects partial
   coverage.
5. Only after several weeks of evidence, state whether the 24-hour target is
   met.
