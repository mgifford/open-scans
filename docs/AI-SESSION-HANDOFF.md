# AI session handoff and learnings

**Last updated:** 2027-01-01
**Current checkpoint:** `16a04876` on `main` — P1n preference-associated storage tokens
(#556, PR [#590](https://github.com/mgifford/open-scans/pull/590), merged).
**Previous checkpoint:** `89ec0ffb` on `main` — P1m theme-attribute source tokens
(#556, PR [#586](https://github.com/mgifford/open-scans/pull/586), merged).
**Previous checkpoint:** `24d388a0` on `main` — P1l preference API and listener tokens
(#556, PR [#585](https://github.com/mgifford/open-scans/pull/585), merged).
**Previous checkpoint:** `55442c4a` on `main` — P1k inline JavaScript source tokens
(#556, PR [#584](https://github.com/mgifford/open-scans/pull/584), merged).
**Previous checkpoint:** `08cd388f` on `main` — P1j delivered-script source capture
(#556, PR [#583](https://github.com/mgifford/open-scans/pull/583), merged).
**Previous checkpoint:** `41e5bf7c` on `main` — P1i literal script source tokens
(#556, PR [#581](https://github.com/mgifford/open-scans/pull/581), merged).
**Previous checkpoint:** `6d123bc9` on `main` — P1h color-scheme meta evidence
(#556, PR [#580](https://github.com/mgifford/open-scans/pull/580), merged).
**Previous checkpoint:** `99d0f041` on `main` — P1g preference-control label
candidates (#556, PR [#579](https://github.com/mgifford/open-scans/pull/579), merged).
**Previous checkpoint:** `bdbaaf67` on `main` — P1f stylesheet source fallback
(#556, PR [#578](https://github.com/mgifford/open-scans/pull/578), merged).
**Previous checkpoint:** `ca1d64de` on `main` — P1e navigation preference headers
(#556, PR [#577](https://github.com/mgifford/open-scans/pull/577), merged).
**Previous checkpoint:** `3c2923bb` on `main` — P1d CSS source recognition
(#556, PR [#576](https://github.com/mgifford/open-scans/pull/576), merged).
**Previous checkpoint:** `135112e5` on `main` — P3a optional report summary
(#556, PR [#574](https://github.com/mgifford/open-scans/pull/574), merged).
**Previous checkpoint:** `88ac141c` on `main` — scanner workflow and
target-boundary hardening ([#575](https://github.com/mgifford/open-scans/pull/575), merged).
**Previous checkpoint:** `6eedb6a0` on `main` — P1c shared preference recognizer
(#556, PR [#573](https://github.com/mgifford/open-scans/pull/573), merged).
**Previous checkpoint:** `62284d20` on `main` — P1b passive user-preference
coverage (#556, PR [#571](https://github.com/mgifford/open-scans/pull/571), merged).
**Previous checkpoint:** `286e9c5d` on `main` — screen reader transcript fixes
(PR [#570](https://github.com/mgifford/open-scans/pull/570), merged).
**Open evaluation issue:** [#533](https://github.com/mgifford/open-scans/issues/533)
— the blind Record a Goose Sighting comparison and the default-size decision
remain open; the export stays opt-in.
**Merged:** [#591](https://github.com/mgifford/open-scans/pull/591) as
`d406eb87` — P1o reduced-motion-gated animation-API weak signals (#556).
**Previous checkpoint:** `f9fc2c8` on `main` — P1a opt-in passive user-preference
evidence (#556, PR [#569](https://github.com/mgifford/open-scans/pull/569), merged).
**Previous checkpoint:** `0a868300` on `main` — user-preference evidence P0
contract (#555, PR [#567](https://github.com/mgifford/open-scans/pull/567), merged).
**Previous checkpoint:** `5ee22025` on `main` — live opt-in EARL export
evaluation (#533, PR [#543](https://github.com/mgifford/open-scans/pull/543),
merged).
**Previous checkpoint:** `4df1a07b` on `main` — optional EARL 1.0 JSON-LD export
(#526, PR [#529](https://github.com/mgifford/open-scans/pull/529), merged).
**Previous checkpoint:** `79a45c8b` on `main` — technology and component evidence
(#527, PR [#530](https://github.com/mgifford/open-scans/pull/530), merged).
The scan workflow also commits checkpoint artifacts to `main`, so these names are
handoff checkpoints, not necessarily the current head.
**Previous checkpoint:** `df966c95` on `main` — explicit benchmark target scope
fix (#522, PR #523).
**Previous checkpoint:** `73163119` on `main` — reporting consolidation and
Pages deployment fixes (#507–#515, #517–#519).
**Previous checkpoint:** `6cd130e5` (conforming-control integration, PR #491).
The scan workflow also commits checkpoint artifacts to `main`, so this names
the last handoff-relevant merge, not the current head.
Stale local branches from the merged workstream have been removed.
There is one successful controlled run, but no multi-week evidence for the
24-hour objective yet. See `docs/RELIABILITY-HANDOVER.md`.
**Previous checkpoint:** `3fadcf1b` on `main` (PR #481 merged); before that
`dba5aa95` (PR #480). The
display preference merged as #475, the FPC-attribution correction as #476, and
the lessons record as #477.
Phase 3a–3c are
merged. Six-page, 20-page and 100-page scans have succeeded, including a full 100-page
assisted rerun. The collector cap is 100 pages. Archive stage 1 and the compact report
profile are merged; full evidence is an explicit opt-in. The workflow repair for compact
artifacts is merged. Branch protection no longer requires status
checks on `main` (see below);
force pushes and deletions stay disabled
**Unmet requirements:** `docs/ASSESSMENT-ARCHITECTURE.md` §11. This handoff records what
was verified, not the full requirement set.
**Firefox Energy Scanner main:** `34a1f65` (same-viewport DOM gate and honest ancestor reporting)

This is the short handoff for a future AI session. It records current behaviour,
known pitfalls and the next safe steps. It is not a substitute for the code,
schemas or tests. Process lessons from this workstream are in
[LESSONS-LEARNED-2026-12-27.md](LESSONS-LEARNED-2026-12-27.md),
[LESSONS-LEARNED-2026-12-26.md](LESSONS-LEARNED-2026-12-26.md),
[LESSONS-LEARNED-2026-12-20.md](LESSONS-LEARNED-2026-12-20.md),
[LESSONS-LEARNED-2026-12-16.md](LESSONS-LEARNED-2026-12-16.md) and
[LESSONS-LEARNED-2026-12-11.md](LESSONS-LEARNED-2026-12-11.md).

---

## 2027-01-01 on-demand wrap-up hybrid (draft PR #607)

- **Branch / PR:** `chore/wrap-up-hybrid` — draft
  [#607](https://github.com/mgifford/open-scans/pull/607), not merged. Commits
  `c0c07815` (preflight gate), `1caf9d68` (branch CI and draft PRs) and
  `5ca29100` (docs), plus this handoff commit.
- **What changed:** deleted the scheduled weekday DeepSeek wrap-up task; no
  scheduled LLM checker remains. Added `npm run wrap-up:preflight`
  (`scripts/session-wrap-up.mjs --preflight`): silent with exit 0 when local
  work is pushed or already merged (including squash merges), exit 1 with
  reasons for uncommitted files, stashes or unpushed commits. `unit-tests.yml`
  now runs lint and tests for pushes to every branch.
  `.github/workflows/draft-pr.yml` opens a draft PR for a pushed non-main
  branch without an open PR (skips Dependabot, never overwrites, never merges).
  Enabled the repository Actions setting allowing `GITHUB_TOKEN` to create pull
  requests. Updated `docs/SESSION-WRAP-UP.md` and `AGENTS.md`: wrap-up is
  on-demand only, pushed work gets CI and a draft PR, and `pull_request`
  workflows on a token-created PR may be `action_required`.
- **Verified:** local Node v22.23.5 — `npm run lint` exit 0; `node --test
  tests/unit/session-wrap-up.test.mjs tests/unit/wrap-up-workflows.test.mjs`
  14 passed, 0 failed; `node --test tests/unit/*.test.mjs` 1,746 tests, 1,745
  passed, 1 skipped, 0 failed, exit 0. Both workflow YAML files parse. On
  GitHub, push run `53207159433` (`Draft PR for pushed branches`) succeeded and
  opened draft PR #607. The push Unit Tests run for `5ca29100` was in progress
  at handoff; `pull_request` runs for the token-created PR were
  `action_required`.
- **Not verified / open:** final GitHub Actions result for the last commit on
  this branch; no live dirty/stashed session was exercised through the
  preflight wrapper. The Actions setting change is outside git
  (`can_approve_pull_request_reviews=true`, default workflow permissions still
  `read`).
- **Next safe step:** review draft PR #607 and confirm its push-triggered Unit
  Tests result. After merge, use `npm run wrap-up:preflight` only as a gate and
  request "wrap up" on demand; do not re-add a scheduled LLM checker.

## 2026-12-30 user-preference P1o gated animation API weak signals (#556, PR #591)

- **Open PR:** [#591](https://github.com/mgifford/open-scans/pull/591) on
  `feat/user-preference-motion-source-tokens` at `b0109b01`; not merged.
- **What changed:** records `getAnimations()` and `requestAnimationFrame()` as
  `reducedMotion`, `weak-signal` candidates only when the same script source
  contains a literal reduced-motion `matchMedia()` query. Animation API usage
  alone does not match. Comments and quoted examples are ignored. A limitation
  states that the token does not show that motion is gated, necessary or
  problematic. Collector is `1.12.0`; the sample and measurement were
  regenerated.
- **Verified:** `npm run lint` exited 0. `node --test
  tests/unit/user-preference-recognition.test.mjs
  tests/unit/user-preference-passive.test.mjs` — 35 passed, 0 failed; Chromium
  browser tests executed. Full `node --test tests/unit/*.test.mjs` on local
  Node v22.23.5 — 1,729 tests, 1,728 passed, 1 skipped, 0 failed, exit 0.
  Measurement: 3.326 ms median (2.694–21.784 ms), 0 network requests, 23,650
  bytes, 8 inspections and 16 observations.
- **Not verified / open:** static lexical scanning only; not a JavaScript
  parser, no regex-literal handling, no script execution, animation observation
  or effect proof. Runtime signals, frames, shadow roots and #560 profiles
  remain later.
- **Next safe step:** review PR #591; do not auto-merge. Do not treat a token
  as executed or applied behaviour, and do not jump to #560 profiles.

## 2026-12-30 user-preference P1n preference-associated storage tokens (#556, PR #590)

- **Merged:** [#590](https://github.com/mgifford/open-scans/pull/590) as
  `16a04876` on 2026-12-30.
- **What changed:** recognizes direct `localStorage`/`sessionStorage`
  `getItem`, `setItem`, `removeItem` calls and dot-property access when a
  static key name contains a controlled preference term for `colorScheme`,
  `contrast`, `reducedMotion`, `reducedTransparency`, `reducedData` or
  `monochrome`. Unrelated storage keys, comments and quoted examples do not
  match; stored values are not read. A limitation states that key-name
  matching is an English-first heuristic. Collector is `1.11.0`; the sample
  and measurement were regenerated.
- **Verified:** `npm run lint` exited 0. `node --test
  tests/unit/user-preference-recognition.test.mjs
  tests/unit/user-preference-passive.test.mjs` — 33 passed, 0 failed; Chromium
  browser tests executed. Full `node --test tests/unit/*.test.mjs` on local
  Node v22.23.5 — 1,727 tests, 1,726 passed, 1 skipped, 0 failed, exit 0.
  Measurement: 3.263 ms median (2.65–20.859 ms), 0 network requests, 23,650
  bytes, 8 inspections and 16 observations.
- **Not verified / open:** static lexical scanning only; not a JavaScript
  parser, no regex-literal handling, no stored-value read, script execution or
  effect proof. Runtime signals, frames, shadow roots and #560 profiles remain
  later.
- **Next safe step:** add the reduced-motion-gated animation-API weak signal in
  the next slice; do not treat a token as executed or applied behaviour, and do
  not jump to #560 profiles.

## 2026-12-29 shared site check pilot

- **What changed:** added `.github/workflows/site-check.yml`, which runs the
  `site-check` action from `mgifford/tune-my-repos` on this site's five main
  pages for every pull request. It is pinned to `493c074b`, the merge of
  [tune-my-repos#200](https://github.com/mgifford/tune-my-repos/pull/200). `ACCESSIBILITY.md` no
  longer says pull requests must pass Alfa scans, because no workflow ran them.
- **Verified:** run locally on the five pages, the action reported 0 blocking
  problems and exited 0. On a copy with a missing image, no alt text and a
  dark-mode contrast failure, it reported all three and exited 1.
  Compared with the live site, the pinned commit also exited 0. `npm run lint`
  exited 0. `npm test`: 1,726 tests, 1,714 passed, 12 skipped, 0 failed.
  On GitHub Actions, with the pin before that merge, all five pages passed.
- **Not verified / open:** axe could
  not decide some results on these pages (`color-contrast`,
  `aria-prohibited-attr`); they need human review. Generated reports, keyboard
  use, focus and assistive technology are not covered.
- **Next safe step:** review [#587](https://github.com/mgifford/open-scans/pull/587); make
  "Site check" required only after it passes reliably.

## 2026-12-28 user-preference P1m theme-attribute source tokens (#556, PR #586)

- **Merged:** [#586](https://github.com/mgifford/open-scans/pull/586) as
  `89ec0ffb` on 2026-12-29.
- **What changed:** recognizes `dataset.theme` access, static `data-theme`
  attribute calls (`set`, `get`, `remove`, `has`, `toggleAttribute`) and
  static `data-theme` selectors in delivered or inline JavaScript. These become
  candidate `colorScheme` implementation tokens through the existing
  `script-token` path. Comments, quoted examples, ordinary object keys,
  unrelated attributes and selectors do not match. A limitation states that a
  theme-state token does not prove a user preference or presentation change.
  Collector is `1.10.0`; the sample and measurement were regenerated.
- **Verified:** `npm run lint` exited 0. `node --test
  tests/unit/user-preference-recognition.test.mjs
  tests/unit/user-preference-passive.test.mjs` — 32 passed, 0 failed; Chromium
  browser tests executed. Full `node --test tests/unit/*.test.mjs` on local
  Node v22.23.5 — 1,726 tests, 1,725 passed, 1 skipped, 0 failed, exit 0.
  Measurement: 4.12 ms median (2.739–23.97 ms), 0 network requests, 23,650
  bytes, 8 inspections and 16 observations.
- **Not verified / open:** static lexical scanning only; not a JavaScript
  parser, no regex-literal handling, no script execution, computed-style check
  or effect proof. Storage associations, runtime signals, frames, shadow roots
  and #560 profiles remain later.
- **Next safe step:** add preference-associated storage tokens in the next
  slice; do not treat a token as executed or applied behaviour, and do not jump
  to #560 profiles.

## 2026-12-28 user-preference P1l preference API and listener tokens (#556, PR #585)

- **Merged:** [#585](https://github.com/mgifford/open-scans/pull/585) as
  `24d388a0` on 2026-12-28. The preceding P1k merged as `55442c4a` in #584.
- **What changed:** adds static `navigator.preferences` property tokens for
  `colorScheme`, `contrast`, `reducedMotion`, `reducedTransparency` and
  `reducedData`, including optional chaining. Directly chained
  `requestOverride`/`clearOverride` calls become `override-candidate` tokens;
  directly chained `matchMedia()` change listeners become
  `matchMedia-listener` tokens. Comments, quoted examples, unknown properties,
  non-change events and separately held `MediaQueryList` listeners do not
  match. Collector is `1.9.0`; the sample and measurement were regenerated.
- **Verified:** `npm run lint` exited 0. `node --test
  tests/unit/user-preference-recognition.test.mjs
  tests/unit/user-preference-passive.test.mjs` — 31 passed, 0 failed; Chromium
  browser tests executed. Full `node --test tests/unit/*.test.mjs` on local
  Node v22.23.5 — 1,725 tests, 1,724 passed, 1 skipped, 0 failed, exit 0.
  Measurement: 3.771 ms median (2.999–29.816 ms), 0 network requests, 23,648
  bytes, 8 inspections and 16 observations.
- **Not verified / open:** static lexical scanning only; not a JavaScript
  parser, no regex-literal handling. The User Preferences API is experimental
  and a token does not prove availability or use. No script execution, listener
  registration/callback observation or effect proof. Frames, shadow roots and
  #560 profiles remain later.
- **Next safe step:** add theme-attribute source tokens in the next slice; do
  not treat a token as executed or applied behaviour, and do not jump to #560
  profiles.

## 2026-12-28 user-preference P1k inline JavaScript source tokens (#556, PR #584)

- **Merged:** [#584](https://github.com/mgifford/open-scans/pull/584) as
  `55442c4a` on 2026-12-28.
- **What changed:** reads bounded `textContent` from classic and module inline
  `<script>` elements already in the top-level document. It skips `src`
  elements, empty blocks and non-JavaScript script types. The P1i recognizer
  produces `script-token` candidate implementation observations with page URL,
  script selector, token and source offset. Inline caps and read failures stay
  `partial`; inline event-handler attributes are not inspected. Collector is
  `1.8.0`; the synthetic fixture, sample and measurement were regenerated.
- **Verified:** `npm run lint` exited 0. `node --test
  tests/unit/user-preference-passive.test.mjs` — 21 passed, 0 failed; Chromium
  browser tests executed. Full `node --test tests/unit/*.test.mjs` on local
  Node v22.23.5 — 1,724 tests, 1,723 passed, 1 skipped, 0 failed, exit 0.
  Measurement: 3.045 ms median (2.483–20.588 ms), 0 network requests, 23,648
  bytes, 8 inspections and 16 observations.
- **Not verified / open:** static lexical scanning only; not a JavaScript
  parser, no regex-literal handling, no script execution, listener/runtime
  evidence or effect proof; frames, shadow roots and #560 profiles remain
  later.
- **Next safe step:** add static User Preferences API and direct listener
  tokens in the next slice; do not treat a token as executed or applied
  behaviour, and do not jump to #560 profiles.

## 2026-12-28 user-preference P1j delivered-script source capture (#556, PR #583)

- **Merged:** [#583](https://github.com/mgifford/open-scans/pull/583) as
  `08cd388f` on 2026-12-28. The preceding P1i merged as `41e5bf7c` in #581.
- **What changed:** generalized the bounded response-source capture helper to
  scripts, added a 32-response, 60,000-byte-per-script, 480,000-byte, 5-second
  listener for responses already delivered by the navigation, and passed
  captured text through the P1i recognizer. Literal tokens become
  `script-token`, candidate implementation observations with URL, origin and
  source offset. Capture limits/failures become coverage limitations; inline
  scripts are not read. Collector is `1.7.0`; the sample and measurement were
  regenerated.
- **Verified:** `npm run lint` exited 0. `node --test
  tests/unit/user-preference-response-source-capture.test.mjs
  tests/unit/user-preference-passive.test.mjs` — 24 passed, 0 failed; Chromium
  browser tests executed. Full `node --test tests/unit/*.test.mjs` on local
  Node v22.23.5 — 1,720 tests, 1,719 passed, 1 skipped, 0 failed, exit 0.
  Measurement: 3.531 ms median (2.416–25.17 ms), 0 network requests, 22,114
  bytes, 8 inspections and 15 observations. PR checks at `2cfb43aa`: all 7
  passed (Lint and unit tests, bdd-acceptance, AccessLint, CodeQL and all
  three CodeQL analyses).
- **Not verified / open:** static lexical scanning only; not a JavaScript
  parser, no regex-literal handling, no script execution, listener/runtime
  evidence or effect proof. Inline script text, frames and #560 profiles
  remain for later slices.
- **Next safe step:** add bounded inline script text in the next slice; do not
  treat a token as executed or applied behaviour, and do not jump to #560
  profiles.

## 2026-12-28 scheduled wrap-up checkpoint

- **Checkpoint / merge:** `feat/user-preference-script-source-tokens` at `caadaca4`
  (clean; 3 commits ahead of `origin/main`, 7 behind after `git fetch --prune`;
  the 7 newer main commits are issue #38 scan artifacts). No stashes; no merge
  or rebase was in progress. Merged after this checkpoint as `41e5bf7c` in
  [PR #581](https://github.com/mgifford/open-scans/pull/581) on 2026-12-28.
- **What changed:** no code changed in this checkpoint; this note is the only
  addition. The P1i entry below records the work.
- **Verified at this checkpoint:** `npm run wrap-up` reported 0 uncommitted
  files, 0 stashes and 1 open PR. `npm run lint` exited 0. `node --test
  tests/unit/*.test.mjs` on local Node v22.23.5 — 1,713 tests, 1,712 passed,
  1 skipped, 0 failed, exit 0. No known pre-existing failure appeared. PR
  checks at `caadaca4`: all 6 reported checks passed (Lint and unit tests,
  AccessLint, CodeQL and its three language analyses).
- **Not verified / open:** the P1i gaps above remain: lexical scanning only, no
  regex-literal handling, script execution, listener/runtime evidence or
  browser script-body capture. Human review is pending.
- **Next safe step:** P1i merged; do not treat a token as executed or applied
  behaviour, and do not jump to #560 profiles.

## 2026-12-27 scanner workflow and target-boundary hardening (PR #575)

- **Merged:** [#575](https://github.com/mgifford/open-scans/pull/575) as
  `88ac141c` on 2026-12-28.
- **What changed:** split `scan-request.yml` and `performance-scan.yml` into
  read-only `scan` jobs and separate `publish` jobs with job-scoped permissions,
  short-lived artifacts, non-persisted scan checkouts and explicit job outputs.
  Removed the QualWeb/Lighthouse `--no-sandbox` flags. Hardened
  `validate-targets.mjs` for the reported IPv4/IPv6/hostname bypasses and added
  DNS-aware validation, manual every-hop redirect checks and a Playwright
  navigation guard.
- **Verified:** `npm run lint` passed. Targeted security/crawl/workflow tests:
  137 passed. Full `npm test` on local Node v22.23.5: 1,700 tests, 1,699 passed,
  1 skipped, 0 failed, exit 0. Workflow YAML parses; the workflow split and
  no-sandbox regression tests pass.
- **Not verified / open:** DNS rebinding and arbitrary browser subresources/
  external engine processes are not a complete network sandbox; see
  [SCANNER-SECURITY-BOUNDARIES.md](SCANNER-SECURITY-BOUNDARIES.md). CI passed
  (Lint and unit tests, bdd-acceptance, CodeQL analyses and AccessLint);
  PR merged. P3a also merged separately as `135112e5`.
- **Next safe step:** review P1g PR #579. Consider connect-time DNS pinning and
  full proxy-level request filtering as a follow-up if the threat model requires
  subresource or rebinding protection.

## 2026-12-28 user-preference P1i literal script source tokens (#556, PR #581)

- **Merged:** [#581](https://github.com/mgifford/open-scans/pull/581) as
  `41e5bf7c` on 2026-12-28. The rest of this entry was written before the merge.
- **What changed:** added `recognizeUserPreferenceScriptSource()` for
  already-delivered JavaScript. It masks comments and quoted examples, then
  recognises literal `matchMedia()` queries and
  `navigator.connection.saveData` references as candidate source tokens with
  source offsets. Added optional `scriptSource` to the shared record/JSONL
  contract, a golden vector and malformed-input coverage.
- **Verified:** `npm run lint` passed. Recognition tests: 9 passed. Full
  `npm test` on local Node v22.23.5: 1,713 tests, 1,712 passed, 1 skipped,
  0 failed, exit 0. Batch path accepts `scriptSource`.
- **Not verified / open:** lexical scan only — not a JS parser, no regex-literal
  handling, no script execution/listeners/runtime instrumentation and no
  browser script-body capture. CI passed (Lint and unit tests, CodeQL analyses
  and AccessLint); the PR merged.
- **Next safe step:** choose the next separately scoped source or runtime
  slice; do not treat a token as executed or applied behaviour, and do not
  jump to #560 profiles.

## 2026-12-28 user-preference P1h color-scheme meta evidence (#556, PR #580)

- **Merged:** [#580](https://github.com/mgifford/open-scans/pull/580) as
  `6d123bc9` on 2026-12-28. The rest of this entry was written before the merge.
- **What changed:** reads up to eight `meta[name="color-scheme"]` elements in
  the existing passive page pass and reuses the positive `light`/`dark`
  declaration classifier. Adds `html-attribute` implementation observations
  with selector provenance, a read-error limitation and cap; collector version
  is `1.6.0`.
- **Verified:** `npm run lint` passed. Passive/browser tests: 14 passed. Full
  `npm test` on local Node v22.23.5: 1,713 tests, 1,712 passed, 1 skipped,
  0 failed, exit 0. Chromium test covers meta evidence. Measurement is 2.759 ms
  median, zero capture-time requests and a 21,639-byte collection.
- **Not verified / open:** meta content is declaration evidence, not proof of
  presentation or user-facing preference support. Other meta, HTML/script
  bodies, runtime signals and platform settings remain later. CI passed (Lint
  and unit tests, CodeQL analyses and AccessLint); the PR merged.
- **Next safe step:** P1i is now merged in PR #581; do not infer absence from partial
  coverage or jump to #560 profiles.

## 2026-12-28 user-preference P1g preference-control label candidates (#556, PR #579)

- **Merged:** [#579](https://github.com/mgifford/open-scans/pull/579) as
  `99d0f041` on 2026-12-28. The rest of this entry was written before the merge.
- **What changed:** added `classifyUserPreferenceControlLabels()` for already-
  extracted control descriptors and optional `controls` input to the shared
  record/JSONL contract. The passive DOM pass now records bounded interactive
  controls and label text from `aria-label`, `title`, `aria-labelledby`,
  associated labels, visible text, button values, alt text and placeholders.
  English-first lexical matches become `mechanism: html-control`,
  `signalKind: preference-control`, `confidence: candidate` observations with
  selector provenance. Collector version is `1.5.0`.
- **Verified:** `npm run lint` passed. Recognition + passive/browser tests: 23
  passed. Full `npm test` on local Node v22.23.5: 1,713 tests, 1,712 passed,
  1 skipped, 0 failed, exit 0. Regenerated measurement: 3.244 ms median, zero
  capture-time requests, 21,555-byte collection. Chromium test covers
  `aria-labelledby` and associated `<label>` candidates.
- **Not verified / open:** this is not an accessible-name computation and does
  not prove a control is reachable, correctly named or changes a preference.
  Matching is English-first; localized labels, HTML/script bodies, runtime
  signals, other resources and platform settings remain later.
- **Next safe step:** P1h is now PR #580. Do not turn a label match into a
  behavioural or conformance claim; do not jump to #560 profiles.

## 2026-12-28 user-preference P1f stylesheet source fallback (#556, PR #578)

- **Merged:** [#578](https://github.com/mgifford/open-scans/pull/578) as
  `bdbaaf67` on 2026-12-28. The rest of this entry was written before the merge.
- **What changed:** added a bounded response listener for stylesheet bodies
  already delivered by the existing navigation. It uses the P1d CSS source
  recognizer only when CSSOM access to that sheet was denied, adds candidate
  `css-source` observations with stylesheet URL and offset, and records capture
  caps/timeouts/failures as coverage limitations. Collector version is `1.4.0`.
- **Verified:** `npm run lint` passed. Recognition, passive/browser and
  style-capture tests: 25 passed. Full `npm test` on local Node v22.23.5:
  1,712 tests, 1,711 passed, 1 skipped, 0 failed, exit 0. Regenerated fixture
  measurement: 3.513 ms median, zero capture-time requests, 21,186-byte
  collection. Chromium cross-origin test confirms candidate source evidence.
- **Not verified / open:** only CSSOM-denied stylesheet bodies are used; HTML,
  scripts, other resources, subresource headers, runtime signals, controls and
  platform settings remain later. CI passed (Lint and unit tests,
  bdd-acceptance, CodeQL analyses and AccessLint); the PR merged.
- **Next safe step:** P1g is now PR #579. Do not infer absence from partial
  CSSOM coverage or jump to #560 profiles.

## 2026-12-28 user-preference P1e navigation preference headers (#556, PR #577)

- **Merged:** [#577](https://github.com/mgifford/open-scans/pull/577) as
  `ca1d64de` on 2026-12-28. The rest of this entry was written before the merge.
- **What changed:** added `classifyUserPreferenceHeaders()` and optional request/
  response header maps to the shared record/JSONL input. The passive collector
  now inspects the existing navigation response for the two known preference
  client hints, Save-Data, Accept-CH, Critical-CH and Vary. Request hints are
  `environment`; response negotiation entries are `metadata` candidates.
  Unrelated headers are ignored and never serialized. Collector version is
  `1.3.0`; limits and samples are regenerated.
- **Verified:** `npm run lint` passed. Recognition plus passive/browser tests:
  22 passed. Full `npm test` on local Node v22.23.5: 1,709 tests, 1,708 passed,
  1 skipped, 0 failed, exit 0. The regenerated measurement is 2.718 ms median,
  zero capture-time requests and a 21,017-byte collection.
- **Not verified / open:** only the main navigation's selected headers are
  inspected; subresource headers, other hints, response-body capture, JS/runtime,
  controls and platform settings remain later. CI passed (Lint and unit tests,
  CodeQL analyses and AccessLint); the PR merged.
- **Next safe step:** the response-body fallback is now PR #578; do not infer
  absence or jump to #560 profiles.

## 2026-12-28 user-preference P1d bounded CSS source recognition (#556, PR #576)

- **Merged:** [#576](https://github.com/mgifford/open-scans/pull/576) as
  `3c2923bb` on 2026-12-28. The rest of this entry was written before the merge.
- **What changed:** added `recognizeUserPreferenceCssSource()` and optional
  `cssSource` accepted by `recognizeUserPreferenceRecord()`/the JSONL CLI. It
  masks comments, quoted strings and `url()` payloads, then matches
  `@media`/`@import` preludes and declaration-shaped content with source
  offsets. Added a 60,000-character cap, unterminated-comment/string errors and
  a CSS-source golden vector.
- **Verified:** `npm run lint` passed. Recognition tests 7 passed. Full
  `npm test` on local Node v22.23.5: 1,707 tests, 1,706 passed, 1 skipped, 0 failed,
  exit 0. A JSONL smoke test with `cssSource` returned source-offset matches.
- **Not verified / open:** this is a lexical scanner, not a CSS parser. It does
  not validate selectors, cascade/applicability/syntax, and does not accept raw
  HTML, script, headers, control labels or runtime calls. The browser collector
  does not yet capture stylesheet response bodies. CI passed (Lint and unit
  tests, CodeQL analyses and AccessLint); the PR merged.
- **Next safe step:** review P1e PR #577. A separate bounded response-body
  capture slice could connect the recognizer to CSSOM-denied materials; do not
  infer absence or jump to #560 profiles.

## 2026-12-27 user-preference P3a optional report summary (#556, PR #574)

- **Merged:** [#574](https://github.com/mgifford/open-scans/pull/574) as
  `135112e5` on 2026-12-28. The rest of this entry was written before the merge.
- **What changed:** added `userPreferenceEvidence` to `report.json` only when
  the optional collection exists; derived a bounded report schema with distinct
  page counts, outcomes and separated signal kinds; rendered a static
  `#user-preference-evidence` supporting-evidence table in HTML plus a matching
  Markdown section. Added a failure note/path, schema/example, report fixture
  option, six tests and a visible focus outline for focusable table wrappers.
  Legacy fields, counts, anchors, reading order and the compact profile remain
  intact; no report with an absent field gains a section.
- **Verified:** `npm run lint` passed. Focused preference/report tests: 187
  passed. Full `npm test` after merging `main` (`88ac141c`, security hardening)
  on local Node v22.23.5: 1,706 tests, 1,705 passed,
  1 skipped, 0 failed, exit 0. The report-summary example validates against JSON
  Schema 2020-12. Chromium validator passed on the issue #461 fixture with the
  synthetic summary: light/dark axe clean (2 color-contrast incomplete), 320px
  reflow 320/320, no-JS 25 cards and links, filters/downloads, print and
  forced-colours. Measured HTML 2,098,358 → 2,102,799 bytes (+0.21%), gzip
  194,912 → 195,638, DOM 14,230 → 14,326, inline JS unchanged 115,699 bytes;
  generation median 58.6 → 57.5 ms (not a controlled benchmark).
- **Not verified / open:** this is report reference/counting only; broader
  aggregate/history workflows, raw-source scanning, headers/control labels,
  runtime signals, language, profiles and platform verification remain later.
  The full issue #461 fixture was not rewritten because its baseline predates
  unrelated generator drift on main; measurements came from freshly generated
  copies. The larger #556 remains open. CI passed for the implementation commit:
  CodeQL analyses, AccessLint, Lint and unit tests, bdd-acceptance and the
  virtual screen-reader simulation; the PR merged.
- **Next safe step:** the separately scoped P1d pure CSS source-text slice is
  now PR #576; the browser collector still does not capture response bodies.
  Do not jump to #560 profiles.

## 2026-12-27 user-preference P1c shared recognizer and provenance (#556, PR #573)

- **Merged:** [#573](https://github.com/mgifford/open-scans/pull/573) as
  `6eedb6a0` on 2026-12-27. The rest of this entry was written before the merge.
- **What changed:** extracted P1a/P1b media, declaration and token recognition
  into a zero-import pure module; added golden vectors and a bounded JSONL CLI;
  added additive optional `context.pageKey`, `source.origin`, `source.sameOrigin`
  and `notCollected[].pageKey`, with passive collector version `1.2.0`. The
  evidence URLs stay redacted and old v1 documents remain valid.
- **Verified:** `npm run lint` passed. P1c tests 6 passed; recognition, passive,
  P0 and collector tests passed (51 combined). Full `npm test` on local Node
  v22.23.5: 1,692 tests, 1,691 passed, 1 skipped, 0 failed, exit 0. Two mixed
  records and a 500-record local batch returned exit 0; a malformed batch
  returned ordered errors and exit 1. Updated fixture measurement: 2.751 ms
  median capture, zero requests, 8 inspections, 15 observations and a
  20,723-byte collection. Page/collection documents validate independently
  against JSON Schema 2020-12.
- **Not verified / open:** the pure recognizer accepts extracted CSSOM-style
  inputs only; static raw HTML/CSS scanning, headers, control labels, JS/runtime,
  frames, shadow roots, report integration, platform/AT testing and profile
  execution remained later work at P1c. The larger #556 remains open. CI passed
  for the implementation commit: CodeQL analyses, AccessLint, Lint and unit
  tests, and bdd-acceptance; the PR merged.
- **Next safe step:** P3a is now PR #574; a separately scoped source-fallback
  slice remains an alternative next increment. Do not jump to #560 profiles.

## 2026-12-27 user-preference P1b coverage and P1a calibration (#556, PR #571)

- **Merged:** [#571](https://github.com/mgifford/open-scans/pull/571) as
  `62284d20` on 2026-12-27. The rest of this entry was written before the merge.
- **What changed:** extended the P1a passive collector (version `1.1.0`) to
  `prefers-reduced-transparency`, `prefers-reduced-data` and `monochrome`, plus
  `light-dark()` and system-colour keywords in colour-bearing declarations.
  Added string/url lookalike filtering, expanded pure/browser tests, sample and
  measurement. Added a five-page P1a calibration record under
  `docs/evaluations/2026-12-27/user-preference-p1a/`.
- **Calibration result:** five Maryland Department of Health pages, one fetch
  each; 5/5 had evidence, 25 inspections (10 observed, 15 not-observed), 10
  implementation observations, 0 partial/error/notCollected. Repeated inline
  media blocks dedupe to one page-level signal. This is one site, not an
  accuracy or conformance sample.
- **Verified:** `npm run lint` passed. Passive tests 13 passed. Full `npm test`
  on local Node v22.23.5: 1,686 tests, 1,685 passed, 1 skipped, 0 failed,
  exit 0. Expanded fixture measurement: 4.231 ms median (3.031–20.038 ms),
  zero requests during capture, 8 inspections, 15 observations and a
  19,403-byte collection. Existing JSON Schema contracts validate the page and
  collection; the historical P1a calibration collection also validates.
- **Not verified / open:** no report integration, issue-form/workflow opt-in,
  source-body fallback, JS/runtime, HTTP headers, frames, shadow roots,
  matchMedia verification, real OS/AT test or user testing. The larger #556
  remains open. CI passed for the implementation commit: CodeQL analyses,
  AccessLint, and Lint and unit tests. Human review is pending.
- **Next safe step:** the P1c follow-up is PR #573; keep report integration and
  profile execution behind their own reviews.

## 2026-12-27 user-preference P1a passive evidence (#556, PR #569)

- **Merged:** [#569](https://github.com/mgifford/open-scans/pull/569) as
  `f9fc2c8c` on 2026-12-27. Branch `feat/user-preference-passive-p1a` had
  implementation commit `318de909` and the handoff follow-up.
- **What changed:** added the opt-in P1a collector for accessible main-document
  CSSOM/style/media attributes, covering colour scheme, forced colours,
  reduced motion, contrast and outline-suppression candidates. It reuses the P0
  evidence contract, writes only a standalone
  `user-preference-evidence.json` collection, records `notCollected` pages and
  keeps report JSON/HTML/CSV, checkpoints, fingerprints and legacy fields
  unchanged. Added collection schema, fixtures, sample, measurement, docs and
  pure/Chromium tests.
- **Verified:** `npm run lint` passed. New passive tests 12 passed; related
  contract and collector tests passed (43 combined). Final `npm test` on local
  Node v22.23.5: 1,685 tests, 1,684 passed, 1 skipped, 0 failed, exit 0.
  Chromium tests showed zero requests during capture and partial coverage for
  cross-origin CSSOM denial. Local fixture measurement: 4.667 ms median,
  3.493–61.783 ms over 5 runs, 0 requests during capture, 11,494-byte
  collection. Both collection and page documents validate independently against
  JSON Schema 2020-12.
- **Not verified / open:** no report integration, issue-form/workflow opt-in,
  source-body fallback, JS/runtime, HTTP headers, frames, shadow roots,
  matchMedia verification, real OS/AT test or user testing. This is a narrow
  P1a slice; the larger #556 remains open. CI passed before merge: CodeQL
  analyses, AccessLint, Lint and unit tests, Virtual Screen Reader simulation
  and bdd-acceptance.
- **Next safe step:** the P1b follow-up is in PR #571; keep the next slice
  narrow and preserve the default-off/report-free boundary. Independent
  review remains a gate before #560 profile execution.

## 2026-12-27 user-preference evidence P0 contract (#555, PR #567)

- **Merged:** [#567](https://github.com/mgifford/open-scans/pull/567) as
  `0a868300` on 2026-12-27. Branch `feat/user-preference-evidence-p0` had
  implementation commit `52293daf` and the handoff follow-up.
- **What changed:** a 20-row `user-preferences/1` research registry with
  controlled signal/inspection vocabularies, positive and negative controls for
  every row, and 9.7/C.9.7 as clause-wide context; a
  `user-preference-evidence/1` JSON Schema plus pure validator/normalizer;
  deterministic observation IDs kept outside the frozen `a11y/*` finding
  fingerprints; synthetic example and measured baseline; ADR and P1–P3
  migration/budget plan. No scanner, report, workflow, engine or schedule
  change.
- **Verified:** `npm run lint` passed. Contract tests 11 passed, 0 failed.
  Final `npm test` on local Node v22.23.5: 1,673 tests, 1,672 passed, 1 skipped,
  0 failed, exit 0. Both JSON documents validate with an independent JSON Schema
  2020-12 validator. The P0 fixture regenerates from
  `npm run render:user-preference-fixture`; the baseline regenerates from
  `npm run measure:user-preference-baseline -- --runs=9`.
- **Baseline:** the committed issue-461 compact report (50 result records,
  4,765,847-byte `report.json`): existing counts dark 20, reduced motion 44,
  high contrast 0, forced colours 0, reduced transparency 0. JSON parse median
  10.073 ms over 9 runs; this is not a full scan-time baseline.
- **Environment note:** the local `node_modules` initially lacked the
  already-declared `@guidepup/virtual-screen-reader@0.33.0`, causing one
  unrelated pre-existing test failure. It was installed with no tracked
  dependency change; the final full suite above passed. CI uses Node 26.
- **Not verified / open:** P0 added no collector, browser/profile probe, report
  rendering, OS setting or user testing. P1a now adds a narrow opt-in passive
  collector in PR #569. The prototype archive's
  licence/permission is unresolved; no prototype code was reused. No shared
  package or consumer API has been agreed with EU Plus Government Scans or
  VITAL Core. CI passed on the implementation and doc commits before merge:
  CodeQL analyses, AccessLint, Lint and unit tests, and bdd-acceptance.
- **Next safe step:** review the P1a slice in #569; keep the standards,
  packaging and licence decisions visible. Independent review remains a gate
  before #560 profile execution.

## 2026-12-27 screen reader checks with Guidepup

Start with [GUIDEPUP-HANDOVER.md](GUIDEPUP-HANDOVER.md): where to use it next, open
items and a prompt for the next session.

- **Merged:** the pilot (#552, `1ce8c659`), live-region fixes on the submit form (#553),
  and the opt-in scan transcript (#563, with fixes in #566 and #570).
- **Verified:** VoiceOver with WebKit and NVDA with Chromium each passed 6 of 6 tasks in
  Actions run `52025969335`; VoiceOver needed a re-run because no macOS runner was
  available. Scans #564, #565 and #568 published transcripts from GitHub Actions. At
  #570, 1,668 unit tests and 6 simulator tests passed locally.
- **Not verified:** the monthly schedule; a scheduled scan with the transcript; the
  skipped-field notes in an Actions scan; the new checkbox and report link with a real
  screen reader; Orca, JAWS, Firefox and mobile screen readers; any session with a
  screen reader user.
- **Old transcripts:** those from #564 and #565 can undercount unnamed controls, and
  those up to #568 do not mark skipped fields.
- **Clean-up:** the unused `known-barriers.mjs` helper was removed. Git history has it
  (#552) if a barrier ever needs to be recorded without failing the run.
- **Next safe step:** find out whether Orca runs on a GitHub Linux runner.

## 2026-12-26 live opt-in EARL export evaluation (#533)

- **Merged:** PR [#543](https://github.com/mgifford/open-scans/pull/543) is
  squash-merged as `5ee22025` on 2026-12-26 (branch
  `eval/earl-live-533-2026-12-26`, commits `64b81c0b`, `45fda03a`, `32f53642`;
  the local and remote branches were deleted). Issue #533 remains open for the
  blind Record a Goose Sighting comparison and the default-size decision; the
  export stays opt-in.
- **What changed:** added `docs/evaluations/2026-12-26/` with evaluator
  output, the coverage manifest and a short report for a two-page all-engine
  live scan with `EARL:` and `TECH:` enabled. Updated `docs/EARL-EXPORT.md`,
  `docs/TECHNOLOGY-OBSERVATION.md` and the 2026-12-25 evaluation pointer. No
  scanner code or test changes.
- **Live scan:** 2/2 Accessible University pages, 499 observations, 3,199
  assertions (499 failed, 2,426 passed, 97 cantTell, 177 inapplicable),
  2,700 explicit outcome assertions; 20/20 applicable EARL checks and 55/55
  technology checks passed. `status: partial` because Equal Access has unnamed
  counts; AccessLint remains aggregate-only. The export-off control wrote no
  opt-in files and matched counts, metrics and HTML IDs; `report.json` gained
  only the additive `earlExport` and `technologyEvidence` keys.
- **Environment:** Node v22.23.5; Chromium headless shell 1260 via
  `PUPPETEER_EXECUTABLE_PATH`. Without that variable the first run exited 1 at
  Equal Access cleanup (`chrome-headless-shell 156.0.8078.47` missing); the
  scan above is the successful rerun. No code changed for the existing
  environment issue.
- **Verified:** `npm run lint` exit 0; targeted export/evaluation tests 50 pass,
  0 fail. Full `node --test tests/unit/*.test.mjs` with
  `PUPPETEER_EXECUTABLE_PATH` set to Chromium headless shell 1260 — 1644
  tests, 1643 pass, 1 skip, 0 fail, exit 0. Without that variable the live
  `run-scan-output` test failed on the existing missing
  `chrome-headless-shell (ver. 156.0.8078.47)` error (1642 pass, 1 fail,
  1 skip).
- **Unverified / known gaps:** the blind Record a Goose Sighting comparison is
  still not done; one Chromium scan of two demonstration pages only; no
  screen-reader or cross-browser check. The export stays opt-in.
- **Next safe step:** review the live evidence and decide whether to close
  #533; keep the export opt-in until the blind comparison and a default-size
  decision are made.

## 2026-12-26 code samples in ten old reports shown as text

- Nine `report.html` files from 4 to 10 March 2026 (issues 52, 58, 61 to 66 and 69) put code
  samples from the scanned sites into the page as live HTML. Some loaded images and frames from those
  sites, and issue 69 contained their inline event handlers. Triple backticks in the Markdown
  had thrown the old converter out of step. Their bodies were rebuilt from the unchanged `report.md`.
- One February report (issue 18) lost the word `<html>` from three messages. Fixed by hand.
- `report.json`, `report.md` and `report.csv` were not changed.

**Verified:** every code sample and all other text match `report.md`, and Chromium loads the
nine pages with no outside requests or script errors.

**Still open:** the archives for issues 62 and 63 in the `reports-archive-2026` release hold
the old pages. A maintainer has to delete those two files before the tool can upload them again.
Long table text still scrolls sideways at 320px, as before.

## 2026-12-26 report archive tool and smaller deploy checkout

- `deploy-pages.yml` no longer checks out report JSON (#549). Not yet confirmed by a
  deployment on GitHub.
- `scripts/publish-report-archives.mjs` and the manual **Archive Old Reports** workflow
  upload old reports to releases and check each download file by file. They cannot delete
  or replace anything. See `docs/REPORT-ARCHIVE-PLAN.md`.

**Verified:** 1,657 tests: 1,652 pass, 0 fail, 5 skipped. Lint passes. Four real reports,
including the largest candidate (67.9 MB, 7.7 MB as a ZIP), were archived and matched, using a
local folder in place of GitHub releases.

**Trial:** three reports (issues 1, 62 and 63) were uploaded with the workflow, downloaded
separately and matched. Nobody has opened them on Windows, macOS or Linux desktops yet.

**Next safe step:** replace the archives for issues 62 and 63 (see the entry above), then archive
the rest with the maintainer's approval. Do not remove any report before the link pages exist.

## 2026-12-26 scan process exits after a page times out (#546)

- **Branch:** `claude/blissful-franklin-skhzji`, based on `fc64054b`.
- **Cause:** a page that reached the 60-second limit was no longer waited for, but
  its scan carried on. An Equal Access scan that starts after the browser pool was
  closed opens a new browser that nothing closes, and Node then never exits. A
  direct test of `accessibility-checker` 4.0.36 showed this. It fits the logs of the
  failed runs, but those logs do not name the leftover process.
- **What changed:** at the limit, `scanOneUrl` closes the shared browser, stops ALFA,
  and starts no further engine or retry for that page. When `main()` is done,
  `exitAfterGrace()` ends the process after at most 5 seconds and names on stderr
  what was still open. The page and fetch timers no longer keep a finished process
  waiting.
- **Limits:** a running Equal Access or Sa11y scan cannot be interrupted, so it may
  still overlap with the retry. The 60-second limit itself is unchanged.
- **Verified:** `npm run lint` exit 0; full unit suite 1648 tests, 1643 pass, 5
  skipped, 0 fail. The new `tests/unit/scan-process-exit.test.mjs` fails without
  `exitAfterGrace()`. Local Chromium scans with a page that timed out ended 14 to 26
  seconds after they started, with complete JSON and no browser left running.
- **Unverified:** a scheduled audit on GitHub with a page that times out.
- **Next safe step:** after the next scheduled audit of issue #401, check that the
  job ends within a minute of its `complete` event. If `/defects/` still times out,
  consider a longer limit for large pages; it took 56 of 60 seconds when it worked.

---

## 2026-12-25 less checkout work in four workflows

- **Branch:** `claude/blissful-franklin-skhzji`, based on `fa4cb39`.
- **What changed:** `scan-trend-analysis.yml` looks for opted-in issues before
  it checks out and installs, and skips both when there are none. The scheduler's
  planning job, the unit tests and the acceptance tests leave `reports/` out of
  the checkout. The unit tests keep the five report directories they use as
  fixtures. Two tests in `workflow-artifacts.test.mjs` guard this.
- **When a unit test starts reading another committed report,** add its
  directory to the `sparse-checkout` list in `unit-tests.yml`; otherwise the test
  passes in a full clone and fails in CI.
- **Verified:** in a sparse clone, `npm test` 1635 pass / 0 fail / 1 skipped and
  `npm run lint` pass; `npm run test:bdd` 4 scenarios pass without `reports/`.
  In a scratch repository, `plan-audits.mjs` ran and its state commit rebased
  over a concurrent report commit and pushed without removing any report.
- **Merged:** PR [#541](https://github.com/mgifford/open-scans/pull/541) is
  squash-merged as `4e8a0a02`.
- **Verified on GitHub (2026-12-26):** all six scheduler runs since the merge
  planned successfully. Three had audits due and committed their `audit-state`
  (`0a59f726`, `8f585668`, `13c47d4b`). No commit on `main` since the merge
  deletes anything under `reports/`. Trend runs with no opted-in issue skip the
  checkout and install, and succeed.
- **Unverified:** a trend run that finds an opted-in issue, so the checkout,
  install and analysis steps have not run on GitHub with this change.
- **Seen while checking, not caused by this change:** scheduler run
  [51925797885](https://github.com/mgifford/open-scans/actions/runs/51925797885)
  is marked failed because the scan process did not exit. See the entry on issue
  #546 above. An earlier version of this entry said the last page had been saved at
  that point; in fact `/defects/` had timed out, and the recovery step scanned it.

---

## 2026-12-25 monthly check covers ACT rules and supporting packages

- **Branch:** `claude/practical-davinci-ov8ql5`, based on `fa4cb39`.
- **What changed:** the monthly version check also covers Lighthouse,
  Playwright and Semantica11y, and runs the new `scanner/check-act-rules.mjs`.
  That compares the W3C rule list with `scanner/data/act-rules-baseline.json`
  and the published Alfa, AccessLint, Equal Access and axe mappings with the
  stored ones. `scanner/version-check-report.mjs` renders the existing tracking
  issue. Failed sources are now shown as unknown instead of "up to date".
  `update-engines.yml` "latest" mode now includes Sa11y. No mapping, engine
  version or scan behaviour changed.
- **Verified:** `npm run lint` exit 0; `npm test` 1637 pass, 5 skipped, 0 fail
  (Node v22, preinstalled Chromium). Live run: 87 W3C rules, no mapping
  differences, no errors.
- **Unverified / known gaps:** the changed workflow has not run on GitHub.
  Sa11y mappings are not checked, nor is removal of Alfa mappings held in
  `act-mapping.json`. The baseline is a starting point, not a review: 30 W3C
  rules are absent from the registry, and registry rules `3ea0c8` and `5b7ae0`
  are deprecated by W3C.
- **ACT laboratory:** the 2026-12-20 run resolved no fixture target (145
  unresolved, 40 unsupported), so its cohort state is not updated and the scan
  repeats weekly. Not addressed here.
- **Next safe step:** after merge, dispatch the monthly check once by hand, then
  investigate the laboratory's target resolution.

---

## 2026-12-25 remaining runtime dependency upgrade (follow-up to #360)

- **Branch:** `deps/non-engine-upgrades-2026-12-25`, based on `904960e1`.
  Follow-up to the #360 engine upgrade after `npm outdated` listed four
  remaining direct dependencies.
- **What changed:** upgraded `playwright` and `@playwright/test`
  1.64.1 → 1.66.1, `lighthouse` 13.6.0 → 13.9.1 (still exact-pinned), and
  `semantica11y` 1.0.1 → 1.1.1. Updated SBOM direct versions, the Lighthouse
  pin in `docs/performance/PR-3-LIGHTHOUSE.md` and `FEATURES.md`, and the
  Semantica11y note in `scanner/README.md`. `npm outdated` now reports no
  outdated direct dependencies. The lockfile also moves `axe-core` 4.14.1 to
  the root because updated Lighthouse resolves it there; the
  `getInstalledAxeCoreVersion()` resolution added with #360 still reports
  4.14.1.
- **Behavior changes reviewed:** Playwright 1.65/1.66 breaking changes are in
  APIs Open Scans does not use. Lighthouse 13.7–13.9 include performance and
  trace-engine changes and a new `frame-title-unique` accessibility audit, but
  Open Scans runs only the performance category. Semantica11y 1.1.1 marks
  `aria-expanded` experimental and disables it by default (Open Scans keeps
  the upstream default, so that suggestion no longer runs) and adds a
  decorative-image warning for `aria-hidden="true"` or
  `role="presentation"` without `alt=""`. Added a regression test for those
  defaults.
- **Verified:** `npm run lint` exit 0; `npm test` with the temporary local
  Playwright browser revision 1260 (Chrome 161.0.8219.4) — 1633 pass, 1 skip,
  0 fail; `npm run test:playwright` — 4 pass, 0 fail; `npm outdated` — none;
  the Lighthouse CLI reports 13.9.1.
- **Unverified / known gaps:** no live Lighthouse performance run and no live
  scan. Lighthouse 13.7–13.9 change performance metrics and trace processing,
  so the next real performance run is a new baseline. The dated
  `docs/performance/PHASE-0-ASSESSMENT.md` snapshot keeps its 13.6.0
  historical values. Tests still ran on Node v22.23.5 while `package.json`
  requires >=26.
- **Next safe step:** run one controlled performance scan with Lighthouse
  13.9.1 and check the generated evidence before comparing with 13.6.0
  baselines. Feature commit `a3a69ff9`; PR
  [#539](https://github.com/mgifford/open-scans/pull/539).

## 2026-12-25 scheduled wrap-up checkpoint

- **Branch / PR:** `deps/non-engine-upgrades-2026-12-25`, clean at code head
  `7724a128` and 3 commits ahead of `origin/main` (0 behind), no stashes, no
  rebase or merge in progress. PR
  [#539](https://github.com/mgifford/open-scans/pull/539) is open and not a
  draft. No code changed in this checkpoint; this handoff note is the only
  addition.
- **Verified at this checkpoint:** `npm run wrap-up` — clean, 0 stashes,
  1 open PR. `npm run lint` — exit 0. `node --test tests/unit/*.test.mjs` —
  1633 pass, 1 skip, 0 fail (1634 tests), exit 0; the skip is the opt-in
  Sa11y browser integration. PR CI at `7724a128` — Lint and unit tests,
  BDD Acceptance Tests, AccessLint and all three CodeQL checks passed.
- **Still unverified:** the gaps in the entry above remain: no live
  Lighthouse 13.9.1 performance run or live scan, and tests ran on Node
  v22.23.5 while `package.json` requires >=26.
- **Next safe step:** review and merge PR #539 (do not auto-merge), then run
  one controlled performance scan with Lighthouse 13.9.1 and check its
  evidence before comparing with the 13.6.0 baselines.

## 2026-12-25 Equal Access review items are no longer failures

- **Branch:** `claude/modest-wozniak-sk7mn3`, follow-up to the #533 evaluation.
- **What changed:** Equal Access potential violations and manual checks are kept
  as `equalAccess.reviewItems` and counted as cantTell only. They leave failure
  counts, findings, priorities and exports of findings. The report lists them by
  rule under supporting evidence (`#equal-access-review`).
- **Comparisons:** each Equal Access result records `failurePolicy`
  (`scanner/failure-policy.mjs`). When two scans used different policies, the
  report summary, trends, history and scan comparison leave Equal Access out and
  say why, so the lower count is not shown as an improvement. Totals for older
  scans are not rewritten.
- **Also fixed:** the opt-in EARL capture read an undefined `scanContext`; the
  old filter had kept that line from running.
- **Verified:** `npm run lint` exit 0; `npm test` 1628 pass, 5 skipped, 0 fail.
  A live two-page all-engine scan gave 4 Equal Access failures and 19 review
  items (23 failures before), with the comparison to the older scan reporting
  nothing new or gone. Checkpoint reuse with the EARL export on: one of two pages
  reused gave 308 assertions, both reused gave 78 (failures only). Both were
  `partial`, invented no passes, matched the full scan's finding fingerprints and
  passed the evaluator. Report checked in Chromium only; see
  `docs/REPORT-INFORMATION-ARCHITECTURE.md`.
- **Unverified / known gaps:** no screen-reader or cross-browser check. The
  scheduled trend workflow edit was not run. Equal Access rows with policy
  `RECOMMENDATION` and confidence `FAIL` still count as failures.
- **Next safe step:** keep the EARL export opt-in. After release, confirm the
  first scheduled scan with an older baseline shows the counting-change note.

## 2026-12-25 EARL export defects from the #533 evaluation

- **Issue / branch:** [#533](https://github.com/mgifford/open-scans/issues/533),
  `claude/modest-wozniak-sk7mn3`, PR [#537](https://github.com/mgifford/open-scans/pull/537).
- **What changed:** Equal Access potential violations and manual checks are
  asserted as `earl:cantTell`, not `earl:failed`; the adapter now keeps their
  native level as `nativeOutcome`. An engine with unnamed native results is
  `partial`, never `captured`. Re-exporting capped evidence keeps its omission
  count, and an in-place export refuses to shrink `earl-evidence.json`. ACT ids
  in older observations are kept, and `os:actMappingStatus` is always
  `verified`, `candidate` or `unmapped`. Requested `equalaccess` stays in
  coverage without an execution record. The evaluator now handles caps,
  execution-problem reasons and older `all` scans that included QualWeb.
- **Verified:** `npm run lint` exit 0; `npm test` 1619 pass, 5 skipped, 0 fail
  (Node v22, Chromium supplied through `PUPPETEER_EXECUTABLE_PATH`). All 89
  stored reports with observations export and pass the evaluator (36 before).
  A two-page all-engine opt-in scan before and after the fix: 19 of 23 Equal
  Access failures became cantTell, status went from `complete` to `partial`,
  and ordinary counts, IDs and fingerprints did not change.
- **Unverified / known gaps:** (ordinary counts and checkpoint reuse were
  resolved in the entry above.) Observations stored before this change cannot be
  separated and still export as failed. Equal Access `pass` rows are not
  requested in `.achecker.yml`, so exports with that engine stay `partial`.
- **Next safe step:** do not add
  `pass` to `reportLevels` first: the current failure filter accepts every
  `VIOLATION` policy row and would count passes as failures. Keep the export
  opt-in.

## 2026-12-25 accessibility engine dependency upgrade (#360)

- **Issue:** automated monthly check
  [#360](https://github.com/mgifford/open-scans/issues/360). Branch
  `deps/engine-version-360`; no live scan, schedule change or upstream comment.
- **What changed:** `@siteimprove/alfa-cli`,
  `@siteimprove/alfa-formatter-earl` and `@siteimprove/alfa-formatter-json`
  0.84.2 → 0.84.5 (installed alfa-rules 0.121.0), `@axe-core/playwright`
  4.14.0 → 4.14.1 (nested axe-core 4.14.1), `accessibility-checker`
  4.0.30 → 4.0.36, `@accesslint/core` 0.17.0 → 0.21.0, and `sa11y`
  5.1.0 → 5.2.2. The lockfile changes stay within these package trees.
  Updated direct versions in `SBOM.md`, regenerated `docs/ENGINE-PROFILES.md`
  from its JSON, and refreshed Sa11y version references and version-bound
  tests.
- **Metadata audit:** ALFA's 89 default rules are unchanged from 0.119.0 to
  0.121.0; the 15 added rules are experimental only and the CLI does not run
  them. No default rule was removed or renumbered. Comparing curated metadata
  with installed rule requirements and the published descriptions found one
  level error: SIA-R7 (3.1.2 Language of Parts) was labelled A and is now AA in
  `scanner/alfa-rule-metadata.mjs` and `scanner/rule-metadata.mjs`, with a test
  assertion. SIA-R64's published page still lists 2.4.6, but upstream PR #1300
  removed that mapping and the installed rule declares only 1.3.1, so the
  metadata keeps 1.3.1. axe-core 4.14.1 is a patch release with no rule
  add/remove/renumber; Equal Access 4.0.30 → 4.0.36 and AccessLint
  0.17.0 → 0.21.0 keep their rule-id sets (174 and 95). Sa11y 5.2.2 adds six
  native checks (`TABLES_SINGLE_COLUMN`, `TABLES_SINGLE_CELL`,
  `META_TITLE_UNDESCRIPTIVE`, `EMBED_VIDEO_AUTOPLAY`,
  `SVG_NO_ACCESSIBLE_NAME`, `SUMMARY_EMPTY`); there is no curated Sa11y rule
  metadata table to update.
- **Version provenance fix:** after the upgrade the hoisted root `axe-core` is
  4.14.0 (via lighthouse) while `@axe-core/playwright` loads its nested
  4.14.1. Added `getInstalledAxeCoreVersion()` and used it for engine version
  records and the Markdown report version, with a regression test. Engine
  profiles now record the axe-core version that actually runs (4.14.1).
- **Verified:** `npm run lint` exit 0. Targeted metadata/profile/observations/
  Sa11y/version tests — 102 pass, 1 skip, 0 fail. `npm test` after installing
  both required browsers into temporary caches — 1609 pass, 1 skip, 0 fail;
  `npm run test:playwright` — 4 pass, 0 fail. The skip is the opt-in Sa11y
  browser integration. `node scanner/check-engine-versions.mjs` with an npm
  cache override — 7 up to date, 0 outdated, 0 errors. Manual audit covered
  ALFA 0.121.0, axe-core 4.14.0/4.14.1, Equal Access 4.0.30/4.0.36 and
  AccessLint 0.17.0/0.21.0.
- **Unverified / known gaps:** no live scan used the upgraded engines and no
  ACT lab run was refreshed. Stored ACT mapping versions and `versionAligned`
  values were not regenerated; AccessLint's report now matches 0.21.0 but the
  stored mappings still record 0.17.0. Tests ran on Node v22.23.5 while the
  package declares Node >=26. The temporary Playwright/Puppeteer browser
  caches are outside the repository.
- **Next safe step:** run one controlled all-engine scan, check the recorded
  versions and any new Sa11y check ids, then decide whether to refresh ACT
  mapping version provenance from that new evidence. Feature commit
  `67af0ede`; this handoff is the second commit. PR
  [#536](https://github.com/mgifford/open-scans/pull/536) uses `Fixes #360`.
## 2026-12-25 independent export evaluation and EARL coverage fix

- **Merged:** PR [#534](https://github.com/mgifford/open-scans/pull/534) is
  squash-merged as `8c6791ba` on 2026-12-25 (branch
  `docs/independent-evaluation-2026-12-25`, commits `c3e1ab19` and `82fd27d2`;
  the local and remote branches were deleted). This is evaluation-only
  follow-up; no live scan, default enablement or external reporting.
- **What changed:** Added independent evaluators
  `scripts/evaluate-earl-export.mjs` and
  `scripts/evaluate-technology-observation.mjs`, evaluation results under
  `docs/evaluations/2026-12-25/`, evaluator regression tests, docs links and
  status-semantics clarification. Fixed a real defect found by the first run:
  `engineOrderFor` in `scanner/earl-export.mjs` was unioning all installed
  engine versions keys into the requested engine list; coverage therefore
  listed unrequested engines and emitted false missing-capture reasons. Removed
  that source and added a regression test.
- **Verified:** `npm run lint` exit 0; targeted evaluation/regression tests
  42 pass, 0 fail; full `npm test` 1606 pass, 5 skipped, 1 fail (the known
  live `run-scan-output` Equal Access browser environment failure:
  `chrome-headless-shell (ver. 156.0.8078.47)` missing). Both EARL reports pass
  21/21 after the fix; issue-521/473 technology artifacts pass 55/55; the
  default-cap issue-436 technology artifact passes 54/54. JSON-LD expansion
  made 0 remote loader calls. Repeated exports were byte-identical; source
  report/observations hashes unchanged.
- **Findings:** historical EARL exports are partial and have no explicit
  outcomes; no real-report component candidates/groups were produced in the
  sample (only synthetic coverage); issue-473 technology artifact is 17.65 MB
  and the default-cap issue-436 file is 50.7 MB (pretty-printed), so storage
  remains a decision; `status: complete` means export completion, not
  detection coverage; legacy issue-436 has source `engineExecution.equalaccess`
  = notRun alongside 17,981 equalAccess observations. Not done: blind Goose-lab
  comparison, reviewed confirmed/rejected workflow, live opt-in scan, fleet
  analytics.
- **Next safe step:** review/merge PR #534; run one small opt-in live scan and
  repeat both independent evaluators against its artifacts; then decide
  whether to lower/compress the default output before wider opt-in use.

---

## 2026-12-24 optional EARL 1.0 JSON-LD export (#526)

- **Merged:** PR [#529](https://github.com/mgifford/open-scans/pull/529) is
  squash-merged as `4df1a07b` on 2026-12-24 (branch commits `4acb78f0` feature,
  `84726a8a` handoff, `eaadc9ca` main merge and `ed2876a5` ready-for-review
  handoff; issue #526 closed). The remote branch was auto-deleted and the
  verified local branch was removed. No production scan, schedule change,
  upstream comment or auto-merge was performed.
- **What changed:** `scanner/earl-export.mjs` builds a deterministic EARL 1.0
  JSON-LD graph from the redacted report/observations plus explicit execution
  metadata, using the pinned local context in `scanner/data/earl-context.json`.
  It stays opt-in (`--earl-export`, `OPEN_SCANS_EARL_EXPORT`, issue `EARL:` /
  `Earl export: yes`). It writes `earl.jsonld`, `earl-coverage.json` and a
  bounded `earl-evidence.json`; `report.html`/`report.md` link them only after
  generation and show an export-only failure note otherwise. All scan
  workflows copy optional files when present. `scanner/export-earl.mjs` is the
  no-rescan historical path. Explicit pass/cantTell/inapplicable detail is
  captured behind the opt-in from axe, ALFA, Sa11y and Equal Access; AccessLint
  passed counts remain aggregate-only and create zero named pass assertions.
  Verified vs candidate ACT mappings are separate. A default 10 000 assertion
  cap bounds output.
- **Verified locally:** `npm run lint` — exit 0. Targeted command over new
  EARL/capture/opt-in/CLI plus interactive-report, workflow-artifacts,
  assessment-collectors and parse-issue tests — **266 pass, 0 fail**.
  `npm test` — one run **1578 pass, 5 skipped, 0 fail**; a later run
  **1579 pass, 5 skipped, 1 fail** where the only failure was the existing live
  `tests/unit/run-scan-output.test.mjs` Equal Access browser step: `Could not
  find chrome-headless-shell (ver. 156.0.8078.47)`. That is an environment
  issue, not an EARL assertion. Workflow YAML parsed with PyYAML; actionlint
  is not installed. Synthetic renderer test compares committed
  `docs/examples/earl-export/` artifacts to the fixture output.
- **Tests cover:** explicit failure/pass/cantTell/inapplicable/untested,
  counts-only aggregate, same-target multi-engine, distinct same-selector
  targets, unresolved targets, colour scheme differences, verified/candidate/
  unmapped ACT mappings and version mismatch, cap omissions, skipped/failed
  engines, advisory observations, historical records, redaction,
  deterministic/non-mutating output and offline `jsonld.expand()` with a
  loader that throws on any remote fetch.
- **Unverified / known gaps:** no live scan used the opt-in; explicit
  untested is vocabulary only and no adapter emits it; checkpoint-reused
  results lose the in-memory explicit detail and are reported as partial or
  not-collected; the cap can omit outcomes; no lossless-interchange claim.
  The independent evaluator should work through
  `docs/EARL-EXPORT.md`'s checklist.
- **Main reconciliation (2026-12-24):** after #527 merged as `79a45c8b` (#530),
  `main` was merged into this branch. Conflicts in the four scan workflows,
  README, usage/handoff docs, `package.json`, the scan-request schema,
  `scanner/run-scan.mjs`, `scanner/parse-issue.mjs`,
  `scanner/interactive-report.mjs`, `scanner/assessment/collectors/capture.mjs`
  and their tests were resolved by keeping both opt-ins (flags, environment,
  issue keywords), both report links and both optional workflow copies.
  `npm run lint` — exit 0; combined targeted suite — **310 pass, 0 fail**;
  `node --test tests/unit/*.test.mjs` — **1604 pass, 5 skipped, 0 fail**
  (1609 tests). This merged branch has not run a live scan.
- **Next safe step:** evaluate exported artifacts with an independent JSON-LD
  consumer using the checklist in `docs/EARL-EXPORT.md` before enabling the
  export by default. Phase 1 is merged and no further code work is queued.

---

## 2026-12-24 technology and component evidence (#527)

- **Merged:** PR [#530](https://github.com/mgifford/open-scans/pull/530) is
  squash-merged as `79a45c8b` on 2026-12-24 (branch
  `feat/technology-observation-evidence-527`, handoff commit `89c5a6da`).
  Use `Refs #527` because the independent evaluation remains. No live crawl,
  production deployment, schedule change or external reporting happened.
- **What changed:** `scanner/technology-observation.mjs` builds an opt-in,
  bounded `a11y-technology-observation/1` artifact (`technology-observations.json`)
  from already-captured rendered HTML, observations and scan metadata. The
  single versioned catalogue `scanner/data/technology-signatures.json` now
  feeds both the legacy report context and the new detector. It records
  page-level technologies/layers, safe matched signals and evidence refs,
  observed/inferred/unknown versions, per-observation links with preserved old
  IDs and partial fingerprint input context, local DOM/ancestry evidence,
  component candidates, source candidates/hypotheses, candidate groups with
  distinct-site/state counting, coverage and caps. iframe/shadow-root targets
  do not inherit top-level technology; unresolved targets stay page-level.
  AccessLint counts-only/older evidence and blocked pages are not guessed.
  Opt in with `--technology-evidence`, `OPEN_SCANS_TECHNOLOGY_EVIDENCE`,
  issue `TECH:` / `Technology evidence: yes`. Conditional HTML/Markdown link
  and workflow persistence match the existing artifact pattern. Offline path:
  `node scanner/export-technology-observation.mjs <report.json>` using stored
  report/observations plus `dom-snapshots.json.gz` when present; no rescan.
- **Verified locally:** `npm run lint` — exit 0. Targeted command over new
  technology/opt-in/CLI plus interactive-report, workflow-artifacts,
  assessment-collectors, parse-issue, technology-context and repair-guidance
  tests — **274 pass, 0 fail**. `npm test` — **1574 pass, 5 skipped, 1 fail**.
  The sole failure is the existing live `tests/unit/run-scan-output.test.mjs`
  Equal Access step in this environment: `Could not find
  chrome-headless-shell (ver. 156.0.8078.47)`. No browser was installed or
  dependency upgraded. Workflow YAML parsed with PyYAML; actionlint is not
  installed. The synthetic docs example is checked against the renderer.
- **Coverage/tests:** synthetic fixture covers Drupal + GOV.UK Frontend,
  React/Vue/GOV.UK on one page, versionless WordPress, weak class lookalike
  (unknown), blocked page (unobserved), framework page with unrelated defect
  (page-stack only), iframe/shadow-root, same-site/state repeat, shared
  component candidate across two sites and different component with same
  rule. Tests cover caps, deterministic/non-mutating output, privacy/redaction,
  no raw script/cookie leakage, schema-required fields and offline CLI.
- **Unverified / known gaps:** Record a Goose Sighting blind comparison is
  **not** done; `reproduced`/`confirmed`/`rejected` statuses are vocabulary
  only (no reviewed workflow); theme identity/version not separately modelled;
  catalogue is small curated, no-match stays unknown; full fleet analysis
  stays in Vital Core; no live scan used the opt-in. The #526 EARL work merged
  separately as PR #529 (`4df1a07b`).
- **Next safe step:** both #530 and #529 are merged; evaluate the synthetic and
  real-scan artifacts with an independent reviewer, including a blind
  Goose-lab round before enabling either collection by default.

---

## 2026-12-20 explicit benchmark target scope (#522)

- **Merged:** PR [#523](https://github.com/mgifford/open-scans/pull/523) is
  squash-merged as `df966c95` on 2026-12-20 (branch commits `b8048d23` and
  `511e30d8`). The remote branch was auto-deleted; the verified local branch
  and the stale `docs/lessons-2026-12-16` branch were deleted after checking
  their contents against main. No public scan was triggered and no issue,
  manifest, report or schedule was changed.
- **What changed:** `scanner/parse-issue.mjs` treats a `Scope: Explicit target
  page.` declaration in `Scan configuration` as an opt-in exact scope. Only the
  dedicated `Target website` or `URLs` section counts; reference links stay out
  of scan targets and discovery is disabled even for one target. Missing,
  empty, invalid or conflicting exact scopes are rejected instead of falling
  back to legacy whole-body parsing. Issues without the declaration keep
  single-URL crawl discovery. Fixtures from #494 and #497 plus parser and
  dispatch tests were added; the contract is recorded in
  `docs/SCHEDULING-ARCHITECTURE.md`.
- **Verified:** PR CI `Lint and unit tests` and AccessLint passed. Before the
  merge, `node --test tests/unit/parse-explicit-target-scope.test.mjs
  tests/unit/parse-issue.test.mjs tests/unit/audit-dispatch.test.mjs
  tests/unit/scheduled-audit.test.mjs` — 146 pass, 0 fail. `npm test` — 1555
  pass, 1 skip, 0 fail (pre-existing public Sa11y fixture skip). `npm run lint`
  — exit 0. Before: the parser selected 3 URLs from #494 and #497 (both
  reference links included). After: exactly the one target in each fixture,
  `needsCrawl: false`, `crawlBaseUrl: null`. A newly planned #494 manifest
  freezes the one target with discovery disabled.
  A post-merge `npm test` on the docs-only `docs/lessons-2026-12-20` branch:
  1551 pass, 5 skip, 0 fail (`npm run lint` exit 0). Four Playwright tests
  skipped because `chromium_headless_shell-1248` is not installed locally.
- **Unverified / gaps:** no scheduled or public scan ran; treat the next normal
  scheduled run as a new baseline, not a gain or loss against the previous
  three-page totals.
- **Lessons and cleanup:** the #522 lessons are recorded in
  [LESSONS-LEARNED-2026-12-20.md](LESSONS-LEARNED-2026-12-20.md) (wrap-up PR
  [#524](https://github.com/mgifford/open-scans/pull/524), commit `9f9ecbc9`)
  and linked from the lessons index. Session temp files (issue dumps and PR
  body) were removed; only committed fixtures remain.
- **Next safe step:** check the next normal scheduled run's actual URLs and
  engine completion, and record it as the new baseline.

---

## 2026-12-16 Pages deployment follow-up

- **Issue:** PR #518 switched Pages to GitHub Actions, but `GITHUB_TOKEN`
  pushes from scan workflows do not trigger push-based workflows. Report
  commits therefore did not deploy: manual #493/#494/#495 scans succeeded and
  posted comments, but their report URLs returned 404 until a manual deploy.
- **Fix (PR [#519](https://github.com/mgifford/open-scans/pull/519), branch
  `fix/pages-dispatch-bot-reports`):** the report-publishing workflows
  (`scheduled-scan-queue`, `scan-request`, `scan-issue-queue`,
  `act-lab-weekly`, `performance-scan`, and non-deployment-triggered
  `scan-github-pages`) explicitly dispatch `deploy-pages.yml` after a
  successful push and hold `actions: write`; `scan-github-pages` guards against
  a deploy-trigger loop. Tests and `docs/SCHEDULING-ARCHITECTURE.md` updated.
  **Merged as #519.**
- **Verified:** manual dispatches succeeded for #493 (run 49866521465), #494
  (49866967947) and #495 (49866556193); the bot posted marker comments on all
  three. #494's first dispatch (49866540375) was cancelled by the job-level
  single-pending-job concurrency behavior and succeeded on re-dispatch. Manual
  deploy run 49908138887 succeeded under `build_type: workflow`; the #493/#494/
  #495 report URLs now return 200. `npm run lint` pass; `node --test
  tests/unit/workflow-artifacts.test.mjs tests/unit/pages-payload.test.mjs`
  16 pass / 0 fail.
- **Unverified:** the automatic dispatch from a scan workflow has not run yet.
- **Next safe step:** run one small manual timed scan and confirm the scan
  commit triggers exactly one `Deploy Reports to GitHub Pages` run and no
  `pages-build-deployment` run.

---

## 2026-12-16 Pages deployment and missing scan comments

- **Pages build storm:** the legacy branch-based Pages build (`build_type:
  legacy`, source `main`) ran on every push to `main`, including per-minute
  audit checkpoint commits. Switched the repository Pages source to GitHub
  Actions (`build_type: workflow`) via the API; only the path-filtered
  `Deploy Reports to GitHub Pages` workflow deploys now.
- **Workflow fix (PR [#518](https://github.com/mgifford/open-scans/pull/518),
  branch `fix/pages-action-deploy`):** the scheduler chains on
  `Deploy Reports to GitHub Pages` instead of `pages build and deployment`; the
  deploy path filter covers `scan-context.js`, `site-preferences.js`,
  `social-preview.svg` and `act-lab/**`; tests and
  `docs/SCHEDULING-ARCHITECTURE.md` are updated. **Merged as #518.**
- **Missing Monday/Tuesday comments:** #493, #494 and #495 (plus #496 and the
  Dec 14 #38 audit) did scan and publish reports (HTTP 200), but the comment
  step failed with the `Identifier 'path' has already been declared` error
  fixed by merged PR #517. Backfilled marker comments for #38, #493, #494, #495
  and #496 from the persisted manifests and report summaries. #38's Dec 14
  audit remains incomplete at 63/70 URL evaluations with recovery exhausted;
  its next occurrence is 2026-12-21.
- **Verified:** `npm run lint` pass; `node --test
  tests/unit/workflow-artifacts.test.mjs tests/unit/pages-payload.test.mjs`
  15 pass / 0 fail; `gh api repos/mgifford/open-scans/pages` shows
  `build_type: workflow`; report URLs return 200.
- **Unverified / gaps:** no report commit has triggered the Actions-only
  deployment since the setting change; no scheduled audit has run the comment
  step since #517 merged.
- **Next safe step:** review and merge PR #518 (do not auto-merge), then watch
  the next report commit (only `Deploy Reports to GitHub Pages` should deploy,
  with no `pages-build-deployment`) and the next scheduled audit comment.

---

## 2026-12-15 open PR wrap-up: audit comment path fix

- **Branch:** `fix/comment-path-variable` at `ebb44815`, PR
  [#517](https://github.com/mgifford/open-scans/pull/517). Clean tree, 1 commit
  ahead of `origin/main` (18 behind, automation commits only); not merged.
- **What changed:** `scheduled-scan-queue.yml` renames the comment-file variable
  to `commentPath` so the selector import's `const path = require('node:path')`
  no longer throws `Identifier 'path' has already been declared`;
  `tests/unit/workflow-artifacts.test.mjs` adds a structural regression test.
- **Verified:** `npm run lint` — pass (exit 0); `node --test
  tests/unit/workflow-artifacts.test.mjs` — 12 pass, 0 fail. PR #517 CI at
  `ebb44815`: Lint and unit tests pass, AccessLint pass (the PR records
  `npm test` 1540 pass, 1 skip, 0 fail; not re-run in this wrap-up).
- **Unverified / gaps:** no production run has exercised the fixed comment
  update; the Dec 14 audits (#493, #38) update their comments on the next
  retry/run after merge. The pre-existing `generate-reports-html` ISO-week
  timezone failure and optional `chrome-headless-shell` network-scan failure
  were not exercised.
- **Next safe step:** review and merge PR #517 (do not auto-merge), delete
  `fix/comment-path-variable`, then confirm the next scheduled audit updates its
  comment without the SyntaxError.

---

## 2026-12-13 reporting consolidation

Merged #507–#514:

- Shared report summary and comment renderers (`scanner/report-summary.mjs`,
  `scanner/issue-summary-comment.mjs`, `scanner/finding-keys.mjs`).
- Historical comparison now uses prior-report fingerprints, per-engine
  comparable subsets, and fingerprint/grouping version guards.
- Real engine versions are collected (including Equal Access and AccessLint);
  mixed versions across checkpoint recovery are retained as
  `engineVersionsObserved`.
- SCAN and AUDIT comments share metrics/trends and only HTML + GitHub Markdown
  report links; audit comments deduplicate by marker.
- `report.json` carries `reportSummary`; HTML/Markdown use canonical engine
  versions and advisory counts, and HTML/Markdown gained grouped advisory
  sections.
- AccessLint remains MIT-licensed and supported.

**Verified:** live #401 audit finished 50/50 with real engine versions and the
new comment format; `npm test` on `main` 2026-12-13: **1539 pass, 1 skip,
0 fail**; Playwright Chromium validation of the #401 report with the canonical
summary passed (no axe violations light/dark, 320px reflow, no-JS, print,
forced colours; `color-contrast` incomplete, not a pass).

**Unverified / follow-ups:** broader HTML/Markdown section reordering and
disclosure tuning; a reusable before/after fixture carrying `reportSummary`;
cross-browser/screen-reader validation; historical comment/report migration
(not rewritten by design). The recurring `SATURDAY:` issue #401 remains open and
should stay open for future occurrences.

### Open follow-ups

Nothing below is approved for an unattended production run. These are the
remaining evidence and integration tasks, in the order a future session should
consider them.

- [ ] **Multi-week #401 evidence.** The 24-hour objective has one controlled
  all-engine audit (50/50 URLs, 35m24s), not a scheduled series. Collect
  consecutive occurrences before claiming the objective is met.
- [ ] **Live conforming-control comparison.** Capture a fresh reference
  snapshot and compare the existing #401 audit evidence. Do not launch a new
  workflow solely to exercise the comparison. Requires maintainer approval.
- [ ] **Independent review of the six curated controls.** They remain
  unreviewed upstream. A reported failure against a control is a
  reference-review requirement, not a confirmed false positive.
- [ ] **Screen-reader, Firefox and WebKit verification.** The new control and
  evidence report surfaces were checked only in Chromium with axe; 320px,
  forced-colours and no-JS were checked separately.
- [ ] **Browser interaction state.** Natural-language interaction instructions
  for the filter and disclosure controls are not executed. Those expectations
  stay `insufficient-execution-evidence`.
- [ ] **`role` and `text` reference locators.** They cannot be resolved from an
  engine locator alone and remain unmatched or unsupported.
- [ ] **Cross-project target identity.** Open Scans DOM target ids and Goose
  occurrence fingerprints are not unified; locator matching is the fallback.
- [ ] **Per-target manual-review retention.** Axe incomplete outcomes remain
  counts. Equal Access potential/manual items are kept per target in
  `equalAccess.reviewItems` but are not observations.
- [ ] **Phase 5 complementary evidence.** Guidepup/AI evidence consumption,
  assistive-technology integration and shared evidence with Accessibility
  Skills are assessed but not implemented. Do not add a second AI evaluation
  framework.
- [ ] **`ai-home` boundary.** Its public README returned 404 on 2026-12-11, so
  no dependency was assumed. Recheck only if a public contract appears.
- [ ] **Historical report republishing.** Existing published reports were not
  rewritten after generator/report-language changes. Republishing is a separate
  maintainer decision.
- [ ] **ACT laboratory refresh.** The committed `latest*.json` has zero resolved
  targets and is labelled `insufficient-evidence`; the next scheduled ACT run
  should replace it with fresh target evidence.

---

### 2026-12-11 (wrap-up protocol: explicit no-op exit)

- **Branch:** `wrap-up/2026-12-11` (draft PR
  [#499](https://github.com/mgifford/open-scans/pull/499), docs only). Checkpoint commit
  `7a15863c`, plus this handoff entry. No code, scan or upstream change.
- **Trigger:** the weekday checkpoint found `main` clean at `624e026c` (0
  uncommitted, 0 ahead/behind after fetch, 0 stashes, 0 open PRs), so there was
  nothing to wrap up. `npm run wrap-up`, `git worktree list` and the
  merge/rebase markers confirmed it.
- **Changed:** `docs/SESSION-WRAP-UP.md` gains step 0 — when there is nothing
  to wrap up, report and stop, and do not run the suite against an empty diff
  or manufacture a commit or handoff entry. It now also states that the scan
  workflow commits checkpoint artifacts to `main`, so ahead/behind is only true
  as of the last fetch and the checkpoint below names the last
  handoff-relevant merge, not the current head.
  `docs/LESSONS-LEARNED-2026-12-11.md` gains lessons 13 and 14 and two
  preventive actions.
- **Verified:** `npm run lint` — pass, exit 0. `npm run wrap-up` at
  2026-12-11T21:30Z — `main`, 0 uncommitted, 0 ahead/behind, 0 stashes, 0 open
  PRs. One worktree only; no in-progress merge/rebase; no conflict markers.
- **Not verified:** no unit tests run (docs-only change, no code touched); the
  new step 0 has not yet been exercised by a later cleanup, and "no empty PR"
  remains a convention rather than an enforced check. The pre-existing
  `generate-reports-html` ISO-week timezone failure and the optional
  `chrome-headless-shell` network-scan failure were not exercised.
- **Next safe step:** review and merge draft PR
  [#499](https://github.com/mgifford/open-scans/pull/499), then delete
  `wrap-up/2026-12-11`; a future quiet checkpoint should take the new step 0
  path.

---

### 2026-12-11 (conforming controls, published manifest and false-positive investigation)

- **Branch:** merged as PR
  [#491](https://github.com/mgifford/open-scans/pull/491) (squash commit
  `6cd130e5`) on 2026-12-11. No production scan, upstream issue or Goose
  repository change.
- **Purpose:** consume the now-published `known-controls-published/1` manifest,
  investigate engine behaviour against conforming controls and keep potential
  false positives separate from confirmed ones.
- **Contract verification:** the control manifest was not available when the
  previous session merged. It is now published. All seven endpoints returned
  200 on 2026-12-11 and were validated: control manifest
  `3aad232d345d…`, canonical registry `797e8cf8f5d7…`, control schema
  `64f8f1e0040f…`, defect manifest `27bfbee31595…`, fixtures
  `66c7c4e7c470…`, provenance `1f2ec22ca086…`, reviews `ce199ee667fb…`.
  The actual counts are 6 curated controls, 9 curated expectations, 16 derived
  ACT examples and 36 comparison-control relationships.
- **Ingestion:** `scanner/goose-reference.mjs` now validates the published
  control manifest, expands each curated WCAG expectation into its own
  comparison (`control:<id>:<criterion>`), reuses ACT fixture expectations by
  `fixtureId` instead of executing them twice, and preserves comparison-control
  relationships without counting them as independent controls.
- **Snapshots:** `scanner/reference-snapshot.mjs` and
  `scanner/capture-reference.mjs` retrieve the documented endpoints through an
  HTTPS origin/path allowlist, validate redirects, cap response size and time,
  and record URL, HTTP status, ETag/Last-Modified, retrieval time, SHA-256,
  schema version, validation status and counts. Cached data is used only when
  explicitly supplied and stays labelled `previously-cached`.
- **Comparison:** execution records are explicit. A "not reported" observation
  is derived only when the engine executed, the target was reached and the
  required state was established. Natural-language interaction instructions are
  not executed. Direct WCAG claims are labelled separately from ACT mappings.
  Ambiguous locators, frame/shadow context mismatches and unverified mappings
  require investigation rather than becoming false positives.
- **Reporting:** `scanner/control-matrix.mjs` adds the accessible
  **Conforming controls and potential false positives** matrix, with engines
  alphabetical, per-requirement cells, preserved multiple observations and
  links to the supporting comparison. The report now carries the exact heading
  **Reporting more errors does not mean an accessibility engine is better.**
  A zero confirmed count is shown as **None established**, never as validation.
  Synthetic observation artifacts are labelled **Illustrative observations**.
- **Review and history:** reviews must name the reference revision and engine
  version. `scanner/control-history.mjs` compares two comparison artifacts and
  attributes change to reference/engine/environment/mapping/interaction
  confounders. A resolved false positive needs a bound review and comparable
  retest.
- **External collections:** `scanner/reference-collections.mjs` is a small
  adapter boundary; `docs/ADDING-EDUCATIONAL-COLLECTIONS.md` explains how the
  next collection is added without duplicating comparison logic. No external
  collection is configured or scanned.

**Verified**

- `npm run lint`: pass.
- PR [#491](https://github.com/mgifford/open-scans/pull/491) CI: AccessLint
  pass, `bdd-acceptance` pass in 1m56s, `Lint and unit tests` pass in 3m28s.
- `npm test`: 1,506 pass / 1 skip / 0 fail, exit 0 (duration 63.2 s). One
  earlier full run had a live-network failure in the known-flaky
  `run-scan-output` test; the test passed in isolation (`2 pass / 0 fail`). The
  failure is in the external page fetch, not in the new reference code.
- Live reference snapshot captured on 2026-12-11 with all documents
  `retrieved-valid` and `usableForReferenceComparison: true`.
- Reported preview generated from the published snapshot and a synthetic
  observation artifact. The reviewed-fixture preview (`scanner/compare-reference.mjs`)
  produced 6/6/6 controls available/reached/evaluated, 2 potential false
  positives, 0 confirmed false positives, and the **None established** wording.
- `npm run validate:remediation-report -- --report=.tmp/report-preview/issue-461.html --browser=chromium`:
  pass after regenerating the fixture with the new heading. The fixture is
  2,098,042 bytes in 58.2 ms.
- Chromium/axe validation of the preview: light and dark zero WCAG A/AA
  violations, 320px reflow (`scrollWidth === clientWidth`), forced-colours
  emulation, no-JS path with 6 matrix rows and 45 comparison records, and the
  engine filter reducing the visible records.
- New tests cover ingestion, unsupported schema, duplicate ids, unsafe URLs,
  missing optional collections, ACT de-duplication, comparison relationships,
  exact/ambiguous locators, frame context, environment mismatch, verified and
  unverified mappings, expected pass/inapplicable/failure outcomes, explicit
  pass, execution silence, unsupported interaction, execution error, target not
  reached, review binding/staleness/contradiction, matrix semantics, no-JS and
  screen-reader-facing table markup, snapshot provenance, cache, digest change
  and historical control evidence.

**Unverified / known gaps**

- No production Goose control comparison. The preview observations are
  synthetic and the report says so.
- The six curated controls are not independently reviewed upstream, so a
  reported failure is a reference-review requirement, not a confirmed false
  positive.
- No screen-reader, Firefox or WebKit verification of the new report. The
  browser check used Chromium and axe; this is not a screen-reader pass.
- Natural-language interaction instructions for the filter and disclosure
  controls are not executed. Those expectations stay
  `insufficient-execution-evidence` unless a future execution records the state.
- `role` and `text` reference locators cannot be resolved from an engine
  locator alone and remain unmatched or unsupported.
- No multi-week issue #401 evidence was added. The existing 24-hour objective
  remains unverified over a series.

**Next safe step**

- The ingestion and report contract are merged. The remaining production step
  is to capture a fresh reference snapshot and compare an existing #401 audit,
  rather than launching a new workflow. Obtain maintainer approval first; do not
  run a production workflow solely to test the comparison.

### 2026-12-11 (accessibility evidence, false positives and ACT alignment)

- **Branch:** merged as PR
  [#488](https://github.com/mgifford/open-scans/pull/488) (squash commit
  `0694652e`) on 2026-12-11. No production workflow was launched and no upstream
  issue was submitted.
- **Purpose:** extend Open Scans so finding volume is distinguishable from
  testing quality, without ranking engines or collapsing evidence dimensions.
- **New evidence model:** `scanner/evidence-model.mjs` defines reference
  expectation, execution status, observed outcome and reviewed conclusion; the
  comparison classifier refuses to treat an execution error as a pass, silence
  as an explicit pass, an unmatched finding as a false positive, or a review
  request as a failure.
- **Original engine claim:** `scanner/observations.mjs` now retains original rule,
  outcome, severity, message, documentation URL, standards references,
  confidence, native classification, configuration and mapping provenance. The
  `a11y-observation/1` schema is additive; advisory and manual-review
  observations are no longer normalized into violations.
- **Report language:** ordinary reports now carry `#evidence-summary` near the
  overview and `#finding-volume` before Human assessment. A scan without
  independent review says **Not independently assessed**; it never prints "0
  confirmed false positives" as validation. `Changes` can render a compact
  history comparison with confounders and "not observed is not fixed".
- **Methodology:** public page `methodology.html` (generated by
  `npm run build:methodology`) and `docs/METHODOLOGY.md`. It covers false
  positives, false negatives/false assurance, Goodhart's Law, public fixture
  limits, hypothetical charts and the illustrative investigation-cost
  calculator. The four referenced sources were verified on 2026-12-11.
- **ACT laboratory:** `scanner/act-lab/outcome-matrix.mjs` and
  `render-report.mjs` add expected-pass and expected-inapplicable visibility,
  explicit-pass/non-reporting separation, mapping provenance, unsupported/not
  executed/error/target-not-reached separation and a static accessible report at
  `act-lab/index.html`. A run with no resolved target is now
  `insufficient-evidence`; the existing committed `latest*.json` evidence was
  re-labelled without changing any count.
- **Goose integration:** `scanner/goose-reference.mjs` and
  `scanner/compare-reference.mjs` consume the published `known-defects/1`,
  `known-defects-published/1`, `act-lab-fixture/2`,
  `act-lab-provenance/1` and `fixture-review-index/1` manifests offline. Every
  comparison carries the dataset digest and fixture revision. No published
  conforming-control manifest exists; `open-scans-control-fixture/1` is an
  explicitly synthetic test contract, not a guessed Goose endpoint.
- **Longitudinal:** `scanner/history-compare.mjs` adds comparability/confounders
  and change classification. `scanner/false-positive-history.mjs` separates
  upstream engine corrections, Open Scans integration corrections, mapping,
  fixture-expectation, reporting-policy and unresolved discrepancies.
- **Engine profiles:** `scanner/data/engine-profiles.json` and
  `docs/ENGINE-PROFILES.md` document the five operational engines, versions,
  scope, configuration, ACT claims, philosophy only where documented, known
  limitations and sources. Axe now includes `wcag22a`/`wcag22aa` tags.
- **Scheduling:** audit manifests now record `engineVersions`; issue-comment
  engine coverage remains unchanged. A regression test locks issue #401's
  `ALL` title against the body's "Default" option. No scheduler frequency,
  concurrency or workflow was added.

**Verified**

- `npm run lint`: pass.
- `npm test`: 1,450 pass / 1 skip / 0 fail, exit 0 (duration 63.6 s). One earlier full run had a live `run-scan-output` network
  failure; the isolated test passed on rerun, and the final full run passed.
- `node scripts/render-report-fixture.mjs` for issue #461 produced 2,098,024
  bytes in 86.1 ms.
- `node scripts/validate-remediation-report.mjs --report=.tmp/report-preview/issue-461.html --browser=chromium`:
  pass (25 cards, 5 filters, no-JS path, downloads, light/dark axe zero
  violations with 2 incomplete contrast checks each, 320px reflow, print and
  forced colours).
- Chromium/axe validation of `methodology.html`: light/dark zero violations,
  320px reflow, forced-colours emulation, no-JS calculator defaults 75 / 25 /
  3.125 / 2,500 and JS update to 200 / 100 / 12.5 / 12,000.
- Chromium/axe validation of `act-lab/index.html`: light/dark zero violations,
  320px reflow, no-JS matrix 37 rows, status `insufficient-evidence` visible.
- Chromium/axe validation of a synthetic Goose reference report: light/dark zero
  violations, 320px reflow, filter reduced 2 records to 1, no-JS kept both
  records visible, confirmed and unreviewed states both present.
- Post-merge Pages deployment
  [run 48840473264](https://github.com/mgifford/open-scans/actions/runs/48840473264):
  success in 1m59s. Live checks returned 200 for
  <https://mgifford.github.io/open-scans/methodology.html> (heading, charts,
  calculator present) and <https://mgifford.github.io/open-scans/act-lab/>
  (matrix and `insufficient-evidence` status present).
- `npm run validate:display-preferences`: pass.
- PR [#488](https://github.com/mgifford/open-scans/pull/488) CI passed before the
  final reference-report commit: AccessLint pass, Lint and unit tests pass,
  bdd-acceptance pass. The final code run is 1,450 pass / 1 skip / 0 fail; the
  PR checks re-run after the last commit.
- New tests cover classification, deduplication preservation, original claims,
  advisory/review outcomes, ACT matrix statuses, Goose manifests/fingerprints/
  reviews/interactions, historical confounders, false-positive resolution,
  engine profiles and report language.

**Unverified / known gaps**

- No screen-reader, Firefox or WebKit verification of the new pages or report
  components.
- No multi-week evidence that issue #401 completes every intended engine within
  24 hours. One all-engine 50-URL audit completed in 35m24s; this is not a
  multi-week series.
- No live Goose comparison. The current Goose records are automatically
  reproduced but not independently reviewed, so confirmed false positives remain
  unknown.
- No published Goose conforming-control manifest; synthetic controls only.
- Cross-project target identity is not unified; locator matching is the fallback.
- Axe incomplete and Equal Access potential/manual outcomes remain counts, not
  per-target observations.
- The committed ACT `latest*.json` still has zero resolved targets; it is now
  labelled `insufficient-evidence` and must not be presented as an ACT outcome.
- No live production scan has exercised the new report evidence panel; the
  issue #461 fixture and synthetic reference fixture were used instead.

**Next safe step**

- No further action required for this work. The merge and live Pages
  verification are recorded. The next scheduled ACT laboratory run will replace
  the committed `insufficient-evidence` evidence with fresh target evidence; do
  not launch a production scan solely to test presentation.

---

### 2026-12-11 (local time, issue-edit dispatch, Node 26)

- `scheduler.timeZone` defaults to `America/Toronto`; occurrences are local
  midnights, deadlines are absolute, DST is handled by local-date conversion.
  `OPEN_SCANS_TIME_ZONE` overrides it. Manifests store `timeZone` and
  `scheduledForLocalDate`; comments and health render the zone.
- The dispatcher also runs on `issues: [opened, edited, reopened]`, so editing
  #401 (or any timed issue) plans immediately instead of waiting for cron.
- Node 26 is the CI runtime, `.nvmrc`, and `engines`; README updated.
- Legacy `needsCrawl:false` + `crawlBaseUrl` manifests are treated as crawl
  audits so the old #401 manual audit does not resume as a one-URL scan.
- Verified: timezone/DST/config/comment/health tests, workflow structural tests,
  full suite. Not yet verified live: issue-edit dispatch and Node 26 CI.

---

### 2026-12-11 (Stage C1): independent engine retries

- Stacked on PR #485 (Stage B) as PR #486. Adds `scanner/engine-retry.mjs`:
  classify each engine from the existing result, on resume fetch once and run
  only the failed engines, merge preserved successful results, recompute
  duplicate/overlap/corroboration, and record evaluation identity in the
  checkpoint envelope.
- A URL with a retry-pending engine is no longer counted as completed; the
  audit remains retryable. `manifest.engineCoverage` and the issue comment show
  per-engine planned/completed/retry/unsupported counts.
- Evaluation envelopes are stripped before report generation, so report schemas
  are unchanged.
- Not implemented: real bounded URL batches/multiple batches per worker, engine
  capability registry, per-engine retry budgets.
- Verified by unit tests and the full suite; a live forced engine failure has
  not been run.

---

### 2026-12-10 (Stage B): acknowledged remote checkpoints

- Builds on Stage A (`c4642e2d`) and the lease/replay follow-up (`3db256e6`).
- `scanner/publish-checkpoint.mjs` publishes immutable checkpoint segments
  every `batch.checkpointIntervalSeconds` (60 s), commits and confirms a push
  before advancing its offset. Segments are `audit-state/.../checkpoints/
  segment-<timestamp>-<attempt>.ndjson.gz` and contain the header plus only new
  complete result lines.
- `audit-worker prepare` restores acknowledged segments; `finalize`
  consolidates/deletes them and removes the checkpoint directory after complete
  publication. Stale attempts stop after re-reading the manifest following a
  rebase.
- Maximum work at risk: one interval plus push latency. Duplicate segments are
  harmless (URL de-duplication).
- The dispatcher reconciles active leases against their Actions run status: a
  completed/cancelled run releases immediately; an in-progress run keeps its
  lease; the 180-minute TTL is only a fallback.
- Verified locally with a bare-repository push → fresh-clone → prepare restore
  test and a stale-attempt test.
- **Verified in Actions:** run 48677438816 was cancelled after 3 segments / 6
  results; the next dispatch released the lease from the run status, re-reserved
  the same audit as attempt 2, restored the segments and completed 50/50 with
  `reusedEvaluations: 6`, `failures: 0`; checkpoint tree removed. Run
  48679772416 took 31m25s for the resume.
- First hourly scheduled run on main (48774570249): #189 45/45 complete; #68
  99/100 partial with a queued retry; capacity 2/2.
- Storage: 31 segment commits / 199,976 compressed bytes for the 50-URL audit;
  Git history retains them. Stage D must bound history growth.
- Full suite: 1359 pass / 1 skip / 0 fail (pending final CI).

---

### 2026-12-10 (Stage A): production blocker and recovery hardening

- PR #483 (merged as `c4642e2d`; follow-up #484 carries the lease guard,
  replay script and this evidence). The first production dispatch of the merged scheduler
  ([run 48658576640](https://github.com/mgifford/open-scans/actions/runs/48658576640))
  created and pushed the #401 manual audit, then **never created the scan
  job**. A probe showed `max-parallel` must be a number:
  `fromJSON(needs.prepare.outputs.max_workers)` works; the string form is
  rejected and the run fails after `prepare`.
- Fixed: `max-parallel`; frozen `needsCrawl`/`crawlPageCount` (single-URL audits
  had silently lost discovery); one unfinished audit per issue; global and
  per-origin capacity from active leases; recovery exhaustion from failures
  only, not wall-clock; torn-checkpoint repair and corrupt-prefix recovery;
  revision-guarded worker finalize.
- Added safe post-scan phase diagnostics (`scan-diagnostics.mjs`): phase,
  duration, memory and handle types, no environment or page content.
- Tests: full suite 1351 pass / 1 skip / 0 fail; workflow test rejects the
  string `max-parallel`. The historical hang was not reproduced: the 2026-11-22
  report data replays through the current report stages in ~170 ms.
- Operationally verified on a throwaway branch: run 48661678166 completed
  issue #401 end-to-end in 35m24s — 50/50 URL evaluations, coverage complete,
  publication complete, lease released; discovery excluded 44 root/sibling
  URLs; a second dispatch during the scan was skipped as `lease-active` with
  capacity 1/2. The throwaway report/state and its issue comment were removed
  afterwards.
- Remote checkpoints, engine-level retries, real batches and the public
  dashboard remain Stage B–D.
- Docs: `docs/SCHEDULING-ARCHITECTURE.md` §1.1, §1.2, §3.2, §3.3, §12;
  `docs/RELIABILITY-HANDOVER.md` Stage A.

---

### 2026-12-10 (resilient scheduling): occurrence-based, recoverable audits

- Branch `feat/resilient-scheduling`, based on `origin/main` at `96d1a29b` and
  **merged as PR #480** (squash commit `dba5aa95`). The merge activates the
  hourly dispatcher on `main`; no scheduled run has used it yet.
- Verified from the Actions logs: runs 47622843976, 47776404909 and 48289000840
  all reached `Successfully scanned: N/N URLs` and then produced no output for
  5–6 hours. The 2026-12-09 exit 137 occurred exactly 130 minutes after the
  `timeout --kill-after=30s 130m` wrapper started, so it was an external kill,
  not evidence of OOM. That run also crawled `/dot-gov-scans/`, a sibling
  GitHub Pages project, because the crawler filtered by origin only.
- New modules: `scheduler-config`, `scheduled-audit`, `audit-state-store`,
  `scan-checkpoint`, `scope`, `plan-audits`, `audit-worker`, `audit-comment`
  and `scheduling-health`, plus `scheduler.config.json`.
- The timed workflow is now an hourly lightweight dispatcher plus bounded
  worker jobs. State lives in `audit-state/`; per-URL checkpoints allow
  `--resume`; a failed scan still publishes what it has; one marker comment per
  audit; the dispatcher writes an accessible scheduling-health job summary.
- PR #480 CI: **Lint and unit tests pass**, **bdd-acceptance pass**, AccessLint
  pass; the post-merge push to `main` re-ran the same checks. The scheduled-scan
  workflow itself has not been executed.
- Verified: `npm run lint` pass; `npm test` 1337 pass / 1 skip / 0 fail (exit 0) with
  `PUPPETEER_EXECUTABLE_PATH` set to the installed Playwright Chromium, as the
  scheduled workflow does. Without it the pre-existing `run-scan-output` test
  fails in `accessibility-checker` cleanup.
- Not verified: no real Actions run of the new workflow, no live scan, no
  SIGKILL interruption test, no screen-reader or forced-colours check of the new
  comment/summary, and no operational evidence for the 24-hour target. The
  post-scan hang was not reproduced or profiled.
- Next safe step: watch the first hourly dispatcher run (or dispatch one issue
  manually) and confirm the manifest, lease, checkpoint, comment and job
  summary; then profile `generateInteractiveHtml` with the issue #401
  checkpoint.
- Details: `docs/SCHEDULING-ARCHITECTURE.md`, `docs/RELIABILITY-HANDOVER.md`.

---

### 2026-12-09 (display preferences): site-wide theme contract

- Branch `feat/display-preferences`, based on `origin/main` at `340677d3`;
  merged as PR #475. Replaces the per-page theme toggles and the separate
  `open-scans-theme`/`report-theme` keys with one contract:
  `open-scans-display.v1`, `system|light|dark`, System = no key and no
  `data-theme`.
- `site-preferences.js` is the single client implementation, loaded in the
  `<head>` of the home page, reports index and trends page; generated reports
  inline the same file so they stay self-contained. Old keys are ignored, so
  users start in System rather than inheriting a boot-written value.
- The UI is a labelled native select (System/Light/Dark) plus a `role="status"`
  message. System removes the stored key and resumes OS following; boot never
  writes storage; storage denial still applies the theme for the page and says
  it could not be saved.
- Fixed while in the area: trends dark "no data" contrast (2.71:1), chart label
  contrast and 8px labels on the home page, dark theme for the reports index,
  320px reflow on the home page and reports index, `color-scheme`,
  `prefers-contrast` (more/less/custom), forced-colours chart/sparkline colours,
  reduced-motion spinner, the LinkedIn Label-in-Name mismatch and footer link
  underlines.
- Verified locally: `npm run lint` pass; both browser validators pass
  (`validate:display-preferences` and `validate:remediation-report` on the
  regenerated fixture); axe 0 violations in light/dark on all four surfaces;
  320px `scrollWidth === clientWidth`; storage-denial and no-JS paths checked.
  `npm test`: 1,235 pass, 1 skip, 1 fail in the live
  `run-scan-output.test.mjs` scan (`accessibility-checker` ACHelper), which is
  unrelated to these files and failed on rerun; the preceding full run before
  the documentation edits was 1,236 pass, 1 skip, 0 fail.
- Report cost: issue #461 fixture 2,055,109 -> 2,057,864 bytes (+0.13%),
  gzip 188,439 -> 189,298, DOM 14,012 -> 14,016, inline JS 109,491 -> 111,562.
  Site pages load one 3,214-byte script; reports add no request.
- Unverified: screen readers, real OS theme changes, Firefox/WebKit, and
  `prefers-contrast: less` (cannot be emulated in Playwright Chromium).
- CI on PR #475: AccessLint pass; Lint and unit tests pass; bdd-acceptance pass. Merged.
- Next safe step: run both validators against the deployed Pages URL; no
  migration of the old theme keys is needed.

---

### 2026-12-09 (final wrap-up)

- All session PRs #475–#478 are merged. This handoff update is the only
  outstanding review item; there is no code work in progress.
- Local branches from this session and from earlier merged work were deleted;
  remote session branches were pruned. Session scratch files were removed from
  `.tmp`; only the pre-existing 2026-12-08 scratch files remain there (ignored).
- Final verified state: `npm test` 1,240 pass / 1 skip / 0 fail; `npm run lint`
  pass; `validate:remediation-report` pass; `validate:display-preferences` pass;
  deployed Pages preference check pass (System default, Dark persists across
  pages, System reset clears the key).
- The historical issue-473 report was not republished; new reports use the
  corrected FPC mapping. Republishing it remains an explicit follow-up decision.
- Next safe step: merge this handoff update. No other work is queued.

---

### 2026-12-09 (post-merge): deployment and a regenerated report

- `main` is `20e4c0a7`; #475, #476 and #477 are merged.
- Deployed Pages check (Chromium): home page starts in System with no stored
  key; choosing Dark persists across a navigation to `reports.html`; choosing
  System removes the key and the `data-theme` attribute. `site-preferences.js`
  is served from the site root.
- Regenerated `reports/issues/issue-473/2026-12-09T08-57-25-210Z/report.html`
  from its existing artifacts with the current generator
  (`scripts/render-report-fixture.mjs`). The contrast card's "Who is affected"
  now lists Limited Vision only; `npm run validate:remediation-report` passed on
  the regenerated file (10.2 MB).
- The published historical report was **not** replaced. Republishing it would
  be a separate decision; new reports pick up the correction automatically.
- Next safe step: decide whether to republish historical reports, and run the
  report validator on the next report generated by the deployed workflow.

---

### 2026-12-09 (FPC attribution): contrast is Limited Vision

- Branch `fix/fpc-attribution-main`, rebased on `main` at `af1ba6a4` after #475
  merged; merged as PR #476.
- The live issue-473 report attributed a contrast failure to "Without Vision"
  (1.0% — ~3,400,000). That figure is the CDC's old "blind or visually impaired
  (40+)" estimate, not a count of people with no functional vision, and contrast
  does not help people who do not perceive it.
- `getFpsData()` now uses SC-level mappings: 1.4.3/1.4.6/1.4.11 and the
  text-scaling SCs map to Limited Vision; 1.4.1 maps to Limited Vision +
  Without Perception of Color; other SCs fall back to the disability groups.
  Contrast no longer lists Without Vision or colour perception.
- Vision prevalence now uses CDC VEHSS 2024: Without Vision 0.21% / ~706,000
  (blindness, best-corrected acuity 20/200 or worse); Limited Vision 1.89% /
  ~6,443,000 (impairment 20/32 to >20/200). Definitions explain that legal
  blindness is not the same as no functional vision and that acuity estimates
  exclude contrast-sensitivity and visual-field loss. Other categories are ACS
  2023 proxies and are labelled as context, not benefit counts.
- "Who is affected" now includes per-category definitions, a scope note and
  source links. User-facing "Functional Performance Specifications" is renamed
  to Functional Performance Criteria (FPC). Contract and sources:
  `docs/FUNCTIONAL-PERFORMANCE-CRITERIA.md`.
- Verified: `npm test` 1,240 pass / 1 skip / 0 fail; `npm run lint` pass;
  `npm run validate:remediation-report` pass on the regenerated issue #461
  fixture; `npm run validate:display-preferences` pass. Fixture: 2,091,136
  bytes (gzip 194,308), 14,175 elements, 111,562 inline JS bytes.
- Historical published reports (for example issue-473) keep the old text until
  they are regenerated; the change applies to future report generation. No
  scanner evidence changed.
- Lessons from the preference work and this correction are recorded in
  `docs/LESSONS-LEARNED-2026-12-09.md` (merged as #477).
- The post-merge deployment check and regenerated issue-473 validation are
  recorded above. Historical reports still show the old wording until
  regenerated.

---

### 2026-12-08 (wrap-up): Phase 1 merged and verified at the merge commit

- Phase 1 of the remediation-first report merged as `c5452d80` (#467). At that
  checkpoint, local `main` was clean and in sync with `origin/main`, with no
  stashes, nothing ahead of `main` and no other open PRs.
- Verified at `c5452d80` (Node v24.22.3): `npm run lint` exit 0;
  `node --test tests/unit/*.test.mjs` → 1205 tests, 1204 pass, 0 fail, 1 skipped
  (the environment-conditional Sa11y headless fixture, `# SKIP`). The tree is
  identical to the tested branch head `57685f0b`.
- The pre-existing `generate-reports-html` ISO-week timezone failure did not
  reproduce in America/Toronto. That is not evidence it is fixed; keep the known
  failure in mind when running elsewhere.
- Unverified: browser/assistive-technology testing, axe-core on the fixture,
  forced-colours and print rendering, and task-based usability evaluation. No
  accessibility or WCAG conformance claim is made for the new report.
- Next safe step at that checkpoint: Phase 2 cross-engine remediation grouping
  (`link-name`/`SIA-R11` and `image-alt`/`SIA-R2`) without double-counting
  distinct targets.

---

### 2026-12-09 (report IA): action-first revision

- Branch `feat/report-action-first-ia`, stacked on
  `feat/repair-guidance-dialog`; PR pending. Main is `34da6d7b`.
- Review of issue #473 found axe common issues and priority actions buried
  behind the backlog and verbose cards. New order: overview -> compact priority
  fixes -> Most common issues (axe) -> Pages to check first -> shared fixes
  (collapsed) -> native findings (engine accordions collapsed) -> remediation
  backlog (collapsed) -> beyond AA (collapsed) -> changes -> human assessment ->
  supporting evidence.
- Priority cards show action title, page count, reporting engines and direct
  evidence/issue links; impact, reasons, guidance and member evidence are in one
  disclosure. Added concise titles for `meta-viewport` ("Allow text zooming")
  and other common axe rules.
- Most common issues table: top six axe rules by pages, counts/severity and
  evidence links. Pages table: top five reliable pages with direct external
  links for independent validation. Old engine headings renamed "All … findings".
- Secondary sections are native `<details>`; deep links open them. The manual
  assessment notice moved lower. Copy-failure details no longer emit the empty
  "Expected Behaviour" placeholder. Page titles are decoded/normalized.
- Issue #461: HTML 2,055,109 bytes (gzip 187,003), 14,015 elements, 5-run
  median 53.0 ms. Issue #473 Chromium check: 320px reflow 320/320; all secondary
  sections collapsed; browser validator passes.
- Tests: 236 report-related (235 pass, 1 skipped); lint, catalogue and browser
  validation pass.
- Not verified: actual screen reader, Firefox/WebKit, task usability. The
  action-first structure still needs human developer review.

---

### 2026-12-08 (repair guidance): dialog and form-label slices

- Branch `feat/repair-guidance-forms`, stacked on
  `feat/repair-guidance-dialog` and `feat/report-browser-validation`; PR pending.
  Main is `34da6d7b`.
- `scanner/repair-guidance.mjs` resolves `dialog-name` -> `dialogs` /
  `dialog-unnamed` and `form-control-name` -> `forms` / `form-no-label` from the
  ACCESSIBILITY.md repair catalogue at commit
  `f2371e5d2d2084dc9c737a59938aa65dd039debb` (catalogue 1.0, MIT).
  `scanner/repair-retrieval.mjs` is the upstream MIT retrieval module vendored
  with attribution; no competing taxonomy.
- Both issue #461 groups are on SharePoint pages. New
  `scanner/technology-context.mjs` detects SharePoint from already-captured
  rendered HTML (`/_layouts/15/`, SOD bootstrap); version and component
  ownership are unknown. Page URL aliases are matched without guessing a
  different page. No extra browser/network/navigation is added.
- `open-scans-repair-guidance/1` returns canonical refs, canonical requirements,
  technology status, repair options, a planned verification plan and missing
  context. Existing-project-component options are potential and surfaced first;
  native options are conditional. Unsupported families get no guidance.
- Report: one “Repair guidance and verification” disclosure on each guided group;
  Markdown issues and the optional JSON backlog `repairGuidance` field carry the
  same data. No second backlog or top-level section.
- Issue #461: HTML 1,998,969 -> 2,055,109 bytes (+56,140; gzip
  167,014 -> 187,003); DOM 13,761 -> 14,015; generation 5-run median 53.0 ms.
  0 model calls, 0 additional network requests, 0 additional browser launches,
  0 additional navigations. Snapshot 85,417 bytes, read once.
- Verified: 236 report-related tests (235 pass, 1 skipped), including canonical
  IDs, form/dialog applicability, unknown technology, invalid snapshot,
  provenance/WCAG Spine validation, report integration and export consistency.
  `npm run lint`, `npm run validate:repair-guidance` and the browser validator
  pass.
- Not verified: actual screen reader, source ownership/component API, executed
  targeted verification, Firefox/WebKit, task usability.
- Next safe step: stop expanding families; review the two slices with a
  developer, then propose the upstream contracts (ACCESSIBILITY.md snapshot
  metadata, WCAG Spine repair/verification relationships).

---

### 2026-12-08 (report evaluation): browser, axe and reflow

- Branch `feat/report-browser-validation`; PR pending. Main is `34da6d7b`.
- New `scripts/validate-remediation-report.mjs` and
  `npm run validate:remediation-report`. It drives Playwright/Chrome from
  `file://` and checks filters, URL state, no-JS fallback, JSON/Markdown
  downloads, copy feedback, axe in light/dark themes, 320px reflow, print media
  and forced colours.
- Result on issue #461: **passed**. axe 0 violations light and dark (one
  incomplete empty-textarea/non-text-icon colour check); 25 cards; 8 Content
  Author groups; 3 Content Author + P0; reset restores 25; JSON schema
  `open-scans-remediation-backlog/1` with 25 groups; all-issues Markdown 25
  sections; reflow 320/320; no-JS 25 cards, filters hidden; print filters hidden,
  25 cards; forced colours active.
- Fixes: count-button contrast (4.44:1 -> link colour), prohibited
  `aria-label` on a generic span removed, correlation tables/code wrapped,
  assessment form/table constrained, dashboard/rule-details/replication-grid
  reflow fixed, filter selects and card headers constrained to 320px.
- Report fixture: HTML 1,493,195 -> 1,998,969 bytes (+33.87%); DOM 12,665 ->
  13,761 (+8.65%); inline JS 109,022 -> 113,827 (+4.41%); generation
  86.7 -> 55.2 ms. The report is roughly 2 MB.
- Not verified: actual screen reader, Firefox/WebKit, axe against the scanned
  site, task-based usability, forced-colours print. Chromium-only browser
  verification is not AT verification.
- Next safe step: human screen-reader/keyboard task pass, then equivalence/
  conflict evidence and challenge/error classification.

---

### 2026-12-08 (report Phase 4): backlog, filters and exports

- Merged as `1eabca3e` (#470); developed on `feat/remediation-workflow`. Phase 2
  is merged as `69b321ba` (#469).
- New `scanner/remediation-export.mjs`:
  `renderIssueMarkdown`, `buildRemediationBacklog` (schema
  `open-scans-remediation-backlog/1`), `buildAllIssuesMarkdown` and
  `toDataUri`. Exports come from the structured group data; no new scan step,
  auth, integration or model call.
- New `#remediation-backlog` section lists all 25 actionable issue #461 groups in
  priority order with stable `#remediation-<family-key>` anchors. Native filters
  cover ARRM responsibility, priority, WCAG level, shared-fix signal and
  affected page; URL state is persisted. Without JavaScript the filter bar is
  hidden and all groups remain visible.
- Each group has a Markdown issue (problem, impact, priority/reasons, pages,
  standard/ACT, member evidence, remediation, acceptance criteria, evidence),
  a per-group `.md` download, and a native-evidence link. The section exports
  the JSON backlog and a client-side all-issues Markdown bundle.
- Issue #461 measurements: HTML 1,493,195 -> 1,997,443 bytes (+33.77%);
  DOM 12,665 -> 13,751 (+8.57%); inline JS 109,022 -> 113,827 (+4.41%);
  single-run generation 86.7 -> 46.6 ms. Most growth is the backlog and the
  JSON data URI; the all-issues Markdown is not embedded twice.
- Verified: 219 report-related tests (218 pass, 1 skipped), including export
  schema/content, backlog filters and anchors, no-JavaScript visibility, and
  parsing of every inline report script. `npm run lint` passes.
- Not verified: real-browser filter interaction, keyboard/screen-reader
  announcements, data-URI download behaviour, clipboard fallback, AT and print.
- Next safe step: verify the workflow in a browser, then move to equivalence/
  conflict evidence and challenge/error classification. Assessment-status and
  component filters remain deferred until reliable per-group data exists.

---

### 2026-12-08 (report Phase 2): cross-engine remediation groups

- Merged as `69b321ba` (#469); developed on `feat/remediation-groups`. Phase 1
  is merged as `c5452d80` (#467).
- `scanner/remediation-priority.mjs` now has an explicit `FAMILY_BY_RULE` map
  and `REMEDIATION_GROUPING_VERSION` 1.0.0. Semantic groups merge related
  rules across engines (link-name/SIA-R11, image-alt/SIA-R2,
  form-control-name, text contrast, ARIA validity, landmarks, and so on).
  Unknown rules stay in their own family.
- Merged groups keep a `members` array, union distinct page URLs (no summing),
  preserve member priorities, take the highest member priority, and carry an
  `evidenceRelationship` caveat. The report shows "Reported by" and a
  "Supporting native rules" disclosure with links to each native rule card.
- Issue #461: 48 native groups -> 26 semantic groups; 25 actionable
  (P0 3, P1 7, P2 13, P3 2); 17 groups with at least two reliable pages.
- Measurements: HTML 1,493,195 -> 1,527,867 bytes (+2.32%); DOM 12,665 ->
  13,158 (+3.89%); inline JS unchanged at 109,700 bytes; single-run generation
  86.7 -> 42.7 ms.
- Verified: 212 report-related tests (211 pass, 1 skipped); merge tests cover
  distinct-page unions, member preservation and same-engine vs cross-engine
  grouping. Browser/AT/axe/print/forced-colours/task usability remain
  unverified.
- Phase 4 (Markdown/JSON exports and responsibility filters) is merged as
  `1eabca3e` (#470); see above. Do not claim semantic grouping proves equivalent
  defects.

---

### 2026-12-08 (report redesign): remediation-first Phase 1

- Merged as `c5452d80` (#467); developed on `feat/remediation-first-report`. The report default order is
  now overview → priority fixes → shared fixes → all findings → beyond AA →
  changes/progress → human assessment → supporting evidence.
- New `scanner/remediation-priority.mjs` (model 1.0.0) separates native severity
  from provisional P0–P3 remediation priority, shows reasons, supports unknown
  values and keeps AAA/best-practice out of AA failure claims.
- New `scanner/remediation-view.mjs` renders the overview, priority cards,
  shared-fix hypotheses, beyond-AA opportunities and manual-testing priorities.
  `scanner/slug.mjs` shares the anchor slug helper.
- `interactive-report.mjs` classifies challenge/error/non-HTML pages, excludes
  them from priority/shared counts while retaining native evidence, and keeps the
  old section anchors. For issue #461: 50 processed, 35 reliable, 13 challenge,
  2 error; 48 native groups, 45 actionable (P0 5, P1 9, P2 24, P3 7), 32 shared
  candidates.
- `docs/REPORT-INFORMATION-ARCHITECTURE.md` records the audit, mapping,
  priority model, reliability rules, measurements and next phases. Before/after
  fixtures are in `docs/report-redesign/`; reproduce with
  `node scripts/render-report-fixture.mjs`.
- Measurements: HTML 1,493,043 → 1,525,082 bytes (+2.15%); DOM elements
  12,665 → 13,119 (+3.58%); inline JS 109,022 → 109,700 bytes (+0.62%);
  single-run generation 86.7 → 36.9 ms (not a benchmark).
- Verified: 197 report-related tests pass; assessment and index tests pass.
  Browser/assistive-technology, axe-core on the fixture, forced-colours/print
  and task-based usability evaluation were not performed.
- Phase 2 cross-engine remediation grouping is merged as `69b321ba` (#469).
  Phase 4 workflow exports/filters are merged as `1eabca3e` (#470).

---

### 2026-12-08: Pages payload and browser install resolution

- Run 47884506031 was the branch-based **Pages deploy**, not the scan: the
  scan succeeded and committed issue #461, but the deploy timed out after
  10m25s. The tracked `reports/` payload is about 4 GB against GitHub Pages'
  1 GB published-site limit and 10-minute deployment timeout.
- `_config.yml` excludes `reports/**/*.json` and `reports/**/*.json.gz` from
  the branch-based Jekyll build. `deploy-pages.yml` stages `.pages-site` with
  the same exclusions instead of uploading the whole repository.
- `reports.html` JSON links now point at the GitHub blob, and the
  accessibility-context comment links point at GitHub, because those JSON
  files are no longer published to Pages.
- `scanner/browser-install.mjs` and `extractRequestedBrowser()` make the scan
  workflows use the same parser as the scanner. A random request installs both
  Firefox and WebKit; explicit issue-form values install that browser. The
  per-issue install is bounded with `timeout 20m`.
- Verified locally: 126 focused tests pass (browser-install, pages-payload,
  workflow-artifacts, generate-reports-html, parse-issue); the workflow and
  config YAML parses; a Jekyll `exclude` simulation excludes `report.json`
  and keeps `report.html`/`report.md`/`report.csv`. Full `npm test` was not run
  because this checkout has no `node_modules`; CI must run it.
- The scheduled queue is split into per-issue matrix jobs; merged as
  `e9fdceaa` (#465), see the next section. The three issue-triggered runs (one
  SCAN job plus two skipped PERF jobs) are expected and still unaddressed; the
  duplicate Pages deployment paths also remain.

---

### 2026-12-08 (queue): per-issue scheduled scans

- `scanner/select-due-issues.mjs` now owns the timed-prefix/day matching
  (WEEKLY, MONTHLY, QUARTERLY and weekday prefixes) and supports a manual
  `issue_number` override. `tests/unit/select-due-issues.test.mjs` covers the
  due-day rules, the #401 SUNDAY case and the manual override.
- `scheduled-scan-queue.yml` is split into a `prepare` job and a `scan` matrix
  job: `max-parallel: 1`, `fail-fast: false`, `timeout-minutes: 150`, one
  commit/comment per issue. A `workflow_dispatch.issue_number` input runs a
  timed issue on demand, so #401 no longer needs to wait for a Sunday.
- The scanner invocation is wrapped in `timeout --signal=TERM --kill-after=30s
  130m`; `scanner/with-timeout.mjs` and `SCANNER_CLEANUP_TIMEOUT_MS` (30s) bound
  the Equal Access browser-pool close and force an exit if it hangs.
- Verified locally: 138 focused tests pass (11 new queue/timeout tests plus
  the existing guards); the workflow YAML parses. Full `npm test` runs in CI
  because this checkout has no `node_modules`.
- Merged as `e9fdceaa` (#465). The pre-merge local verification above is
  retained.
- Not addressed: the three issue-triggered workflow runs and the duplicate
  Pages deployment paths. Those are separate UX/architecture changes.

---

### 2026-12-08 (wrap-up): session closure

- All of this session's code PRs are merged: #431 (reproducible ACT mappings),
  #432 (bounded Playwright install), #433 (Chromium Puppeteer path scoped out of
  WebKit/Firefox). No code PR is open.
- Production verification for #433: issue #451's 2026-11-30 webkit scans
  (100 pages) record `axe` and `sa11y` as `executed`, 100/100 runs, with no
  launch error. The earlier targeted-webkit follow-up is closed.
- Verified on 2026-12-08 at `e9fdceaa`: `npm run lint` exit 0;
  `node --test tests/unit/*.test.mjs` → 1181 tests, 1180 pass, 0 fail,
  1 skipped (Node v24.22.3, fresh `npm ci`).
- Working tree clean; local `main` at `e9fdceaa` (#465).

Remaining, in priority order:

1. Decide whether to record `text-alternatives/role-img-alt` as a second
   verified mapping for `23a2a8`. The extractor records the first AccessLint
   procedure, matching the committed data.
2. Close the #433 review nits if they matter: a guard test over `scanner/*.mjs`
   so no call site reads `PUPPETEER_EXECUTABLE_PATH` directly; decide whether
   reflow/AccessLint should honour `PLAYWRIGHT_EXECUTABLE_PATH`; and point
   `.achecker.yml` at a gitignored folder so `npm test` stops writing
   `results/` into the tree.
3. The broader roadmap in §8 (same-viewport protocol evidence, shared component
   id, large-report usability, performance/environment work).

---

### 2026-12-05: reports index memory

- The scan-request job in Actions run 47371698736 exhausted the Node heap while
  generating the reports index, after scanning completed. The fix retains only
  index fields from each report, without changing the report files.
- Verified: report-index tests passed (21 tests); `npm run lint` passed; the
  generator produced an index for 459 reports with a 768 MB heap limit.
- `npm test` had 860 passes, 33 failures and 4 skips in this checkout; dependencies
  including `parse5` were not installed. CodeQL reported no analyzable changes.
- Not yet verified: the repaired workflow in GitHub Actions. Next, run CI with
  installed dependencies and confirm an issue-triggered scan publishes its index.

---

### 2026-12-01 (wrap-up): compact profile + workflow repair

**Current checkpoint:** `e79f3732`. The wrap-up documentation PR is the only open PR; no
code PRs are open.

- Compact profile merged as `c8bc07a8` (#455): **27.84 MB → 20.62 MB (25.9%)** on the
  100-page report; static `report.html` is generated before compaction; full evidence is
  opt-in (`Full evidence` checkbox, `FULL-EVIDENCE:`, `--full-evidence`,
  `OPEN_SCANS_FULL_EVIDENCE=1`).
- After that merge, scans #456 (DEPA) and #457 (Thailand) failed **after scanning**:
  the workflows copied `accessibility-context.json/csv` unconditionally, but compact mode
  omits them. No report was committed for either run.
- Workflow repair merged as `e79f3732` (#458): conditional context copies, conditional
  comment links, and `dom-snapshots.json.gz` copied when present.
- Reruns: **#456 is in progress; #457 is queued** behind it by the `scan-repository`
  concurrency group. They were started at 00:23 UTC on 2026-12-01. Watch those before
  starting new scans.
- Tests: **1152 tests, 1147 pass, 0 fail, 5 skipped**; `npm run lint` exit 0.
- Lessons recorded in [`LESSONS-LEARNED.md`](LESSONS-LEARNED.md).

**Not verified**

- Outcome of the #456/#457 reruns (not finished at wrap-up).
- A 100-page production scan using the compact profile; the 25.9% measurement is a copy
  of the existing report.
- Durable full scanner logs; logs remain in the Actions run.
- Hybrid JS table rendering; not implemented.

**Next safe step**

Check #456 and #457 to completion; confirm reports committed and comments posted. Then run
a 100-page compact production scan. Archive stage 2 (release upload, index, deletion gate)
and Phase 2 samples remain.

---

### 2026-11-30 (compact report profile): 25.9% smaller default

Branch `feat/compact-report-profile`, PR #455.

**Default is compact**

- The 100-page assisted report measured **27.84 MB → 20.62 MB (25.9% saved)**.
- `report.html` is still generated from the full in-memory summary **before** the JSON is
  compacted, so the static no-JS report is unchanged.
- Compact `report.json` removes inline `axe.renderedHtml`, the full
  `accessibility-context.json/csv`, and the `patternInventory`/`changeTracking` JSON.
- The rendered DOM is kept compressed in **`dom-snapshots.json.gz`** (467 KB for the
  100-page report); observations, XPaths, failed engine evidence, passed-rule IDs/counts,
  coverage, `report.html`, `patterns.csv` and collectors remain.
- No report data is deleted by the profile change.

**Full evidence is opt-in**

- Issue form **Full evidence (large)** checkbox, `FULL-EVIDENCE:` title keyword,
  `Full evidence: yes`, `--full-evidence`, or `OPEN_SCANS_FULL_EVIDENCE=1`.
- Full keeps inline rendered HTML, context JSON/CSV, pattern/change JSON; no DOM sidecar.
- Full logs remain in the GitHub Actions run; a durable log archive is not implemented.
- See [`REPORT-PROFILES.md`](REPORT-PROFILES.md).

**Verified**

- Compact default end-to-end on the example fixture: no context files, observations and
  DOM gzip present, no inline `renderedHtml`.
- Full profile exercised manually with both `--full-evidence` and the issue checkbox:
  context files, inline HTML, pattern/change retained.
- Unit tests cover compact/full immutability, gzip round-trip, parser opt-in and scan args.
- Test baseline after the full suite: **1152 tests, 1147 pass, 0 fail, 5 skipped**.

**Not verified**

- No 100-page production scan has yet used the compact profile; the measurement is a copy
  of the existing report.
- Full scanner logs are still only in the Actions run; no durable log archive.
- Hybrid JS rendering of the large tables is not implemented.

**Next safe step**

#455 is merged. Run a small issue-driven scan in both profiles, then measure a 100-page
compact scan. Archive stage 2 (release upload, index, deletion gate) remains separate.

---

### 2026-11-30 (full 100-page assisted rerun): 98/100 pages

Issue #451 was reopened after the collector cap change. Run `46361058574` succeeded in
**1h05m35s**:

- Scan: 100/100 URLs, 2,789,386 ms (46.5 min); no timeout or URL-cap skip.
- Collector: **98/100 pages captured**, status `partial`. Reason: **2 page(s) resolved to a
  final URL already captured**. This is the duplicate-final-URL rule, not the cap.
- Assisted pass: **1,011,044 ms (16.9 min)**, about 10.3 s/page on WebKit.
- Artifact: **5,317,784 bytes (5.1 MB)**, well under the 20 MB target; 4,000 items, 335
  signals, 12,000-item cap not reached.
- 121 blank accessible names, but **0 items with text and a blank name**; 1 genuine
  `link-name-empty`; no `nameGraphCapped` pages.
- Report: 27 MB total, `report.json` 7.3 MB, `report.html` 6.1 MB; 4,000 inventory rows.
  `report.md` says "Assisted inventory: 98 of 100 pages captured".
- The 1h45 cutoff and 2-hour ceiling were not reached.
- The assistant pass was **16.9 min / 46.5 min scan = 36.3%**, so the proposed **25%
  wall-clock target is missed**. The total job still fits 2 hours. The decision is to
  accept 36% or lower the collector cap to 50.

The 100-page cap and 20 MB artifact target are validated. To get 100/100 collected pages,
remove duplicate final URLs from the issue or split the list.

---

### 2026-11-30 (archive stage 1): read-only retention planner

Branch `feat/report-archive-plan`, PR #454 (merged as `8b1eb902`).

**Current footprint**

- `reports/` 4.05 GB, 431 report directories; older than 60 days: 369 directories /
  2.92 GB.
- Keeping the newest 5 per issue (needed by `analyse-trends`) leaves 308 live and only
  **123 candidates / 1.27 GB** to archive.
- Git repository is about 263 MB compressed; deleting files does not shrink history.

**Added**

- `scanner/report-archive.mjs`: timestamp parsing, directory sizes, selection of reports
  older than the cutoff while protecting the newest 5 per issue.
- `scripts/archive-old-reports.mjs`: read-only plan; optional `--zip-out` creates local
  `.tar.gz` files plus a SHA-256 `archive-manifest.json`; no upload, delete or rewrite.
- `docs/REPORT-RETENTION.md`: retention rule, release-asset archive, manifest, deletion
  gate, trend/index constraints, GitHub-history caveat, long-term Pages-artifact option.
- `tests/unit/report-archive.test.mjs`: 4 pass; full suite **1144 tests, 1139 pass,
  0 fail, 5 skipped**.

**Commands**

```bash
node scripts/archive-old-reports.mjs --json-out=.tmp/archive-plan.json
node scripts/archive-old-reports.mjs --zip-out=.tmp/report-archive --limit=3
```

**Not done**

- No report has been uploaded, deleted or archived permanently.
- No archive index or release assets yet.
- The plan must be reviewed; a small `--limit` archive should be uploaded and verified
  before any deletion.
- Long-term Pages-from-Actions migration is still a design option, not implemented.

**Next safe step**

Review the 123-candidate plan, upload a small archive to GitHub Releases, verify its
SHA-256, then build `reports/archive-index.json` and the deletion gate. Do not delete
anything in this change.

---

### 2026-11-30 (collector cap): 100 pages, 12,000 items, 20 MB

Branch `feat/collector-100-page-cap`, PR #453. The collector default was 25 pages and
3,000 items, so the 100-page scan inventoried only 25 pages. Raising `maxPages` alone
would not have helped: at ~103 items/page the 3,000-item cap stops at about 29 pages.

**Decision**

- `maxPages` default and hard maximum: **100** (aligned with the scan's 100-URL cap).
- `maxItemsTotal` default **12,000**, hard **20,000**; per-kind remains 300/500.
- Artifact target: **20 MB at 100 pages / 12,000 items**; report HTML target remains 2 MB
  of added inventory, to be measured on a real 100-page assisted run.
- Accepted nominal assisted cost: **5–10 s per captured page** (5 s Chromium, up to 10 s
  WebKit); the issue template says 5–10 s and up to 100 pages.
- 25-page targets are superseded. A 200-page collector cap was rejected: the scan cap is
  100, a 200-page scan plus the assisted pass would exceed the 2-hour job, and the
  report/artifact footprint would grow beyond the current GitHub budget.

**Verified 2026-11-30**

- Cap tests, including the 100/12,000 defaults and hard clamps.
- Full suite: **1144 tests, 1139 pass, 0 fail, 5 skipped**; lint exit 0. The run also
  exposed and fixed a pre-existing crash: a URL that timed out had no engine objects,
  and the per-engine totals loop dereferenced them. It now treats missing engines as
  zero, so one timed-out URL cannot abort the whole scan.
- The 100-page scan itself (before this cap change) completed with 100/100 URLs and no
  timeout or URL-cap skip.

**Verified after merge (2026-11-30)**

- A full 100-page assisted run completed: **98/100 pages** (2 duplicate final URLs),
  4,000 items, **5.1 MB artifact** (20 MB target met), 16.9 min assisted pass.
- The 12,000-item cap was not reached; no name-graph or blank-name regression.
- The 100-page assisted report is 27 MB total.
- The **25% wall-clock target is missed** at 36.3%; the 2-hour job still fits.

**Open decision**

- Accept 36% at 100 pages, or lower the collector cap to 50.
- A true 100/100 collected run needs the duplicate final URLs removed from the issue.
- The Pages/repo growth is now measured at 27 MB for this site.

---

### 2026-11-30 (results): 20-page and 100-page production scans

Two real scans exercised the new limits.

**Issue #450 (20 pages, gdhf.digital)**

- 20/20 scanned, no timeout and no URL-cap skip.
- Scan time 569,838 ms (9.5 min); whole workflow 12m47s.
- Report directory **3.5 MB**; `report.json` **2.0 MB**, `report.html` **540 KB**.
- Engines axe + AccessLint, Chromium.

**Issue #451 (100 pages, openehr.org, Sa11y + axe, assisted)**

- 100/100 scanned, no timeout and no URL-cap skip; the scan hit the 100-URL cap exactly.
- Scan time **3,146,762 ms (52.4 min)**; whole workflow **1h10m25s**. The 1h45 cutoff was
  not reached, so the 2-hour ceiling is not the binding limit at 100 pages.
- Report directory **56 MB**; `report.json` **25 MB**, `report.html` **6.0 MB**,
  `observations.json` 9.4 MB, `accessibility-context.json` 6.1 MB.
- Assisted collector: **partial, 25 of 100 pages** (the default `maxPages` cap is 25),
  2,573 items, 217 signals, 3.3 MB artifact. 2 `link-name-empty` signals; 72 empty-alt
  images and two whitespace-only headings, all genuine. No `nameGraphCapped` pages and no
  item with text but a blank name.
- Assisted pass took 257,792 ms (4.3 min; about 10.3 s/page on WebKit), well above the
  5 s/page nominal; browser and site variability matter.
- `report.md` says "Assisted inventory: 25 of 100 pages captured"; the full report and
  sidecar are published. The Pages deployment was still running at this checkpoint.

**Conclusions**

- 100 URLs / 1h10m / 56 MB is within GitHub's per-file and job limits. The 100-URL cap is
  working but conservative; 100 pages did not approach the 2-hour ceiling.
- The assisted inventory was only 25/100 on this 100-page scan because the cap was 25.
  The cap is now 100; a full 100-page assisted rerun is pending.
- A production >100-URL run is still needed to see `skippedDueToPageCap` in a real report;
  the unit tests cover the selection logic.

**Next safe step**

The cap decision is in the entry above: 100 pages / 12,000 items / 20 MB artifact. Rerun a
100-page assisted scan, then the Phase 2 samples.

---

### 2026-11-30 (later): 2-hour scan ceiling and 100-URL cap

Branch `feat/scan-timeout-policy`, PR #449. The previous limits were inconsistent: the
scanner defaulted to 60 minutes, `TIMEOUT-CONFIG.md` said 50 minutes, and no scan workflow
set a job timeout (GitHub's default is six hours). There was also no hard URL cap; the
500-URL submission limit could create a report far beyond GitHub's 100 MB file limit.

**Policy now encoded**

- `TOTAL_SCAN_TIMEOUT_MS` defaults to **7,200,000 (2h)**.
- `TOTAL_SCAN_TIMEOUT_BUFFER_MS` defaults to **900,000 (15min)**. The scanner stops
  starting new URLs at **1h45**; a URL already in progress finishes. The last URL, the
  assisted collector, report generation and commit fit inside the remaining time.
- `MAX_URLS_PER_SCAN` defaults to **100**. The issue form still accepts up to 500 URLs;
  the scanner scans the first 100 and records `skippedDueToPageCap`. This keeps
  `report.json` below GitHub's 100 MB per-file limit and limits repo/Pages growth.
- `scan-request.yml` sets `timeout-minutes: 120` and the three scan workflows set the
  timeout/buffer/cap env. Queue workflows may process several issues; each scan is capped
  at 2h, while the job remains under GitHub's 6h maximum.
- `scanner/scan-policy.mjs` centralises parsing and clamping; `applyScanUrlCap()` selects
  the targets and records the shortfall.
- The report, `report.md` and issue comments state both skip reasons
  (`skippedDueToTimeout`, `skippedDueToPageCap`).
- `TIMEOUT-CONFIG.md` was rewritten; the issue template states the 2h/1h45/100-URL limits.

**Why 100 URLs, not 500**

The six-page reference report is about 13 MB across all artifacts (about 2 MB/page total,
about 0.7 MB/page for `report.json`). A 100-URL cap keeps individual files well below
GitHub's 100 MB limit and caps the repository/Pages growth per scan. The cap is
configurable; do not raise it without measuring the target site's report size.

**Verified 2026-11-30 (local, fresh checkout, Node 24)**

- `npm run lint`: exit 0.
- Full suite: **1140 tests, 1135 pass, 0 fail, 5 skipped**. The four Playwright tests skip
  because the local Chromium cache lacks build 1248; CI installs it. Sa11y is the fifth.
- `tests/unit/scan-policy.test.mjs`: 6 pass, covering defaults, env overrides, clamping,
  buffer safety and the URL cap.

**Not verified**

- The 2-hour cutoff was not reached: the 100-page scan took 1h10m (see the results entry
  above), so the 1h45 stop path is still unexercised in production.
- A >100-URL run is still needed to see `skippedDueToPageCap` in a real report; unit tests
  cover the selection logic.
- Queue workflows can still span multiple 2-hour scans inside GitHub's 6-hour job limit.

**Next safe step**

Start with a **20–50-page** scan, confirm the report size and that the scan stops cleanly
at the cap/timeout, then try 100 pages. Do not start with 500. After that, the 25-page
assisted measurement and Phase 2 sample collection remain.

---

### 2026-11-30 (later): the real assisted run succeeded

Issue #446 was edited to retrigger a fresh scan on the fixed `main` (`946a658e`). Run
`46325982037` completed in 5m12s and closed the issue. Published report:
https://mgifford.github.io/open-scans/reports/issues/issue-446/2026-11-30T00-00-59-702Z/report.html

The production path is now verified end to end:

- `[assisted] requested by the issue field` and the collector captured **6/6 pages**,
  Chromium, status `complete`.
- `assessment-collectors.json` and `assessment-coverage.json` are both present beside the
  report; the report re-render and the `report.md` line are present.
- **1,249 items, 349 signals, 1,946,309 bytes**. The item count differs slightly from the
  fixture's 1,253 because the live pages changed (activity headings 45 vs 46, contributions
  links 179 vs 182); signals stayed at 349.
- **0 blank accessible names**, **0 `link-name-empty` signals**, 1,249 inventory rows in
  the report. `activity.html` still hits the 300-link cap.
- The artifact's `capture.durationMs` is **29,025 ms for six pages (4,838 ms/page)**, not
  13.5 s. The engines used adaptive page-load delays of 3.7–6.3 s per page and the
  collector honours them for DOM comparability. The 13.5 s figure was a whole-scan
  fixture measurement (2.25 s/page), never a per-page budget. On 2026-11-30 the accepted
  nominal budget was updated to **5 s per captured page** (30 s for six pages); the
  issue-template cost note says that, with page-load variance noted.
- The report push succeeded after the required status check was removed; force pushes and
  deletions remain disabled on `main`.

**Next safe step:** measure 25 pages with the same production path, then start Phase 2
sample collection. The default-scan control is covered by the gate tests rather than a
second live issue.

---

### 2026-11-30: first attempt exposed two blockers

The first real 3c request is issue #446: the six reference URLs, the assisted checkbox
checked, Chromium, desktop 1280×800 and both colour schemes. The Scan Request run
`46324202331` logged `[assisted] requested by the issue field...`, then:

```text
⚠️ assisted collectors failed: Cannot assign to read only property 'maxPages' of object '#<Object>'
```

The automated scan itself succeeded. Two separate faults:

1. **Collector redaction crash.** `buildCollectorArtifact` stored the frozen
   `resolveCaps()` object as `capture.caps`, and `redactStringsDeep` assigned every
   property back even when unchanged. The in-place redaction pass threw on the frozen
   caps object, losing the inventory after the browser work had completed.
2. **Report push blocked.** The `Commit and push report artifacts` step failed three
   times with `GH006: Protected branch update failed`. The classic branch protection
   required `Lint and unit tests`, and the workflow's `GITHUB_TOKEN` cannot bypass a
   required status check. No report was published and issue #446 remains open.

**Fix in PR #447**

- `buildCollectorArtifact` snapshots caps into a plain object.
- `redactStringsDeep` writes only when a string actually changed, so frozen
  configuration objects without secrets are safe to walk.
- Regression tests cover both.
- Branch protection: the required status check was removed so report workflows can
  push; force pushes and deletions remain disabled. CI still runs on pull requests but
  is no longer an enforced gate. A repository ruleset cannot add the GitHub Actions
  integration as a bypass for this user-owned repository: the API returns 422
  “Actor GitHub Actions integration must be part of the ruleset source or owner
  organization”. Reintroduce enforcement only with a GitHub App/PAT-backed push path.

**Verified 2026-11-30 (local, fresh checkout)**

- `npm run lint`: exit 0.
- Full suite: **1133 tests, 1128 pass, 0 fail, 5 skipped**. The four extra skips are
  Playwright tests that expect Chromium 1248; the local cache has 1252/1255 and the test
  helper skips on the missing binary. CI installs the matching browser.
- A local `runAssistedCapture` with `redact: redactStringsDeep` on a real page capture no
  longer throws.

**Resolved 2026-11-30 (later):** #447 merged as `946a658e`; issue #446 was retriggered
and succeeded. See the entry above.

---

### 2026-11-27 (Phase 3c): explicit assisted-scan opt-in

Branch `feat/assessment-workflow-optin`, PR #445. This implements the workflow opt-in
without changing the default scan.

**Opt-in paths**

- Issue template checkbox **Assisted element inventory** (`.github/ISSUE_TEMPLATE/scan-request.yml`).
- `ASSISTED:` in the issue title (the colon is required so a page title such as
  "Assisted Living" does not opt in). The keyword is stripped from `scanTitle`.
- `Assisted: yes` in a hand-written body.
- `parse-issue.mjs` returns `assisted`, validates it as a boolean and includes it in the
  request schema. `run-scan.mjs` enables collectors when the CLI flag, the environment
  variable or `request.assisted` is true, and logs which path was used.
- The issue event is the workflow input, so the issue-triggered, queued and scheduled
  scan paths all honour it without a workflow-specific flag.
- The issue template states the cost before opt-in: one extra browser pass per page,
  about 5 s per captured page (about 30 s for six pages; the production reference run
  measured 4.8 s/page) and about 1.95 MB for six pages, top document only, no interaction
  or scrolling, caps can truncate; not a finding, score or conformance result. Unchecked
  means no collector browser.

**Verified 2026-11-27**

- `npm run lint` exit 0.
- Full suite: **1131 tests, 1130 pass, 0 fail, 1 skipped**.
- `npm run test:bdd`: 4 scenarios, 4 passed, 29 steps.
- `tests/unit/parse-issue.test.mjs`: 83 pass, including checkbox, `ASSISTED:` title,
  `Assisted: yes`, default false, no-colon false positive and non-boolean validation.
- The default-scan gate tests still prove no collector call and no artifact.

**Not verified**

- No real production assisted `SCAN:` issue has run yet; this needs a real issue after
  merge.
- The 25-page targets, JS-heavy pages, peak memory and Firefox remain unmeasured.

**Next safe step**

Merge #445, then run one real assisted six-page issue and confirm the report, inventory
and `assessment-collectors.json` are published together. Then measure 25 pages before
starting Phase 2.

---

### 2026-11-27 (later): collector name-graph fix

Branch `fix/collector-name-graph`, PR #443, **merged as `92ed2ca9`** on 2026-11-27. The
budget PR #442 merged as `69b6a070` before this work started.

**Defect fixed.** A 200-node name-graph cap blanked every accessible name after the 200th
item on a page. On the pre-fix six-page artifact that was 393 of 1,253 items (31%), and
393 of 742 signals (53%) were false `link-name-empty` signals; 347 of those were on links
with visible text. `activity.html` alone had 146. The cap now applies only to nodes first
discovered through `aria-labelledby`; every collected heading, image and link always gets
its own node. An uncomputed name is recorded as `captured: false` /
`source: "not-captured"` and is neither signalled nor rendered as "(empty)".

Also fixed:

- `aria-labelledby` now reads an image's `alt` when the reference is an image, and
  concatenates every reference in document order.
- `text.normalised` is capped like `text.raw`; `accessibleName` records `truncated` and
  `length`.
- A total-item-cap trim marks the capture `partial`; it could previously stay `complete`.
- Duplicate-URL and cap shortfalls are reported separately instead of both as "cap".
- The report states the single captured colour scheme and any page whose referenced-name
  nodes were capped.
- `report.md` only claims an inventory when the `report.html` re-render succeeded; a
  failed rename removes its `.pending` file.
- `scan-request.yml`, `scan-issue-queue.yml` and `scheduled-scan-queue.yml` copy
  `assessment-coverage.json` and `assessment-collectors.json` when present.

**Re-measured 2026-11-27** (same six pages, after the fix, two runs per settle):

| Settle | Runs (ms) | Items | Signals | Artifact bytes |
| :--- | :--- | ---: | ---: | ---: |
| 2,000 ms (default) | 16,724 / 14,511 | 1,253 | 349 | 1,950,578 |
| 1,000 ms | 15,200 / 14,886 | 1,253 | 349 | 1,950,578 |
| 500 ms | 14,546 / 15,593 | 1,253 | 349 | 1,950,578 |

The artifact grew from 1.85 MB to 1.95 MB because names are now populated. The rendered
report grew from 1,081,055 to 2,609,166 bytes (+1,528,111). Items are unchanged at
1,253; signals fell from 742 to 349 because the false empty-name signals disappeared.
`activity.html` still hits the 300-link cap. The default-settle range is 14.5–16.7 s
(6.2–7.2% of the reference scan). That 13.5 s was the fixture total (2.25 s/page); the
accepted nominal budget was updated to 5 s per captured page on 2026-11-30.

**Verified 2026-11-27:**

- `npm run lint` exit 0.
- Full suite: **1124 tests, 1123 pass, 0 fail, 1 skipped**.
- `npm run validate:assessment-inventory -- --browser=webkit`: ok; 0 axe violations, 0
  console errors, two incomplete checks (`aria-prohibited-attr`, `color-contrast`).
- `npm run validate:assisted-collectors -- tests/fixtures/assessment-collectors --browser=webkit`:
  ok, now 3 fixture pages / 8 headings / 6 images / 257 links, including a 250-link page
  whose 250th name resolves and whose names produce no false `link-name-empty` signal.
- Synthetic 252-link page: 0 empty names, 0 `link-name-empty` signals; multi-reference
  `aria-labelledby` returns "Part one Part two"; a reference to an image returns its alt.
- `npm run check:assessment-catalogue`: ok, unchanged hash.
- Chromium: `validate:assessment-inventory --browser=chromium` ok and
  `validate:assisted-collectors ... --browser=chromium` ok (3 pages, 257 links).
- GitHub Actions on PR #443 at `bfa004c2`: `Lint and unit tests` pass (3m6s),
  `bdd-acceptance` pass (1m59s), AccessLint pass. The PR merged as `92ed2ca9`.

**Not verified:** the 25-page targets, JS-heavy pages, peak memory, and Firefox. The
Playwright Firefox 157.0 build installs but exits with "Could not find profile folder"
under this file sandbox, for both validators; this is the same local-sandbox class as
pitfall 17, not a code result. CI still runs Chromium only.

**Next safe step:** get a human review of the rendered 3b text; then 3c. Branch protection
now requires `Lint and unit tests` on `main` (enabled 2026-11-27; admins may bypass). Do
not start Phase 2 in the same change.

---

### 2026-11-27: 3b merged, budget accepted, settle remeasured

The three stacked PRs merged on `main` = `c0890ea4`: #439 requirements backlog, #440 CI
gate, #441 Phase 3b. No assessment PRs remain open. The working tree is clean.

**Budget decision (historical).** 13.5 seconds for the six-page fixture was accepted on
2026-11-27; it was a whole-scan figure (2.25 s/page), not a per-page budget. It was
superseded on 2026-11-30 by **5 s per captured page** (30 s for six pages) after the first
production run measured 4,838 ms/page. See the production entry above.

**Settle-delay remeasurement** (pre-fix; two runs per setting, same six pages):

| Settle | Runs (ms) | Items | Signals | Bytes |
| :--- | :--- | ---: | ---: | ---: |
| 2,000 ms (default) | 18,136 / 14,261 | 1,253 | 742 | 1,853,813 |
| 1,000 ms | 13,920 / 15,357 | 1,253 | 742 | 1,853,813 |
| 500 ms | 14,300 / 14,422 | 1,253 | 742 | 1,853,813 |

The inventory is identical at every setting. Navigation is the floor at about 14 s, so
the 5% target was unreachable even at 500 ms. Shortening the settle saves 1–3 s and gives
up the engine-DOM comparability the design requires; it is **not** changed. Re-measure on
a JS-heavy fixture before considering it.

**Correction.** `activity.html` reaches the 300-link per-kind cap, so its link table is
truncated. The earlier "no truncation" statement in the resource budget was wrong and is
fixed. The pre-fix artifact for six pages is 1.85 MB with 1,253 items; **superseded
2026-11-27** by the name-graph fix entry above (1.95 MB, 349 signals).

**Not verified.** The 25-page targets (4 MB artifact, 15% wall-clock), JS-heavy pages,
Chromium/Firefox, and peak memory. Page-subset selection is not implemented and no
guidance was given, so it remains an option for long runs rather than a behaviour.

**Next safe step.** Phase 3c in a new session: workflow opt-in (issue field or
`ASSISTED:` trigger, workflow input, cost note using the accepted budget). Do not start
Phase 2 in the same change.

---

### 2026-11-26: Phase 3b assisted element inventory

> **Superseded 2026-11-27:** the measured 1.85 MB artifact contained 393 false
> `link-name-empty` signals from a 200-node name-graph cap. See the name-graph fix entry
> at the top of this file for the corrected artifact and the code change.

Branch `feat/assessment-inventory-3b`, commit `958db8dc`, PR #441. Stacked on
`ci/assessment-quality-gate` (PR #440), which is stacked on
`docs/assessment-requirements-backlog` (PR #439); merge bottom-up. The assisted pass is
still opt-in; the default scan is unchanged.

**What exists**

- A collapsed per-page inventory inside the Manual assessment section: headings, images
  and links with computed accessible names, deterministic signals and a limitations
  block. Readable without JavaScript.
- Per-row **Record observation** prefill: page URL, CSS locator, accessible name, HTML
  snippet, `collectorItemId` and a suggested procedure for the element kind. The
  reviewer still chooses the outcome and method and writes the note; the element summary
  clears after saving.
- `elementIdentity.collectorItemId` (`col_` + 16 hex), additive and nullable, with
  malformed values rejected rather than silently dropped.
- `report.html` is re-rendered after collection and replaced atomically, and `report.md`
  gains one inventory line. The collector artifact is redacted before it is written.
- Without a capture the section is one sentence with the reason; coverage counts and
  the missing-evidence notice are unchanged.
- `npm run validate:assessment-inventory -- --browser=webkit` exercises the whole path.

**Verified on 2026-11-26**

- `npm run lint` exit 0.
- Full suite with Chromium and `PUPPETEER_EXECUTABLE_PATH` set: **1119 tests, 1118 pass,
  0 fail, 1 skipped** (Sa11y opt-in).
- WebKit from `file://`: 3 inventory rows and buttons; prefill filled URL, locator,
  accessible name, item id and suggested procedure; the saved record retained the item
  id; the element summary cleared; **0 axe violations**, 0 console errors.
- GitHub Actions on PR #441: `Lint and unit tests` pass (2m56s), `bdd-acceptance` pass
  (1m53s), AccessLint pass. PR #440's unit gate passes (2m40s); PR #439 predates the
  workflow and shows AccessLint only.
- Measurement (standalone collector pass over the six reference pages): 13,544 ms,
  **5.8%** of the 233,572 ms reference scan against a 5% target; 1,254 items; artifact
  1.85 MB; report 1.08 MB → 2.61 MB (+1.53 MB, within the 2 MB target).

**Budget miss — resolved 2026-11-27**

The maintainer accepted 13.5 s for the six-page fixture on 2026-11-27; it was superseded
on 2026-11-30 by 5 s per captured page (30 s for six pages). The original options are kept
below for history.

The 5% target was missed by 0.8 points; the cost is one navigation plus the required
2-second settle per page. The design's prescribed action (lower the page cap) does not
help a 6-page run. Recorded options: accept 5.8%, shorten the assisted settle delay and
re-measure, or capture an explicit page subset. Do not raise the target quietly.

**Not verified**

- A 25-page run (4 MB artifact and 15% targets), JS-heavy pages, peak memory, Chromium
  and Firefox.
- The second report render cost is excluded from the 13.5 s fixture / 29 s production
  figures; it is about 30 ms here.

**Wrap-up state at this checkpoint**

Working tree clean, no stashes, branch 4 commits ahead of `origin/main` and not behind;
`npm run wrap-up` was run. The three PRs are open and unmerged by policy.

**Next safe step**

1. Merge the stack bottom-up (#439 → #440 → #441) and make `Lint and unit tests` a
   required check in branch protection.
2. Decide the 3b budget (accept 5.8%, shorten the assisted settle and re-measure, or
   capture a subset) — see `ASSESSMENT-RESOURCE-BUDGET.md` §9.
3. Then 3c (workflow opt-in) or Phase 2 (Accessibility Insights import), not both at
   once. Phase 2 remains unstarted.

---

### 2026-11-26: unit-test quality gate (REQ-20)

Branch `ci/assessment-quality-gate`, stacked on `docs/assessment-requirements-backlog`
(PR #439). Two changes:

- **ISO week grouping was timezone-dependent.** `getISOWeekKey` took the local
  year/month/day of a UTC instant, so `2026-01-05T00:00Z` fell into the previous week
  anywhere west of UTC; the bucket label had the same problem. It now uses UTC calendar
  fields and formats the label in UTC. The existing test's expected values did not
  change. A new test runs the same reports in child processes under `TZ=UTC` and
  `TZ=America/Toronto` and requires identical buckets.
- **`.github/workflows/unit-tests.yml`** runs `npm run lint` and `npm test` on every pull
  request and on pushes to `main`. It installs Chromium with system dependencies and
  points `PUPPETEER_EXECUTABLE_PATH` at the same binary, so the Playwright and Puppeteer
  engines agree on which browser exists. Sa11y's public-fixture integration test stays
  opt-in.

Verified locally on 2026-11-26 with `PLAYWRIGHT_BROWSERS_PATH=.tmp/pw-browsers` and
`PUPPETEER_EXECUTABLE_PATH` set to the installed Chromium:

- `npm run lint` exit 0;
- full suite — **1110 tests, 1109 pass, 0 fail, 1 skipped** (the Sa11y opt-in test);
- `tests/unit/generate-reports-html.test.mjs` — 20 pass, including the timezone test.

A run without a browser is not equivalent: Puppeteer-based Equal Access then fails in
`run-scan-output.test.mjs` rather than skipping, which is why the gate installs Chromium.

Verified in CI on 2026-11-26: workflow run `45923187615` ("Lint and unit tests")
passed on GitHub Actions in **2m53s**, including checkout, `npm ci`, lint, the Chromium
install with system dependencies, the Puppeteer path export and the full suite. The
checkout of the committed report artifacts (about 3.7 GB) fits inside the 20-minute job
timeout.

Not verified in CI: the opt-in browser validators (`validate:assessment-report`,
`validate:assisted-collectors`) are not part of the gate; they remain local or manual.

Next safe step: watch the first run, then make the check required in branch protection
if it is stable. Phase 3b remains the next product step.

---

### 2026-11-26: Phase 3a assisted collectors (opt-in)

Implemented on `docs/assessment-phase-3-design` (PR #438, merged) on top of the
design entry below. The default scan still runs no collector:

- `scanner/assessment/collectors/model.mjs` — accessible-name subset, signals,
  stable `col_` ids, caps and total-cap trimming, artifact validation. The
  validator rejects verdict fields (`outcome`, `severity`, `wcag`, …), unknown
  signal ids, duplicate or malformed item ids, count mismatches and a false
  `complete` status.
- `scanner/assessment/collectors/extract.mjs` — browser-side facts (headings,
  images, links, name graph). Top document only: iframes and open shadow hosts
  are counted and skipped; closed shadow roots cannot be detected.
- `scanner/assessment/collectors/capture.mjs` — `--assisted` /
  `OPEN_SCANS_ASSISTED` gate, sequential capture with the per-page settle delay
  the engines used, duplicate final URLs recorded as not-captured, artifact
  written as `assessment-collectors.json`.
- `scanner/run-scan.mjs` — positional arguments preserved, unknown flags warned
  about, collectors run only after every automated artifact is written and never
  touch `report.json`.
- `scripts/validate-assisted-collectors.mjs` — validates an artifact file, or
  captures `tests/fixtures/assessment-collectors` and asserts names, signals and
  item-id stability.

Verified on 2026-11-26:

- `npm run lint` — exit 0.
- `node --test tests/unit/assessment-collectors.test.mjs` — 15 pass, 0 fail.
- `PLAYWRIGHT_BROWSERS_PATH=.tmp/pw-browsers npm run validate:assisted-collectors -- tests/fixtures/assessment-collectors --browser=webkit`
  — 2 pages, 7 headings, 6 images, 7 links, 13 signals; ids stable across two
  captures of the same report id; artifact validated. The file mode also accepted a real `complete`
  artifact and a `not-run` artifact produced without the browser path.
- Full suite — 1109 tests, 1103 pass, 1 fail, 5 skipped. The failure is the known
  `generate-reports-html` "should group reports by ISO week" timezone case
  (25 !== 37); it is not a regression.

Not verified: no end-to-end `--assisted` scan against a live site; no Chromium
or Firefox fixture run; no measured overhead; nothing renders the inventory in a
report yet (3b), so the artifact is the only surface. Unmet requirements, including the
collector context fields, §22, §23 and §27, are tracked in
`docs/ASSESSMENT-ARCHITECTURE.md` §11.

Next safe step: 3b — inventory section, record prefill and the optional
`collectorItemId` — then measure the assisted overhead on the 6-page reference
scan. Do not enable 3c before both.

---

### 2026-11-26: Phase 3 collector design (docs only)

`docs/ASSESSMENT-ASSISTED-COLLECTORS.md` (PR #438, merged) specifies the assisted
collector layer for headings, images and links, on `main` = `6d8fbdc9` after #437
merged. It fixes the non-negotiable rules before any code exists: a collector
inventories and never evaluates; no signal is a finding; no record is created
from a signal; coverage counts do not change when collectors run; the default
scan keeps its no-extra-browser, no-extra-navigation contract unless an operator
passes `--assisted` or `OPEN_SCANS_ASSISTED=1`.

It also defines `a11y-assisted-collectors/1` (caps, truncation flags, item ids,
banned outcome/severity fields), the AccName 1.2 subset with its stated
limitations, a starter signal catalogue with a "does not mean" line per signal,
the report surface and record prefill, budget targets to measure, the failure
and exit-code split, the test layers and a 3a/3b/3c rollout.

Verified at `b0ead947`: `npm run lint` exit 0. Not run: `npm test` — no scanner
source, schema or test changed. Nothing in the design is implemented or
measured; every row of its status table says so.

Next safe step: review the artifact contract (sections 5–7) and the accname
subset before writing 3a code, then build 3a with a test proving the default
scan still launches no collector and writes no artifact.

**Update, later on 2026-11-26:** 3a was implemented on the same branch; see the
entry above. The design note is no longer code-free.

---

### 2026-11-26 (later checkpoint): nothing uncommitted

The weekday wrap-up checkpoint ran at 21:30 local on `feat/assessment-phase-1`,
code head `7d1ab3f0` at check time; this note is the docs commit directly after
it. Working tree clean, no stashes, no rebase, merge or conflict markers. The
branch is 2 commits ahead of `main`. `main` later gained `ca5e9ef9`, which only
merges `8aa41595` (already in this branch), so no content is missing and no
rebase is needed.

Verified at this checkpoint: `npm run lint` exit 0; `node --test
tests/unit/assessment-catalogue.test.mjs tests/unit/assessment-coverage.test.mjs
tests/unit/assessment-records.test.mjs tests/unit/assessment-report.test.mjs` =
62 pass, 0 fail, 0 skipped. PR #437 checks at check time: `bdd-acceptance` and
`AccessLint` pass. No workflow runs the unit suite on pull requests, so the
full-suite figure in the Phase 1 entry below is a local run, not CI evidence.

Not run at this checkpoint: `npm test` — no code changed since that local run,
so that figure still stands. **Correction, 22:07Z:** PR #437 was merged by the
repository owner as `6d8fbdc9`. The Phase 1 entry below now records the merge; earlier
"unmerged" wording described the 21:30 checkpoint only.

---

### 2026-11-26: assessment coverage and manual assessment (Phase 1)

PR #437, merged as `6d8fbdc9` (branch `feat/assessment-phase-1`, commit `ba0e343`).

**What exists now**

- Every generated report (including automated-only scans) has an **Accessibility
  assessment coverage** section, a non-dismissible **missing-evidence notice**, and a
  local **Manual assessment** workspace.
- Coverage is derived from artifacts the scan already produced. No extra browser
  launch, navigation, screenshot, network request or model call. `report.json` gains an
  additive `assessmentCoverage`, and `assessment-coverage.json` is written next to
  `act-coverage.json`.
- `report.md` gains a short coverage summary with the same denominators and no
  conformance claim.
- A per-criterion rule execution manifest states engine status, outcome counts,
  observed/failing rule ids, and — for Equal Access, AccessLint and Sa11y — that rule
  execution is unknown unless the rule failed.
- 20 independently authored manual procedures in three pathways. Records can be saved
  locally, exported, imported, merged (conflicts preserved), reset per report, and
  turned into Markdown/JSON developer issues.
- Catalogue: vendored WCAG Spine snapshot `wcag-spine-2.2-2026-11-26`, sha256
  `0fa9693e…bbf`, validated and hashed; refresh with `npm run build:assessment-catalogue`.

**Verified on 2026-11-26** (local, Node v22.20.0 while `engines` requires ≥24):

- `npm run lint` exit 0.
- Full suite: 1094 tests, 1088 pass, 1 fail, 5 skipped. The failure is the known
  `generate-reports-html` "should group reports by ISO week" timezone failure — it is
  not a regression from this branch.
- `node scripts/validate-assessment-report.mjs reports/issues/issue-398/2026-11-23T21-03-45-397Z/report.json --browser=webkit`
  with `PLAYWRIGHT_BROWSERS_PATH=.tmp/pw-browsers`: report opened from `file://`,
  assessment runtime initialised, localStorage available, record saved and restored after
  reload, no-JavaScript contract held, **0 axe violations**, 0 console errors.
- `npm run validate:assessment-report <report.json> --browser=webkit` is the committed,
  repeatable version of that check (`scripts/validate-assessment-report.mjs`).
- Manual Chromium check over `http://127.0.0.1`: record save, coverage cell update,
  review filter, issue preview and copy, export download, compatible import with
  conflict preservation, foreign import blocked, invalid import rejected, two-step reset
  that leaves unrelated storage alone.

**Measured overhead** (reference scan, 6 pages, 1,484 observations, 233,572 ms total)

- Report generation: 23.88 ms → 29.79 ms median (+5.91 ms ≈ 0.002% of the scan).
- Report size: 805,911 → 1,064,498 bytes (+258,587 raw, +45,363 gzip).
- See `docs/ASSESSMENT-RESOURCE-BUDGET.md`.

**Changed existing behaviour**

- The report container changed from `<div class="container" id="main-content">` to
  `<main class="container" id="main-content">`. This fixes the `landmark-one-main` and
  `region` axe violations the report had; no test asserted the old tag.
- `scanTitle` is now HTML-escaped in the page and `<`-escaped inside the inline JSON.
  The report previously embedded it with `JSON.stringify`, which let a `</script>` in a
  title break out of the script block. This was a pre-existing injection path, not a
  new feature.
- No rule selection, engine configuration or automated-only scan step was changed.

**Not done / not verified**

- Accessibility Insights assessment-definition and injected-keyboard code was **not**
  inspected; only the licence, axe-config package purpose and the 23 registered custom
  rule modules were reviewed. No upstream code was copied.
- The axe tag comparison (whether omitting `wcag22aa` is a real gap) was not performed.
- Chromium and Firefox were not validated for the assessment workspace from `file://`;
  only WebKit was.
- The report's own axe scan returns two *incomplete* checks that were not manually
  resolved: `aria-prohibited-attr` on `.span.stat-inline` and `color-contrast` on short
  count text.
- Assisted collectors (headings/images/links), keyboard/focus sequences, user journeys
  and Accessibility Insights JSON import are not implemented.
- Two counter-intuitive behaviours are documented rather than fixed: saving the default
  "Not evaluated" outcome is allowed, and coverage filters do not include page or
  component (coverage is scan-level in Phase 1).

**Next safe step**

Get a human review of `docs/ASSESSMENT-ARCHITECTURE.md` and
`docs/ACCESSIBILITY-INSIGHTS-ATTRIBUTION.md`, then start Phase 3 collector work behind
an explicit `--assisted` profile. Do not switch the default scan to assisted.

---

### 2026-11-23: reproducible ACT mapping step

PR #431 (`feat/act-mapping-build`, merged as `3b664c9`) adds
`scanner/build-act-mappings-from-reports.mjs`, which refetches the Alfa,
AccessLint and Equal Access W3C implementation reports and rewrites the
report-derived `verifiedMappings` in
`scanner/data/act-registry-overlays.json`. It is fail-closed: a failed fetch or
a report with no recognisable mappings writes nothing and exits non-zero.
Existing entries keep their provenance, Sa11y mappings are preserved, keys are
sorted, and the added/removed counts are printed. Refresh with
`npm run build:act-mappings` and then `npm run build:act-registry`.

Verified on 2026-11-23: `npm run lint` exit 0; the unit suite ran 1028 tests
with 1022 pass, 1 pre-existing `generate-reports-html` ISO-week failure and 5
skipped; the refresh reports 0 added / 0 removed for all three engines; the
registry has 59 ACT rules, 192 verified mappings and 0 candidates. The 58/166
figure quoted in older notes is the pre-Sa11y subset: Sa11y adds `5effbb` and 26
mappings.

Known gaps: the AccessLint report names two procedures for `23a2a8` and the
extractor records the first (`text-alternatives/img-alt`); the refresh needs
network access and is not run by CI, so counts can drift when W3C updates a
report.

A separate scan-request run failed after 10 minutes in the Playwright browser
install while apt downloads from the Ubuntu 26.04 mirror were slow. The failed
job was re-run and completed the scan; PR #432 (merged as `eb1d857`) raises the
install step timeout to 20 minutes in the three workflows that install
chromium, firefox and webkit.

A 2026-11-23T19-01 webkit scan lost axe and Sa11y: the workflow's Chromium
`PUPPETEER_EXECUTABLE_PATH` was handed to Playwright's webkit launcher, so the
launcher started the Chromium binary without Chromium's own sandbox flags and it
aborted with `No usable sandbox!`. The report did not hide it — it printed
`⚠️ axe did not run` and `⚠️ Sa11y did not run`, and every page carried the
launch error. Reflow risk and AccessLint, which pass no executable, ran on the
same webkit browser, so the browser itself worked. PR #433 (merged as
`f434535`) scopes that path to Chromium; `PLAYWRIGHT_EXECUTABLE_PATH` remains an
explicit override for any browser.

Production verification (2026-11-30): issue #451's webkit scans (100 pages)
record `axe` and `sa11y` as `executed`, 100/100 runs, with no launch error. The
targeted webkit check is complete.

Next safe step: decide whether to record `text-alternatives/role-img-alt` as a
second verified mapping for `23a2a8`.

---

### 2026-11-24: post-merge review of the executable scoping

Reviewed #433 against `main` = `6dcf832`. Verified on 2026-11-24:

- `npm run lint` — exit 0;
- `node --test tests/unit/playwright-executable.test.mjs` — 4 pass;
- full suite — 1032 tests, 1026 pass, 1 pre-existing `generate-reports-html`
  ISO-week failure, 5 skipped. That is the 2026-11-23 run of 1028/1022 plus the
  four new helper tests;
- webkit end-to-end — Playwright webkit installed into `.tmp/pw-browsers`
  (`PLAYWRIGHT_BROWSERS_PATH`, because the file sandbox blocks
  `~/Library/Caches`), a local page served over `127.0.0.1`, then
  `runAxeAudit` and `runSa11yAudit` called with
  `PUPPETEER_EXECUTABLE_PATH=/nonexistent/chrome` and
  `scanContext.browser = "webkit"`: both returned `executed: true`. Control:
  `webkit.launch({ executablePath: "/nonexistent/chrome" })` still fails with
  `executable doesn't exist`, which is the pre-fix behaviour.

Corrections to the 2026-11-23 entry:

- the failure was reported, not silent — the engine-execution lines named axe and
  Sa11y as "did not run";
- the earlier "locally verified … both executed" claim could not be reproduced as
  written: Playwright's webkit build was not installed on this machine, so a
  webkit launch failed before any engine ran. The check above reproduces the fix
  honestly, with a browser install and an explicit `PLAYWRIGHT_BROWSERS_PATH`.

Open code nits from the review (not changed):

- `getPlaywrightBrowserType` and Sa11y both fall back to Chromium when the
  browser name is unknown, but `resolvePlaywrightExecutable` honours
  `PUPPETEER_EXECUTABLE_PATH` only for the exact string `"chromium"`, so the
  fallback launch ignores it;
- reflow risk and AccessLint never pass an executable path, so
  `PLAYWRIGHT_EXECUTABLE_PATH` is honoured by two of the four Playwright call
  sites;
- nothing stops a future call site from reading `PUPPETEER_EXECUTABLE_PATH`
  directly again. A guard test over `scanner/*.mjs` would.
- `npm test` dirties the tree: `.achecker.yml` sets `outputFolder: results`, so
  the Equal Access test writes `results/scan-*.json` and `results/summary_*.json`
  into a tracked directory. The two files from this run were removed; pointing
  the test at a gitignored folder would be the durable fix.
- Local Node is v22.20.0 while `engines` requires >= 24. The suite still ran
  here; CI uses 24, so do not draw conclusions from a local engine mismatch.



---

## 0. Session state (2026-11-20)

Merged this session, all on `main`:

- #424 — portable session wrap-up protocol (`docs/SESSION-WRAP-UP.md`, `npm run wrap-up`);
- #425 — unknown-rule regression guard in observation counts and reports;
- #426 — QualWeb removed from the Markdown table and execution summary;
- #427 — correlation compares engines per ACT rule, not per union of ids;
- #428 — Sa11y engine (`sa11y`) with native keys, classifications and ACT mapping provenance;
- #429 — history continuity across family renames and a native-warnings report section.

Pending review at this checkpoint: **#430** (`feat/silence-highlights`) — now
merged as `ee75ff6` — reports name mapped-but-silent engines, list single-engine
findings and unmapped native rules, and mark frame-scoped findings; axe frame
paths are preserved as `target.framePath`.

### Production evidence

The 2026-11-20T18:55:19Z #398 scan is the first with all five engines:

- 49 pages, 1172 observations, 634 resolved, 0 unresolved/ambiguous;
- 20 correlated issues, 86 correlated observations, 7 single-engine findings;
- 10 ACT rules observed (7 multiple-engine, 3 single-engine);
- history: 16 persisting, 4 changed, 0 new, 0 not observed after #429;
- Sa11y: 49/49 executed, 25 failures, 2 recorded passes, 85 native warnings.

### Known limitations to carry forward

- Frame-scoped axe findings resolve to the frame element in the top document,
  not the element inside the nested frame. #430 keeps the frame path and says
  so in the report; resolving inside frames needs a per-frame DOM index.
- Sa11y warnings are shown and counted but not normalised into observations.
- `formLabelsPlugin` is off, so Sa11y mappings that need it are omitted.
- The ACT laboratory now includes Sa11y in its engine list and cohort, but no
  lab run has executed it yet.
- Version alignment is still false for every engine, so no issue is
  `act-verified`; `verifiedEquivalentFindings` remains 0 by design.
- Record a Goose expectations remain unreviewed, so laboratory comparisons are
  provisional.

### Next safe steps

1. Merge #430, then run #398 once so the published report picks up the new
   evidence sections and the corrected history comparison.
2. Manually dispatch the ACT laboratory (or wait for the weekly run) to
   exercise Sa11y on the fixtures and see the new `unmapped` counts.
3. Curate non-ACT semantic families for the dominant unmapped rules:
   ALFA `sia-r66`, `sia-r111`, `sia-r73`; Equal Access `style_focus_visible`,
   `style_color_misuse`, `style_highcontrast_visible`.
4. Decide the version-alignment policy (exact / compatible / divergent).
5. Get Record a Goose expectations reviewed so lab comparisons stop being
   provisional.

Test baseline at this checkpoint: `npm run lint` exit 0;
`node --test tests/unit/*.test.mjs` = 1008 pass, 2 fail (ISO-week timezone;
network scan test flaky under parallel load, passes standalone), 5 skipped.

---

## 1. Current state

### Open Scans

Merged and on `main`:

- multi-engine accessibility scanning;
- baseline/comparison reports;
- optimization investigation;
- component/semantic-region evidence;
- external investigation references;
- static accessible comparison UI;
- complete JSON/CSV exports;
- pattern/container inventory;
- occurrence-level accessibility context for FES;
- explicit `selectorType` (`css`, `xpath`, `html`, `none`, `unknown`);
- optional performance request, evidence, Lighthouse, Sitespeed and investigation stack;
- issue-driven performance execution workflow;
- the pairing decisions for FES:
  [same-viewport protocol](same-viewport-protocol.md) and
  [component-attribution policy](component-attribution-policy.md).

Latest merged PRs:

- #392 — accessibility context for FES;
- #393 — performance execution;
- #395 — corrected PERF issue-template text;
- #396 — explicit selector type;
- #399 — browser workflows pinned to `ubuntu-24.04`;
- #400 — browser installs for every engine, engine execution status in reports.

### Firefox Energy Scanner

FES has already merged:

- optional `--accessibility-context`;
- `fes-accessibility-join/1` sidecar;
- accessible “Related accessibility evidence” section;
- real #391 artifact regression;
- selector type consumption and report URL support (PR #59, merged);
- report site map and run/viewport pairing (PR #60, merged);
- dispatch-only physical experiment workflow (PR #61, merged as `9642332`);
- opt-in DOM-validated ancestors (PR #62, merged as `3f204e7`);
- same-viewport gate for DOM ancestors (PR #63, merged as `8d0f913`);
- honest exact/ancestor reporting (PR #64, merged as `34a1f65`).

`34a1f65` is the verification point for the accessibility integration. Main CI
run `44419669422` passed `test`, `e2e` and `e2e-components` on that commit. The
`8d0f913` run was cancelled by the `tests-main` concurrency group when #64
merged; that is expected, not a failure.

No open PRs remain in either repository.

> **How #61 and #62 were merged matters.** A parallel review was in progress
> when the repository owner merged both. The review comments are on the PRs:
> #61 passes the dispatch-only checklist; #62 is accepted only as an opt-in
> preview. That review also found that the rendered accessibility section still
> said components were matched “only by exact CSS selector text” after a DOM
> pass; #64 fixes that text. Re-check PR state before merging anything a
> handoff lists as open — a handoff can go stale in minutes.

Do not describe FES as “not yet integrated”.

---

## 2. Contracts

| Contract | Purpose |
| :--- | :--- |
| `a11y-accessibility-context/1` | Occurrence-level accessibility handoff for FES |
| `a11y-pattern-inventory/1` | Unique patterns by container/category |
| `a11y/pattern/v1` and `a11y/occurrence/v1` | Canonical fingerprints |
| `performance-request/1` | Validated `PERF:` request |
| `performance-evidence/1` | Common performance evidence |
| `performance-issue-run/1` | Issue-driven performance execution result |
| `fes-accessibility-join/1` | FES read-only join sidecar |

`selectorType` is additive and optional in schemas so old artifacts remain
valid. New artifacts should still be rejected by a strict consumer until that
consumer accepts the field. FES now does.

The join sidecar gained `basis: ancestor-selector` and an optional
`domValidated` boolean, also additively. Do not add another required field to a
strict consumer without coordinating it first.

---

## 3. Workflow behaviour

### Accessibility

- `SCAN:` issues → `scan-request.yml` → accessibility only.
- `scan-issue-queue.yml` → queued scans.
- `scheduled-scan-queue.yml` → timed issues.
- No `SCAN:` path runs Lighthouse or Sitespeed.

### Performance

- `performance-request.yml` → validation only; no browser.
- `performance-scan.yml` → executes validated `PERF:` issues.
- Supported execution modes: `reuse`, `light`, `deep`.
- `combined` is validated but **not executable**; it fails with a clear message.
- Raw Lighthouse/Sitespeed artifacts are Actions artifacts, not committed.
- Committed outputs live under `reports/performance/issue-<n>/<timestamp>/`.
- No `PERF:` issue means no performance run. Do not assume a merged runner is running.

### Runner image

Browser workflows run on `ubuntu-latest`, which is Ubuntu 26.04 ("resolute").
Image build `20261111.82` was missing the font and xfont packages Playwright's
`install --with-deps` requests, which broke every browser install and skipped
the tests (#399 pinned to `ubuntu-24.04` in response). Build `20261111.196`
carries those packages again: chromium, firefox and webkit install and launch
on it, so the pin was lifted. Read the `Image:` line in the job log before
blaming a workflow for an apt failure. See pitfall 18.

### Accessibility context

New scans write:

```text
reports/issues/issue-<n>/<timestamp>/
  accessibility-context.json
  accessibility-context.csv
```

Older scans (FOSDEM/Hugging Face before the feature) do not contain it.
FES reads the JSON; it does not fetch it from Open Scans.

---

## 4. Hard boundaries

Keep these true:

- Accessibility, performance and energy evidence stay separate.
- No combined accessibility/performance/energy score.
- No WCAG conformance claim from automated evidence.
- No component ownership from a selector-derived container, even after DOM
  validation and even at the same viewport.
- No accessibility engines in FES.
- No Open Scans API or MCP in the scan runtime.
- No automatic cross-project scan.
- No label-based component matching.
- No CSS/XPath text comparison.
- No claiming a merged provider is running without checking the workflow and an issue.
- Rendered report text is part of the evidence claim. Audit the report, not only
  the docs, before calling a feature honest.

---

## 5. Selector type and component matching

`selectorType` exists so consumers do not infer CSS/XPath from the engine name.

FES currently:

- matches pages reliably;
- matches components only on exact CSS selectors by default;
- keeps XPath, HTML-only, unknown and non-exact observations page-level;
- refuses DOM ancestor matching when the source and FES viewports differ, unless
  `--dom-allow-different-viewport` is passed (PR #63);
- with `--validate-dom`, opens each FES page once at the FES viewport, resolves
  only a single-element selector, and walks to the nearest recorded ancestor
  with at least `--dom-min-own-nodes` owned nodes;
- records `basis: ancestor-selector`, `domValidated: true`, and confidence
  (`medium` only when the viewports match);
- keeps ambiguous, missing, invalid, page-load-failure and cap-exceeded
  observations page-level with a reason;
- splits exact and ancestor counts in the report (PR #64);
- covers 8 of 5,486 observations by exact CSS on the real #391 artifact.

The DOM pass on that artifact (with the different-viewport override) associated
4,838 observations at low confidence, mostly with structural class wrappers
(`class:relative`, `class:not-prose`, `class:blog-content`). That is a broad
association, not attribution. The rules and the route to a stronger claim are in
[component-attribution-policy.md](component-attribution-policy.md).

Open Scans and FES real-artifact checks also used different runs/viewports.
Page-level evidence is reliable across runs; component-level conclusions are not.
[Same-viewport protocol](same-viewport-protocol.md) defines the pair that would
remove that objection.

---

## 6. Test baseline

### Open Scans

Last full run (2026-11-30, branch `feat/scan-timeout-policy`, Node 24):

```text
1144 tests, 1139 pass, 0 fail, 5 skipped
```

The five skips are four Playwright tests (local Chromium 1248 is missing; the cache has
1252/1255) and the Sa11y opt-in test. CI installs Chromium and runs the four.

The timezone-dependent `generate-reports-html` ISO-week failure is **fixed** (REQ-20);
do not describe it as a regression or an expected failure. Older notes quote 1032,
1008 or 853 tests; those figures predate the Sa11y, assessment and collector work and are
stale. The local run used Node v22.23.5 while `engines` requires >= 24; CI runs Node 24,
so do not draw engine conclusions from a local run.

Other gates:

```text
npm run lint
npm run test:bdd
```

BDD (2026-11-27, local with Playwright browsers available): 4 scenarios, 4 passed,
29 steps passed. Older notes say 1 passed / 3 skipped; that was a run without the
browser dependencies.

Performance issue driver:

```text
node --test tests/unit/run-performance-issue.test.mjs
node --test tests/unit/performance-workflow.test.mjs
```

Selector type:

```text
node --test tests/unit/pattern-inventory.test.mjs tests/unit/accessibility-context.test.mjs
```

### Firefox Energy Scanner

On `34a1f65`:

```text
npm ci
npm test
npm run typecheck
898 tests passed, 61 files; typecheck clean
```

The local run used `WEB_ENERGY_TEST_ENGINE=chromium` because Playwright's
Firefox cannot start inside a restricted file sandbox (`sandbox_init() failed`).
CI's `e2e` job still runs real Firefox. Known FES flake:
`tests/browser/dom-removal.test.ts` can hit its 5-second timeout, and the
Playwright Firefox install can hang. Rerun before calling it a regression.

---

## 7. Lessons and pitfalls

1. **Merging a runner is not the same as running it.** The performance stack
   merged before any execution workflow existed. Check for a trigger and an
   actual issue/run.
2. **A validation workflow can look like an execution workflow.** Read the
   steps, not only the workflow name.
3. **No `PERF:` issue means no `PERF:` run.** `SCAN:` issues correctly skip
   performance workflows.
4. **Stale issue templates mislead humans.** The PERF template once said no
   browser would launch after execution was merged.
5. **Strict schemas break on additive fields.** A new optional field is still a
   breaking change for a `.strict()` consumer. Coordinate the consumer first.
6. **CSS and XPath are not interchangeable.** Do not infer from engine names if
   an explicit `selectorType` is available.
7. **Exact CSS matching is a preview, not attribution.** Ancestor matching needs
   DOM validation, and DOM validation still does not create ownership.
8. **Cross-run artifacts are not same-condition evidence.** Record browser,
   viewport and run differences.
9. **Large contexts are large reports.** The real artifact produced multi-MB
   sidecar and HTML output; keep per-page summaries and consider pagination.
10. **Keep local branches short-lived.** All merged Open Scans feature branches
    were deleted after this handoff. Only the stale unmerged
    `copilot/fix-puppeteer-connection-error` reference remains remote; its PR
    #44 is closed and WIP.
11. **Do not add a score to make a report look decisive.** Preserve uncertainty.
12. **No model calls in measurement loops.** Models can help review, not measure
    or silently adjudicate findings.
13. **A handoff can go stale in minutes.** #61 and #62 were merged while an
    independent review was running. Re-check `gh pr list` and the PR state
    immediately before acting, and record who merged what.
14. **Audit the rendered text, not just the docs.** #62 documented the
    association boundary correctly but left the report asserting exact-CSS-only.
    The report is what readers act on; #64 fixed it.
15. **Concurrency cancels earlier main runs.** `tests-${github.ref}` cancelled
    the #61 push run when #62 merged. Verify the last run for the final `main`
    commit, not any intermediate one.
16. **A same-viewport gate removes a caveat, not a boundary.** It makes ancestor
    matching defensible as an association; it still does not make a component
    the owner of a finding.
17. **A restricted file sandbox can stop Firefox from launching.** Use
    `WEB_ENERGY_TEST_ENGINE=chromium` for local FES runs, and let CI run the
    Firefox e2e jobs.
18. **`--with-deps` can break on one build of a runner image, not the OS
    version.** Two builds of the same `ubuntu-26.04` image behaved differently:
    `20261111.82` had no `fonts-unifont`, `xfonts-cyrillic`, `xfonts-scalable`,
    `fonts-ipafont-gothic`, `fonts-wqy-zenhei`, `fonts-tlwg-loma-otf` or
    `fonts-freefont-ttf`, so apt exited 100, Playwright reported
    `Failed to install browsers` and the test step was **skipped** — the tests
    never ran, so the red job said nothing about the code. Build
    `20261111.196` carries the packages and installs cleanly. The signature is a
    failed "install browser" step followed by a skipped "run tests" step; check
    `Image:` in the log, and prefer installing the browser libraries without
    `--with-deps` over pinning the image permanently.
19. **Read the job log, not the run log.** `gh run view --log` writes its cache
    zip under `~/.cache/gh`, which a restricted sandbox blocks. Fetch the job
    directly instead:
    `gh api repos/mgifford/open-scans/actions/jobs/<job-id>/logs --allow-escape-sequences`.
    `gh run view <id> --json jobs` gives the step numbers that the GitHub UI
    `#step:N` anchor refers to.
20. **An engine that did not launch is reported, not silent.** A failed browser
    launch appears as `⚠️ <engine> did not run` in the report and in
    `engineStatus`. Read those lines before calling a scan complete; the
    2026-11-23 webkit scan reported the axe and Sa11y failures accurately even
    though two engines never ran.
21. **`PUPPETEER_EXECUTABLE_PATH` is not a Playwright override.** Playwright
    launchers read `PLAYWRIGHT_EXECUTABLE_PATH`; a Chromium binary handed to the
    webkit or firefox launcher aborts with `No usable sandbox!` before any page
    loads. Use `resolvePlaywrightExecutable` rather than reading either variable
    at a call site.
22. **A local browser check needs a browser.** Playwright's browsers were not in
    `~/Library/Caches/ms-playwright`, and the file sandbox blocks writing there.
    Install into the workspace with
    `PLAYWRIGHT_BROWSERS_PATH=.tmp/pw-browsers npx playwright install webkit`
    and pass the same variable when running the check.
23. **Correct the design in the same change as the code.** The collector design first
    said open shadow roots would be traversed. A document-level CSS locator cannot
    address a shadow root unambiguously, so the implementation counts open hosts and
    skips them, and the design was corrected before review. A design that promises
    more than the capture does is worse than no design.
24. **A default-path guarantee needs two proofs.** The gate is proven behaviourally
    (`maybeRunAssistedCollectors` returns before capture, and writes nothing) and by a
    source test (run-scan uses only the gated helper, and the call stays behind
    `if (assistedRequested)`). Either proof alone can pass while the other regresses.
25. **`aria-labelledby` needs native name inputs on the referenced node.** An image-only
    link resolved to an empty name until the link's name node carried the child image's
    `alt`. `textContent` alone is not a name input.
26. **Keep traversal branches when a name resolves to empty.** A cycle returned an empty
    name with no branches, so the test could not see that a cycle had been hit. Returning
    the accumulated branches makes cycle and depth stops observable and testable.
27. **Content-derived item ids collide on redirects.** Two submitted URLs that resolve to
    the same final URL produce identical element ids. The capture dedupes by final URL
    and records the duplicate as `not-captured` rather than inventing a second page
    identity; do not "fix" that by adding the submitted URL to the id.
28. **A PR can merge mid-task, again.** #437 merged at 22:07Z while the Phase 3 design was
    being written, which invalidated a stacked base and three "unmerged" statements.
    Re-check `gh pr view` before building on a branch or claiming merge state, and
    retarget to `main` rather than a deleted base.
29. **`npm test` still leaves new untracked result files.** This run wrote
    `results/scan-*.json` and `results/summary_*.json`. They are not part of a change;
    remove them before committing. The durable fix is still to point the Equal Access
    test at a gitignored directory.
30. **A shared graph cap must never cap the items.** The name graph stopped at 200 nodes
    while the item cap was 300 per kind per page, so every item after the 200th got an
    empty name. Cap the referenced nodes, not the collected items. The cap is invisible
    in `capture.caps` unless it is recorded; `nameGraphCapped` now does.
31. **"Empty" and "not computed" are different states.** A missing node was turned into
    `link-name-empty`: 393 of 742 signals were false, 347 on links with visible text.
    New items record `captured: false` / `source: "not-captured"` and emit no signal.
32. **A sidecar named in report.md must be on the publish path.** `report.md` said "see
    assessment-collectors.json", but no workflow copied it (or
    `assessment-coverage.json`). The three scan workflows now copy both when present.
33. **A "median" of two runs is not the upper value.** The settle table was generated by
    a helper returning `sorted[floor(n / 2)]`, which is the worst of two. Show both runs
    and label the worst, or compute the mean.
34. **Fixtures smaller than the cap cannot prove the cap.** The collector fixtures have
    fewer than 200 items, so they all passed while the real artifact was 31% blank. Check
    the measured artifact for name coverage, not only the fixture contract.
35. **An issue field is only an opt-in if run-scan reads the parsed request.** The
    template checkbox, `ASSISTED:` title and `Assisted: yes` all end in
    `request.assisted`; a workflow flag alone would not make the field work for queued or
    scheduled scans. Keep the parse and the `run-scan` read tested together.
36. **In-place redaction must not write unchanged values.** `redactStringsDeep` previously
    assigned every object property back to itself, which throws on a frozen object. The
    collector artifact held the frozen `resolveCaps()` result as `capture.caps`; the
    first real assisted run lost its inventory to that combination. Snapshot data into
    plain objects at the contract boundary and write only actual string changes.
37. **Required status checks block GITHUB_TOKEN report pushes.** The scan workflow commits
    reports directly to `main`; classic branch protection with a required check made the
    push fail with GH006. A repository ruleset cannot add the GitHub Actions integration
    as a bypass for a user-owned repo (422). Do not require checks on `main` without a
    GitHub App/PAT push path or a job-level bypass that actually works.
38. **A failed report commit leaves the issue open and publishes nothing.** The scan job
    can succeed and still fail at the push step. Check the last step, not just the scan
    step, before saying a scan was published; rerun the issue after fixing the push path.
39. **A fixture budget is not a production budget.** The six-page 13.5 s figure came from
    a fixed 2-second settle and was a whole-scan measurement (2.25 s/page), not a per-page
    budget. In the real workflow the engines pass adaptive page-load delays (3.7–6.3 s on
    the reference pages), and the collector honours them for DOM comparability; the real
    assisted pass took 29 s (4.84 s/page). Quote the per-page figure (5 s/page nominal)
    when asking a human to opt in, and do not treat the fixture total as a ceiling.
40. **A wall-clock cap alone does not protect GitHub.** The six-page report is about 13 MB.
    At 500 URLs the report can exceed GitHub's 100 MB per-file limit before a 2-hour
    timeout fires. Keep a hard URL/report-size cap (100 URLs now) and test report size on
    a 20–50-page scan before raising it.

---

## 8. Safe next steps

1. Run the [same-viewport protocol](same-viewport-protocol.md) once against a
   real site and record the pair. This is the highest-value outstanding
   accessibility evidence item.
2. Decide on an explicit shared component id. If Open Scans publishes one,
   FES can use `basis: component-id`; that is the only route to real ownership.
   Coordinate the additive field with the FES parser first.
3. Improve large-report usability: pagination, filtering or a smaller default
   view for multi-MB contexts and sidecars.
4. Keep `combined` performance mode blocked until a real merge layer exists;
   do not silently run only Lighthouse or only Sitespeed.
5. Complete the pending real-hardware measurements, replication and pilot
   experiment before any production-readiness claim.
6. Finish the `physical-energy` environment setup before using #61: register
   the `firefox-energy` runner label, require reviewers, and restrict the
   environment's deployment branches to `main`. A dispatch can select a branch,
   and the runner builds that branch's code.
7. Open Scans issues #360, #68 and #38 remain operations/trend work, not
   blockers for the accessibility handoff.
8. Do not delete the stale unmerged `copilot/fix-puppeteer-connection-error`
   branch without checking whether its work is still wanted.
9. Branch protection on `main` no longer requires a status check. The required
   `Lint and unit tests` check was removed on 2026-11-30 because it blocked the report
   push from `GITHUB_TOKEN` (`GH006`). Force pushes and deletions remain disabled. Do not
   re-add required checks without a GitHub App or PAT push path that can bypass them; a
   repository ruleset cannot add the GitHub Actions integration for this user-owned
   repository.
10. Before 3c, get a human review of the rendered 3b inventory and keep the name-coverage
    assertion in `validate-assisted-collectors`; a fixture pass alone is not enough.

---

## 9. Useful commands

```bash
# Accessibility
node scanner/run-scan.mjs .tmp/issue-event.json .scan-output
node scanner/accessibility-context.mjs # module, not a CLI
node scanner/compare-scans.mjs baseline.json comparison.json --out comparison.json

# Performance
node scanner/parse-performance-issue.mjs .tmp/issue-event.json --out request.json
node scanner/run-performance-issue.mjs request.json --out .scan-output/performance

# Tests
PUPPETEER_CACHE_DIR=.tmp/puppeteer npm test
npm run lint
npm run test:bdd

# CI triage (sandbox-safe: skips the blocked ~/.cache/gh log cache)
gh run view <run-id> --json jobs # step numbers for the UI #step:N anchor
gh api repos/mgifford/open-scans/actions/jobs/<job-id>/logs --allow-escape-sequences
```

FES (in the FES checkout):

```bash
npm ci
npm test
npm run typecheck
WEB_ENERGY_TEST_ENGINE=chromium npm test   # local runs where Firefox cannot start

# The join (see same-viewport-protocol.md)
node dist/cli/index.js report results/<result>.json \
  --accessibility-context accessibility-context.json \
  --validate-dom --dom-semantic-only
```

Use issue-driven workflows for published evidence; use local commands only for
bounded validation.
