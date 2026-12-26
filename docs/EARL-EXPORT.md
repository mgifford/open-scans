# Optional EARL 1.0 JSON-LD export

Status: Phase 1 implementation for issue
[#526](https://github.com/mgifford/open-scans/issues/526). The exporter is
opt-in, additive and does not change the existing report, observations,
fingerprints, finding IDs, counts, scan scope or schedules.

EARL 1.0 is a W3C Working Group Note, not a Recommendation. This export is a
practical exchange representation built from evidence Open Scans already
collected. One EARL assertion means one engine explicitly reported an outcome
for one native rule on one audited subject. It is **not** a WCAG conformance
claim, a statement that a rule proves a success criterion, or permission to
infer things about pages that were not scanned.

## Enable it

Any one of these opts in; absent or false keeps the default scan and artifact
set unchanged:

| Input | Opt-in |
|---|---|
| Scan issue title | `SCAN: EARL: Homepage` (the `EARL:` keyword is removed from the scan title) |
| Scan issue body | `Earl export: yes`, or a checked item in a `### EARL export` section |
| CLI | `node scanner/run-scan.mjs <issue-event.json> <output-dir> --earl-export` |
| Environment | `OPEN_SCANS_EARL_EXPORT=1` (also accepts `true`, `yes`, `on`) |
| Export cap | `OPEN_SCANS_EARL_MAX_ASSERTIONS=<n>`; default **10000** |

The normal workflow configuration is unchanged: no scheduled job was enabled
for this export, and no scan was run to implement it.

When enabled, a successful scan writes three additional files beside
`report.json`:

| File | Purpose |
|---|---|
| `earl.jsonld` | The EARL 1.0 JSON-LD graph, with the local pinned context embedded |
| `earl-coverage.json` | Scope, execution, capture, aggregate-only and reconciliation manifest |
| `earl-evidence.json` | Bounded explicit outcome detail captured in this scan process |

`report.html` gets a descriptive download link to each artifact only after the
files were generated. `report.md` gets the same optional links. If the export
fails, the report shows a visible **EARL export failed** note, no download link
is added, and a failure `earl-coverage.json` records the error. The ordinary
report and findings remain available; an export failure is never reported as
a clean result.

The scan publication workflows copy `earl.jsonld`, `earl-coverage.json` and
`earl-evidence.json` into the report directory only when they exist, so an
opted-in export keeps its report-relative links after publication.

## Historical export, without rescanning

```bash
node scanner/export-earl.mjs reports/issues/issue-495/<timestamp>/report.json
node scanner/export-earl.mjs report.json --out=/tmp/earl-export --max-assertions=5000
```

The CLI reads the stored `report.json`, sibling `observations.json` and, when
present, `earl-evidence.json`. It never crawls, fetches, launches a browser or
modifies `report.json` or `observations.json`. Without `--out` it rewrites the
export beside the report; if that would leave fewer rows in a stored
`earl-evidence.json`, it stops and writes nothing. Re-exporting capped evidence
stays `partial` and keeps the earlier omission count. Existing reports that predate explicit outcome
capture produce failure/cantTell assertions only; the coverage manifest marks
the missing explicit pass/cantTell/inapplicable detail. It does not backfill or
rescan.

## What each engine actually supplies

The explicit-outcome inventory is deliberately narrower than "everything an
engine could calculate". Only fields the adapters actually receive are used.
No node-level pass is created from a count.

| Engine | Failure | Explicit pass | Explicit cantTell | Explicit inapplicable | Advisory / aggregate-only notes |
|---|---|---|---|---|---|
| axe | Violation nodes become observations | `passes[].nodes[]`, with target and help message | `incomplete[].nodes[]` | One page-level assertion per `inapplicable` rule and colour-scheme mode | No explicit untested result is emitted. Counts-only results never create named passes. |
| ALFA | Failed EARL assertions, with absolute XPath and `earl:info` | Passed EARL assertions with pointer/message when supplied | `cantTell` EARL assertions | `inapplicable` EARL assertions | No explicit untested result is emitted. |
| Equal Access | Rows the engine reports as `violation` | **Not listed under the current `.achecker.yml`**, which does not request `pass` rows; the count stays aggregate-only and the engine is `partial` | `potentialviolation` / `manual` rows | `ignored` row or `ignored: true` | `recommendation` / `potentialrecommendation` and `INFORMATION` policy rows are advisory and are not turned into a pass or failure. |
| AccessLint | Violations become observations | **Not available as named results.** `ruleCount - violations.length` is a derived count across different units. | Not available | Not available | Its `passed` count appears in the coverage manifest as `aggregate-only` and creates **zero** pass assertions. |
| Sa11y | `error` results become observations | `good` entries that carry element detail | Not available | Not available | `warning` entries stay native advisory evidence, not failures or passes. |
| QualWeb | Inactive/disabled | Not collected | Not collected | Not collected | Not re-enabled by this work. |

The explicit `untested` outcome is supported by the exporter and covered by
the synthetic fixture. **No current adapter emits explicit untested results**,
so the exporter does not invent them for unobserved rules. For any rule that
was not explicitly reported, there is no assertion.

Equal Access files potential violations and manual checks under its `VIOLATION`
policy. The ordinary report keeps them as `equalAccess.reviewItems`, not as
failures, and an opted-in scan exports them as `earl:cantTell`. A brief earlier
version stored them as failed observations with a `nativeOutcome`; those are also
exported as `earl:cantTell` and counted in `reviewItemsAssertedAsCantTell`.
Observations stored before `nativeOutcome` existed cannot be separated and are
still exported as `earl:failed`.

Advisory observations are retained in `observations.json` but are not coerced
into `earl:passed` or `earl:failed`. The manifest reports
`advisoryObservationsNotMapped` and explains the decision. An engine failure,
missing page, time-out, skipped URL or aggregate count is not a pass.

### Capture lifetime and caps

Explicit outcome detail is carried in memory with a symbol on the engine
result. Symbol-keyed data is not written into `report.json` or checkpoints.
When a checkpoint is reused after a restart, its failures remain in
`observations.json` but the explicit pass/cantTell/inapplicable detail is no
longer available; the coverage manifest then says `not-collected` or `partial`
for that engine and reports the missing native counts. This is a documented
limitation, not a pass. Review items are treated the same way: a reused result
keeps them in `report.json`, and the manifest reports them as a cantTell count.

The assertion cap counts observation-derived assertions first, then explicit
outcomes in capture order. `earl-evidence.json` contains only the explicit
outcomes selected for assertions. `earl-coverage.json` records the limit, the
candidate/exported/omitted counts and omissions by engine and outcome. A
capped export has status `partial`.

## Assertion model

The graph uses the official `http://www.w3.org/ns/earl#` namespace with IRI
values (`@id` links), not outcome or class labels as plain strings. The
embedded context in `scanner/data/earl-context.json` is pinned locally; the
test runner satisfies JSON-LD expansion with no remote context fetch.

Each assertion has:

- `@id`: a deterministic `urn:open-scans:assertion:<sha256>` built from the
  scan run identity and the source observation or explicit outcome id. It never
  replaces the frozen A11Y instance/pattern IDs.
- `earl:assertedBy`: an engine-specific `earl:Software` node with the actual
  tool name and observed version (for example `urn:open-scans:tool:axe:4.14.1`),
  not just "Open Scans".
- `earl:subject`: the exact audited final URL plus the state/context evidence.
  `earl:test`: a stable `urn:open-scans:test:<engine>:<escaped-native-rule>`
  criterion (or the engine's own absolute rule URL when supplied).
- `earl:mode`: `earl:automatic`.
- `earl:result`: an `earl:TestResult` with `earl:outcome` as an EARL outcome IRI,
  `dct:date` from the scan time, the engine's original message in `earl:info`,
  and an `earl:pointer` node when the engine supplied a structured locator.
  XPath pointers use `ptr:XPathPointer`; CSS pointers use
  `ptr:CSSSelectorPointer`. HTML-snippet-only and missing locators get no
  pointer rather than a fabricated one.
- Project extension metadata in
  `https://mgifford.github.io/open-scans/ns/earl#`: source observation id or
  explicit outcome id, source type, raw evidence reference, locator dialect,
  resolution state/method/confidence, resolved target id, candidates,
  document hash/snapshot availability, browser/viewport/colour scheme context,
  interaction state, stable fingerprints and native outcome/classification.

If a target is unresolved, ambiguous or unsupported, the assertion retains
that state. Two engines reporting the same resolved target remain two
assertions. Two distinct targets that share the same selector text remain two
assertions. Light/dark or other context differences remain separate evidence.
No correlation step collapses them.

### ACT mappings

Verified ACT mappings are linked separately on the `earl:TestCriterion` node
under `os:verifiedActMappings`, with the ACT rule id/title/URL, mapping
evidence and source, verification date, mapping engine version, reported
engine version, `versionAligned`, and notes. Candidate mappings appear only
under `os:candidateActMappings` with `os:equivalenceAsserted: false`; they are
never promoted into a verified mapping or an equivalence assertion. A missing
mapping is `unmapped`, not evidence that an engine lacks support.
`os:actMappingStatus` is always `verified`, `candidate` or `unmapped`, derived
from the entries beside it. Older observations recorded ACT ids without that
split: ids the current registry lists are classified by it, and the rest appear
under `os:unconfirmedActRuleIds`, which is not a mapping claim.

WCAG criteria that an engine lists are retained only as reported metadata
(`os:reportedStandardsReferences`), never as `earl:test` equivalences. The
registry snapshot used for the export is named in the coverage manifest.

## Coverage manifest and reconciliation

`earl-coverage.json` (`open-scans-earl-coverage/1`) is the companion that makes
the denominators inspectable. It contains:

- source artifact names/schema versions, scan time, issue number, scan context
  and ACT-registry snapshot;
- requested/submitted/accepted/scanned/final URL scope, result errors,
  rejections, interrupted state and timeout/page/abort caps;
- engine versions, `engineExecution` statuses and per-engine:
  - execution status,
  - explicit capture mode (`captured`, `partial`, `aggregate-only` or
    `not-collected`),
  - native counts, asserted counts, observation counts, explicit outcome
    counts,
  - omissions by cap and `aggregateOnly` counts with reasons;
- assertion counts by outcome and engine; source observation counts; advisory
  observations not mapped; unresolved/ambiguous/unsupported targets;
- assertion cap settings and omissions by engine/outcome;
- a reconciliation block that checks every assertion has a source id and an
  outcome, and that source observations and explicit outcomes are accounted for;
- `status` (`complete`, `partial` or `empty`), `statusReasons`, limitations and
  an independent evaluation checklist.

`status: complete` means the graph was produced and the captured inputs
reconciled without a failed/partial engine, cap truncation, skipped/rejected
URL or missing explicit capture. It still does not mean conformance.
`status: partial` covers engine failure, partial execution, missing capture,
capped output, skipped/rejected scope or a historical record.
`status: empty` is a valid graph with zero assertions and no execution problem:
it is not an unsupported source. An unsupported observations schema raises an
`unsupported-source` error rather than producing a clean empty graph.

For every engine/outcome, the manifest reconciles:

```
native aggregate count = exported assertions + omissions due to the cap + aggregateOnly
                         + reviewItemsAssertedAsCantTell (failed count only)
```

An engine is `captured` only when no pass, cantTell or inapplicable count is left
in `aggregateOnly`; otherwise it is `partial`, and so is the export.

`aggregateOnly` is the honest remainder: for example AccessLint's derived pass
count or a historical record without explicit detail. It is never converted
into named pass assertions. An engine error or a skipped page can never satisfy
this equation as a pass.

## Worked synthetic example

The fixture at
[`tests/fixtures/earl-export/synthetic-scan.mjs`](../tests/fixtures/earl-export/synthetic-scan.mjs)
and the generated files under
[`docs/examples/earl-export/`](./examples/earl-export/README.md) are
**synthetic**. They use `example.invalid`, are not a real evaluation and must
not be used as accessibility evidence.

```bash
node scripts/render-earl-fixture.mjs
node --test tests/unit/earl-export.test.mjs tests/unit/earl-capture.test.mjs
```

The tests use the installed pinned `jsonld@9.0.0` package as an independent
offline decoder. `jsonld.expand()` receives a document loader that throws on
any remote fetch; the embedded context therefore has to work without network
access. The suite checks expanded RDF terms, IDs and relationships, the EARL
outcome vocabulary, pointers, caps, redaction, historical records, engine
failure and the counts-only rule.

## Known losses and limits

- No node-level pass is invented from a count or from silence. AccessLint
  `passed` is aggregate-only; older records may have aggregate-only
  pass/cantTell/inapplicable counts.
- No engine currently reports explicit `untested`; the fixture exercises the
  vocabulary only.
- Checkpoint-reused results lose the in-memory explicit outcome detail.
- The export is capped (default 10000 assertions); omitted results are counted
  in the manifest.
- One assertion is one native rule result on one subject; ACT mappings are
  separately labelled evidence, not equivalence or conformance assertions.
- This is not a lossless interchange claim. The first independent evaluation
  should check the exported graph against the source observations and the
  coverage manifest.
- Engine coverage matches the existing `observations.json` engine inventory.
  Helper indicators such as the reflow-risk check and Semantica11y are not in
  that inventory and are not exported here.

## First independent evaluation

A local independent evaluation on stored reports (2026-12-25) used an
independent JSON-LD expander with remote fetching blocked. It found and led to
the fix for unrequested engines leaking into coverage. A two-page all-engine
live scan with the opt-in on 2026-12-26 produced 3,199 assertions, including
2,700 explicit outcomes, and passed 20/20 applicable evaluator checks; status
stayed `partial` because Equal Access still has unnamed aggregate counts;
AccessLint remains aggregate-only. The blind evaluation remains open. See
[`docs/evaluations/2026-12-25/README.md`](./evaluations/2026-12-25/README.md)
and [`docs/evaluations/2026-12-26/README.md`](./evaluations/2026-12-26/README.md).

## Independent evaluation checklist

1. Decode `earl.jsonld` with an independent JSON-LD consumer using the
   embedded local context (no remote context fetch).
2. Check every assertion has assertedBy, subject, test, mode and result; check
   result.outcome is one of the EARL outcome IRIs.
3. Match every assertion's source id to `observations.json` or
   `earl-evidence.json`; confirm omitted/capped counts in the manifest.
4. Compare `report.json`, `report.html`, report IDs and counts with the export
   disabled: they must not change.
5. Review ACT mappings: verified entries carry evidence; candidate entries are
   explicitly not equivalence assertions.
6. Confirm historical, capped, failed and skipped-engine exports are reported
   as partial or empty, never as clean passes.
