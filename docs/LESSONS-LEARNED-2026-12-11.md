# Lessons learned: evidence reporting, reference controls and merge hygiene

**Date:** 2026-12-11
**Context:** PRs #488 (evidence model, false-positive transparency, ACT alignment),
#490 (live Pages verification handoff) and #491 (published conforming-control
integration). These lessons are specific to what the work exposed; they are not
a general accessibility checklist.

## 1. Verify the base before opening a stacked PR

The accessibility-evidence branch was prepared on top of a local
`feat/engine-retries` branch whose remote had already been squash-merged and
deleted. The first `gh pr create` attempt failed with “No commits between” even
though the local branch had a commit.

`git fetch --prune` showed the base was gone and `origin/main` already contained
the squash-equivalent tree. Rebasing `--onto origin/main` and force-pushing only
the new branch produced the correct one-commit PR.

Do not trust a local upstream ref. Fetch, prune, compare the base with
`origin/main`, and rebase before opening the PR.

## 2. A wrap-up PR is still an open PR

PR #490 was a docs-only handoff update left open “for human review” after the
code PR merged. The user then had to ask for cleanup. The handoff was accurate
in content but incomplete as a finished state.

Fold the post-merge handoff into the same change when possible. If a separate
docs PR is genuinely needed, merge it before declaring the work wrapped up, or
say explicitly that it remains open and why. “Clean tree” is not the same as
“no open workstream PRs”.

## 3. Static pages must work from `file://` too

The methodology page initially imported `estimateInvestigationCost` from
`scanner/evidence-model.mjs`. It worked on an HTTPS site but failed from
`file://` with a CORS module error, so the calculator silently did nothing.

The page now inlines the pure function generated from its tested source. The
lesson is not “avoid modules”; it is “validate the distribution path, not only
the server path”. A static page should not need a second request for its core
interaction to work.

## 4. Invalid HTML can defeat an otherwise correct component

The calculator result was a `<dl>` inside a `<p>`. Browsers closed the paragraph
before the definition list, so the visible static result was only the heading.
Source review did not show it; a browser check did.

Use browser DOM inspection for generated markup that contains block content
inside phrasing elements. Do not infer rendered structure from template text.

## 5. Unnecessary ARIA can create the barrier

The first chart implementation put `role="listitem"` on SVG `<g>` elements
without a `role="list"` parent. Axe correctly flagged eight
`aria-required-parent` violations. The chart already had a figure caption, an
accessible name, a description and an equivalent table; the list roles added
nothing.

Remove roles that do not carry needed semantics. For charts, a described image
plus a data table is often stronger than a fabricated list structure.

## 6. Re-labelling evidence is a data change, even when counts do not move

The committed ACT laboratory `latest*.json` had zero resolved targets but was
labelled `complete` by an earlier algorithm. The new rule labelled the same
evidence `insufficient-evidence` without changing a result or count.

That was the honest state, but it changed interpretation. It needed an explicit
note in the ACT README and handoff. Derived status is still data. Record why it
changed and what did not change.

## 7. “Unique occurrence” is not “unique remediation opportunity”

Engine observations, resolved targets, correlated issues and semantic
remediation groups answer different questions. A count labelled “unique reported
occurrences” was still engine-level after proven repeats, not cross-engine
equivalence.

Keep the unit of analysis in the label or adjacent note. Do not quietly promote
one count into another because the number looks useful.

## 8. A synthetic contract can be the right bridge to an unpublished one

When the conforming-control manifest did not exist, the consumer used the
current defect and ACT fixture manifests plus an explicitly internal
`open-scans-control-fixture/1` contract. It did not invent an upstream endpoint
or borrow a plausible schema name.

When the published `known-controls-published/1` manifest appeared, the adapter
could validate and consume it without changing the comparison model. The
synthetic contract remained a test fixture, clearly separated from published
data.

The lesson is to build the boundary, label the placeholder honestly, and keep
the upstream schema as the authority when it arrives.

## 9. A live-network test is a known flake, not a new regression

One full test run failed in `run-scan-output` while fetching an external page;
the same test passed in isolation. The final full run passed. The failure was in
the network dependency, not the new evidence code.

Record the flake and the isolated rerun. Do not call a red run green, and do not
rewrite a test to hide a real product failure.

## 10. Regenerate every committed generated surface

Changing report language, ACT status or control-matrix headings affected the
committed report fixture and generated pages. Regenerating and recording bytes,
DOM count, JavaScript bytes and generation time was part of the change, not a
cleanup afterthought.

Generated artifacts that are committed are part of the public contract. Treat
them like code: regenerate with the documented command, validate in a browser,
and record the measured result.

## 11. Clean branches after squash merges

Squash merge creates a new commit on `main` and leaves the original branch with
different commit hashes. A local branch can look “unmerged” by hash while its
content is fully merged. The remote branch is usually deleted; the local one is
not.

After merge: `git fetch --prune`, switch to `main`, fast-forward, confirm the
content is in `main`, then delete the local branch. Do not delete a branch with
unexplained unique work; check the diff first.

## 12. Review provenance is part of the evidence

A confirmed false positive needs a current review bound to the observation,
engine version, fixture revision and environment. An unreviewed control or an
unreviewed expectation can support “investigate”, not “confirmed”.

Keep “suspected”, “confirmed”, “not observed” and “none established” distinct.
The wording is the evidence model, not decoration.

## Preventive actions

- Fetch and prune before branching or opening a PR; rebase onto current `main`.
- Do not leave a wrap-up PR open after declaring completion.
- Test static pages from `file://` and HTTP, with JavaScript disabled and enabled.
- Validate generated markup in a browser, including block-inside-phrasing errors.
- Remove ARIA roles that do not add required semantics.
- Document any reinterpretation of committed derived data.
- State the unit of analysis next to every count.
- Use synthetic contracts only when clearly labelled and upstream-independent.
- Regenerate committed generated artifacts and record the measurements.
- Delete merged local branches and verify no workstream PR remains open.
