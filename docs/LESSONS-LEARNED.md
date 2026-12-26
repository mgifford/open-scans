# Lessons learned: report profiles and workflow contracts

**Date:** 2026-12-01
**Context:** compact report profile (#455), followed by workflow repair (#458) after scans
#456 and #457 failed after successfully scanning.

## 1. An output profile is an interface

Changing which artifacts a scan writes is not a private storage change. Every consumer is
part of the contract:

- workflows that copy `.scan-output/*`;
- report comments that build Pages and GitHub links;
- queue workflows that copy artifacts and build issue comments;
- downstream adapters that read `accessibility-context.json`;
- archive and publishing steps.

The compact profile omitted `accessibility-context.json/csv`, but all three scan workflows
still copied them unconditionally. The scans succeeded and then failed in the persistence
step. The lesson is to grep every consumer when an artifact becomes optional, not just the
generator.

## 2. Optional must be optional everywhere

A file being absent is a valid state, not an error. Consumers should use `if [ -f … ]`,
`existsSync`, and conditional links. The same applies to the new
`dom-snapshots.json.gz` sidecar: it must be copied when present, not assumed.

The workflow fix now:

- copies context files only when present;
- copies the DOM sidecar when present;
- only adds context links when the file exists;
- leaves full-evidence scans unchanged.

## 3. Test the publication path, not only artifact generation

Unit tests, the compact end-to-end scan and CI all passed while the workflows were broken.
They tested that the scanner wrote the right artifacts; they did not test that the
workflow could publish them.

A useful follow-up is a small workflow-contract check or a smoke test that runs the
persistence step against a compact artifact directory. Until then, a profile change needs
a manual review of every workflow that copies `.scan-output`.

## 4. Optimise measured bytes, not assumed bytes

The intuition was that storing passed tests dominated the report. Measurement showed:

- `passedRules` arrays were about **24 KB** across 100 pages;
- there were **no per-element pass records**;
- the real costs were the full rendered DOM, context projections and duplicated JSON.

The compact profile removed or compressed those, saving **25.9%**, while keeping failed
evidence, observations, locators, coverage and passed-rule counts.

## 5. Keep the static report as the accessibility floor

`report.html` is generated before compaction from the full summary. It remains
self-contained, works without JavaScript, and can be saved standalone. A JS-only viewer
would have been a critical regression. JavaScript can enhance large tables later, but it
must not become the only way to read the findings.

## 6. Make large evidence opt-in

Full evidence is a different use case: reprocessing, raw DOM inspection, downstream joins.
It should be requested explicitly, not paid for by every scan. The issue checkbox, title
keyword, CLI flag and environment variable now provide that opt-in. Full scanner logs
remain in the Actions run; a durable log archive is still future work.

## 7. Archiving is not the same as shrinking Git history

Reports occupy gigabytes in the working tree, but Git already compresses history. Deleting
old directories from `main` reduces checkout and Pages size, not the clone. Old reports need
a release/archive store, and a history rewrite is a separate, destructive decision.

## 8. Long scans amplify late failures

Both failed scans had already spent 31 minutes and 1 hour 48 minutes scanning before the
copy step failed. The later the persistence contract breaks, the more expensive the rerun.
Validate artifact contracts before starting long scans, and prefer a quick smoke scan for
profile or workflow changes.

## Preventive actions

- Treat new or removed artifacts as a cross-cutting interface change.
- Audit `.github/workflows/*` for every artifact name added or removed.
- Keep optional files optional in copy steps and comment links.
- Add a workflow-contract smoke test when the publishing path changes.
- Run a small scan before a 100-page scan after a profile change.
- Keep full evidence and logs explicit and archived, not default.


## Related lessons

- [Preferences and public-health attribution (2026-12-09)](LESSONS-LEARNED-2026-12-09.md)
- [Evidence reporting, reference controls and merge hygiene (2026-12-11)](LESSONS-LEARNED-2026-12-11.md)
- [Consolidated reporting, scheduler operations and merge hygiene (2026-12-16)](LESSONS-LEARNED-2026-12-16.md)
- [Explicit scan scope, real fixtures and post-merge hygiene (2026-12-20)](LESSONS-LEARNED-2026-12-20.md)
- [Evidence exports, independent evaluation and a clean finish (2026-12-26)](LESSONS-LEARNED-2026-12-26.md)
