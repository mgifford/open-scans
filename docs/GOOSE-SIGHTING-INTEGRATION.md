# Record a Goose Sighting reference integration

**Status:** the published `known-controls-published/1` manifest is consumed and
validated offline. A live snapshot was captured and validated on 2026-12-11.
No production scan was run, the Goose repository was not modified and no
upstream issue was submitted.

**Consumer:** `scanner/goose-reference.mjs`
**Snapshot capture:** `scanner/reference-snapshot.mjs`, `scanner/capture-reference.mjs`
**Comparison CLI:** `scanner/compare-reference.mjs`
**Control matrix:** `scanner/control-matrix.mjs`
**History:** `scanner/control-history.mjs`, `scanner/compare-control-history.mjs`
**Synthetic test contract:** `open-scans-control-fixture/1` (internal tests only)

## 1. Implementation inventory

| Capability | State | Where |
| :--- | :--- | :--- |
| Defect manifest (`known-defects-published/1`) | Reused and extended | `goose-reference.mjs` |
| ACT fixture manifest (`act-lab-fixture/2`) | Reused | `goose-reference.mjs`, `act-lab/` |
| Provenance and review index | Reused and extended | `goose-reference.mjs` |
| Published control manifest (`known-controls-published/1`) | **Introduced** | `goose-reference.mjs` |
| Control `controls[]` expansion to per-requirement expectations | **Introduced** | `goose-reference.mjs` |
| ACT example de-duplication by fixture identity | **Introduced** | `goose-reference.mjs` |
| Comparison-control relationship resolution | **Introduced** | `goose-reference.mjs` |
| Reference snapshot retrieval and provenance | **Introduced** | `reference-snapshot.mjs` |
| Network allowlist, redirect, size and timeout policy | **Introduced** | `reference-snapshot.mjs` |
| Explicit execution records and derived silence | **Introduced** | `goose-reference.mjs` |
| Direct WCAG claim vs ACT mapping distinction | **Introduced** | `goose-reference.mjs`, `evidence-model.mjs` |
| Conservative comparison | Reused and extended | `evidence-model.mjs` |
| Accessible control matrix | **Introduced** | `control-matrix.mjs` |
| Dedicated discrepancy report | Reused and extended | `goose-reference.mjs` |
| Review evidence binding | Reused and extended | `evidence-model.mjs` |
| Longitudinal control evidence | **Introduced** | `control-history.mjs` |
| Minimal external-collection adapter | **Introduced** | `reference-collections.mjs` |
| Issue #401 scheduler | Reused, no workflow change | `.github/workflows/`, `scanner/scheduled-audit.mjs` |

No second control registry, scheduler, observation schema or report archive was
introduced. The control manifest is retained only as a versioned upstream
snapshot; Open Scans does not maintain the reference definitions.

## 2. Responsibility boundary

| Record a Goose Sighting owns | Open Scans owns |
| :--- | :--- |
| Fixtures, scenarios and target pages | Engine execution and browser interaction |
| Intentional defects | Original observation capture |
| Conforming controls and expected outcomes | Cross-engine comparison |
| Stable identifiers, locators and reproduction steps | Matching and discrepancy classification |
| Review evidence and reference review status | Independent review records and history |
| Educational explanations | Report publication and longitudinal evidence |

The upstream answer key is public. Blind evaluation is achieved by controlling
what the evaluator receives, not by hiding the URL.

## 3. Published contracts verified on 2026-12-11

Each endpoint was fetched with the allowlisted retrieval path and validated
before implementation. Hashes below are evidence of what was inspected, not a
fixed expectation: the consumer computes the digest of what it actually
receives.

