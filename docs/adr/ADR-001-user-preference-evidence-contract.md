# ADR-001: User-preference evidence is a separate research contract

- **Status:** Accepted — P0 merged in [#567](https://github.com/mgifford/open-scans/pull/567). The narrow P1a passive collector is described in [USER-PREFERENCE-PASSIVE.md](../USER-PREFERENCE-PASSIVE.md).
- **Date:** 2026-12-26
- **Deciders:** Open Scans maintainers
- **Related:** [#554](https://github.com/mgifford/open-scans/issues/554), [#556](https://github.com/mgifford/open-scans/issues/556), [#558](https://github.com/mgifford/open-scans/issues/558), [#559](https://github.com/mgifford/open-scans/issues/559), [contract guide](../USER-PREFERENCE-EVIDENCE.md), [registry](../../scanner/data/user-preferences.json), [evidence schema](../../scanner/schemas/user-preference-evidence.schema.json)

## Context

The scanner already records five boolean heuristics in
`axe.mediaQuerySupport`, plus `axe.darkModeScanned` and summary counts. Those
fields do not establish that a page respects a preference. They inspect only
top-level CSSOM rules, silently treat some read failures as false, and use a
body-background change as a dark-mode fallback. Existing consumers depend on
the fields, so rewriting their meaning would break historical reports and
current scan inputs.

EN 301 549 v4.1.1 clause 9.7 is also narrower than a preference checklist. It
addresses blocking user-agent modes and explicit overrides of documented
platform accessibility features, with an essentiality exception. A missing
media query is not a failure and a present query is not a pass. Language,
locale, units, reduced data and site personalization are useful research
dimensions, but they are not automatically per-feature clause 9.7
requirements.

There are two additional constraints:

- The pinned prototype archive has no licence file and its README does not
  assert a licence for external distribution. It cannot be copied into this
  AGPL repository until a maintainer records permission or a licence.
- Downstream issues in EU Plus Government Scans and VITAL Core expect a shared
  detector and contract. No package boundary, release, consumer interface or
  owner has been agreed. This PR must not imply one already exists.

## Decision

1. **Use one versioned registry for research identifiers.** The registry in
   `scanner/data/user-preferences.json` covers the 20 P0 preference rows and carries
   descriptions, probe/source types, platform limitations, positive/negative
   controls and related WCAG/WSG guidance. EN 301 549 clause 9.7 is recorded
   once as clause-wide context, not as a per-preference requirement. Empty
   `standards` arrays mean no standards relationship is claimed.

2. **Keep evidence separate from findings and decisions.** A
   `user-preference-evidence/1` document contains page-level observations,
   scoped inspections, coverage outcomes, limitations and provenance. It has no
   compliance score, pass/fail verdict, severity or human decision. An
   `override-candidate` or `blocker-candidate` is a review prompt. A completed
   `not-observed` inspection means only that the signal was not found in that
   scope.

3. **Use explicit and separate vocabularies.** Signal kind, confidence,
   mechanism, inspection outcome, probe type and category are controlled in the
   registry. `observed` and `not-observed` both describe completed scoped
   inspections; `partial`, `not-run`, `unsupported`, `error` and
   `not-applicable` require a reason. A native browser accommodation can be
   valid evidence with no author implementation signal.

4. **Keep observation identity out of existing finding fingerprints.** The
   new `user-preference-observation-identity/1` key is a sha-256 content key
   over the preference, signal kind, confidence, mechanism, value and safe
   source location. It is not an `a11y/pattern/v1` or `a11y/occurrence/v1`
   fingerprint and must never be inserted into their inputs. Browser, viewport
   and preference-profile context stay separate from the content key.

5. **Do not change scanner or report behaviour in P0.** No field is added to
   `report.json` yet. Existing media-query fields, dark-mode behaviour,
   schedule, engine execution and fingerprints stay unchanged. A later P1
   collector must first produce the standalone contract; P3 decides how a
   minimal additive report summary is represented. Old reports with no field
   mean unavailable, never zero.

6. **Treat the contract as repository-local until ownership is agreed.** The
   pure module and schemas are importable within this repository, but this PR
   does not publish an npm package or promise a cross-repository API. The
   licence, versioning/publication mechanism, Python consumption and release
   ownership must be agreed before any downstream repository depends on it.

7. **Do not copy the prototype archive.** This PR uses the issues, standards
   and current repository code as its sources. The archive digest is checked
   and recorded in the registry provenance. Ideas are not code reuse; a later
   implementation needs a documented licence or a clean-room approach.

8. **Adopt a zero-default-work budget for P0 and a measurement gate for P1.**
   No added browser launch, navigation, asset fetch, external request, model
   call or scheduled job is approved. P1 must rerun the committed baseline
   recipe on the same fixture and show the incremental collection cost.
   Proposed review thresholds are at most 1% extra `report.json` bytes for an
   opt-in additive summary, no more than 5% additional wall time for a
   same-sized scan on the recorded environment, and no change to the default
   schedule. These are proposals, not a verified budget; exceeding them needs
   explicit review and a smaller design. Full source detail belongs in an
   opt-in sidecar rather than the compact report.

## Options considered

- **Merge the prototype as scanner code.** Rejected: no recorded licence,
  incompatible Node baseline and architecture, and it would make untested
  detectors the starting contract.
- **Add more booleans to `report.json`.** Rejected: preserves the ambiguity
  between a declaration, native behaviour, an override candidate and failure;
  also risks changing existing counts and fingerprints.
- **Create a second verdict-oriented schema.** Rejected: would duplicate the
  evidence model and invite a preference score or conformance claim.
- **Define an upstream package now.** Rejected for P0: repository ownership,
  release mechanics and the downstream Python/Node adapters need review. The
  module is kept pure so a package can be extracted after that decision.

## Consequences

### Positive

- The contract can be reviewed and tested without a browser or a new
  dependency.
- Related language, locale, reduced-data and personalization research remains
  separate from the EN 301 549 core without being discarded.
- Existing reports, inputs and fingerprints remain compatible.
- Stable IDs and explicit coverage states give later phases a common basis.
- The licence and cross-repository ownership questions are visible blockers,
  not implicit assumptions.

### Costs and limits

- This PR does not collect real evidence or improve report wording. A fixture
  and a contract can validate only the contract, not a detector.
- A 20-row registry is deliberately provisional. Changing an ID, meaning or
  allowed relationship requires a registry version review.
- The timing baseline is JSON parse time for one stored compact report, not a
  full scan cost. It cannot prove a scanner-runtime percentage budget.
- Human review remains necessary for a documented platform feature, a blocked
  mode and essentiality. The schema records an evidence gap; it cannot fill it.

## Follow-up decisions

1. Maintainers record the prototype archive licence or confirm clean-room
   implementation.
2. Decide package/release ownership and an immutable consumer artifact before
   EU Plus or VITAL Core pin it.
3. P1a implements only a reviewed passive slice and reruns the baseline recipe;
   it may not silently widen collection or change existing fields. Its opt-in
   artifacts and exact scope are documented in
   [USER-PREFERENCE-PASSIVE.md](../USER-PREFERENCE-PASSIVE.md).
4. P3 adds reporting only from shared structured evidence, preserving legacy
   fields and treating absent legacy coverage as unknown.
5. Independent review is a gate before opt-in profile execution, not the final
   phase after execution. No #560 browser runner is approved by this ADR.
