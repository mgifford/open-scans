# Open Scans methodology

**Status:** implemented methodology and report language, December 2026. This
document describes what Open Scans evidence can and cannot establish. It is not
a conformance claim for Open Scans or for any scanned website.

**Public page:** <https://mgifford.github.io/open-scans/methodology.html>

## 1. Purpose

Open Scans is an open source accessibility evaluation and research
infrastructure project.

It supports reproducible accessibility testing, investigation of W3C ACT rule
implementations, comparison of observed testing behaviour and analysis of
changes over time.

Its purpose is to improve accessibility through transparency, shared evidence
and upstream collaboration, not to rank accessibility tools or vendors.

Reporting more potential accessibility issues does not necessarily improve
accessibility. False positives, false assurance, incomplete coverage and
misleading remediation can all undermine accessibility outcomes.

Automated findings are observations that must be interpreted within their
documented scope, execution conditions and limitations.

Open Scans supports complementary testing methods and human review where
additional evidence is required.

WCAG 2.2 Level AA remains the primary accessibility target. AAA improvements
are welcome where appropriate, but they are opportunities, not AA requirements.
Open Scans does not establish WCAG conformance and a clean automated scan is not
evidence of conformance.

## 2. Separate evidence dimensions

A finding is not one status. The following dimensions are kept separate and are
not collapsed into a single field.

### Reference expectation

- Expected failure.
- Expected pass.
- Expected inapplicable outcome.
- Context-dependent.
- Unresolved.
- No reference expectation available.

### Execution status

- Executed.
- Not executed.
- Unsupported.
- Execution error.
- Target not reached.
- Required interaction not completed.
- Required environment unavailable.

### Observed outcome

- Reported failure.
- Explicitly reported pass.
- Reported inapplicable.
- Advisory.
- Needs review.
- Not reported.
- Unmapped.

### Reviewed conclusion

- Confirmed accessibility failure.
- Confirmed false positive.
- Confirmed false negative.
- Appropriate non-reporting.
- Valid advisory.
- Incorrect reference expectation.
- Incorrect ACT mapping.
- Incorrect WCAG mapping.
- Scanner integration problem.
- Documented reporting-policy difference.
- Unresolved interpretation.

An execution error is not a passing result. A missing observation is not an
explicit pass. An unmatched finding is not automatically a false positive. An
expected failure that was not reached is not a false negative. An engine's
request for human review is not a false positive. A valid advisory is not a
false positive merely because it is not a WCAG failure. A mapping error must not
automatically be attributed to the engine.

`scanner/evidence-model.mjs` implements the vocabulary and comparison
classifier. `scanner/observations.mjs` preserves the engine's original claim;
`scanner/correlation.mjs` groups only proven targets and compatible mechanisms.

## 3. Preserving the engine's claim

For every finding, Open Scans retains, where the engine supplies it:

- engine name and installed version;
- engine rule identifier and the original rule identifier;
- original outcome and severity;
- original message and documentation URL;
- original standards references;
- original confidence or review status;
- native classification (violation, advisory or uncertain);
- engine configuration;
- normalized classification;
- mapping provenance.

Normalization does not turn a best-practice recommendation into an AA failure,
a manual-review request into a confirmed failure, or every observation into a
WCAG violation. When several engines identify the same occurrence, the
remediation opportunity is deduplicated while every engine observation is
retained.

## 4. Why false positives matter

A false positive is a reported problem that is not a problem when the evidence
and context are reviewed. Automated tools cannot understand every context:
whether alternative text is meaningful, whether a logo is exempt from a
contrast requirement, or whether a link's words are descriptive in context.

False positives can lead to:

- Developer investigation time.
- Unnecessary remediation.
- Additional code review.
- Regression testing.
- Accessibility regressions.
- Alert fatigue.
- Reduced trust in automated tools.
- Disabling accessibility checks in CI.
- Distorted accessibility metrics.
- Incorrect AI-generated remediation.
- Diversion of resources from genuine accessibility barriers.

