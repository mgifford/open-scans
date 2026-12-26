# Lessons learned: evidence exports, independent evaluation and a clean finish

**Date:** 2026-12-26
**Context:** the optional EARL 1.0 JSON-LD export (#526, PR #529), the technology
evidence artifact (#527, PR #530), and the separate evaluation round (#533,
PRs #534, #537, #538 and #543). These reflections come from observed runs,
tests and review documents, not from a general accessibility checklist. They
are not a WCAG conformance claim.

## 1. An exchange format is only useful if it carries uncertainty

The EARL graph has one assertion per explicit engine result for one native rule
on one subject. It must not turn the absence of a finding into a pass, or a
count into named results. In the live two-page scan, 499 observations became
3,199 assertions: 499 failed, 2,426 passed, 97 cantTell, 177 inapplicable and
0 untested. The 2,700 explicit outcome records were counted separately.

Some engines only provide aggregate counts. AccessLint's 133 passed results
stayed `aggregateOnly` and created no pass assertions; Equal Access had unnamed
counts that made the export `partial`. Historical reports, and checkpoint-reused
results, lack the in-memory explicit-outcome detail and are reported as
`partial`/not-collected. "complete" in the coverage manifest means the captured
inputs reconciled — not that a site conforms.

A rule that was not explicitly reported deserves no assertion. The fixture and
exporter support `untested`, but no current adapter emits it, so no records were
invented for unobserved rules. The manifest reconciles native aggregate counts
as exported assertions + cap omissions + aggregateOnly.

## 2. Independent evaluation needs a separate code path

The evaluator does not import `scanner/earl-export.mjs`. It expands the graph
with `jsonld` and a loader that throws on every fetch, then reconciles assertion
source ids, counts, caps, ACT status and report parity against
`report.json`/`observations.json`.

That independence found a real defect. `engineOrderFor` had unioned every key
in `engineVersions` into the requested engine list, so a scan that requested
only axe + equalaccess was marked partial for engines that never ran. The
first evaluation failed three checks on issue-521; after removing that source
and adding a regression test it passed 21/21. Follow-up evaluation also showed
Equal Access review rows must be `earl:cantTell`, not `earl:failed`, and that
unnamed native results make an engine `partial`. A test suite that shares the
exporter's assumptions would not have seen these defects.

## 3. An evaluation is not finished by a passing checklist

The live follow-up recorded 20/20 applicable EARL checks, 55/55 technology
checks and 0 remote loader calls for a 3,199-assertion graph, yet issue #533 is
still open. The blind Record a Goose Sighting comparison and a default-size
decision remain; the export stays opt-in. The observation includes 264 resolved,
3 ambiguous, 2 unresolved and 230 unverified targets, and ACT mappings include
129 unmapped test nodes. The pass result is scoped to what was tested.

#526 closed when the implementation merged. The separate evaluation issue kept
the unfinished gates visible; "PR merged" was not the same as "ready by
default".

## 4. Check the control path, not only the new output

The 2026-12-26 live scan used two Accessible University pages with both opt-ins
on. A separate export-off scan of the same pages wrote no `earl-*` or technology
file. After removing scan-time, title, report-id and elapsed-time fields,
`report.json` gained only the additive `earlExport` and `technologyEvidence`
keys; counts, metrics and finding IDs matched, and `report.html` had the same
922 element IDs. The independent evaluator also confirmed source report and
observations hashes unchanged, and repeated exports were byte-identical.

Output size is part of the contract: the stored issue-473 EARL file is 7.9 MB
and the default-cap issue-436 technology file is 50.7 MB (pretty-printed).
Capping is a real trade-off, not just a safety valve. Keep the export opt-in
until size and default behaviour are decided.

## 5. "Additive" features still conflict in a shared repository

#527 landed while #529 was under review. Merging main into the EARL branch
produced conflicts in 14 files, spanning workflows, docs, the package lint
command, the scan-request schema, parser, scan runner, report and tests. The
resolution consciously kept both opt-ins (flags, environment variables, issue
keywords), both report links and both optional artifact copies. After the
merge, the combined targeted run was 310 pass / 0 fail and the full suite was
1609 tests: 1604 pass, 5 skip, 0 fail.

A clean merge has to be verified as a feature, not only by resolving markers.
Run the existing feature's tests alongside the new one's after any merged
conflict, and run `node --check` before trusting hand-edited import blocks.

## 6. The wrap-up trigger can arrive while another session is writing

The scheduled wrap-up found uncommitted EARL work while another process was
still editing and running the test suite; files changed between reads and the
checkout switched branches during later inspections. Wait for write/test
activity to settle, re-read `git status`, branch, HEAD and the PR before any
commit. Do not reset, stash or stage another session's in-flight changes.
Convert a PR to draft deliberately and say why; the brief draft toggle confused
more than it helped until it was explained.

## 7. A squash merge still defeats `git branch -d`

After #529, #531, #534 and #543 merged, the local branches still appeared
ahead and `git branch -d` refused them. `git branch --merged origin/main`
listed only main. That is expected: squash commits are not ancestors. Verify
`gh pr view <n> --json state,mergeCommit` (and compare content where possible)
before `git branch -D`; never infer unfinished work from the simple ahead
count. On 2026-12-26 the remaining stale local branches were removed and the
only remote branch left was `main`.

## 8. The handoff header is part of the merge

By the morning of 2026-12-26, #534–#543 had landed but the top of
`docs/AI-SESSION-HANDOFF.md` still said "Last updated: 2026-12-25", named
`4df1a07b` as the current checkpoint and listed #534 as an active PR. The new
entries were accurate; the front door was not. This cleanup moves the
checkpoint to `5ee22025`, lists #533 as the open evaluation issue, and adds
this lessons file to the handoff and the lessons index. Update the top block
when a merge lands; an append-only chronology is not a current state.

## Preventive actions

- Keep aggregate-only counts distinct from explicit results and never create
  named pass assertions from them.
- Exercise an independent evaluator with a restricted engine subset and no
  network loader; do not reuse exporter helpers.
- Run an export-off control and compare stable fields; report additive keys
  separately, and measure artifact size.
- After merging concurrent features, rerun lint, the combined targeted tests and
  the full suite; resolving conflicts is not verification.
- At a wrap-up, re-read the shared worktree state immediately before committing
  and leave another session's in-flight work alone.
- Verify a PR merged before deleting a branch, then use `git branch -D` for
  squashed branches after checking content.
- Update the handoff header (date, current checkpoint, open evaluation issue) in
  the same post-merge docs change that records the merge.
- Keep the export opt-in until the remaining evaluation gates are closed; a
  passing checklist is not a default-enablement decision.