| Endpoint | Schema | Observed |
| :--- | :--- | :--- |
| `/controls/manifest.json` | `known-controls-published/1` | 6 curated controls, 9 curated expectations, 16 ACT examples, 36 comparison controls; SHA-256 `3aad232d345d…` |
| `/controls/known-controls.json` | `known-controls/1` | SHA-256 `797e8cf8f5d7…`; curated collections match the published manifest |
| `/controls/known-controls.schema.json` | JSON Schema 2020-12 | SHA-256 `64f8f1e0040f…` |
| `/defects/manifest.json` | `known-defects-published/1` | SHA-256 `27bfbee31595…` |
| `/lab/fixtures.json` | `act-lab-fixture/2` | SHA-256 `66c7c4e7c470…` |
| `/lab/provenance.json` | `act-lab-provenance/1` | SHA-256 `1f2ec22ca086…` |
| `/lab/reviews/index.json` | `fixture-review-index/1` | SHA-256 `ce199ee667fb…` |

The counts are not added together. Curated controls, derived ACT examples and
derived comparison-control relationships have different purposes and may
overlap. There are not 58 independently verified controls.

## 4. Ingestion model

`loadReferenceData()` keeps three collections distinct:

- **`controls[]`** — curated expectations. Each WCAG expectation becomes its own
  Open Scans expectation (`control:<id>:<criterion>`), so a control that
  states both 1.4.3 and 4.1.2 is compared requirement by requirement. The
  control's locator, interaction instructions, environment, review status,
  evidence and provenance are preserved.
- **`actExamples[]`** — derived `passed` and `inapplicable` examples. When the
  same `fixtureId` already exists in the ACT fixture manifest, the fixture
  expectation is reused. The control manifest records `reused: true` and no
  second execution is queued. If no fixture manifest is supplied, the example
  is added once with `source: "control-act-example"`.
- **`comparisonControls[]`** — relationships derived from the defect registry.
  They are resolved to the referenced defect and preserved as relationships.
  They do not create expectations and are never counted as independent
  controls or negative test cases.

`reference.controlCounts` reports the three counts separately, plus
`curatedExpectations`. `reference.comparisonControls` records resolution
status. `reference.actExampleLinks` records reuse and the linked expectation.

## 5. Validation

The published validator fails closed. It checks:

- a supported schema version (`known-controls-published/1` or `known-controls/1`);
- required fields and collection counts;
- unique identifiers within each collection (the same string may appear in two
  collections);
- valid expectation outcomes, WCAG criteria, levels and rationale;
- valid review lifecycles and all four review dimensions;
- target URLs resolve under the configured site root;
- locator structure for `css`, `xpath`, `id`, `role`, `text` and
  `document-scope`;
- interaction steps are non-empty instructions;
- environment is a string or null;
- referenced fixture identifiers exist when the fixture manifest is supplied;
- referenced defect identifiers exist when the defect manifest is supplied.

An invalid or unavailable manifest makes reference comparison unavailable. It
never becomes an empty dataset, a zero count or a silently stale comparison.

## 6. Snapshot and provenance

`captureReferenceSnapshot()` records, for every document:

- source URL and final URL after validated redirects;
- HTTP status, ETag, Last-Modified and retrieval timestamp;
- SHA-256 digest and byte length;
- parsed schema version and validation errors;
- redirect chain;
- record counts.

The snapshot also records the network policy, the control schema version and
registry version, the cache status and a `snapshotId`. A cached document is
used only when the caller explicitly supplies a cache snapshot. It is marked
`previously-cached` with `cacheUsed: true`; the report says the snapshot used a
cache. It is never silently substituted.

Every comparison carries `referenceDigest`, `controlManifestDigest` and the
snapshot metadata. A review must name the reference revision to be usable.

## 7. Untrusted manifest protections

Remote manifests are data, never instructions:

- HTTPS only, allowlisted origin and path prefix;
- no credentials and no non-default port;
- traversal segments rejected;
- at most two redirects, each validated against the same allowlist;
- a byte cap and a retrieval timeout;
- no JavaScript from a manifest is executed;
- natural-language interaction instructions are not interpreted as actions;
- structured actions outside the supported list produce an explicit
  `unsupported` status;
