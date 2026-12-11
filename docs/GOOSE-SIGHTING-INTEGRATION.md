# Record a Goose Sighting reference integration

**Status:** consumer implemented and tested offline. No published conforming-control
manifest was available on 2026-12-11, so that capability is exercised with an
explicitly synthetic consumer fixture. No production scan was run and the Goose
repository was not modified.

**Consumer:** `scanner/goose-reference.mjs`
**CLI:** `scanner/compare-reference.mjs`
**Synthetic control contract:** `open-scans-control-fixture/1` (internal test
contract, not a claimed Goose endpoint)

## 1. Responsibility boundary

| Record a Goose Sighting owns | Open Scans owns |
| :--- | :--- |
| Fixtures, scenarios and target pages | Engine execution and browser interaction |
| Declared intentional defects | Observation capture |
| Reference expectations (reviewed or hypotheses) | Target resolution and occurrence fingerprints |
| Stable identifiers and source provenance | Matching, comparison and discrepancy classification |
| Review evidence | Historical scans and report publication |
| Reproduction procedures and manual tests | Cross-engine and ACT evidence |

Open Scans must consume expectations without exposing the answer key to a blind
evaluator. Goose must not need Open Scans to build or use its site.

## 2. Published endpoints verified on 2026-12-11

These are the endpoints the consumer supports. They were fetched and inspected
before implementation; no endpoint name or schema version was guessed.

| Endpoint | Schema | Observed |
| :--- | :--- | :--- |
| `https://mgifford.github.io/record-a-goose-sighting/defects/manifest.json` | `known-defects-published/1` | 72 defects, 391,151 bytes, SHA-256 `64bf2120cef7bcb30dd52b67e664eec49639bfddc4bd2578e8214f0b50d7030d` |
| `https://mgifford.github.io/record-a-goose-sighting/defects/known-defects.json` | `known-defects/1` | 72 defects, 391,078 bytes, SHA-256 `87db5462a4015886bde48950230eaa2095dab5d1eeb23d3f7a5e79dbe9498896` |
| `https://mgifford.github.io/record-a-goose-sighting/lab/fixtures.json` | `act-lab-fixture/2` | 62,155 bytes, SHA-256 `66c7c4e7c470ddf7738375cc3c6d8a207669b34301d60c4bb21f2595f325348a` |
| `https://mgifford.github.io/record-a-goose-sighting/lab/provenance.json` | `act-lab-provenance/1` | repository commit `9a9a7d31c9b037989566badc6590500027d22f47`, SHA-256 `a63449fded974a54cfd9c8ef180963137683ecd7c0a6197dfd2544ea155761ff` |
| `https://mgifford.github.io/record-a-goose-sighting/lab/reviews/index.json` | `fixture-review-index/1` | 8,206 bytes, SHA-256 `ce199ee667fb39f3f81f63ec61fbccd38f19f837b36b44f20a9e77f10cde220d` |

The hashes are evidence of what was inspected, not a fixed expectation: the
consumer computes and carries the dataset digest it actually receives.

No separate published conforming-control endpoint was found in the current
documentation. `OPEN-SCANS-INTEGRATION.md` describes `comparisonControl` and
`controlFixtureId` inside defect records, and the ACT fixture manifest contains
expected-pass cases. Those are consumed with the current schemas. A dedicated
control manifest is supported only through the synthetic internal contract.

## 3. What the consumer validates

- `schemaVersion` is a supported version.
- Defect ids are unique and stable-shaped; URLs resolve against the site root.
- Defect locators have a type and value (except document-scope locators).
- Fingerprints, when present, are full SHA-256 digests, never short display ids.
- Review status exists.
- Fixture cases use `act-lab-fixture/2`, have unique ids, valid ACT rule ids,
  valid expectations, a target scope, a readiness selector and an in-scope URL.
- Provenance has a 40-character repository commit and a full manifest digest.
- Review index records have a fixture id and a valid status.
- Synthetic controls use `open-scans-control-fixture/1`, have a target and a
  requirement, and expect `passed`.

Invalid input throws before a comparison is produced. A partial comparison is
not written.

## 4. What is preserved

`loadReferenceFiles()` returns:

- dataset schema and registry version;
- dataset digest computed over canonical JSON;
- the published `sources[].sha256` map;
- fixture manifest digest;
- provenance digest and repository commit;
- review index digest;
- control manifest digest and an explicit `not-available` or
  `supplied-synthetic-fixture` status;
- every expectation's stable id, source, URL, classification, expected outcome,
  review status, requirement, ACT rules, locators, interaction steps,
  environment, fingerprint and source record.

