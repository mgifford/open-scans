# Upstream collaboration workflow

**Status:** implemented as a documented human workflow. There is no automatic
upstream submission, no automatic assignment to an engine maintainer, and no
network call from the scan or report pipeline.

## 1. Purpose

Reproducible discrepancies are useful only when they can be investigated
without guessing. The goal is to improve accessibility testing engines, ACT
rules, educational fixtures and evaluation infrastructure through evidence that
a maintainer can reproduce.

A discrepancy is not automatically an engine defect. It may originate in:

- the ACT or WCAG mapping;
- rule applicability;
- fixture implementation;
- engine configuration;
- scanner integration;
- reporting policy;
- standards interpretation;
- actual engine implementation.

Open Scans records the evidence and the mapping provenance. A human decides
where the issue belongs.

## 2. Investigation sequence

1. **Observe a discrepancy.** Record the reference expectation, observation,
   execution status and mapping. Do not start with an engine verdict.
2. **Identify the exact target and requirement.** URL, element locator, frame or
   shadow context, interaction state, ACT rule, WCAG criterion and requirement
   source.
3. **Reproduce the observation.** Use the same engine version, configuration,
   browser, viewport, colour scheme and interaction. Record any difference.
4. **Verify the fixture expectation.** Is it reviewed? Is it context-dependent?
   Could the fixture itself be wrong?
5. **Verify rule applicability.** Read the authoritative ACT rule or WCAG
   Understanding document. A matching element is not a matching requirement.
6. **Verify mapping provenance.** Is the mapping engine-declared, independently
   established, candidate or unmapped? Is it version-aligned?
7. **Verify scanner configuration and integration.** Check whether Open Scans
   ran the intended rule, retained the original message, resolved the target and
   preserved the engine's outcome.
8. **Investigate documented engine behaviour.** Use upstream documentation,
   public implementation reports and published rule definitions. Do not infer a
   reporting philosophy from finding counts or attribute private conversations.
9. **Obtain appropriate review.** A second person, or a relevant specialist,
   confirms the evidence. A review is bound to the observation, engine version,
   fixture revision and environment.
10. **Prepare a minimal reproducible example.** One target, one requirement, one
    engine version, one configuration and the smallest fixture that shows it.
11. **Identify the appropriate upstream project.** See §3.
12. **Record the resolution.** Use a resolution category, not a generic "bug
    fixed" label.
13. **Retest after relevant changes.** Record the first version in which the
    observation changed and the evidence that the change is real.

## 3. Possible upstream destinations

- An accessibility testing engine (axe-core, ALFA, IBM Equal Access, AccessLint,
  Sa11y).
- Open Scans (execution, normalization, report or mapping integration).
- Record a Goose Sighting (fixture, reference expectation or review record).
- The W3C ACT Rules Community Group.
- Another W3C accessibility standards activity.
- An assistive technology project.
- A browser project.
- An AI evaluation project.

## 4. Evidence packet

A maintainer should be able to reproduce the discrepancy from the packet without
reading a full scan report.

| Field | Required | Notes |
| :--- | :--- | :--- |
| Discrepancy id | yes | Stable local id |
| Target URL | yes | Exact URL and fragment if relevant |
| Element locator | yes | Engine-native locator and Open Scans resolved target |
| Frame / shadow context | if applicable | Do not flatten it |
| Interaction steps | if applicable | Exact sequence and state |
| Reference expectation | yes | Expected outcome and review status |
| Requirement | yes | ACT rule and/or WCAG criterion, with URL |
| Mapping provenance | yes | Source, status, engine version, version alignment |
| Engine name and version | yes | Installed version |
| Engine rule id and message | yes | Original claim, not only normalized text |
| Engine configuration | yes | Tags, policy, plugins or other relevant settings |
| Browser, viewport, colour scheme | yes | Frozen scan context |
| Fixture revision | if applicable | Dataset digest or fixture hash |
| Observation evidence | yes | HTML snippet, locator, screenshot or raw evidence pointer |
| Execution status | yes | Executed, unsupported, error, target not reached, interaction not completed |
| Review status | yes | Unreviewed, reviewed, disputed, stale |
| Proposed destination | yes | Engine, mapping, fixture, integration, ACT or other |
| Proposed resolution category | when known | See §5 |

Do not include secrets, personal data or private maintainer conversations.

## 5. Resolution categories

- **Resolved upstream engine issue.** The engine changed and the observation no
  longer occurs in a verified retest.
- **Corrected Open Scans integration.** The scanner was invoking, configuring or
  normalizing the engine incorrectly.
- **Corrected mapping.** The ACT or WCAG mapping was wrong or incomplete.
- **Corrected fixture expectation.** The reference expectation was wrong.
- **Changed reporting policy.** The observation changed because a documented
  reporting policy changed, not because detection improved.
- **Unresolved discrepancy.** Evidence is insufficient or conflicting.

An observation that disappears is not automatically "fixed". It may be a
false-positive resolution, a detection regression, a rule removal, a fixture
change or an execution failure. Use `scanner/false-positive-history.mjs` and the
history comparison to keep those categories separate.

## 5a. Conforming-control discrepancy packet

A packet prepared from `scanner/compare-reference.mjs` includes:

- control ID, title, component and target URL;
- the requirement (WCAG criterion and any declared ACT rule) and rationale;
- the reference review status and the exact reference revision
  (`referenceDigest` and `controlManifestDigest`);
- the original engine rule, outcome, severity, message, documentation URL and
  engine version;
- the resolved target, frame/shadow context and interaction state;
- the execution status, including unsupported, not executed, target not
  reached or interaction not completed;
- the mapping status (`verified`, `direct-wcag-verified`, `candidate`,
  `unverified` or `derived-silence`) and provenance;
- the comparison status (`suspected-false-positive`,
  `reference-review-required`, `mapping-review-required`,
  `requires-investigation`, and so on);
- reproduction steps and supporting evidence;
- the reviewed conclusion, if one exists.

A packet with `reference-review-required` or `mapping-review-required` is not
ready to send upstream. It first needs the reference or mapping question
resolved. A packet with no independent review says so.

## 6. Approval boundary

Open Scans prepares evidence for human approval. It does **not**:

- open, comment on or submit an upstream issue automatically;
- contact a maintainer automatically;
- assign a discrepancy to an engine maintainer;
- merge a pull request;
- launch a production scan or recurring workflow;
- claim that an engine is better or worse than another.

A maintainer reviews the packet, confirms the destination and decides whether to
submit. A prepared packet is not an accusation.

## 7. Collaboration principles

- Reproduce before reporting.
- Separate engine behaviour from scanner integration.
- Preserve the engine's original claim.
- Record mapping provenance and rule version.
- Use neutral language until the evidence supports a conclusion.
- Do not use public fixtures as a competitive ranking.
- Record the resolution and retest it.
- Prefer a minimal example over a large report.

See [Methodology](METHODOLOGY.md) and [Engine profiles](ENGINE-PROFILES.md).
