# Independent evaluation of the Phase 1 exports — 2026-12-25

Status: **first-pass evaluation, not default enablement**. The evaluation used
stored evidence only. No live scan, browser launch, network request or external
reporting was performed.

**Follow-up:** a live opt-in scan on 2026-12-26 supplied the explicit-outcome
evidence noted as missing below; see
[the live follow-up](../2026-12-26/README.md). The stored-report findings in
this file remain the record of the first pass.

This is the independent follow-up called for by
[issue #526](https://github.com/mgifford/open-scans/issues/526) and
[issue #527](https://github.com/mgifford/open-scans/issues/527). The exporters
and their unit tests are on `main`; this evaluation adds separate consumer
checks, records what was actually verified, and records the gaps that remain.

## Scope

Three stored compact reports were exercised with the documented offline paths:

- `issue-521/2026-12-18T14-39-19-566Z` — 7 pages, 143 observations,
  engines `axe` + `equalaccess`, DOM sidecar available.
- `issue-473/2026-12-13T17-35-02-670Z` — 50 pages, 2,166 observations,
  engines `axe` + `alfa`, DOM sidecar available.
- `issue-436/2026-12-09T13-00-00-953Z` — 50-page default-cap stress case,
  18,068 observations, engines `axe` + `equalaccess`, DOM sidecar available.

The two independent tools added in this evaluation are:

- [`scripts/evaluate-earl-export.mjs`](../../../scripts/evaluate-earl-export.mjs)
- [`scripts/evaluate-technology-observation.mjs`](../../../scripts/evaluate-technology-observation.mjs)

They read the source report/observations and the published export artifacts.
They do not import `scanner/earl-export.mjs` or
`scanner/technology-observation.mjs` and do not reuse the exporter assertions.
The EARL evaluator expands the graph with the installed `jsonld` package and a
document loader that throws on every fetch attempt. The technology evaluator
recomputes catalogue identity and candidate-group denominators from the
artifact, observations and catalogue.

## Commands

```bash
out=$(mktemp -d)
node scanner/export-earl.mjs \
  reports/issues/issue-521/2026-12-18T14-39-19-566Z/report.json --out="$out"
node scanner/export-technology-observation.mjs \
  reports/issues/issue-521/2026-12-18T14-39-19-566Z/report.json --out="$out"

node scripts/evaluate-earl-export.mjs \
  --source-dir=reports/issues/issue-521/2026-12-18T14-39-19-566Z \
  --artifact-dir="$out" --json
node scripts/evaluate-technology-observation.mjs \
  --source-dir=reports/issues/issue-521/2026-12-18T14-39-19-566Z \
  --artifact-dir="$out" --json
```

The command was repeated for `issue-473` and `issue-436`. The committed
machine-readable results are in this directory:

- [`issue-521-earl.json`](./issue-521-earl.json) — 21/21 checks, 143 assertions
- [`issue-521-technology.json`](./issue-521-technology.json) — 55/55 checks
- [`issue-473-earl.json`](./issue-473-earl.json) — 21/21 checks, 2,166 assertions
- [`issue-473-technology.json`](./issue-473-technology.json) — 55/55 checks
- [`issue-436-technology.json`](./issue-436-technology.json) — 54/54 checks,
  default observation cap exercised

The evaluation results were also re-run after the fix described below. The
exported files were byte-identical when both exports were run twice against
the same source; the hashes of the source `report.json` and
`observations.json` were unchanged after the runs.

## Results

| Export | Source | Result | Evidence |
|---|---|---|---|
| EARL | issue-521 | PASS (partial historical evidence) | 143 assertions, 0 remote-loader calls, 509,548 bytes `earl.jsonld` |
| EARL | issue-473 | PASS (partial historical evidence) | 2,166 assertions, 0 remote-loader calls, 7,884,139 bytes `earl.jsonld` |
| Technology | issue-521 | PASS | 7 pages, 0 detected / 7 unknown, 143 joined observations, 0 candidates, 0 groups, 819,720 bytes |
| Technology | issue-473 | PASS | 50 pages, 49 detected / 1 unknown, 2,166 joined observations, 0 candidates, 0 groups, 8,478 hypotheses, 17,651,919 bytes |
| Technology | issue-436 | PASS (partial, capped) | 50 pages, 5,000 of 18,068 observations, 13,068 omitted, 0 candidates, 0 groups, 50,726,318 bytes |

`partial` on the EARL historical runs is expected and honest: these stored
reports predate opt-in explicit-result capture, so only failures are asserted
and native passes/cantTell/inapplicable are listed as `aggregateOnly`. No
named pass assertion was created from an aggregate count.

The source report and observations hashes were unchanged by either export.
No raw HTML, inline script body, cookie or secret was found in the sampled
technology artifacts. The JSON-LD expansion used zero remote fetches.

## Finding fixed during this evaluation

### Coverage `requested` included all installed engines, not the scan request

The first run against `issue-521` failed three EARL evaluator checks. The
report requested only `axe` and `equalaccess`, but `earl-coverage.json` listed
all five installed engine keys as requested, created per-engine rows for
unrequested engines, and emitted missing-capture status reasons for `alfa`
and `sa11y`. This was not merely cosmetic: a scan that captured explicit
outcomes for every engine it requested would still have been marked `partial`
because of engines that never ran.

Root cause: `engineOrderFor` in `scanner/earl-export.mjs` added every key from
`observations.scan.engineVersions` (an installed-package map) to the requested
engine list. The fix removes that source from the requested-engine union and
adds a regression test in `tests/unit/earl-export.test.mjs`.

After the fix, both evaluated reports pass all 21 EARL checks with requested
engines `axe` + `equalAccess` and `axe` + `alfa` respectively. The output is
byte-deterministic for the same source.

## Remaining findings and limitations

1. **No real opt-in scan has exercised explicit outcomes yet.** All evaluated
   EARL artifacts are historical exports with zero explicit outcomes. The
   explicit pass/cantTell/inapplicable path is exercised by the synthetic
   tests only; `/tmp`-style generated `earl-evidence.json` files were empty.
   A small opt-in scan followed by the same independent evaluator is the next
   gate.
2. **No component candidate or candidate group was produced on the sampled
   real reports** (7 pages / 143 observations, 50 pages / 2,166 observations,
   plus the 50-page stress case). Technology detections were present on
   `issue-473` (WordPress, Bootstrap and jQuery on 49 pages) but no observation
   target met the local-marker criteria. The candidate-component path remains
   validated only by the synthetic fixture; evaluate a site/lab fixture with
   known local component markers before claiming that path works on real
   evidence.
3. **Output size is capped but large.** A detected-technology report
   (`issue-473`) produced a 17.65 MB artifact; the default 5,000-observation
   cap on `issue-436` produced 50.7 MB (pretty-printed JSON) with 13,068
   observations omitted. The cap works and is reconciled, but the default
   output size is a material storage/publication consideration if this is
   enabled broadly. Compression or a smaller default needs an explicit
   decision.
4. **`status: complete` means export completion, not detection coverage.**
   `issue-521` produced `complete` with all seven pages `unknown`. The
   artifact and evaluator agree, but the human-facing documentation currently
   lists the status values without spelling out that distinction. Clarify the
   wording before presenting it to reviewers.
5. **One legacy source report has inconsistent execution metadata.**
   `issue-436`'s stored `engineExecution` says `equalaccess` is `notRun` while
   its `observations.json` contains 17,981 `equalAccess` observations. The
   technology artifact copies the source execution metadata and also reports
   observation counts, so both are visible. This is inherited legacy report
   data, not a new detector assertion; evaluators should flag it when
   choosing historical evidence.
6. **Not done yet:** the blind Record a Goose Sighting lab comparison, a
   reviewed workflow for `reproduced` / `confirmed` / `rejected`, and full
   fleet/denominator analysis (Vital Core). No default enablement or score is
   proposed.

## Next actions

1. Run one small opt-in scan (using `EARL:` and `TECH:` / the documented
   flags) and repeat these two independent evaluators on the resulting files.
   Confirm the report links, workflow persistence, explicit-outcome evidence
   and failure handling end to end.
2. Add a real-Evidence component-candidate case (or a controlled
   Record a Goose Sighting fixture) before treating candidate groups as
   usable on real data.
3. Make the status-wording clarification and decide whether the default
   technology-artifact output cap should be lower or the file compressed.
4. Conduct the blind Goose-lab comparison with the answer key withheld until
   the blind pass is complete.
