# Lessons learned: explicit scan scope, real fixtures and post-merge hygiene

**Date:** 2026-12-20
**Context:** issue #522 (explicit benchmark scan targets) and PR #523, plus the
post-merge wrap-up. These lessons come from observed parser behaviour and the
cleanup that followed, not from a general accessibility checklist.

## 1. A link in an issue is not automatically a scan target

Issues #494 and #497 each name one target and also include two links under
`References`. `parseScanIssue()` collected URLs from the whole body when no
`URLs` section was present, so both issues reported **3/3 pages** scanned. The
two extra pages were references, not scan scope.

When an issue opts into an explicit target scope, only the dedicated
`Target website` or `URLs` section is authoritative. Reference links stay in the
issue as documentation. Scope changes also change the comparison baseline:
treat the first run with corrected scope as a new baseline, not an improvement
or regression.

## 2. Exact means no discovery, even for one URL

Legacy mode deliberately crawls from a single URL. An explicit target list must
set both `needsCrawl: false` and `crawlBaseUrl: null`; clearing only the URL
list, or relying on URL count, would turn a one-page target into a crawl.

Test `requestedUrls`, `needsCrawl` and `crawlBaseUrl` together. One of them
alone does not describe what the scanner will do.

## 3. Make exact scope opt-in and strict

Keep legacy behaviour for issues without the declaration. When
`Scope: Explicit target page.` is present, read only the dedicated section and
reject missing, empty, invalid or conflicting lists instead of falling back.

Two exact sections must not be silently unioned or one picked arbitrarily:
conflicting `Target website` and `URLs` lists are an error. An invalid entry in
an otherwise valid list is also an error. A strict contract is easier to
reason about, and an error is safer than a scan of the wrong pages.

## 4. Absent and empty sections are different states

`extractSection()` returns `""` for both an absent heading and a present but
empty one. It was written for optional content, and its `\s*` matching can also
let an empty section run into the next heading. The strict scope path needs to
know the difference, so it uses a heading-presence check before treating the
section as empty.

Reuse a helper only within its contract. When failure semantics matter,
distinguish "not supplied" from "supplied but empty" explicitly.

## 5. Fixtures should preserve the real input and the failure

The #494 and #497 fixtures keep the complete issue bodies: the target heading,
the explicit scope declaration and the reference links. Before the fix the
parser returned three URLs for each; afterwards it returns exactly one.
Keeping the real inputs made the disagreement visible and reproducible without
a network request or a public scan.

Add the cases around the fixture too: a two-target exact list, an invalid or
empty exact list with a valid reference, conflicting sections, and the legacy
one-URL (crawl) and multi-URL (no crawl) inputs. Use the existing parser and
assert its actual flags rather than testing a new helper in isolation.

## 6. Freeze the parser decision in the manifest

A correct parser result is not enough if scheduling drops it. `planAndReserve()`
copies `requestedUrls`, `needsCrawl` and `crawlBaseUrl` into the manifest; the
test checks that a newly planned #494 manifest has the single target, discovery
off, and a scope derived from that target.

Also edit the issue after planning and confirm the frozen manifest does not
widen. The manifest is the queue: it needs the exact decision, not just the
input URL.

## 7. State what the tests do not verify

The targeted tests, `npm test` and `npm run lint` verify the parser, scheduler
and CI path. They do not prove what the next scheduled scan will do. No public
or scheduled scan was run for #522, so the next normal run must be checked for
its actual URLs and engine completion, and used as the new baseline.

Record that boundary in the PR and handoff instead of turning a test pass into a
claim about production scanning. Automated accessibility findings likewise are
not a WCAG conformance result.

## 8. Squash merges defeat `git branch -d`

GitHub squashed PR #523 into `df966c95` and deleted the remote branch. The
local branch still showed two commits ahead, and `git branch -d` refused it as
"not fully merged". That is expected when the commit is not an ancestor of
`main`, not evidence that work is missing.

To clean up safely, first check the PR state (`gh pr view`) and compare content
(`git diff --stat main <branch>` was empty), then delete with `git branch -D`.
Run `git fetch --prune` and fast-forward `main` first. The wrap-up script's
`ahead/behind` count is not an unfinished-work signal after a squash merge; see
lesson 15 in `LESSONS-LEARNED-2026-12-16.md`.

## 9. A handoff written before merge goes stale immediately

The handoff entry committed in PR #523 said "Not merged" and gave "review and
merge PR #523" as the next step. The PR merged shortly afterwards. The
post-merge wrap-up updates the entry with the merge commit, moves the recorded
current checkpoint to that commit, and replaces the next step with checking the
next scheduled run.

Write state that is true at the time, then update the status after merge rather
than leaving a stale checklist. Clean up the temporary downloads and PR body
files used during the work; committed fixtures are the durable copies.

## Preventive actions

- Declare explicit scope in the issue and test `requestedUrls`, `needsCrawl` and
  `crawlBaseUrl` together.
- Keep absent vs empty states distinct in section parsers.
- Reproduce parser bugs with complete issue bodies, then test their edge cases.
- Freeze parser decisions in the manifest and test that later edits do not
  widen the audit.
- After merge, update the handoff, compare content before `git branch -D`, and
  remove session temp files.
- Mark the first corrected-scope scan as a new baseline, not a trend.

## Evidence

- Issue #522; PR [#523](https://github.com/mgifford/open-scans/pull/523),
  squash-merged as `df966c95` on 2026-12-20.
- On `f3eccdab` the parser returned 3 URLs for each of #494 and #497; on latest
  main it returns 1 each, with `needsCrawl: false` and `crawlBaseUrl: null`.
- Pre-merge targeted tests: 146 pass, 0 fail. `npm test`: 1555 pass, 1 skip,
  0 fail. `npm run lint`: exit 0. PR CI `Lint and unit tests` and AccessLint
  passed.
- Post-merge docs run: `npm test` 1551 pass, 5 skip, 0 fail; four Playwright
  tests skipped because `chromium_headless_shell-1248` was not installed
  locally. `npm run lint`: exit 0.
- No public or scheduled scan was triggered for this change.
