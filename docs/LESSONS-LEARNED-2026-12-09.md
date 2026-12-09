# Lessons learned: preferences and public-health attribution

**Date:** 2026-12-09
**Context:** PR #475 (site-wide display preference) and PR #476 (correcting the
Functional Performance Criteria attribution in reports).

These lessons are specific to the work and the evidence that exposed the
problems. They are not a general accessibility checklist.

## 1. A theme toggle is not a preference system

The site had a working toggle, but:

- the first paint wrote a concrete theme to storage even when the user had not
  chosen one;
- there was no System state and no reset, so an explicit choice could never be
  undone;
- changing the OS theme after the first visit had no effect on the home or
  trends pages.

A preference system needs a precedence model (accessible default → system
preference → explicit site choice → reset), storage written only on user action,
and a test that changes the OS preference while the page is open. A control that
looks right in a screenshot can still be a one-way door.

## 2. One shared key is not one shared behaviour

The home page and trends page shared `open-scans-theme`; report pages used
`report-theme`; `reports.html` had no theme at all. Each implementation looked
plausible in isolation.

Before calling a preference "site-wide", enumerate every surface, including
generated and nested pages, and test a choice across a navigation boundary. Two
keys and three implementations are a scope bug, not a detail.

## 3. Test storage denial and invalid values, not just the happy path

The report template read `localStorage` without a guard. When storage access
threw, the whole report script aborted: filters, deep links, downloads and the
theme toggle silently stopped working. The page still looked fine.

Add explicit failure-path checks: storage blocked, corrupted JSON, an obsolete
value, and a value outside the allowlist. A preference layer must never be able
to break unrelated UI.

## 4. Dark mode needs its own contrast pass, including SVG text

The trends page had 49 text nodes at 2.71:1 in dark mode. Axe caught those but
does **not** test SVG `<text>`; the home-page chart labels (`#57606a` at 8px on
`#161b22`) were also 2.71:1 and invisible to axe.

Every theme must be tested on its own, and charts need a manual/computed check
that is not covered by the standard axe rules. A dark theme is not "the light
theme with inverted variables".

## 5. Media-query rules still obey source order

The forced-colours sparkline rule was written before the component's
`fill: var(--primary)` rule. Same specificity, later rule wins, so the
forced-colour override lost. Token and override blocks need to be ordered
deliberately, and the result needs a computed-style check under
`forced-colors: active`.

## 6. Wait for transitions before trusting axe

After switching theme, the colour transition briefly produced low-contrast
intermediate colours and axe reported a failure that disappeared 150ms later.
The validator now waits before running axe. A transient state can be a real
usability issue, but it must not be recorded as a steady-state failure without
checking.

## 7. Do not reuse a prevalence statistic for a different functional group

The report said `Without Vision 1.0% — ~3,400,000 Americans` for contrast. That
number came from CDC's older "blind or visually impaired, age 40+" estimate: the
entire vision-loss population, not people with no functional vision. The ACS
"vision difficulty" category also includes people who are blind.

Public-health numbers are not interchangeable just because they are about the
same sense. Check the definition, the age range, the measure (self-report vs
measured acuity), and what the category includes.

## 8. Functional categories are not diagnoses

"Without Vision", "Limited Vision" and "Without Perception of Color" are Section
508 **Functional Performance Criteria**, not medical or legal categories.
Contrast is a barrier for people with usable vision; it is not a barrier for
people with no functional vision. Legal blindness is not the same as no
functional vision: a legally blind person may still use magnification and
benefit from contrast.

Map at the success-criterion level, not only at the coarse disability-category
level. `["visual"]` cannot distinguish blind from low vision; contrast, text
resizing, reflow and images of text need explicit Limited Vision mappings.
Keep Without Vision for rules where it applies, such as alternative text.

## 9. Say what prevalence is and is not

Prevalence is context, not a benefit count. Categories overlap, ACS disability
types are proxies, and CDC's acuity estimates explicitly exclude
contrast-sensitivity and visual-field loss. Put that in the UI, not only in a
maintainer document. A source link next to a number is better than a precise
number with no provenance.

## 10. Generated artifacts need a regeneration and metrics step

Changing the report card markup changed a 2 MB committed fixture. Regenerating
it was necessary, and the bytes/DOM/JS/generation time had to be recorded.
Hand-editing generated report HTML would have hidden the generator change.

Historical published reports are a separate decision: fixing the generator does
not rewrite the report a user already linked. Say so explicitly and offer a
re-render rather than silently changing the record.

## 11. Check the base branch before opening a stacked PR

PR #475 merged while PR #476 was being prepared on top of it. The local branch
still contained the pre-merge commits. Rebasing onto `origin/main` and verifying
the diff prevented a PR full of duplicate changes.

## 12. Avoid broad whitespace cleanup in a feature diff

`git diff --check` surfaced trailing whitespace, and a global cleanup removed
pre-existing trailing spaces across `index.html`. That added unrelated diff
noise to an already large change. Fix the lines being edited; leave unrelated
whitespace alone.

## 13. Browser validation is a separate layer

Unit tests passed while the theme preference was wrong, the report script could
abort under storage denial, and the home page overflowed at 320px. A committed
Playwright validator (System default, persistence, reset, OS follow, invalid
value, storage denial, forced colours, 320px, axe light/dark) now covers those
paths. Keep it as a repeatable check, not a one-off audit.

## 14. Record what cannot be verified

`prefers-contrast: less` cannot be emulated in Playwright Chromium; screen
readers, real OS settings, Firefox and WebKit were not exercised. The handoff
and PR say so. "Not tested" is a valid result; an implied pass is not.

## Preventive actions

- Treat preferences as state with a schema, reset, scope and failure path.
- Enumerate every page and generated artifact before claiming "site-wide".
- Test both themes, forced colours, 320px, no-JS and storage denial in a
  browser, not only in unit tests.
- Check the definition and source of any public-health statistic before putting
  it next to a WCAG criterion.
- Keep functional categories, legal categories and medical diagnoses separate
  in the data model and in the UI.
- Regenerate committed fixtures and record the measured cost.
- Rebase stacked branches after the parent merges.
