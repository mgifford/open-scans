# P1a passive preference evidence calibration — 2026-12-27

Status: **small calibration pass complete; no general accuracy or conformance
claim.** This is the review proposed in
[#569](https://github.com/mgifford/open-scans/pull/569) before widening the
passive collector. It used the P1a implementation merged as `f9fc2c8c`.

## Sample and method

- Five public Maryland Department of Health pages from the existing issue-461
  scan: the Home, Boards, Departments, About and COVID section entry pages.
  They were fetched once; they are one organisation and are not a
  representative sample of the web.
- The scan requested axe only with `--user-preference-evidence`. The title was
  a synthetic local `SCAN:` request (#9901 was not created on GitHub).
- Local runtime: Node v22.23.5; Chromium 161.0.8219.4 as recorded in the
  artifact.
- The scan exited 0, scanned 5/5 URLs, and wrote the opt-in collection.
  The full run took 206.3 s, dominated by page loading and the ordinary audit;
  that is not the collector cost.

```sh
node scanner/run-scan.mjs /tmp/open-scans-p1a-calibration-event.json \
  /tmp/open-scans-p1a-calibration --user-preference-evidence
```

The raw generated collection is committed as
[`collection.json`](collection.json). The report artifacts were temporary.
The generated `report.json`, `report.html` and `report.md` contained no
`userPreferenceEvidence` field or reference to the optional sidecar.

## Observations

| Measure | Result |
|---|---:|
| Pages with a P1a document | 5 / 5 |
| Inspections | 25 |
| `observed` inspections | 10 |
| `not-observed` inspections | 15 |
| `partial`, `error`, unsupported, not-run or not-applicable | 0 |
| `notCollected` pages | 0 |
| Observations | 10 |
| Observation kinds | 10 `implementation`; 0 candidates/weak signals |
| Pages with colour-scheme and reduced-motion observations | 5 / 5 each |
| Forced-colours, contrast or focus observations | 0 |

Every page yielded the same two media-query observations:
`(prefers-color-scheme: dark)` and `(prefers-reduced-motion: reduce)`, both
`css-media` at `confidence: observed`. No media query or declaration was
reported for the other P1a preferences. This is what the source contained in
the inspected scope; it is not evidence that those pages "lack support".

A manual browser DOM check of the Home page found three separate
`prefers-color-scheme` blocks and one `prefers-reduced-motion` block in
runtime-injected inline `<style>` elements. The blocks had no stylesheet URL
(`sheet.href === null`), so the artifact correctly records the page URL rather
than inventing a source file. Because P1a uses a content-based observation
identity and deduplicates identical signal/source/condition records, it
reports one observation per preference per page, not the number of repeated
query blocks. Occurrence multiplicity is therefore an explicit P1a limit, not
a claim that each query was implemented once.

The collection records no override candidates or weak focus signals on this
sample. That is an observation about the inspected material; no manual
essentiality or focus-interaction conclusion was drawn.

## Basis for P1b

The pass produced complete coverage with no cap, CSSOM-access or time-budget
failures, so the same collector path is ready for a wider but still small P1b
signal set. It also confirms two limits to preserve:

- do not turn one page-level implementation observation into a declaration
  frequency or a support claim;
- keep page URL as provenance when a runtime stylesheet has no fetchable URL.

P1b therefore adds feature-name coverage and clearly classified token
declarations without changing the collection, its caps or the report contract.
This sample cannot establish false-positive rates or generalisation; controlled
positive/negative fixtures and a broader independent sample remain necessary.
