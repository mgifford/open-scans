# Report profiles: compact by default, full evidence on request

**Status:** compact is the default for new scans. Full evidence is opt-in. No report data
is deleted by either profile.

## Why

A 100-page assisted report was 27.84 MB. Most of the weight was not pass/fail data:

- 1,878 observations, all failed; no per-element pass records.
- `passedRules` arrays totalled about 24 KB across 100 pages.
- The full rendered DOM inline in `report.json` was 2.5 MB.
- `accessibility-context.json` plus CSV was 3.46 MB.
- `patternInventory` and `changeTracking` JSON added about 1.1 MB.

A compact copy measured **20.62 MB**, a **25.9% reduction**, while keeping observations,
locators and the static report.

## Compact profile (default)

Kept:

- failed engine evidence and counts;
- `observations.json` with locators/XPaths;
- passed-rule IDs and counts (small; needed for coverage/execution evidence);
- `report.html`, `report.md`, `report.csv`, `patterns.csv`;
- `assessment-coverage.json`, `assessment-collectors.json` when assisted;
- `correlation.json`, `act-coverage.json`, overlap and history artifacts;
- `dom-snapshots.json.gz` — the rendered DOM, compressed.

Removed from the live report directory:

- inline `axe.renderedHtml` in `report.json` (moved to the gzip sidecar);
- full `accessibility-context.json` and `.csv`;
- `patternInventory` and `changeTracking` from `report.json` (the rendered report and
  `patterns.csv` still carry those sections);
- the `accessibilityContext` summary/reference in `report.json`, so no dangling artifact
  link is published.

`report.json` records:

```json
{
  "reportProfile": "compact",
  "domSnapshots": {
    "artifact": "dom-snapshots.json.gz",
    "pages": 100,
    "uncompressedBytes": 2505220
  }
}
```

The HTML is generated from the full in-memory summary **before** the JSON is compacted, so
the static, no-JavaScript report is unchanged. The full accessibility-context projection
can be regenerated from observations; a convenience command is not implemented yet.

## Full evidence profile (opt-in)

Full evidence keeps inline `renderedHtml`, the full `accessibility-context.json/csv`,
`patternInventory`, `changeTracking`, and the larger JSON. It does not add browser passes.

Request it with any of:

- issue form: **Full evidence (large)** checkbox;
- issue title: `FULL-EVIDENCE:` (the keyword is stripped from the title);
- issue body: `Full evidence: yes`;
- CLI: `--full-evidence`;
- environment: `OPEN_SCANS_FULL_EVIDENCE=1`.

`report.json` records `"reportProfile": "full"`.

Full scanner logs remain in the GitHub Actions run. A durable log archive is not part of
this profile yet; see the retention policy for storing large artifacts outside `main`.

## Publication contract

The compact profile makes `accessibility-context.json/csv` optional. Workflows and comments
must therefore copy and link them only when present, and must copy
`dom-snapshots.json.gz` when present. This was missed when compact first merged and caused
two scans to fail after scanning; see [`LESSONS-LEARNED.md`](LESSONS-LEARNED.md).

## Evidence boundaries

- Compact does **not** remove failed evidence, observations, locators or coverage.
- It does **not** turn missing pass records into a pass claim.
- Full evidence is not a conformance claim either; it is a larger evidence bundle.
- Neither profile deletes anything from an existing report. Archiving is a separate,
  reviewed operation in [`REPORT-RETENTION.md`](REPORT-RETENTION.md).

## Verification

- `tests/unit/report-profile.test.mjs` checks compact/full summaries, source immutability
  and gzip round-tripping.
- `tests/unit/run-scan-output.test.mjs` runs the default compact scan and checks that
  `accessibility-context` is absent, `observations.json` and `dom-snapshots.json.gz` exist,
  and `report.json` has no inline `renderedHtml`.
- The full profile was exercised manually on the example fixture: inline HTML, context
  files, pattern and change tracking were all retained; no DOM sidecar was written.

## Future

A hybrid JS view could render only the large tables from inline compact JSON, with a
`<noscript>` summary. That is not part of this profile and must preserve the current
no-JavaScript report.