- the Resources page is not crawled into external educational sites.

## 8. Execution and comparison separation

1. Resolve permitted evaluation targets.
2. Establish the required browser environment and interaction state.
3. Execute the configured engines.
4. Capture original observations.
5. Persist the observation artifact.
6. Load the reference snapshot offline.
7. Match observations to expectations.
8. Classify discrepancies.
9. Obtain human review where required.
10. Generate the report.

The observation artifact may include an `executions[]` array. Each record states
the engine, URL, execution status, whether the target was reached, whether the
required state was established, the within-engine-scope decision and the test
context. Without such a record, an expectation remains **not observed**; engine
silence is never converted into a pass.

Record `synthetic: true` on a development artifact. The report then shows an
**Illustrative observations** note and must not be read as engine behaviour.

Exposure status is recorded by the caller. Public fixtures cannot eliminate
training-data contamination or overfitting, and this integration does not claim
that they do.

## 9. Matching

A comparison requires:

1. The same target URL (fragment excluded).
2. A full occurrence or pattern fingerprint match, **or** an exact normalized
   locator match. Title, message, WCAG criterion and page URL alone are not
   identity.
3. A requirement match. An ACT match uses the verified mapping registry. A
   curated control may make a direct WCAG claim; that is labelled
   `direct-wcag-verified` or `unverified` and is never presented as ACT
   equivalence.
4. A compatible environment when the reference declares one.
5. A recorded interaction state when the reference declares interaction steps.

Ambiguous locators are an explicit `requires-investigation` outcome. A control
that conforms for one requirement can still fail another; an observation on the
same element for a different requirement is not suppressed.

`document-scope` and `document-title` locators match page-level evidence.
`role` and `text` locators need DOM context that an engine locator may not
carry; they are reported as unsupported rather than guessed.

## 10. Classification

`classifyComparison()` in `scanner/evidence-model.mjs` keeps four dimensions
separate:

- reference expectation: passed, failed, inapplicable, context-dependent,
  unresolved, none;
- execution: executed, not executed, unsupported, execution error, target not
  reached, interaction not completed, environment unavailable;
- observation: reported failure, explicit pass, explicit inapplicable,
  advisory, needs review, not reported, unmapped;
- comparison and reviewed conclusion.

Key outcomes:

| Reference | Observation / execution | Result |
| :--- | :--- | :--- |
| Reviewed passed | Reported failure, verified mapping | `suspected-false-positive` |
| Reviewed passed | Reported failure plus bound review | `confirmed-false-positive` |
| Reviewed inapplicable | Reported failure | `suspected-false-positive` (applicability investigation) |
| Reviewed failed | Not reported, within engine scope | `potential-missed-failure` |
| Reviewed failed | Not reported, scope unknown | `scope-review-required` |
| Any | Execution error or target not reached | `insufficient-execution-evidence` |
| Candidate mapping | Any | `mapping-review-required` |
| Unreviewed expectation | Discrepancy | `reference-review-required` |
| Unreviewed expectation | Matching failure, explicit pass or silence | `consistent-*`, review status preserved |
| Any | Ambiguous locator | `requires-investigation` |

A confirmed conclusion requires a review bound to the observation, resolved
target, engine version, fixture revision, reference revision and environment. A
stale, contradictory or mismatched review produces
`review-provenance-required`, never a confirmed conclusion.

A verified ACT mapping does not establish that the reference expectation is
correct. A confirmed false positive requires independently reviewed evidence.

## 11. Report and matrix

`renderReferenceComparisonHtml()` adds:

- **Reporting more errors does not mean an accessibility engine is better.**
- **Conforming controls and potential false positives**, an accessible matrix of
  controls by engine, engines alphabetical.
- Per-requirement cells that preserve multiple observations and link to the
  supporting comparison.
- A dedicated discrepancy list with the reference rationale, original engine
  message, locator, engine version, execution state, mapping provenance,
  reference revision and reproduction pointer.
