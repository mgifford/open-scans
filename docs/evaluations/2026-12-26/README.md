# Live opt-in evaluation of the EARL export — 2026-12-26

Status: **live follow-up complete; the export stays opt-in.** This follows the
[2026-12-25 stored-evidence evaluation](../2026-12-25/README.md) and answers
the live-scan gap in [issue #533](https://github.com/mgifford/open-scans/issues/533).
It does not propose enabling the export by default.

## What was run

- Base: `main` at `1ac22dc6` (2026-12-26). No workflow was dispatched and no
  schedule changed.
- Two public Accessible University demonstration pages were scanned together
  with explicit target scope:
  <https://openassessittoolkit.github.io/accessible_u/before_u.html> and
  <https://openassessittoolkit.github.io/accessible_u/after_u.html>. The scan
  title requested all engines and both opt-ins (`EARL:`, `TECH:`).
- Local runtime: Node v22.23.5 (the package declares >=26); Chromium headless
  shell revision 1260 through `PUPPETEER_EXECUTABLE_PATH`.
- Engine versions recorded by the scan: axe-core 4.14.1, ALFA 0.84.5, Equal
  Access 4.0.36, AccessLint 0.21.0, Sa11y 5.2.2.

```bash
node scanner/run-scan.mjs .tmp/issue-533-live-event.json .tmp/earl-live-533c/out \
  --earl-export --technology-evidence
node scripts/evaluate-earl-export.mjs \
  --source-dir=.tmp/earl-live-533c/out \
  --artifact-dir=.tmp/earl-live-533c/out --json
node scripts/evaluate-technology-observation.mjs \
  --source-dir=.tmp/earl-live-533c/out \
  --artifact-dir=.tmp/earl-live-533c/out --json
```

The first attempt without `PUPPETEER_EXECUTABLE_PATH` exited 1 at Equal Access
cleanup with `Could not find chrome-headless-shell (ver. 156.0.8078.47)`. That
interrupted output is not an evaluation result. Setting the variable to the
local Chromium headless shell made the rerun exit 0. The missing
chrome-headless-shell path is the documented environment issue, not a change
caused by the export.

The raw report and export files (about 20 MB) were temporary and are not
committed. The evaluator results and the coverage manifest are committed beside
this file. Scan title: "Independent export evaluation live scan - Accessible
University".

## Results

The scan completed 2/2 URLs and exited 0. It produced 499 source observations
and 3,199 EARL assertions: 499 failed, 2,426 passed, 97 cantTell, 177
inapplicable and 0 untested. 2,700 assertions come from explicit outcome
records; 0 observations or explicit outcomes were omitted by the cap (10,000
maximum, 3,199 candidates).

| Engine | Capture | Assertions | Explicit outcomes | Aggregate-only counts |
|---|---|---:|---|---|
| axe | captured | 1,316 | 1,143 pass, 10 cantTell, 86 inapplicable | — |
| ALFA | captured | 1,637 | 1,274 pass, 43 cantTell, 91 inapplicable | — |
| Equal Access | partial | 107 | 44 cantTell | 2,622 pass, 4 cantTell |
| AccessLint | aggregate-only | 55 | — | 133 pass |
| Sa11y | captured | 84 | 9 pass | — (19 warnings stay advisory) |

`status: partial` is expected: Equal Access has unnamed counts. AccessLint
remains aggregate-only. Its two recorded reasons are:

- `equalAccess: the engine counted results it did not name (passed: 2622, cantTell: 4)`
- `equalAccess: explicit pass/cantTell/inapplicable detail was collected for only some results (for example, checkpoint-reused results or levels the engine did not list)`

The independent EARL evaluator returned **pass: 20/20 applicable checks, 0 failed,
0 warnings**. It expanded 3,439 JSON-LD nodes with **0 remote loader calls** and
saw 3,199 assertions. The two historical-export-only checks do not apply here
because explicit outcomes are present. Result: [`issue-533-live-earl.json`](./issue-533-live-earl.json);
coverage manifest: [`issue-533-live-earl-coverage.json`](./issue-533-live-earl-coverage.json).

The independent technology evaluator also returned pass (55/55 checks): both
pages observed, 499/499 observations included, Bootstrap detected on both
pages, 0 component candidates and 0 candidate groups. Result:
[`issue-533-live-technology.json`](./issue-533-live-technology.json).

### Export-off control

A separate scan of the same two pages, with a title that requested neither
opt-in and without the flags, exited 0. It wrote no `earl-*` or
`technology-observations.json` file.

After excluding scan-time, title, report ID and elapsed-time fields,
`report.json` from the export-on and export-off runs differed only by the
additive `earlExport` and `technologyEvidence` keys. Pages, engines, counts,
metrics and finding IDs matched (58 remediation opportunities, 19 advisories,
26 semantic findings; coverage complete, 2/2). `report.html` had the same 922
element IDs, and the export download links appear only in the opt-in report.
The SHA-256 digests of `report.json` and `observations.json` were unchanged by
the evaluator.

## Issue #533 checklist

1. **Pass — independent JSON-LD decode.** `jsonld` expanded 3,439 nodes with
   the embedded context and 0 remote loader calls.
2. **Pass — assertion terms and outcomes.** All 3,199 assertions have the
   required EARL terms and allowed outcome IRIs (20/20 evaluator checks).
3. **Pass — source and count reconciliation.** 499 source observations map to
   assertions; 2,700 explicit outcome records match; 0 cap omissions; all
   reconciliation flags are true.
4. **Pass — export-off parity.** See the control above: only the additive
   opt-in keys and links differ; counts and IDs are equal.
5. **Pass for the emitted graph — ACT mappings.** 105 test nodes carry
   `os:actMappingStatus: verified`; their 118 mapping records all have
   evidence, source, verification date and mapping engine version. 129 test
   nodes are `unmapped`. No `candidate` mapping appeared in this scan; the
   candidate-is-not-equivalence rule remains covered by unit tests.
6. **Pass for this scan, prior evidence for the other states.** This export is
   partial and never marked complete; equalAccess and AccessLint remain
   aggregate-only and create no pass assertions. Historical, capped, failed
   and skipped-engine cases did not occur here; the 2026-12-25 evaluation and
   unit tests cover them.

The #526 acceptance cases not exercised directly here stay test-only:
same-selector distinct targets, candidate/unknown ACT mappings, version
mismatch presentation, advisory observations and redaction have unit-test
coverage in `tests/unit/earl-export.test.mjs`. This live scan has
264 resolved, 3 ambiguous, 2 unresolved and 230 unverified targets, so
uncertainty is retained rather than turned into a pass.

## Remaining gaps

The blind Record a Goose Sighting comparison is still not done. This was one
two-page scan in Chromium with local browser overrides, not a cross-browser or
screen-reader check. The export stays opt-in. No default-enablement decision is
proposed.