The sources below describe these effects in different contexts. They are not
controlled measurements of a false-positive rate, and Open Scans does not treat
them as one.

- The [UK Department for Education false-positives guidance](https://accessibility.education.gov.uk/tools-testing/false-positives)
  explains that tools do not understand context and can flag exempt content,
  and that automated coverage can create false assurance. It also notes that
  tools identify only a proportion of issues.
- [Deque](https://www.deque.com/blog/why-false-claims-and-false-positives-ruin-digital-accessibility-programs/)
  describes developers validating every flagged issue, the time and morale
  cost, and the risk that teams lose trust and turn the tool off.
- [Pivotal Accessibility](https://www.pivotalaccessibility.com/2025/01/the-hidden-cost-of-false-positives-in-accessibility-testing/)
  describes wasted time, eroded trust and misallocated resources.
- [216digital](https://216digital.com/a-guide-to-web-accessibility-evaluation-tools/)
  notes that chasing false positives wastes development time, that false
  negatives are more dangerous because nobody looks for them, and that a clean
  scan or a perfect score is not a compliance measure.

All four references were verified on 2026-12-11.

## 5. False negatives and false assurance

A false negative leaves a genuine barrier in place. False assurance is the wider
risk that a clean report, a high finding count or a tool score is mistaken for
evidence that people with disabilities can use the service.

A rule that did not report is not a pass: it may not apply, may not be
implemented, may not have reached the target, or may have failed to execute.
Neither excessive reporting nor excessive non-reporting is inherently desirable.
The relevant question is whether the evidence is accurate, applicable and
reviewable.

## 6. Public test collection limitations

Public accessibility test collections provide valuable reproducible examples,
but they are not representative samples of every website or application.

Testing tools can be optimized against familiar examples without demonstrating
equivalent improvements on unfamiliar websites. This is a Goodhart's Law risk:
when a public measure becomes a target, behaviour can improve the measure
without improving the underlying outcome.

Finding counts and performance on public fixtures must therefore be interpreted
alongside rule applicability, test coverage, reviewed outcomes, reporting
policies and real-world evidence.

Open Scans uses public test collections to investigate behaviour, improve
interoperability and support collaboration, not to establish competitive
rankings. Public fixtures cannot eliminate training-data contamination or
overfitting, and this project does not claim that they do. No engine or vendor is
alleged to be gaming the tests. Record a Goose Sighting is not claimed to
influence engine development unless documented evidence establishes that.

## 7. Finding volume

**Reporting more errors does not mean an accessibility engine is better.**
Differences in finding volume can result from:

- Different rule coverage.
- Different intended audiences.
- Different engine configurations.
- Different reporting thresholds.
- Conservative reporting policies.
- Best-practice rules.
- Different interpretations of applicability.
- Duplicate findings.
- Genuine detection improvements.
- Incorrect findings.
- Execution differences.
- Browser and environment differences.

Do not infer the cause of a difference from finding counts alone. Agreement
between engines is supporting evidence, not independent proof of a WCAG failure.

The public page contains two accessible, clearly labelled hypothetical
visualisations:

1. Three unnamed engines with equal correct findings but different false-positive
   counts, demonstrating that a larger total is not a better result.
2. Five versions where correct findings rise and false positives fall, deriving
   totals rather than storing them, demonstrating that lower volume can represent
   better results.

Each chart has an equivalent data table, direct labels, a text summary, a
pattern-based distinction that does not rely on red/green, and no animation.
They are not mixed with observed engine data and do not use actual engine names.

## 8. Investigation-cost calculator

The public methodology page contains a small calculator. Its defaults are
illustrative: 500 reported findings, a 15% assumed false-positive proportion,
20 minutes per investigation and 100 currency units per hour. They produce 75
estimated false positives, 25 investigation hours, 3.125 eight-hour working days
and 2,500 currency units.

`estimateInvestigationCost()` in `scanner/evidence-model.mjs` rejects
non-finite values, negative assumptions and a false-positive proportion greater
than 1. The result is not a website's actual false-positive proportion, is not
inferred from engine disagreement and is not a measured financial loss. It
excludes unnecessary remediation, regression testing and downstream
accessibility regressions.

## 9. Quantitative measures

Open Scans does not calculate engine accuracy from finding counts, does not
calculate false-positive rates from disagreement between engines, and does not
calculate specificity without a defined negative comparison population.
Recall is not calculated without a sufficiently established positive reference
population and known execution coverage.

Where reviewed reference populations support a measure, document:

- unit of analysis;
- included fixtures;
- included requirements;
- excluded fixtures;
- execution coverage;
- mapping coverage;
- reference review status;
- sample size;
- known limitations.

The proportion of reported findings that are incorrect is not the statistical
false-positive rate. Unreviewed findings are not true positives. An unreported
element is not automatically a true negative. A missed known defect is not
automatically a false negative without establishing applicability, scope and
execution. These measures are not used to create a competitive ranking.

## 10. Reference expectations and blind evaluation

Record a Goose Sighting owns fixtures, reference expectations and reviewed
evidence. Open Scans owns execution, observations and comparison. Reference
expectations stay separate from evaluation:

1. Target discovery.
2. Evaluation execution.
3. Observation capture.
4. Reference matching.
5. Discrepancy classification.
6. Human review.
7. Reporting.

For blind evaluations, do not provide the answer key, expected outcomes, review
records or defect registry to the evaluator. Deterministic engines may need no
special isolation beyond normal target and configuration inputs. AI-assisted
evaluators need particular care because they can consume documentation, source
comments and external information. Do not instruct an AI evaluator to find a
known number of failures, and record any known exposure to reference
expectations.

Public test collections are not genuinely secret and are not immune to
training-data contamination.

## 11. Complementary methods

Deterministic rule-based testing, browser interaction testing, assistive
technology automation, AI-assisted investigation and human evaluation provide
different evidence. None replaces the others.

- Deterministic engines are useful for reproducible evaluation of specific
  programmatically testable requirements.
- Playwright and the existing interaction infrastructure can investigate
  keyboard navigation, focus management, dynamic content, dialogs, disclosure
  components, application state and browser differences.
- Guidepup provides assistive technology automation; it is not inherently an AI
  system.
- AI may help interpret context and formulate hypotheses, but AI findings may
  themselves be incorrect and are never automatically promoted to confirmed
  failures.
- Accessibility specialists, developers, content authors, assistive technology
  users and people with disabilities remain essential.

## 12. Upstream collaboration

Reproducible discrepancies provide opportunities to improve testing engines,
ACT rules, educational fixtures and evaluation infrastructure. Open Scans
prepares evidence for human approval; it does not automatically assign a
discrepancy to an engine maintainer or submit upstream issues.

1. Observe a discrepancy.
2. Identify the exact target and requirement.
3. Reproduce the observation.
4. Verify the fixture expectation.
5. Verify rule applicability.
6. Verify mapping provenance.
7. Verify scanner configuration and integration.
8. Investigate documented engine behaviour.
9. Obtain appropriate review.
10. Prepare a minimal reproducible example.
11. Identify the appropriate upstream project.
12. Record the resolution.
13. Retest after relevant changes.

See [Upstream collaboration workflow](UPSTREAM-COLLABORATION.md).

## 13. Related documentation

- [Evidence inventory](ACCESSIBILITY-EVIDENCE-INVENTORY.md)
- [Engine profiles](ENGINE-PROFILES.md)
- [Multi-engine evidence](multi-engine-evidence.md)
- [ACT laboratory](../act-lab/README.md)
- [Record a Goose Sighting integration](GOOSE-SIGHTING-INTEGRATION.md)
- [Upstream collaboration](UPSTREAM-COLLABORATION.md)
- [Assessment architecture](ASSESSMENT-ARCHITECTURE.md)
