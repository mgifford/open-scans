# Lessons learned: consolidated reporting, scheduler operations and merge hygiene

**Date:** 2026-12-16
**Context:** reporting consolidation PRs #507–#515, comment-step fix #517,
Pages deployment fixes #518–#519, and the #401 audit rerun. These lessons come
from observed failures and fixes, not from a general accessibility checklist.

## 1. Historical comparison needs a real baseline

The report's `changeTracking` started from an empty fingerprint store on every
run, so every finding was reported as new — including 1,734 “new” findings on
two assessments with identical aggregate counts.

Seed the fingerprint store from the previous report (`--previous-report=`) and
compare finding fingerprints, not totals. A finding no longer detected is not a
verified fix.

## 2. Aggregate counts are not evidence of stability

Two scans can have identical remediation-opportunity and occurrence totals while
containing different individual findings. The comparison model must distinguish
persistent, newly detected and no-longer-detected findings.

## 3. Engine identity is not one string

`equalaccess` in an issue title did not match the `equalAccess` result key, so
#473 appeared to have run only axe while containing 916 Equal Access findings.
Normalize engine names at the boundary and keep the canonical registry.

Package `exports` maps can also block `require('<pkg>/package.json')`. Read
installed package versions through a fallback to the installed package file;
do not guess versions from a dependency range.

## 4. Compare compatible subsets, not everything or nothing

An ALFA upgrade should exclude ALFA from comparison, not discard unchanged axe
evidence. Browser, viewport or colour-scheme changes do affect every engine, so
they make the whole comparison unavailable. Mixed engine versions across
checkpoint recovery must be retained (`engineVersionsObserved`) and excluded
rather than presented as one build.

## 5. GitHub cron is not an exact scheduler

Scheduled dispatcher runs were delivered hours late, and long scans caused
slots to be missed. The design must plan by occurrence/deadline, not by run
time. Issue-edit triggers and in-run retries reduce the dependency on a timely
cron; do not promise hourly execution solely from a cron entry.

## 6. `GITHUB_TOKEN` pushes do not trigger push-based workflows

Report commits created by a workflow did not start the push-triggered Pages
deployment, leaving published report URLs at 404. The report-publishing
workflows now explicitly dispatch the deployment workflow (#519). A workflow
that relies on a token-pushed commit must dispatch the downstream workflow or
use an event that is allowed to chain.

## 7. Dynamic Pages workflows are not reliable `workflow_run` sources

A `workflow_run` trigger on the built-in `pages build and deployment` workflow
did not fire. Chain on the project's own deployment workflow instead (#518),
and verify the chain with an actual event rather than assuming it.

## 8. Checkpoint commits must not become site deployments

Committing a segment every 60 seconds triggered a Pages build (and push tests)
each time; 84 cancelled Pages builds appeared around one scan. Checkpoint/state
commits use the skip-CI marker and Pages now builds only from the Actions
workflow. This stops the storm but does not remove segment history; long-term
checkpoint storage still needs a dedicated state branch or compaction.

## 9. Workflow-embedded JavaScript needs a syntax regression test

A dynamic import in the audit comment step introduced a second
`const path`, producing `Identifier 'path' has already been declared`. Scans,
reports and state commits succeeded while the comment update failed.

Keep workflow scripts small, avoid shadowing module names, and add a structural
test for the script/variable contract. Check the failed step separately from the
scan result: a green scan does not mean the reporting step worked.

## 10. Comment lifecycle needs identity and cleanup

Use a stable marker per audit, update in place, and reduce duplicate markers to
one primary comment. Do not rewrite historical comments or reports. Retries
must update the same assessment comment rather than creating a second one.

## 11. Licensing claims need the right evidence

The AccessLint GitHub repository lacked a LICENSE file while its npm tarballs
already contained the MIT LICENSE; the maintainer later confirmed MIT. Do not
retire a dependency from repository metadata alone. Record the actual licence
evidence and the confirmation date, and keep the dependency while the
maintainer confirms the grant.

## 12. Branch and tool state drift quickly

Squash merges mean a merged PR's branch is not an ancestor of `main`, so
`git branch --merged` is not sufficient cleanup evidence. Check PR state.
Check the current branch before editing; uncommitted edits can otherwise move
to `main` or the wrong feature branch. Delete merged local branches; do not
commit generated `results/` artifacts.

## 13. Test artefacts can be generated during the run

Deleting generated test fixtures while the full suite is still running can make
a later test hang. Let the suite finish, then remove only untracked generated
files. Do not confuse a clean test run with a clean working tree.

## 14. A failed scan is not the only failure mode

A workflow can fail after successful scan/publication because of the comment,
deploy, or handoff step. Read job steps and logs, not just the run conclusion,
and check whether report links actually return 200.

## 15. Squash merges make ahead/behind a misleading wrap-up signal

`npm run wrap-up` compares `origin/main...HEAD` with `git rev-list`, so a branch
whose PR was **squash-merged** can still report commits “ahead” of or “behind”
`main`. A clean no-op checkpoint can then look like unfinished work.

Check PR merge state (`gh pr view` / `gh pr list --head <branch>`) before
treating ahead/behind as unfinished work. The wrap-up script should report the
branch's PR state (open/merged) alongside the commit counts and say when the
counts are not an unfinished-work signal.

## Evidence

- Merged reporting/operational PRs: #507–#515, #517–#519.
- Live #401 audit: 50/50 URL evaluations, real engine versions, one in-place
  comment, honest “Not comparable” status where configuration changed.
- `npm test` on `main` 2026-12-16: **1542 pass, 1 skip, 0 fail**.
- Chromium validation of the #401 report with the canonical summary: no axe
  violations in light/dark, 320px reflow, no-JS, print and forced-colours
  checks passed; `color-contrast` was incomplete, not a pass.
