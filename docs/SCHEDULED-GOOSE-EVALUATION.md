# Recurring Record a Goose Sighting evaluation (issue #401)

**Reviewed:** 2026-12-11
**Issue:** <https://github.com/mgifford/open-scans/issues/401>
**Current title:** `SATURDAY: ALL Complete audit - Report a Goose`
**Status:** review only. No workflow was launched and no production scan was run.

## 1. Intended configuration

| Dimension | Intended | Evidence |
| :--- | :--- | :--- |
| Engine set | All operational engines: axe, ALFA, IBM Equal Access, AccessLint, Sa11y | Issue title `ALL`; `parseScanIssue` resolves `["all"]`; test added for title ALL + body `Default` |
| Browser | One resolved browser per audit | Frozen in the audit manifest; last verified manifest used `webkit` |
| Viewport | 1280 × 800 desktop | Frozen configuration |
| Colour scheme | Both where the page supports dark mode | Frozen configuration `both` |
| Scope | `https://mgifford.github.io/record-a-goose-sighting/` only | Path prefix scope; 44 root/sibling URLs were excluded in the Stage A verification |
| Audit form | One issue, repeated occurrence-based audits | Existing scheduler; no separate recurring workflow |
| Target completion | Within 24 hours | `scheduler.config.json` `completionWindowHours: 24` |

The issue body still says "Default (axe + one random engine)". The title is the
explicit engine selection and wins. The regression test in
`tests/unit/parse-issue.test.mjs` covers this exact combination. Maintainers may
still edit the body to say `ALL` for clarity; doing so is not required for the
execution configuration to be correct.

## 2. What the scheduler already does

- Runs an hourly dispatcher with `completionWindowHours: 24`,
  `maxConcurrentWorkers: 2`, and one worker per origin.
- Freezes engines, browser, viewport, colour scheme, crawl intent and scope in
  the audit manifest before a worker starts.
- Uses per-URL checkpoints, acknowledged segments, leases and bounded recovery.
- Publishes partial reports honestly and does not mark a partial audit complete.
- Shows per-engine planned/completed/retry/unsupported counts in the issue
  comment.
- Stores historical reports under `reports/issues/issue-401/`.
- Records engine versions in the audit manifest after this change, in addition
  to the observation artifact.

## 3. Verified evidence

| Claim | Evidence | Status |
| :--- | :--- | :--- |
| All-engine issue #401 can complete | Stage A controlled run: 50/50 URL evaluations, all engines, 35m24s | Verified once |
| Checkpoint cancellation recovery works | 3 segments restored, attempt 2 completed 50/50 | Verified |
| Partial #68 scan was not marked complete | First scheduled run: 99/100 completed, 1 failed, audit partial, retry scheduled | Verified |
| 24-hour objective over multiple weeks | No multi-week series | **Not verified** |
| Every intended engine completes for every occurrence | `engineCoverage` exists; no multi-week evidence | **Not verified** |
| Issue title and frozen engine set agree | Title `ALL`; test and last manifest `["all"]` | Verified by inspection/test |
| Engine versions are recorded | Observations artifact and now audit manifest | Verified in unit test |

## 4. Incomplete scans

An audit is not complete when:

- an engine did not run;
- an engine errored;
- a URL evaluation is pending or failed;
- the report was not published;
- an ACT laboratory target could not be resolved.

The scheduler already exposes coverage and retry state. The ACT laboratory now
uses `insufficient-evidence` when no fixture target resolves, rather than
presenting the run as complete.

## 5. Reference manifest revisions

The ACT laboratory cohort currently tracks:

- fixture manifest hash;
- installed engine versions;
- ACT mapping and registry hashes;
- upstream W3C ACT test-case hash;
- browser;
- target-resolution, correlation and rule-semantics versions.

The Goose defect registry is not part of the weekly ACT cohort. It is consumed
offline by `scanner/goose-reference.mjs`, and every comparison carries the
dataset digest. This avoids a network dependency and avoids exposing the answer
key to the evaluation execution.

## 6. Browser and environment visibility

The frozen manifest records browser, viewport and colour scheme. Report
`scanContext` records the same. Engine-specific execution errors are visible in
the issue comment's engine table. Browser differences are not silently treated
as detection changes; the history comparison names them as confounders.

## 7. Checkpoint and retry compatibility

No new workflow, scheduler or persistence path was introduced. The change adds
`engineVersions` to the existing finalize payload after reading the existing
`observations.json`. Existing leases, segments, retries and recovery budgets are
unchanged.

## 8. Maintainer actions

1. **Optional clarity edit:** change the issue body engine section from
   `Default (axe + one random engine)` to `ALL`.
2. **Monitor the next scheduled #401 occurrence** for all five engine rows in
   the issue comment and a complete engine coverage table.
3. **Do not increase frequency or concurrency** for this evaluation. The
   existing 24-hour completion window and capacity are sufficient.
4. **Collect a multi-week series** before claiming the 24-hour objective is met.
5. **Do not launch a production workflow solely to test this review.**
