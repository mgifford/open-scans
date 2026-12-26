# Technology and component evidence alongside observations

Status: Phase 1 implementation start for issue
[#527](https://github.com/mgifford/open-scans/issues/527). The artifact is
opt-in, additive and built from evidence the scan already produced. It does
not change the report, `observations.json`, fingerprints, finding IDs, counts,
cross-engine correlation, crawl settings, schedules or default scans.

A detected technology is **page-level context**, not proof that it owns or
caused an accessibility finding. A component or source candidate is a
low-confidence hypothesis for investigation, not an established owner or a
conformance conclusion. Full fleet comparison belongs in Vital Core.

## Enable it

Any one of these opts in; absent or false keeps the default scan and artifact
set unchanged:

| Input | Opt-in |
|---|---|
| Scan issue title | `SCAN: TECH: Homepage` (the `TECH:` keyword is removed from the scan title) |
| Scan issue body | `Technology evidence: yes`, or a checked item in a `### Technology evidence` section |
| CLI | `node scanner/run-scan.mjs <issue-event.json> <output-dir> --technology-evidence` |
| Environment | `OPEN_SCANS_TECHNOLOGY_EVIDENCE=1` (also accepts `true`, `yes`, `on`) |

A successful opt-in scan writes `technology-observations.json` beside
`report.json`. `report.html` gets a descriptive download link only after the
artifact was generated; `report.md` gets the same optional link. If the
evidence-only build fails, the report shows a visible **Technology evidence
failed** note, no download link is added, and no partial artifact is published.
The ordinary report and findings remain available; an export failure is never
a clean result. The scan workflows persist the file only when it exists.

## Offline, historical path

```bash
node scanner/export-technology-observation.mjs reports/issues/issue-495/<stamp>/report.json
node scanner/export-technology-observation.mjs report.json \
  --dom-snapshots=dom-snapshots.json.gz --out=/tmp/technology --max-observations=1000
```

The CLI reads the stored `report.json` and sibling `observations.json`. For
the default compact report profile it looks for `dom-snapshots.json.gz` (or
`dom-snapshots.json`) beside the report, or accepts an explicit
`--dom-snapshots`. It never crawls, fetches a URL, launches a browser or
modifies its source files. A record without a DOM snapshot produces
`status: "unobserved"` pages and no technology guess; it does not rescan or
backfill.

## Versioned shapes and catalogue

- Artifact schema:
  [`scanner/data/technology-observation.schema.json`](../scanner/data/technology-observation.schema.json)
  — `a11y-technology-observation/1` (`schemaVersion`), with an explicit
  `status` of `complete`, `partial` or `empty`.
- The signal catalogue:
  [`scanner/data/technology-signatures.json`](../scanner/data/technology-signatures.json)
  — `open-scans-technology-signature-catalogue/1`, revision `2026-12-24`.
  Every signature has an id and revision. The detector records the catalogue
  version and its SHA-256 digest in the artifact.
- The same catalogue feeds the older report display helper in
  `scanner/technology-context.mjs` (through
  `scanner/technology-signatures.mjs`), so there is one compatible signature
  source rather than two drift-prone lists.
- `scanner/technology-observation.mjs` records its own
  `open-scans-technology-observation/1` detector version and the inputs it
  read. `networkRequests: 0`, `browserLaunches: 0`, `scriptInteraction: false`
  and `userOrDeviceFingerprinting: false` are explicit in the artifact.

The catalogue is original Open Scans curation. No HTTPArchive/Wappalyzer
corpus or vendor list was copied; no fleet-specific vendor list is hardcoded.
Technologies are recorded at their actual layer (`cms`, `design-system`,
`ui-framework`, `js-library`, etc.); multiple technologies and layers can be
present on one page. A theme/design-system asset path can contribute a layer
signal, but a distinct theme identity/version model is not claimed yet.

### Page detection

Detection reads the already-captured rendered HTML snapshot (the same HTML
the scan already had). It matches only catalogue signal definitions:

- meta generator / generator-name values;
- known DOM attributes and prefixes;
- class prefixes;
- already-loaded script/stylesheet paths (origin + pathname with query and
  fragment stripped);
- inline script signature matches recorded as a signal id only;
- versions observed from generator content or attributes, or inferred from a
  resource filename — and `unknown` when no version is supported.

A match is a raw signal fact. Confidence, version status and inference are
separate fields. A generic JS global is excluded from observation signals
(`excludedFromObservation`), and an inline script body is never copied into
the artifact. A blocked or missing-snapshot page is `unobserved` with a
reason; a page with no matching signature is `unknown`; a weak match below a
technology's `minimumIndependentSignals` stays `unknown` with
`unresolvedSignals`. For example, a GOV.UK-looking class without the
independent asset signal is not classified as GOV.UK Frontend.

No browser, navigation, network probe, script interaction or device/user
fingerprinting is added. Cookies, authorization values, full HTML, raw script
bodies and arbitrary globals are not stored. The output is passed through the
existing string redaction before writing, and URL paths kept as signal
evidence have query/fragment stripped.

## Artifact sections

`technology-observations.json` contains:

- `detector`, `source`, `scope` and the detailed signature catalogue version.
- `pageExposures[]`: one per page/document snapshot, with a stable
  `technologyObservationId` (run + URL + document hash), snapshot availability
  and truncation, status (`detected` / `unknown` / `unobserved`), detected
  technologies at page level, matched safe signals with evidence references,
  unresolved weak signals, observed browser/viewport/colour-scheme contexts and
  linked observation ids.
- `observations[]`: one association per included native observation. It
  preserves the existing `observationId`, engine and native rule/outcome, URL,
  state/context, raw evidence reference, old pattern/occurrence/finding IDs and
  a **partial** canonical-fingerprint input context with explicit missing
  markers. It never recomputes or reconstructs a redacted digest. It also holds
  the resolved target context/evidence (or uncertainty), semantic-region
  candidate, local DOM context, component candidate ids and hypothesis ids.
- `safeEvidence[]`: bounded, id-addressed raw facts (`evidence:<id>`):
  matched signal values, local DOM ancestry, semantic-region candidate and
  local DOM marker. These ids are what `evidenceRefs` point to.
- `componentCandidates[]`: stable low-confidence component candidates.
- `sourceCandidates[]`: stable page technology, local component and local
  content/theme/config candidates, with source link only where the catalogue
  supports one and `versionRange: null` unless supported.
- `sourceHypotheses[]`: one or more per observation, linking it to source
  candidates, status, confidence, reasons, evidence references and limitations.
- `candidateGroups[]`: per-scan leads, never merged observations. Each group
  links observation ids by `(component candidate id, rule mechanism key)` and
  records rows, pages, state keys and **distinct sites** (by URL origin).
  Repeating the same site/state does not increase `siteCount`. A different
  component candidate with the same ACT/native rule is a separate group.
- `summary`: pages by status, technology summary, observations/candidates and
  lightweight `highLeveragePatterns` with links back to individual
  `observationId`s.
- `coverage`: source/included/omitted observation counts, by-engine counts,
  engine execution and versions from the scan, document/snapshot coverage and
  hypothesis-status vocabulary.
- `caps`: all limits, usage and omissions.
- `reconciliation`: every included observation has a technology observation
  reference and source hypotheses; every hypothesis references a known source
  candidate; source observations are accounted for; observations are never
  merged.
- `limitations`: what the evidence cannot say.

## Join and target rules

Every observation association uses the same audited URL, document hash and
context. Frame and shadow-root targets are explicitly scoped; top-level
technology exposure is **not** propagated into a frame or shadow root. An
unresolved or ambiguous target keeps page-level context only and produces no
local component candidate. Two sites/pages/observations stay separate records
even when their candidate group is shared.

A local component candidate requires:

1. a target resolved to exactly one element in the same document snapshot; and
2. a local DOM marker on the target itself, or multiple independent local
   markers across the bounded ancestry; and
3. page-level detection of the same technology from its own independent
   signals.

A single framework attribute on a page wrapper is page context, not a component
candidate for an unrelated descendant finding. A page with a framework and an
unrelated content defect therefore gets a page-stack `associated` hypothesis,
not a component candidate. Candidate-component status remains
`ownershipEstablished: false`.

## Source hypotheses

The relationship-status vocabulary is:
`unknown`, `associated` (page stack), `candidate-component` (multiple
independent local signals), `reproduced` (controlled matching case),
`confirmed` (verified code/template or controlled before/after), `rejected`.

Automated generation only emits `unknown`, `associated` and
`candidate-component`. `reproduced`, `confirmed` and `rejected` require
reviewed/controlled evidence and are **not** auto-generated; this is a known
gap, not a claim that those checks happened. Each hypothesis has reasons,
evidence references and limitations. Human confirmation is separate from the
raw matched facts and inference fields.

Local content/theme/config is always represented as an unknown alternative
candidate so that page-level technology association is not presented as the
only possible source.

## Caps

Defaults (shown in `caps.limits`):

| Limit | Default |
|---|---:|
| Observations included | 5000 |
| Technologies per page | 20 |
| Signals per technology | 12 |
| Ancestor nodes per observation | 5 |
| Class tokens per node/ancestor | 12 |
| Safe evidence entries | 20000 |

`caps` records candidates, included/omitted observations, omitted page
technologies/signals and whether evidence hit its cap. A capped export has
`status: "partial"`; omissions are counted, not hidden. The offline CLI
accepts `--max-observations=N`.

`status: "complete"` means the artifact was generated for every page in scope
without a cap or unobserved snapshot. It does **not** mean a technology was
detected: all pages can be `unknown` while the export itself is complete. Read
`summary.pagesDetected` and `summary.pagesUnknown` for detection coverage.
`partial` means caps or unobserved pages remain; `empty` means there were no
pages in scope.

## Synthetic example

[`docs/examples/technology-observation/`](./examples/technology-observation/README.md)
is **synthetic** and must not be used as evidence about any site. It is
generated by `node scripts/render-technology-fixture.mjs` from
`tests/fixtures/technology-observation/synthetic-scan.mjs` and covers:

- actual Drupal generator/attributes and a GOV.UK Frontend design-system layer
  on one page;
- React, Vue and GOV.UK Frontend together in one document;
- a versionless WordPress path marker;
- a similar-looking class with only one weak signal, which remains `unknown`;
- a blocked page with no HTML, which remains `unobserved`;
- a framework page with an unrelated content finding (no component candidate);
- iframe and shadow-root observations with no top-level framework attribution;
- the same site/state observation repeated, one shared component candidate
  across two sites, and a different component with the same rule as a separate
  candidate group.

```bash
node scripts/render-technology-fixture.mjs
node --test tests/unit/technology-observation.test.mjs \
  tests/unit/technology-opt-in.test.mjs \
  tests/unit/export-technology-observation.test.mjs
```

## Known gaps / independent evaluation needed

- The blind comparison with Record a Goose Sighting's lab and its ground truth
  has **not** been performed in this implementation step. It must be done as a
  separate evaluation without giving the evaluator the answer key; no claim is
  made that a framework inherently causes a generic accessibility failure.
- `reproduced`, `confirmed` and `rejected` source statuses need a reviewed
  decision workflow and are not auto-emitted.
- Theme identity/version is not separately modelled beyond catalogue layers
  and asset-path signals.
- The signature catalogue is intentionally small and curated; a no-match
  result is unknown, not evidence that no technology is used. A server-only or
  bundle-only technology may be invisible in the captured DOM.
- Historical records without a DOM sidecar stay unobserved; no rescan/backfill
  is done.
- Candidate groups are per-scan leads with a site/state denominator only. Full
  fleet inference, comparable rule-execution eligibility across more data and
  denominator analysis belong in Vital Core.
- The synthetic artifacts are not a completeness claim for real sites.

## First independent evaluation

A local independent evaluation on stored reports (2026-12-25) passed the
structural/reference checks after one EARL coverage fix was applied. It also
found no real-report component candidates yet and recorded output-size and
live-opt-in gaps. A two-page all-engine live opt-in scan on 2026-12-26 passed
the technology evaluator 55/55 checks, with 499/499 observations included,
Bootstrap detected on both pages, and still no component candidates or groups.
See
[`docs/evaluations/2026-12-25/README.md`](./evaluations/2026-12-25/README.md)
and [`docs/evaluations/2026-12-26/README.md`](./evaluations/2026-12-26/README.md).

## Evaluation checklist

1. Confirm opt-in off vs on leaves report JSON/HTML, findings, IDs, counts and
   default scan behavior unchanged.
2. Confirm no extra network/browser/script activity and no raw HTML, script
   body, cookie or secret in the artifact.
3. Decode/make the artifact schema pass with the synthetic example and a
   failed/skipped-engine or missing-snapshot record.
4. Reconcile every included observation's `technologyObservationRef` and
   source hypothesis ids; check caps for omissions.
5. Check a framework page with an unrelated defect yields only page-stack
   association; check iframe/shadow-root targets do not inherit top-level
   technology.
6. Check same-site repeat does not inflate distinct sites and a different
   component with the same rule remains a separate candidate group.
7. Compare with the Record a Goose Sighting lab in a blind phase; confirm any
   ground-truth match only during evaluation.