- A statement when no independent review exists. A zero confirmed count is
  shown as **None established**, never as validation.

The matrix never implies that not reported means passed, unsupported means
failed, not executed means conforming, a potential false positive is confirmed,
or an advisory is necessarily incorrect.

## 12. Review and history

`scanner/control-history.mjs` compares two existing comparison artifacts by
control, requirement and engine. It classifies status changes and attributes
them to reference revision, expectation, engine version, environment,
interaction state, locator or mapping. A change in reporting is not a fix.
`resolved-false-positive` requires a reviewed conclusion and comparable retest
evidence. A control missing from the current artifact is `not-observed-in-current`,
not resolved.

`scanner/false-positive-history.mjs` remains the reviewed-resolution view. No
historical observation is overwritten when a review changes.

## 13. Issue #401 integration

The recurring evaluation is the existing scheduled audit of
<https://github.com/mgifford/open-scans/issues/401>. No second workflow was
added and no production run was launched.

- The audit already captures observations for the Resources and Kestrel pages.
- The control comparison reads the published reference snapshot **after**
  observations are captured.
- Additional targeted interactions are only needed for the controls whose
  reference declares them. Until an execution records the required state, those
  expectations stay `insufficient-execution-evidence`.
- The engine cohort remains the frozen `ALL` set for issue #401.
- Checkpointing, leases, retries, completion windows and incomplete-cohort
  reporting are unchanged.
- The maintainer must explicitly approve a production run and the reference
  capture step.

Suggested operational sequence (approval required before step 1 touches the
network):

```bash
npm run capture:reference -- --out .reference/goose-snapshot.json
npm run compare:reference -- \
  --observations reports/issues/issue-401/<run>/observations.json \
  --snapshot .reference/goose-snapshot.json \
  --out reports/issues/issue-401/<run>/reference-comparison.json \
  --html reports/issues/issue-401/<run>/reference-comparison.html \
  --markdown reports/issues/issue-401/<run>/reference-comparison.md
```

## 14. Additional educational collections

`scanner/reference-collections.mjs` is the small adapter boundary. A collection
provides identity, source, revision, attribution, targets, publisher-declared
or independently reviewed expectations, explicit unknowns and execution
constraints. It does not need the Goose schema. `unknown` stays unresolved and
is never converted into a pass.

See [ADDING-EDUCATIONAL-COLLECTIONS.md](ADDING-EDUCATIONAL-COLLECTIONS.md). No
external collection is configured or scanned in this change.

## 15. Commands

```bash
# Retrieve and validate the published reference manifests (network)
node scanner/capture-reference.mjs --out .reference/goose-snapshot.json

# Compare captured observations with a snapshot (offline)
node scanner/compare-reference.mjs \
  --observations observations.json \
  --snapshot .reference/goose-snapshot.json \
  --out reference-comparison.json \
  --html reference-comparison.html \
  --markdown reference-comparison.md

# Compare two comparison artifacts (offline)
node scanner/compare-control-history.mjs \
  --previous previous-comparison.json \
  --current current-comparison.json \
  --out control-history.json
```

## 16. Limitations

- No production Goose comparison has been run. The preview uses a synthetic
  observation artifact and says so in the report.
- Curated controls are not independently reviewed upstream, so a reported
  failure against one is a reference-review requirement, not a confirmed false
  positive.
- Open Scans does not execute natural-language interaction instructions. A
  control that requires the filter, disclosure or other state stays
  insufficient until an execution records that state.
- Cross-project target identity is not unified; locator matching is the
  fallback.
- `role` and `text` reference locators need DOM context and may not match.
- A confirmed false positive count is not an engine-wide false-positive rate.
  No specificity or recall is calculated.
- The committed ACT laboratory evidence still has zero resolved targets; it is
  labelled `insufficient-evidence` and is not an ACT outcome.