Every comparison also carries `referenceDatasetDigest` and `fixtureRevision`,
so a later report can say which reference revision produced it.

## 5. Matching

A comparison requires all of the following:

1. The same target URL (fragment excluded).
2. A target match by full occurrence/pattern fingerprint **or** an exact
   normalized locator. A title, WCAG criterion or engine message is not enough.
3. A requirement match by a declared ACT rule that the observation maps to, or
   a verified project requirement. A WCAG-only match is recorded as
   `wcag-only` and cannot confirm an ACT outcome without mapping review.
4. Compatible environment (browser, viewport, colour scheme) when the reference
   declares one.
5. A recorded interaction state when the reference has interaction steps. If
   the execution did not record it, the result is
   `insufficient-execution-evidence`, not a false negative.

A conforming control for one requirement can still violate another. The matcher
therefore checks the claimed requirement, not just the element.

## 6. Classification

The consumer uses `classifyComparison()` from `scanner/evidence-model.mjs`.
Examples:

| Reference | Observation | Result |
| :--- | :--- | :--- |
| Reviewed failed | Reported failure with a verified mapping | `consistent-with-expectation` |
| Reviewed passed | Reported failure | `suspected-false-positive` until a bound review confirms it |
| Reviewed inapplicable | Reported failure | `suspected-false-positive` / applicability investigation |
| Reviewed failed | Not reported | `potential-missed-failure`, subject to scope |
| Any | Not executed or target not reached | `insufficient-execution-evidence` |
| Candidate mapping | Any | `mapping-review-required` |
| Unreviewed expectation | Reported failure | `reference-review-required` |

A review must be bound to the observation, engine version, fixture revision and
environment. A stale, contradictory or mismatched review produces
`review-provenance-required`, never a confirmed conclusion.

## 7. Offline comparison CLI

```bash
node scanner/compare-reference.mjs \
  --observations report/observations.json \
  --defects /path/to/known-defects.json \
  --fixtures /path/to/fixtures.json \
  --provenance /path/to/provenance.json \
  --reviews /path/to/reviews/index.json \
  --out report/reference-comparison.json \
  --html report/reference-comparison.html \
  --markdown report/reference-comparison.md
```

The HTML report is a dedicated **Potential incorrect findings and applicability
discrepancies** view. It shows reference expectation, requirement, engine
observation, original message, target and locator, engine version, fixture
revision, dataset digest, review status and reproduction pointer. It distinguishes
suspected and confirmed false positives semantically and visually, supports
filtering by engine, ACT rule, WCAG criterion, discrepancy type, fixture, review
status and resolution, and keeps every record visible without JavaScript. If no
independent review exists, the page says so; it does not present zero confirmed
false positives as validation.

`--controls` accepts the synthetic control fixture and is for tests or a future
approved upstream contract. `--evidence-reviews` accepts a JSON document with a
`reviews` array of reviewed observations.

The command performs no network request. The caller is responsible for
fetching and storing the published manifests with their digests.

## 8. Blind evaluation separation

The process is:

1. Target discovery.
2. Evaluation execution.
3. Observation capture.
4. Reference matching.
5. Discrepancy classification.
6. Human review.
7. Reporting.

For blind evaluation, give the evaluator only target URLs, a general task
description and permitted environments/interactions. Do not give it the defect
registry, expected outcomes, review records or `/defects/` catalogue. Do not
instruct an AI evaluator to find a known number of failures. Record any known
exposure to reference expectations.

Public test collections are not genuinely secret and cannot eliminate
training-data contamination. Deterministic engines may need no special isolation
beyond normal target and configuration inputs; AI-assisted evaluators need
particular care.

## 9. Remaining dependency

The upstream dedicated control manifest is **not published**. The current
implementation therefore:

- consumes expected-pass fixtures already present in `lab/fixtures.json`;
- consumes defect `controlFixtureId` links as metadata, not as proof;
- supports a synthetic control file for integration tests;
- documents the missing upstream contract instead of inventing an endpoint.

When Goose publishes a control manifest, add a validator for its exact schema
and a fixture that reproduces it. Do not rename the synthetic schema to imitate
an upstream endpoint.

## 10. Limitations

- Open Scans' DOM target ids are not the same as Goose's cross-project
  fingerprints; locator matching is the current fallback.
- Open Scans does not generally execute Goose interaction steps. Such
  expectations are reported as unexecuted, not as false negatives.
- The current `known-defects/1` records have automatic reproduction but no
  independent review; they cannot produce confirmed false positives.
- No production Goose comparison has been run; the integration is verified with
  unit fixtures only.
