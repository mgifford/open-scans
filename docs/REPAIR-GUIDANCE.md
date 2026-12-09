# Repair guidance contract (vertical slice)

**Status:** implemented for the `dialog-name` and `form-control-name` remediation families; other families deliberately receive no guidance yet.

This document defines the deterministic contract between Open Scans evidence and
canonical repair knowledge. It is not a second repair catalogue. The canonical
repair patterns remain in
[ACCESSIBILITY.md](https://github.com/mgifford/ACCESSIBILITY.md/tree/main/examples/repair-catalogue).

## Boundary

| Responsibility | Owner |
| :--- | :--- |
| Canonical repair patterns, hierarchy, applicability semantics, verification text | ACCESSIBILITY.md repair catalogue |
| WCAG criteria, ACT/engine rule relationships, ARRM roles, FPC data | WCAG Spine snapshot used by Open Scans |
| Native observations, remediation grouping, technology evidence and report/export integration | Open Scans |
| Executable investigation and implementation workflows | accessibility-skills |

Open Scans does not invent pattern ids, barrier ids or verification procedures.
Where the upstream catalogue has no option for a detected technology, it returns
technology-independent options and records the missing context.

## Vendored knowledge

`scanner/data/repair-guidance/catalogue.json` is a checked-in subset containing
the upstream `dialogs` pattern. It is versioned independently from the report
and from the WCAG Spine.

| Field | Value |
| :--- | :--- |
| Upstream repository | `https://github.com/mgifford/ACCESSIBILITY.md` |
| Upstream commit | `f2371e5d2d2084dc9c737a59938aa65dd039debb` |
| Upstream path | `examples/repair-catalogue/generated/repair-patterns/catalogue.json` |
| Catalogue version | `1.0` |
| Licence | MIT |
| Local patterns | `dialogs` (barrier `dialog-unnamed`), `forms` (barrier `form-no-label`) |
| Snapshot schema | `open-scans-repair-snapshot/1` |
| Snapshot SHA-256 | recorded in `PROVENANCE.json` |
| Licence text | `scanner/data/repair-guidance/LICENSE` |

`scanner/data/repair-guidance/PROVENANCE.json` records the commit, source path,
licence, byte count and SHA-256 of the local snapshot. Run
`npm run validate:repair-guidance` to check the snapshot structure and verify
that every referenced WCAG criterion exists in the local WCAG Spine. This is a
development check; it is not part of scan execution.

## Resolver

`scanner/repair-guidance.mjs` exports:

```javascript
resolveRepairGuidance({
  remediationGroup,
  observationReferences,
  technologyContext,
  knowledgeCatalogue
});
```

`scanner/repair-retrieval.mjs` is a vendored copy of the upstream
`examples/repair-catalogue/lib/retrieve.mjs` (commit above, MIT). Reusing it
preserves the upstream repair hierarchy and applicability semantics:

1. native platform;
2. existing project component;
3. framework or platform API;
4. upstream fix;
5. established upstream pattern;
6. new implementation.

The resolver never calls an LLM, the network, a browser or a new scan step.

### Family mapping

| Open Scans family | Upstream pattern | Upstream barrier |
| :--- | :--- | :--- |
| `dialog-name` | `dialogs` | `dialog-unnamed` |
| `form-control-name` | `forms` | `form-no-label` |

Unsupported families return `null`, not generic-looking guidance.

## Current state and gap analysis

| Repository | Existing capability | Gap relevant to this slice |
| :--- | :--- | :--- |
| **Open Scans** | Native observations, correlation, semantic remediation groups, priority model, backlog filters, Markdown/JSON exports, assessment workspace, WCAG Spine snapshot, pattern inventory | No deterministic repair resolver, no technology-context record, no canonical repair references or verification plan in exports, no executed targeted verification |
| **ACCESSIBILITY.md** | Ten-pattern repair catalogue with schemas, provenance, deterministic retrieval, fixtures, applicability semantics and verification text (commit `f2371e5d`) | Generated catalogue metadata does not carry its source commit/hash; no compact single-barrier response profile; no SharePoint-specific dialog option |
| **accessibility-skills** | Agent-executable workflow skills and evals for planning, critique, testing and repair | No adapter that consumes Open Scans group evidence or repair-guidance records; no shared evaluation of the combined loop |
| **WCAG Spine** | Criteria, ACT/engine rules, ARRM responsibilities, FPC data and manual step references | No repair-pattern or verification-procedure relationships; repair knowledge cannot be joined without an Open Scans-side mapping |
| **Record a Goose Sighting** | Controlled fixtures and known barriers | Not yet used as the shared repair-guidance verification fixture |

These slices close the Open Scans gap for two families only. They do not claim
to close the upstream gaps above.

**Implementation position:** Phase 1–4 and browser validation are implemented;
the dialog repair-guidance slice is the first Phase 5-adjacent integration. The
next sequence is:

1. review the dialog and form-label slices with a developer and record whether
   the guidance changes the investigation;
2. propose WCAG Spine repair/verification relationships and ACCESSIBILITY.md
   snapshot metadata upstream;
3. connect targeted verification to the existing assessment workspace and
   record evidence without claiming execution;
4. only then expand to links, images, contrast, focus, keyboard, status
   messages, target size and shared components.

## Contract

`open-scans-repair-guidance/1`:

```json
{
  "schemaVersion": "open-scans-repair-guidance/1",
  "policyVersion": "1.0.0",
  "status": "matched",
  "groupId": "remediation-dialog-name",
  "familyKey": "dialog-name",
  "canonicalReference": {
    "patternId": "dialogs",
    "barrierId": "dialog-unnamed",
    "source": "ACCESSIBILITY.md",
    "sourceCommit": "f2371e5d2d2084dc9c737a59938aa65dd039debb",
    "catalogueVersion": "1.0",
    "licence": "MIT"
  },
  "canonicalRequirements": {
    "wcag": [{ "id": "4.1.2", "relationship": "primary" }],
    "techniques": [],
    "note": "Canonical pattern requirements are repair context. They do not change the native rule mapping or establish conformance."
  },
  "technologyContext": {
    "technology": "SharePoint",
    "identityStatus": "detected",
    "version": null,
    "versionStatus": "unknown",
    "componentOwnership": "unknown",
    "componentOwnershipStatus": "unknown",
    "evidenceReferences": []
  },
  "repairReferences": [],
  "verificationPlan": {
    "status": "planned",
    "executed": false,
    "automated": [],
    "behavioral": [],
    "assistiveTechnology": [],
    "manual": [],
    "evidence": [],
    "localAssessment": { "anchor": "#manual-assessment" }
  },
  "missingContext": [],
  "limitations": []
}
```

### Statuses and semantics

- `matched`: an upstream pattern and barrier were resolved. It does **not**
  mean the repair was applied or verified.
- `unresolved`: the snapshot was invalid, no pattern matched, or every option
  was incompatible. No repair recommendation is asserted.
- `canonicalRequirements` carries the upstream pattern's WCAG/technique
  relationships. It is repair context; it does not replace the native rule
  mapping or make the remediation group's provisional priority/conformance
  statement stronger.
- `repairReferences[].applicability` is an Open Scans selection status:
  `confirmed`, `potential`, `conditional` or `unknown`.
  It is separate from `upstreamApplicability` and `upstreamCompatibility`.
- `verificationPlan.status` is `planned`; `executed` is `false`. Automated
  checks listed there are candidate checks, not results. Open Scans does not run
  them during report generation. `localAssessment` links to the existing manual
  assessment workspace; no outcome is prefilled.
- `missingContext` names the evidence that would improve selection, such as
  `component-source` or `framework-version`.
- `limitations` preserves upstream caveats and Open Scans evidence limits.

### Selection policy

The upstream rank is the primary order. Two Open Scans conditions adjust the
reported applicability without changing upstream records:

- if a technology is detected but component ownership is unknown, an
  `existing-project-component` option is `potential` and surfaced first for
  investigation;
- if the rendered page already contains an implementation, a `native-platform`
  option is `conditional` because replacing it requires implementation review
  and regression testing.
- framework/platform-specific options whose applicability is `unknown` are not
  listed when stronger confirmed/potential/conditional options exist; if they
  are the only options they remain visible with their uncertainty.

The report shows the reasons, not just a ranked list.

## Technology context

`scanner/technology-context.mjs` reads rendered HTML that the scan already
captured. It does not fetch the page or inspect a repository.

| Status | Meaning |
| :--- | :--- |
| `observed` | Directly present in captured evidence |
| `detected` | Inferred from a recognisable indicator |
| `declared` | Supplied by a user or project (not implemented in this slice) |
| `source-verified` | Confirmed in source/dependency evidence (not implemented) |
| `unknown` | Insufficient evidence |

Identity and version are separate. A detected SharePoint page with no version
metadata yields `identityStatus: "detected"`, `versionStatus: "unknown"` and
`componentOwnership: "unknown"`. Detecting SharePoint does not establish that a
particular template, module or component owns the dialog.

## Report and export integration

- The remediation group is enriched only when the resolver returns guidance.
- The report adds one concise “Repair guidance and verification” disclosure to
  that group, without adding a new top-level section or a second backlog.
- The Markdown issue includes a “Repair guidance” section and labels the
  verification plan as planned, not executed.
- The JSON backlog includes the `repairGuidance` object as an optional field.
  `open-scans-remediation-backlog/1` remains valid; no migration is needed.
- Native observations, prioritized group data, anchors and existing export
  fields are unchanged.

## Resource budget

For the issue #461 fixture, the slices:

- make **0 LLM calls** and **0 additional network requests**;
- launch **0 additional browsers** and navigate **0 additional pages**;
- read an **85 KB** local snapshot once per report generation;
- add one resolver pass over existing remediation groups;
- add guidance to two groups only.

Measured effects on the issue #461 dialog and form groups:

| Measure | Value |
| :--- | ---: |
| Report HTML growth (both families, after IA) | +56,140 bytes |
| Report gzip growth (both families, after IA) | +19,989 bytes |
| Dialog Markdown growth | +6,422 bytes (≈1,606 tokens at chars/4) |
| Form Markdown growth | +5,260 bytes (≈1,315 tokens at chars/4) |
| Dialog JSON guidance | 10,224 bytes (≈2,556 tokens at chars/4) |
| Form JSON guidance | 8,952 bytes (≈2,238 tokens at chars/4) |
| Model calls | 0 |
| Additional network requests | 0 |
| Additional browser launches/navigations | 0 |
| Snapshot read | 85,417 bytes, once per report generation |

Token figures are character/4 estimates, not tokenizer measurements. Report
and generation measurements are in
[REPORT-INFORMATION-ARCHITECTURE.md](./REPORT-INFORMATION-ARCHITECTURE.md).

## Upstream gaps and proposed changes

These are proposals, not existing capabilities:

1. **ACCESSIBILITY.md catalogue metadata:** add the source commit and a content
   hash directly to the generated catalogue/index so consumers do not have to
   record provenance externally.
2. **WCAG Spine:** add optional repair-pattern and verification-procedure
   relationships. The local Spine currently relates criteria to ACT rules,
   engine rules, ARRM tasks and FPC data, but not to repair patterns.
3. **ACCESSIBILITY.md retrieval:** expose a compact single-barrier response
   profile that includes the pattern, barrier, selected options and verification
   without the full catalogue record. Open Scans currently projects the upstream
   record itself.
4. **Technology context:** the upstream catalogue has no SharePoint-specific
   dialog option. For detected SharePoint pages, Open Scans therefore reports
   `existing-project-dialog` and the native/APG options, and records component
   ownership as unknown rather than inventing a SharePoint adapter.

## Limits

- Two families only (dialogs and form controls); no link, image or contrast
  guidance yet.
- No repository inspection or component ownership verification.
- No source-verified technology version in this slice.
- No executed targeted verification.
- Upstream guidance is MIT-licensed but experimental and not a verified fix for
  a specific implementation. ACCESSIBILITY.md itself warns that its content has
  not been fully validated in real-world conditions.
- The report itself still needs human screen-reader and cross-browser review.
