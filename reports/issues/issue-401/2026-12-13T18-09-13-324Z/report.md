# Scan Report: Complete audit - Report a Goose

- Issue: https://github.com/mgifford/open-scans/issues/401
- Submitted by: scheduled-scan
- Scanned at: 2026-12-13T18:08:31.806Z
- Engines requested: all supported engines
- Engines executed: axe, ALFA, Equal Access, AccessLint, Sa11y
- ⚠️ axe failed on 1 page(s): URL scan timeout exceeded
- ⚠️ ALFA failed on 1 page(s): URL scan timeout exceeded
- ⚠️ Equal Access failed on 1 page(s): URL scan timeout exceeded
- ⚠️ AccessLint failed on 1 page(s): URL scan timeout exceeded
## What these findings are

Automated findings are potential accessibility issues, not a complete assessment of WCAG conformance.
More reported findings do not necessarily indicate better testing. Some findings require human review,
and some may be advisories or incorrect results.

- Engine observations: 2129
- Unique reported occurrences: 2128
- Unique remediation opportunities: 63
- Reported potential failures: 2129
- Advisories: 0
- Findings needing review: 0
- Unresolved observations: 2023
- Independently confirmed failures: Not independently assessed
- Confirmed false positives: Not independently assessed

Unique reported occurrences are engine-level observations after proven within-engine repeats; cross-engine remediation opportunities are grouped separately.

**Not independently assessed.** The number of confirmed false positives and false negatives is therefore unknown. A zero would not mean every finding was validated.

[Read the methodology](https://mgifford.github.io/open-scans/methodology.html).

## Reporting more errors does not mean an accessibility engine is better.

Finding volume is not a quality score. Engines differ in scope, rule implementation, configuration
and reporting policy. A difference in the number of findings is not, by itself, evidence that one
engine provides better accessibility evidence.

[Read the methodology](https://mgifford.github.io/open-scans/methodology.html).

- Scan duration: 2.4 minutes
- Total URLs submitted: 50
- Accepted public URLs: 50
- Rejected URLs: 0
- 🎨 **Accessibility personalization (CSS media queries):**
  - 🌙 Dark mode: None of the scanned URLs support `prefers-color-scheme: dark`
  - ⚡ **Reduced motion:** 39 of 50 URLs (78%) support `prefers-reduced-motion: reduce`
  - 🔍 High contrast: None of the scanned URLs support `prefers-contrast: more`
  - 🖥️ **Forced colors:** 11 of 50 URLs (22%) support `forced-colors: active`
  - 🪟 Reduced transparency: None of the scanned URLs support `prefers-reduced-transparency: reduce`
- ALFA outcomes: 23976 passed, 1648 failed, 52 cantTell, 2756 inapplicable
- axe outcomes: 16531 passed, 34 failed, 21 cantTell, 2801 inapplicable
- Equal Access outcomes: 37703 passed, 399 failed (397 unique, 2 duplicate), 282 cantTell, 0 inapplicable
- AccessLint outcomes: 4582 passed, 24 failed (24 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- Sa11y outcomes: 5 passed, 24 failed (24 unique, 0 duplicate), 101 warnings, 0 cantTell, 0 inapplicable
- Native warnings (not counted as WCAG failures): LINK_IDENTICAL_NAME (83), EMBED_GENERAL (4), IMAGE_DECORATIVE (3), QA_FAKE_LIST (3), QA_UNDERLINE (2), CONTRAST_WARNING_GRAPHIC (1), LINK_FILE_EXT (1), LINK_NEW_TAB (1), QA_FAKE_HEADING (1), QA_JUSTIFY (1), SUS_ALT (1)
- Reflow risk outcomes (WCAG 1.4.10, indicator only — not a conformance verdict): 2 failed, 0 potential, 47 passed, 0 cantTell, 1 not executed
- Semantica11y outcomes (semantic HTML/ARIA suggestions, kept separate from WCAG violation counts): 15 errors, 5 warnings, 20 suggestions, 1 not executed
- Repeated observations within one engine: 3 (never merged across engines)
- Raw engine observations retained: 2129
- Observations with unresolved or ambiguous targets: 0
- Correlated issues (2+ engines, same resolved target): 23 (0 ACT-verified, 0 inferred)
- Single-engine findings: 7; target disagreements: 4
- Related but distinct: 1; not comparable: 0

## 🔄 Changes Since Last Scan

- 🆕 **67 new unique issue(s)** detected for the first time in this scan
- ✅ **12 previously-tracked issue(s)** not detected in this scan (not necessarily resolved — see below)

### 🆕 New Issues

- **A11Y-555c53e0** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-f7b88562** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-c7fec415** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-c37ea4e6** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-6391d270** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-80c3b713** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-60e456c9** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-c05aa144** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-24f31b9d** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-0f2cdf0b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-e3574516** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-3d2f787c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-bed88dd6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-91d5fd1c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-fdd428b5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-4be3cd28** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-5da970b7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-ebb5e143** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-ac878a8d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-0d392292** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-dc732572** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-1d5f8df6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-91557bfa** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-3e80653d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-3b44e6c4** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-27e28c34** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-1d2b95aa** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-afe60f13** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-7dc5e0db** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-ebed5ca3** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-97195eeb** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-32eddee8** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-a5991369** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-3854df3e** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-3832f81a** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-d0d71ec0** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-7e453a09** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-e06b3e3e** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-599ea7f4** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-e73bcfa7** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-9f9a738a** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-90624540** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-731a5d7c** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-6f68b1d9** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-d366739f** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-ba0befb4** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-1f28615e** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-867fd074** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-1aafbf28** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-1f168e78** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-fa2e90e1** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-50072928** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-7de40c74** `rule:aria_role_redundant|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-92d63543** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-761d2787** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-75065a2b** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-6c4a5f00** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-db2a531d** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-1663c0e6** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-e83183fd** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-29721c33** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-db271ef7** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-8623c2c7** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-cfafe755** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-618d4ef9** `rule:missing-key-landmark|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/reading-levels/
- **A11Y-1d38be0c** `rule:reflow-risk|light` (reflowRisk) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-f09505fa** `rule:reflow-risk|light` (reflowRisk) — https://mgifford.github.io/record-a-goose-sighting/controls/

### ✅ Not Observed in This Scan

_Absence from this scan is not proof of resolution — the page may not have loaded, the rule may not have run, or the element may have moved. Retest and verify before closing the tracked issue._

- **A11Y-0e6aafee** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/ — last seen 2026-12-13
- **A11Y-d0c495d9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/ — last seen 2026-12-13
- **A11Y-ec128fbc** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/ — last seen 2026-12-13
- **A11Y-0751da19** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/ — last seen 2026-12-13
- **A11Y-4e674f2a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/ — last seen 2026-12-13
- **A11Y-e664b9e4** `style_color_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/ — last seen 2026-12-13
- **A11Y-638ffd88** `style_highcontrast_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/ — last seen 2026-12-13
- **A11Y-3cf591cb** `form_submit_button_exists` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/ — last seen 2026-12-13
- **A11Y-eb4cdecc** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/ — last seen 2026-12-13
- **A11Y-18705717** `input_label_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/ — last seen 2026-12-13
- **A11Y-24273fd2** `style_focus_visible` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/ — last seen 2026-12-13
- **A11Y-20c384f9** `text_sensory_misuse` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/ — last seen 2026-12-13

## 📝 Duplicate Page Titles

Pages should have a descriptive, unique `<title>` so users can tell them apart in browser tabs, history, and bookmarks ([WCAG 2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html)).

- **"Report a hedgehog sighting"** — 5 pages:
  - https://mgifford.github.io/record-a-goose-sighting/hedgehog/
  - https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial
  - https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated
  - https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async
  - https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced
- **"Report a paca sighting"** — 5 pages:
  - https://mgifford.github.io/record-a-goose-sighting/paca/
  - https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=open
  - https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open
  - https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=closed
  - https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=nested
- **"Report a wombat sighting"** — 4 pages:
  - https://mgifford.github.io/record-a-goose-sighting/wombat/
  - https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial
  - https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated
  - https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async

## 🎯 Pages with Most Errors

Focus your efforts on these pages to make the biggest impact. Scanner columns show raw failures; the Total column remains unique across the active scanners.

| Page | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Total Unique | Page Title |
|---|---:|---:|---:|---:|---:|---|
| [View Page](https://mgifford.github.io/record-a-goose-sighting/steps/answers/) | 0 | 538 | 64 | 0 | **602** | Answers - Record a goose sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/) | 0 | 244 | 45 | 0 | **289** | Fixture catalogue |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/resources/) | 0 | 144 | 6 | 0 | **150** | Accessibility learning resources and test sites - Record a goose sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/controls/) | 0 | 106 | 35 | 0 | **141** | Conforming controls and false-positive candidates |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/blind-spots/) | 0 | 80 | 7 | 0 | **87** | What automation misses - Record a goose sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/lab/) | 0 | 71 | 3 | 0 | **74** | Animal reporting laboratory |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/reading-levels/) | 0 | 48 | 17 | 0 | **65** | One message at seven reading levels - Record a goose sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/) | 0 | 38 | 9 | 0 | **47** | Instructions - Record a goose sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/steps/end/) | 3 | 22 | 11 | 4 | **40** | Goose recorded - Record a goose sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/) | 3 | 16 | 12 | 3 | **34** | Repeated controls with equivalent defects |

## 🧭 Reflow Risk (WCAG 1.4.10)

Page-level indicator: resizes to 320 CSS pixels wide and checks for horizontal overflow. This is a risk indicator, not a conformance verdict — see [Behavioral Accessibility Automation](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md) for what it can and cannot detect.

| Page | Result | Details | Page Title |
|---|---|---|---|
| [View Page](https://mgifford.github.io/record-a-goose-sighting/steps/end/) | failed | Horizontal overflow detected: 47px of content overflowed the viewport at 320px width | Goose recorded - Record a goose sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/controls/) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | Conforming controls and false-positive candidates |

## 🏷️ Semantic HTML & ARIA (Semantica11y)

Checks for non-semantic HTML and ARIA usage with suggestions for semantic improvements. These are suggestions, not WCAG conformance failures — see [semantica11y](https://npm.im/semantica11y) for the rule set.

| Page | Errors | Warnings | Suggestions | Corroborated | Page Title |
|---|---|---|---|---|---|
| [View Page](https://mgifford.github.io/record-a-goose-sighting/) | 0 | 1 | 2 | - | Instructions - Record a goose sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/hedgehog/) | 1 | 0 | 0 | - | Report a hedgehog sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/wombat/) | 1 | 0 | 0 | - | Report a wombat sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/steps/start/) | 0 | 1 | 2 | - | Start page - Record a goose sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-valid/) | 0 | 1 | 0 | - | Role fixture: valid role |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/) | 0 | 1 | 0 | - | Role fixture: invalid role |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial) | 1 | 0 | 0 | - | Report a hedgehog sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated) | 1 | 0 | 0 | - | Report a hedgehog sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial) | 1 | 0 | 0 | - | Report a wombat sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated) | 1 | 0 | 0 | - | Report a wombat sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/) | 1 | 0 | 0 | - | Form field without an accessible name |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/) | 2 | 0 | 0 | - | Two distinct image failures |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/) | 1 | 0 | 0 | - | One image with no accessible name |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async) | 1 | 0 | 0 | - | Report a hedgehog sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced) | 1 | 0 | 0 | - | Report a hedgehog sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async) | 1 | 0 | 0 | - | Report a wombat sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/lab/interaction/reveal-target/) | 0 | 1 | 0 | - | Reveal an unnamed control |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/steps/end/) | 2 | 0 | 2 | - | Goose recorded - Record a goose sighting |

## 🔧 Most Common Issues (ALFA)

These ALFA accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| [SIA-R66](https://alfa.siteimprove.com/rules/sia-r66): Text has enhanced contrast with its background | **49** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r66) |
| [SIA-R111](https://alfa.siteimprove.com/rules/sia-r111): Interactive elements have a sufficient target size | **47** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r111) |
| [SIA-R12](https://alfa.siteimprove.com/rules/sia-r12): Button elements have an accessible name | **11** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r12) |
| [SIA-R73](https://alfa.siteimprove.com/rules/sia-r73): Paragraphs of text have a line height that is not too small | **10** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r73) |
| [SIA-R110](https://alfa.siteimprove.com/rules/sia-r110) | **4** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r110) |
| [SIA-R21](https://alfa.siteimprove.com/rules/sia-r21) | **4** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r21) |
| [SIA-R2](https://alfa.siteimprove.com/rules/sia-r2): Images have an accessible name or are marked as decorative | **3** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r2) |
| [SIA-R56](https://alfa.siteimprove.com/rules/sia-r56): Landmarks with the same role are distinguishable by their accessible name | **3** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r56) |
| [SIA-R11](https://alfa.siteimprove.com/rules/sia-r11): Link elements have an accessible name | **2** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r11) |
| [SIA-R57](https://alfa.siteimprove.com/rules/sia-r57): Visible text content on the page is contained within a landmark region | **1** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r57) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue.


## 🔧 Most Common Issues (axe)

These axe accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| button-name | **11** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/button-name) |
| aria-roles | **4** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/aria-roles) |
| image-alt | **3** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/image-alt) |
| landmark-unique | **3** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/landmark-unique) |
| link-name | **2** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/link-name) |
| region | **1** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/region) |
| label | **1** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/label) |
| color-contrast | **1** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/color-contrast) |
| document-title | **1** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/document-title) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue. Consider fixing the most common issues first for maximum impact.

> 🤖 **Future Enhancement**: This report will soon include AI-powered fix suggestions for authenticated GitHub users (opt-in only, no auto-run AI).

## 🔍 Cross-Page Patterns: Common HTML Issues

These HTML patterns cause the same accessibility errors across multiple pages. **Fix the pattern once in your codebase to fix it everywhere!**

### 🎯 Top Patterns to Fix (Highest Impact)

#### Pattern 1: Affects 3 page(s) - 4 occurrence(s)

**Scanner**: axe
**Rule**: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**Issue**: Buttons must have discernible text

**HTML Pattern**:
```html
<button type="button" id="target" class="fixture-control"></button>
```

**XPath** (use in browser DevTools):
```
iframe
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('iframe')`
5. The element will be highlighted

**Affected Pages**:
- https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/
- https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/
- https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/

---

#### Pattern 2: Affects 3 page(s) - 3 occurrence(s)

**Scanner**: axe
**Rule**: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**Issue**: Buttons must have discernible text

**HTML Pattern**:
```html
<button type="button" id="test-target" data-node-version="0" aria-label=""><span aria-hidden="true">↪</span></button>
```

**XPath** (use in browser DevTools):
```
#test-target
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('#test-target')`
5. The element will be highlighted

**Affected Pages**:
- https://mgifford.github.io/record-a-goose-sighting/hedgehog/
- https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial
- https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced

---

#### Pattern 3: Affects 3 page(s) - 3 occurrence(s)

**Scanner**: axe
**Rule**: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate
**Issue**: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

**HTML Pattern**:
```html
<main data-test-ready="true">
```

**XPath** (use in browser DevTools):
```
main
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('main')`
5. The element will be highlighted

**Affected Pages**:
- https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/
- https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/
- https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/

---

#### Pattern 4: Affects 2 page(s) - 2 occurrence(s)

**Scanner**: axe
**Rule**: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**Issue**: Buttons must have discernible text

**HTML Pattern**:
```html
<button type="button" id="test-target" aria-label=""><span aria-hidden="true">↪</span></button>
```

**XPath** (use in browser DevTools):
```
#test-target
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('#test-target')`
5. The element will be highlighted

**Affected Pages**:
- https://mgifford.github.io/record-a-goose-sighting/wombat/
- https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial

---

#### Pattern 5: Affects 2 page(s) - 2 occurrence(s)

**Scanner**: axe
**Rule**: [aria-roles](https://dequeuniversity.com/rules/axe/4.14/aria-roles?application=playwright)
**Impact**: critical
**Issue**: ARIA roles used must conform to valid values

**HTML Pattern**:
```html
<div id="test-target" role="goose" tabindex="0">Review paca sighting</div>
```

**XPath** (use in browser DevTools):
```
#test-host,#test-target
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('#test-host,#test-target')`
5. The element will be highlighted

**Affected Pages**:
- https://mgifford.github.io/record-a-goose-sighting/paca/
- https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open

---

> 💡 **Pro Tip**: These patterns likely come from shared components or templates in your codebase. Fix them in the component/template source, and the fix will propagate to all affected pages.

## 🧭 Pattern and Container Inventory

**1528 unique patterns** across 49 page(s) and 2168 occurrence(s). Container categories are selector-derived candidates, not component ownership.

Locator coverage: 1522 pattern(s) with selectors, 0 mixed, 4 HTML-only, 2 with no locator.

| Category | Unique patterns | Occurrences | Pages |
|---|---:|---:|---:|
| Header/banner | 2 | 2 | 1 |
| Buttons | 22 | 40 | 19 |
| Footer | 1 | 2 | 2 |
| Document/page-level | 17 | 149 | 49 |
| Form controls | 3 | 3 | 1 |
| Frames and embeds | 1 | 1 | 1 |
| Images | 15 | 15 | 3 |
| Links | 6 | 6 | 3 |
| Lists | 7 | 7 | 1 |
| Main content | 1384 | 1682 | 48 |
| Navigation | 55 | 241 | 41 |
| Unassigned | 15 | 20 | 9 |

### Patterns by container

| Container | Rule | Engine | Occurrences | Pages | Pattern ID |
|---|---|---|---:|---:|---|
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 38 | 38 | A11Y-PAT-209C8634D891 |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 38 | 38 | A11Y-PAT-4A287A71A7A7 |
| Document/page-level (document) | style_highcontrast_visible | IBM Equal Access | 38 | 38 | A11Y-PAT-D4867FAC99E3 |
| Document/page-level (document) | style_color_misuse | IBM Equal Access | 38 | 38 | A11Y-PAT-DCAC22157FC7 |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 38 | 38 | A11Y-PAT-F33E73CD5130 |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 38 | 38 | A11Y-PAT-F9EE61223E3F |
| Document/page-level (document) | missing-key-landmark | Semantica11y | 20 | 10 | A11Y-PAT-8E070A69837A |
| Main content (main) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 14 | 14 | A11Y-PAT-71E02F70ABC7 |
| Main content (main) | style_focus_visible | IBM Equal Access | 11 | 11 | A11Y-PAT-1B6541249ED5 |
| Document/page-level (document) | style_color_misuse | IBM Equal Access | 11 | 11 | A11Y-PAT-E477A1D14999 |
| Document/page-level (document) | element_attribute_deprecated | IBM Equal Access | 10 | 10 | A11Y-PAT-1940A789C28F |
| Document/page-level (document) | style_highcontrast_visible | IBM Equal Access | 10 | 10 | A11Y-PAT-4B1F4B44C7D0 |
| Main content (main) | aria_role_redundant | IBM Equal Access | 10 | 10 | A11Y-PAT-CB0F937B822F |
| Document/page-level (document) | element_attribute_deprecated | IBM Equal Access | 10 | 10 | A11Y-PAT-DD650CAAD162 |
| Main content (main) | https://alfa.siteimprove.com/rules/sia-r73 | Siteimprove ALFA | 10 | 10 | A11Y-PAT-EE58ABAAC02C |
| Main content (main) | https://alfa.siteimprove.com/rules/sia-r73 | Siteimprove ALFA | 10 | 10 | A11Y-PAT-FCF54897B619 |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 9 | 9 | A11Y-PAT-0C72769A9291 |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 9 | 9 | A11Y-PAT-2121917A1986 |
| Main content (main) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 9 | 9 | A11Y-PAT-2B9D26E766F9 |
| Main content (main) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 9 | 9 | A11Y-PAT-3F494FE7D25E |

_Showing the first 20 of 1528 patterns; see `patterns.csv` for all rows._

## 📊 Detailed Results

Complete scan results for all tested pages:

| Submitted URL | Final URL | Status | HTTP | Redirected | Time (ms) | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Duplicates | Notes |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| https://mgifford.github.io/record-a-goose-sighting/ | https://mgifford.github.io/record-a-goose-sighting/ | OK | 200 | no | 23996 | 0 | 38 | 9 | 0 | 0 | Instructions - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_redundant, element_attribute_deprecated, style_color_misuse, style_highcontrast_visible, text_block_heading, text_quoted_correctly, text_sensory_misuse |
| https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/ | https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/ | OK | 200 | no | 53612 | 0 | 244 | 45 | 0 | 0 | Fixture catalogue |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_article_label_unique, form_submit_button_exists, style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/resources/ | https://mgifford.github.io/record-a-goose-sighting/resources/ | OK | 200 | no | 34087 | 0 | 144 | 6 | 0 | 0 | Accessibility learning resources and test sites - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_redundant, element_attribute_deprecated, style_color_misuse, style_highcontrast_visible, text_sensory_misuse |
| https://mgifford.github.io/record-a-goose-sighting/hedgehog/ | https://mgifford.github.io/record-a-goose-sighting/hedgehog/ | OK | 200 | no | 29678 | 1 | 9 | 5 | 1 | 0 | Report a hedgehog sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R12 (Button elements have an accessible name), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: button-name |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_focus_visible, style_highcontrast_visible |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: labels-and-names/button-name |
| https://mgifford.github.io/record-a-goose-sighting/wombat/ | https://mgifford.github.io/record-a-goose-sighting/wombat/ | OK | 200 | no | 30850 | 1 | 9 | 5 | 1 | 0 | Report a wombat sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R12 (Button elements have an accessible name), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: button-name |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_focus_visible, style_highcontrast_visible |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: labels-and-names/button-name |
| https://mgifford.github.io/record-a-goose-sighting/paca/ | https://mgifford.github.io/record-a-goose-sighting/paca/ | OK | 200 | no | 31911 | 1 | 9 | 4 | 0 | 0 | Report a paca sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R110, SIA-R111 (Interactive elements have a sufficient target size), SIA-R21, SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-roles |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_allowed, style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/ | https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/ | OK | 200 | no | 33490 | 0 | 16 | 8 | 0 | 0 | Worksheet - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_redundant, element_attribute_deprecated, style_color_misuse, style_highcontrast_visible, text_quoted_correctly, text_sensory_misuse |
| https://mgifford.github.io/record-a-goose-sighting/steps/start/ | https://mgifford.github.io/record-a-goose-sighting/steps/start/ | OK | 200 | no | 34154 | 2 | 19 | 11 | 0 | 0 | Start page - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant, element_attribute_deprecated, img_alt_misuse, style_color_misuse, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/ | https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/ | OK | 200 | no | 34712 | 0 | 12 | 9 | 0 | 0 | Keyboard focus practice - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_redundant, element_attribute_deprecated, element_tabbable_unobscured, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_sensory_misuse |
| https://mgifford.github.io/record-a-goose-sighting/steps/answers/ | https://mgifford.github.io/record-a-goose-sighting/steps/answers/ | OK | 200 | no | 44529 | 0 | 538 | 64 | 0 | 1 | Answers - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_redundant, element_attribute_deprecated, element_tabbable_unobscured, style_color_misuse, style_highcontrast_visible, text_block_heading, text_quoted_correctly, text_sensory_misuse |
| https://mgifford.github.io/record-a-goose-sighting/lab/ | https://mgifford.github.io/record-a-goose-sighting/lab/ | OK | 200 | no | 36161 | 0 | 71 | 3 | 0 | 0 | Animal reporting laboratory |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_tabbable_unobscured, style_color_misuse, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/defects/ | https://mgifford.github.io/record-a-goose-sighting/defects/ | FAIL | - | no | 60001 | 0 | 0 | 0 | 0 | 0 | URL scan exceeded 60s timeout |
| https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-valid/ | https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-valid/ | OK | 200 | no | 37495 | 0 | 7 | 2 | 0 | 0 | Role fixture: valid role |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/ | https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/ | OK | 200 | no | 37877 | 1 | 8 | 3 | 1 | 0 | Role fixture: invalid role |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R110, SIA-R111 (Interactive elements have a sufficient target size), SIA-R21, SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-roles |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_allowed, style_color_misuse, style_highcontrast_visible |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: aria/aria-roles |
| https://mgifford.github.io/record-a-goose-sighting/lab/names/button-named/ | https://mgifford.github.io/record-a-goose-sighting/lab/names/button-named/ | OK | 200 | no | 38999 | 0 | 6 | 4 | 0 | 0 | Button fixture: accessible name present |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: input_label_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/ | https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/ | OK | 200 | no | 40002 | 1 | 7 | 4 | 1 | 0 | Button fixture: accessible name missing |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R12 (Button elements have an accessible name), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: button-name |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: input_label_exists, style_color_misuse, style_focus_visible, style_highcontrast_visible |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: labels-and-names/button-name |
| https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial | https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial | OK | 200 | no | 41117 | 1 | 9 | 5 | 1 | 0 | Report a hedgehog sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R12 (Button elements have an accessible name), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: button-name |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_focus_visible, style_highcontrast_visible |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: labels-and-names/button-name |
| https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated | https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated | OK | 200 | no | 42009 | 0 | 8 | 5 | 0 | 0 | Report a hedgehog sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial | https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial | OK | 200 | no | 42419 | 1 | 9 | 5 | 1 | 0 | Report a wombat sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R12 (Button elements have an accessible name), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: button-name |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_focus_visible, style_highcontrast_visible |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: labels-and-names/button-name |
| https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated | https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated | OK | 200 | no | 42156 | 0 | 8 | 5 | 0 | 0 | Report a wombat sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=open | https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=open | OK | 200 | no | 42410 | 0 | 8 | 3 | 0 | 0 | Report a paca sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open | https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open | OK | 200 | no | 42330 | 1 | 9 | 4 | 0 | 0 | Report a paca sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R110, SIA-R111 (Interactive elements have a sufficient target size), SIA-R21, SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-roles |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_allowed, style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=closed | https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=closed | OK | 200 | no | 42005 | 0 | 7 | 2 | 0 | 0 | Report a paca sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/lab/names/link-named/ | https://mgifford.github.io/record-a-goose-sighting/lab/names/link-named/ | OK | 200 | no | 42028 | 0 | 7 | 2 | 0 | 0 | Link with an accessible name |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/ | https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/ | OK | 200 | no | 42093 | 1 | 7 | 3 | 1 | 0 | Link without an accessible name |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R11 (Link elements have an accessible name), SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: link-name |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: a_text_purpose, style_color_misuse, style_highcontrast_visible |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: navigable/link-name |
| https://mgifford.github.io/record-a-goose-sighting/lab/names/field-named/ | https://mgifford.github.io/record-a-goose-sighting/lab/names/field-named/ | OK | 200 | no | 42067 | 0 | 6 | 3 | 0 | 0 | Form field with an accessible name |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/ | https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/ | OK | 200 | no | 42075 | 1 | 7 | 4 | 1 | 0 | Form field without an accessible name |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R8 (Form fields have an accessible name) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: input_label_exists, style_color_misuse, style_focus_visible, style_highcontrast_visible |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: labels-and-names/form-label |
| https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-buttons/ | https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-buttons/ | OK | 200 | no | 42106 | 0 | 7 | 2 | 0 | 0 | No buttons: rule 97a4e1 inapplicable |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-images/ | https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-images/ | OK | 200 | no | 42032 | 0 | 5 | 2 | 0 | 0 | No images: rule 23a2a8 inapplicable |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/ | https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/ | OK | 200 | no | 42325 | 2 | 15 | 4 | 2 | 0 | Two distinct image failures |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R2 (Images have an accessible name or are marked as decorative), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: image-alt |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: img_alt_valid, style_color_misuse, style_highcontrast_visible |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: text-alternatives/img-alt |
| https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/ | https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/ | OK | 200 | no | 42290 | 1 | 15 | 3 | 1 | 0 | One image with no accessible name |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R2 (Images have an accessible name or are marked as decorative), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: image-alt |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: img_alt_valid, style_color_misuse, style_highcontrast_visible |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: text-alternatives/img-alt |
| https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ | https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ | OK | 200 | no | 42101 | 2 | 17 | 5 | 3 | 0 | Two rules on one target |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R110, SIA-R111 (Interactive elements have a sufficient target size), SIA-R12 (Button elements have an accessible name), SIA-R21, SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-roles, button-name |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_allowed, input_label_exists, style_color_misuse, style_focus_visible, style_highcontrast_visible |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: aria/aria-allowed-role, aria/aria-roles, labels-and-names/button-name |
| https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ | https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ | OK | 200 | no | 42356 | 3 | 16 | 12 | 3 | 0 | Repeated controls with equivalent defects |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R12 (Button elements have an accessible name), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: button-name |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: input_label_exists, input_label_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: labels-and-names/button-name |
| https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/ | https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/ | OK | 200 | no | 42637 | 2 | 8 | 7 | 0 | 0 | Single frame target |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R12 (Button elements have an accessible name), SIA-R56 (Landmarks with the same role are distinguishable by their accessible name), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: button-name, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_main_label_visible, input_label_exists, style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/ | https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/ | OK | 200 | no | 43015 | 2 | 8 | 10 | 0 | 0 | Nested frame target |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R12 (Button elements have an accessible name), SIA-R56 (Landmarks with the same role are distinguishable by their accessible name), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: button-name, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_main_label_visible, input_label_exists, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_sensory_misuse |
| https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/ | https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/ | OK | 200 | no | 42724 | 4 | 10 | 11 | 0 | 1 | Two frames, two targets |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R12 (Button elements have an accessible name), SIA-R56 (Landmarks with the same role are distinguishable by their accessible name), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: button-name, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_main_label_visible, input_label_exists, style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async | https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async | OK | 200 | no | 42528 | 0 | 8 | 5 | 0 | 0 | Report a hedgehog sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced | https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced | OK | 200 | no | 42519 | 1 | 9 | 6 | 1 | 0 | Report a hedgehog sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R12 (Button elements have an accessible name), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: button-name |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_focus_visible, style_highcontrast_visible |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: labels-and-names/button-name |
| https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async | https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async | OK | 200 | no | 42523 | 0 | 8 | 5 | 0 | 0 | Report a wombat sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=nested | https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=nested | OK | 200 | no | 42352 | 0 | 8 | 3 | 0 | 0 | Report a paca sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/lab/interaction/reveal-target/ | https://mgifford.github.io/record-a-goose-sighting/lab/interaction/reveal-target/ | OK | 200 | no | 42252 | 0 | 6 | 3 | 0 | 0 | Reveal an unnamed control |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/blind-spots/ | https://mgifford.github.io/record-a-goose-sighting/blind-spots/ | OK | 200 | no | 45043 | 0 | 80 | 7 | 0 | 0 | What automation misses - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_redundant, element_attribute_deprecated, element_tabbable_unobscured, style_color_misuse, style_highcontrast_visible, text_quoted_correctly |
| https://mgifford.github.io/record-a-goose-sighting/reading-levels/ | https://mgifford.github.io/record-a-goose-sighting/reading-levels/ | OK | 200 | no | 18975 | 0 | 48 | 17 | 0 | 1 | One message at seven reading levels - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_redundant, element_attribute_deprecated, style_color_misuse, style_highcontrast_visible, text_quoted_correctly, text_sensory_misuse |
| https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ | https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ | OK | 200 | no | 42995 | 2 | 10 | 14 | 2 | 0 |  |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R1 (The document has a non-empty <title> element), SIA-R60, SIA-R66 (Text has enhanced contrast with its background), SIA-R69 (Text has sufficient contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: color-contrast, document-title |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_redundant, element_attribute_deprecated, fieldset_label_valid, fieldset_legend_valid, form_submit_button_exists, page_title_exists, style_color_misuse, style_highcontrast_visible, text_block_heading, text_contrast_sufficient, text_sensory_misuse, widget_tabbable_exists |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, navigable/document-title |
| https://mgifford.github.io/record-a-goose-sighting/steps/end/ | https://mgifford.github.io/record-a-goose-sighting/steps/end/ | OK | 200 | no | 43476 | 3 | 22 | 11 | 4 | 0 | Goose recorded - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R11 (Link elements have an accessible name), SIA-R111 (Interactive elements have a sufficient target size), SIA-R2 (Images have an accessible name or are marked as decorative), SIA-R66 (Text has enhanced contrast with its background), SIA-R71 (Paragraphs of text are not fully justified), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: image-alt, link-name |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: a_text_purpose, aria_role_redundant, element_attribute_deprecated, img_alt_valid, style_color_misuse, style_highcontrast_visible, text_block_heading, text_contrast_sufficient |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, navigable/link-name, text-alternatives/img-alt |
| https://mgifford.github.io/record-a-goose-sighting/controls/ | https://mgifford.github.io/record-a-goose-sighting/controls/ | OK | 200 | no | 46116 | 0 | 106 | 35 | 0 | 0 | Conforming controls and false-positive candidates |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_article_label_unique, element_tabbable_unobscured, style_color_misuse, style_highcontrast_visible, text_quoted_correctly, text_sensory_misuse |
| https://mgifford.github.io/record-a-goose-sighting/kestrel/ | https://mgifford.github.io/record-a-goose-sighting/kestrel/ | OK | 200 | no | 42294 | 0 | 3 | 6 | 0 | 0 | Choose a session - Wildlife observation service |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_sensory_misuse |
| https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/ | https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/ | OK | 200 | no | 42151 | 0 | 6 | 3 | 0 | 0 | Reduced motion preference |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R78 (Headings of the same level are not immediately adjacent without intervening content) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_highcontrast_visible, text_sensory_misuse |
| https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/ | https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/ | OK | 200 | no | 42197 | 0 | 6 | 2 | 0 | 0 | Forced colours focus indicators |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/lab/preferences/text-spacing/ | https://mgifford.github.io/record-a-goose-sighting/lab/preferences/text-spacing/ | OK | 200 | no | 42009 | 0 | 5 | 3 | 0 | 0 | Text spacing and reflow |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_highcontrast_visible, text_sensory_misuse |

## Detailed Failure Information (ALFA)

### https://mgifford.github.io/record-a-goose-sighting/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/nav[1]/ul[1]/li[3]/a[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/nav[1]/ul[1]/li[4]/a[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/nav[1]/ul[1]/li[5]/a[1]`

*... and 5 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/nav[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/nav[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/nav[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/nav[1]/ul[1]/li[4]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/nav[1]/ul[1]/li[5]/a[1]/text()[1]`

*... and 11 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/nav[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[3]`

**Failure 5:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[4]`

*... and 7 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

**Failure 3:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/section[1]/article[1]/h3[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/section[1]/article[2]/h3[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/section[1]/article[3]/h3[1]/a[1]`

*... and 40 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.81:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[3]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[4]/a[1]/text()[1]`

*... and 194 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/resources/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[1]/p[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by sa11y** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[1]/p[5]/a[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[3]/ul[1]/li[1]/h3[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[4]/ul[1]/li[1]/h3[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[4]/ul[1]/li[2]/h3[1]/a[1]`

*... and 22 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[5]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 6.33:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[1]/p[3]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 6.33:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[1]/p[4]/text()[1]`

*... and 27 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]`

**Failure 3:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[3]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[4]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[5]`

*... and 80 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/hedgehog/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R12: Button elements have an accessible name](https://alfa.siteimprove.com/rules/sia-r12)
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The button does not have an accessible name
- XPath: `/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[3]/text()[1]`

*... and 1 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/wombat/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R12: Button elements have an accessible name](https://alfa.siteimprove.com/rules/sia-r12)
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The button does not have an accessible name
- XPath: `/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[3]/text()[1]`

*... and 1 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/paca/

#### Rule: [SIA-R110](https://alfa.siteimprove.com/rules/sia-r110)

**Failure 1:**
- First identified: 2026-12-13
- Message: The element does not have a valid role
- XPath: `/section[1]/div[1]/@role`

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R21](https://alfa.siteimprove.com/rules/sia-r21)

**Failure 1:**
- First identified: 2026-12-13
- Message: The element does not have at least one valid role
- XPath: `/section[1]/div[1]/@role`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/nav[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/nav[1]/p[1]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/nav[1]/p[1]/a[3]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[3]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[4]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/p[1]/a[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]`

**Failure 3:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[3]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[4]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/p[1]`

*... and 6 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/steps/start/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[2]/ol[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[2]/ol[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[2]/ol[1]/li[3]/a[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[2]/aside[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by sa11y** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[2]/aside[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 1 more failures for this rule*

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-13
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/p[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[2]/ol[1]/li[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[2]/ol[1]/li[2]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[2]/ol[1]/li[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[2]/aside[1]/nav[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[2]/aside[1]/nav[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[2]/aside[1]/nav[1]/ul[1]/li[3]/a[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/p[2]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[2]/aside[1]/p[1]`

### https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[1]/p[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[2]/p[1]/button[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[1]/p[1]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[3]/p[2]/a[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[2]/p[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[3]`

*... and 2 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/steps/answers/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[2]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[2]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[2]/li[3]/a[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[2]/li[6]/a[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[3]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/p[2]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/p[2]/a[2]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/p[2]/a[3]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[4]/a[1]/text()[1]`

*... and 238 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[3]`

**Failure 4:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/p[2]`

*... and 286 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/lab/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

**Failure 3:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[3]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[3]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[2]/a[1]/text()[1]`

*... and 63 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-valid/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

**Failure 3:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/div[1]/span[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[1]/a[2]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/

#### Rule: [SIA-R110](https://alfa.siteimprove.com/rules/sia-r110)

**Failure 1:**
- First identified: 2026-12-13
- Message: The element does not have a valid role
- XPath: `/html[1]/body[1]/main[1]/div[1]/span[1]/@role`

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R21](https://alfa.siteimprove.com/rules/sia-r21)

**Failure 1:**
- First identified: 2026-12-13
- Message: The element does not have at least one valid role
- XPath: `/html[1]/body[1]/main[1]/div[1]/span[1]/@role`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[1]/a[2]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/names/button-named/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[1]/a[2]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R12: Button elements have an accessible name](https://alfa.siteimprove.com/rules/sia-r12)
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The button does not have an accessible name
- XPath: `/html[1]/body[1]/main[1]/div[1]/button[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[1]/a[2]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R12: Button elements have an accessible name](https://alfa.siteimprove.com/rules/sia-r12)
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The button does not have an accessible name
- XPath: `/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[3]/text()[1]`

*... and 1 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[3]/text()[1]`

*... and 1 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R12: Button elements have an accessible name](https://alfa.siteimprove.com/rules/sia-r12)
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The button does not have an accessible name
- XPath: `/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[3]/text()[1]`

*... and 1 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[3]/text()[1]`

*... and 1 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=open

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

**Failure 3:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/section[1]/div[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/nav[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/nav[1]/p[1]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/nav[1]/p[1]/a[3]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open

#### Rule: [SIA-R110](https://alfa.siteimprove.com/rules/sia-r110)

**Failure 1:**
- First identified: 2026-12-13
- Message: The element does not have a valid role
- XPath: `/section[1]/div[1]/@role`

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R21](https://alfa.siteimprove.com/rules/sia-r21)

**Failure 1:**
- First identified: 2026-12-13
- Message: The element does not have at least one valid role
- XPath: `/section[1]/div[1]/@role`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/nav[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/nav[1]/p[1]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/nav[1]/p[1]/a[3]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=closed

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/nav[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/nav[1]/p[1]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/nav[1]/p[1]/a[3]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/names/link-named/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/section[1]/p[1]/a[1]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/

#### Rule: [SIA-R11: Link elements have an accessible name](https://alfa.siteimprove.com/rules/sia-r11)
**WCAG**: [SC 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context), [SC 2.4.9](https://www.w3.org/TR/WCAG22/), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The link does not have an accessible name
- XPath: `/html[1]/body[1]/main[1]/section[1]/p[1]/a[1]`

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[2]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/names/field-named/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[2]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[2]/text()[1]`

#### Rule: [SIA-R8: Form fields have an accessible name](https://alfa.siteimprove.com/rules/sia-r8)
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The form field does not have an accessible name
- XPath: `/html[1]/body[1]/main[1]/section[1]/p[1]/input[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-buttons/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/section[1]/p[1]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/section[1]/p[1]/a[2]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-images/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[1]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

**Failure 3:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[3]/a[1]`

#### Rule: [SIA-R2: Images have an accessible name or are marked as decorative](https://alfa.siteimprove.com/rules/sia-r2)
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The image does not have an accessible name
- XPath: `/html[1]/body[1]/main[1]/section[1]/img[1]`

**Failure 2:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The image does not have an accessible name
- XPath: `/html[1]/body[1]/main[1]/section[1]/img[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[1]/a[1]/text()[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

**Failure 3:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[3]/a[1]`

#### Rule: [SIA-R2: Images have an accessible name or are marked as decorative](https://alfa.siteimprove.com/rules/sia-r2)
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The image does not have an accessible name
- XPath: `/html[1]/body[1]/main[1]/section[1]/img[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[3]/a[1]/text()[1]`

*... and 4 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/

#### Rule: [SIA-R110](https://alfa.siteimprove.com/rules/sia-r110)

**Failure 1:**
- First identified: 2026-12-13
- Message: The element does not have a valid role
- XPath: `/html[1]/body[1]/main[1]/section[1]/button[1]/@role`

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

**Failure 3:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[3]/a[1]`

#### Rule: [SIA-R12: Button elements have an accessible name](https://alfa.siteimprove.com/rules/sia-r12)
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The button does not have an accessible name
- XPath: `/html[1]/body[1]/main[1]/section[1]/button[1]`

#### Rule: [SIA-R21](https://alfa.siteimprove.com/rules/sia-r21)

**Failure 1:**
- First identified: 2026-12-13
- Message: The element does not have at least one valid role
- XPath: `/html[1]/body[1]/main[1]/section[1]/button[1]/@role`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[3]/text()[1]`

*... and 4 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

**Failure 3:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[3]/a[1]`

#### Rule: [SIA-R12: Button elements have an accessible name](https://alfa.siteimprove.com/rules/sia-r12)
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The button does not have an accessible name
- XPath: `/html[1]/body[1]/main[1]/section[1]/p[1]/button[1]`

**Failure 2:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The button does not have an accessible name
- XPath: `/html[1]/body[1]/main[1]/section[1]/p[1]/button[2]`

**Failure 3:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The button does not have an accessible name
- XPath: `/html[1]/body[1]/main[1]/section[1]/p[1]/button[3]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[1]/a[1]/text()[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R12: Button elements have an accessible name](https://alfa.siteimprove.com/rules/sia-r12)
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: The button does not have an accessible name
- XPath: `/html[1]/body[1]/main[1]/section[1]/button[1]`

#### Rule: [SIA-R56: Landmarks with the same role are distinguishable by their accessible name](https://alfa.siteimprove.com/rules/sia-r56)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-13
- Message: Some `main` have the same name.
- XPath: `/html[1]/body[1]/main[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[3]/a[1]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R12: Button elements have an accessible name](https://alfa.siteimprove.com/rules/sia-r12)
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: The button does not have an accessible name
- XPath: `/html[1]/body[1]/main[1]/section[1]/button[1]`

#### Rule: [SIA-R56: Landmarks with the same role are distinguishable by their accessible name](https://alfa.siteimprove.com/rules/sia-r56)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-13
- Message: Some `main` have the same name.
- XPath: `/html[1]/body[1]/main[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[3]/a[1]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R12: Button elements have an accessible name](https://alfa.siteimprove.com/rules/sia-r12)
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: The button does not have an accessible name
- XPath: `/html[1]/body[1]/main[1]/section[1]/button[1]`

#### Rule: [SIA-R56: Landmarks with the same role are distinguishable by their accessible name](https://alfa.siteimprove.com/rules/sia-r56)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-13
- Message: Some `main` have the same name.
- XPath: `/html[1]/body[1]/main[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Some `region` have the same name.
- XPath: `/html[1]/body[1]/main[1]/section[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[3]/a[1]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[3]/text()[1]`

*... and 1 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R12: Button elements have an accessible name](https://alfa.siteimprove.com/rules/sia-r12)
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The button does not have an accessible name
- XPath: `/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[3]/text()[1]`

*... and 1 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[3]/text()[1]`

*... and 1 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=nested

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

**Failure 3:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/section[1]/div[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/nav[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/nav[1]/p[1]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/nav[1]/p[1]/a[3]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/interaction/reveal-target/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[3]/a[1]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/blind-spots/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[1]/li[1]/h3[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[1]/li[2]/h3[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[1]/li[3]/h3[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[1]/li[4]/h3[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[1]/li[5]/h3[1]/a[1]`

*... and 18 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 6.14:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[1]/li[1]/dl[1]/div[1]/dd[1]/strong[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 6.14:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[1]/li[2]/dl[1]/div[1]/dd[1]/strong[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 6.14:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[1]/li[3]/dl[1]/div[1]/dd[1]/strong[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 6.14:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[1]/li[4]/dl[1]/div[1]/dd[1]/strong[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 6.14:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[1]/li[5]/dl[1]/div[1]/dd[1]/strong[1]/text()[1]`

*... and 24 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/p[2]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[1]/li[1]/p[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[1]/li[2]/p[1]`

*... and 23 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/reading-levels/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/nav[1]/ul[1]/li[4]/a[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`

*... and 6 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[3]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/nav[1]/ul[1]/li[4]/a[1]/text()[1]`

*... and 8 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[3]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[1]/div[1]/p[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[1]/p[1]`

*... and 19 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/

#### Rule: [SIA-R1: The document has a non-empty <title> element](https://alfa.siteimprove.com/rules/sia-r1)
**WCAG**: [SC 2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: The first `<title>` element has no text content
- XPath: `/`

#### Rule: [SIA-R60](https://alfa.siteimprove.com/rules/sia-r60)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The grouping element has an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/form[1]/div[1]/fieldset[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 2.7:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/form[1]/div[1]/fieldset[1]/div[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/form[1]/p[1]/span[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 6.21:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/form[1]/button[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[1]/a[1]/text()[1]`

#### Rule: [SIA-R69: Text has sufficient contrast with its background](https://alfa.siteimprove.com/rules/sia-r69)
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum), [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 2.7:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/form[1]/div[1]/fieldset[1]/div[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/form[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]`

### https://mgifford.github.io/record-a-goose-sighting/steps/end/

#### Rule: [SIA-R11: Link elements have an accessible name](https://alfa.siteimprove.com/rules/sia-r11)
**WCAG**: [SC 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context), [SC 2.4.9](https://www.w3.org/TR/WCAG22/), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The link does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[2]/p[1]/a[1]`

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[3]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[4]/a[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[5]/a[1]`

#### Rule: [SIA-R2: Images have an accessible name or are marked as decorative](https://alfa.siteimprove.com/rules/sia-r2)
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The image does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]/img[1]`

**Failure 2:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The image does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/img[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[3]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[4]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[5]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[6]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[7]/a[1]/text()[1]`

*... and 1 more failures for this rule*

#### Rule: [SIA-R71: Paragraphs of text are not fully justified](https://alfa.siteimprove.com/rules/sia-r71)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The text of the paragraph is justified
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[7]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[2]/p[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[3]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[4]`

*... and 4 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/controls/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

**Failure 3:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[3]`

**Failure 4:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[4]`

**Failure 5:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/section[1]/article[1]/dl[1]/dd[2]/a[1]`

*... and 16 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[3]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[4]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[3]/a[1]/text()[1]`

*... and 80 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/kestrel/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/p[1]/a[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 6.21:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/div[2]/span[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 6.21:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/form[1]/div[1]/button[1]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[4]/a[1]/text()[1]`

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-13
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/main[1]/div[1]/section[1]/h2[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[2]/a[1]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/preferences/text-spacing/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/section[1]/p[3]/a[1]/text()[1]`

## Detailed Failure Information (axe)

### https://mgifford.github.io/record-a-goose-sighting/hedgehog/

#### Rule: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Buttons must have discernible text
- HTML: `<button type="button" id="test-target" data-node-version="0" aria-label=""><span aria-hidden="true">↪</span></button>`
- XPath: `#test-target`

### https://mgifford.github.io/record-a-goose-sighting/wombat/

#### Rule: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Buttons must have discernible text
- HTML: `<button type="button" id="test-target" aria-label=""><span aria-hidden="true">↪</span></button>`
- XPath: `#test-target`

### https://mgifford.github.io/record-a-goose-sighting/paca/

#### Rule: [aria-roles](https://dequeuniversity.com/rules/axe/4.14/aria-roles?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: ARIA roles used must conform to valid values
- HTML: `<div id="test-target" role="goose" tabindex="0">Review paca sighting</div>`
- XPath: `#test-host,#test-target`

### https://mgifford.github.io/record-a-goose-sighting/steps/start/

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: All page content should be contained by landmarks
- HTML: `<div class="app-banner app-banner--warning" data-module="app-banner">`
- XPath: `.app-banner`

**Failure 2:**
- First identified: 2026-12-13
- Message: All page content should be contained by landmarks
- HTML: `<div class="govuk-breadcrumbs">`
- XPath: `.govuk-breadcrumbs`

### https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/

#### Rule: [aria-roles](https://dequeuniversity.com/rules/axe/4.14/aria-roles?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: ARIA roles used must conform to valid values
- HTML: `<span id="test-target" role="goose" tabindex="0">Report an animal</span>`
- XPath: `#test-target`

### https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/

#### Rule: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Buttons must have discernible text
- HTML: `<button type="button" id="test-target"></button>`
- XPath: `#test-target`

### https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial

#### Rule: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Buttons must have discernible text
- HTML: `<button type="button" id="test-target" data-node-version="0" aria-label=""><span aria-hidden="true">↪</span></button>`
- XPath: `#test-target`

### https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial

#### Rule: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Buttons must have discernible text
- HTML: `<button type="button" id="test-target" aria-label=""><span aria-hidden="true">↪</span></button>`
- XPath: `#test-target`

### https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open

#### Rule: [aria-roles](https://dequeuniversity.com/rules/axe/4.14/aria-roles?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: ARIA roles used must conform to valid values
- HTML: `<div id="test-target" role="goose" tabindex="0">Review paca sighting</div>`
- XPath: `#test-host,#test-target`

### https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/

#### Rule: [link-name](https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Links must have discernible text
- HTML: `<a id="target" class="fixture-control" href="#fixture-heading"></a>`
- XPath: `#target`

### https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/

#### Rule: [label](https://dequeuniversity.com/rules/axe/4.14/label?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Form elements must have labels
- HTML: `<input id="target" name="target" type="text">`
- XPath: `#target`

### https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/

#### Rule: [image-alt](https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright)
**Impact**: critical
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Images must have alternative text
- HTML: `<img id="missing-alt-a" class="fixture-image" src="/record-a-goose-sighting/lab/goose-a.svg" width="120" height="80">`
- XPath: `#missing-alt-a`

**Failure 2:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Images must have alternative text
- HTML: `<img id="missing-alt-b" class="fixture-image" src="/record-a-goose-sighting/lab/goose-b.svg" width="120" height="80">`
- XPath: `#missing-alt-b`

### https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/

#### Rule: [image-alt](https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright)
**Impact**: critical
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Images must have alternative text
- HTML: `<img id="missing-alt" class="fixture-image" src="/record-a-goose-sighting/lab/goose-a.svg" width="120" height="80">`
- XPath: `#missing-alt`

### https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/

#### Rule: [aria-roles](https://dequeuniversity.com/rules/axe/4.14/aria-roles?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: ARIA roles used must conform to valid values
- HTML: `<button type="button" id="target" class="fixture-control" role="goose"></button>`
- XPath: `#target`

#### Rule: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Buttons must have discernible text
- HTML: `<button type="button" id="target" class="fixture-control" role="goose"></button>`
- XPath: `#target`

### https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/

#### Rule: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Buttons must have discernible text
- HTML: `<button type="button" id="unnamed-a" class="fixture-control"></button>`
- XPath: `#unnamed-a`

**Failure 2:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Buttons must have discernible text
- HTML: `<button type="button" id="unnamed-b" class="fixture-control"></button>`
- XPath: `#unnamed-b`

**Failure 3:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Buttons must have discernible text
- HTML: `<button type="button" id="unnamed-c" class="fixture-control"></button>`
- XPath: `#unnamed-c`

### https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/

#### Rule: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Buttons must have discernible text
- HTML: `<button type="button" id="target" class="fixture-control"></button>`
- XPath: `iframe`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<main data-test-ready="true">`
- XPath: `main`

### https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/

#### Rule: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Buttons must have discernible text
- HTML: `<button type="button" id="target" class="fixture-control"></button>`
- XPath: `iframe`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<main data-test-ready="true">`
- XPath: `main`

### https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/

#### Rule: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Buttons must have discernible text
- HTML: `<button type="button" id="target" class="fixture-control"></button>`
- XPath: `iframe[src$="first.html"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Buttons must have discernible text
- HTML: `<button type="button" id="target" class="fixture-control"></button>`
- XPath: `iframe[src$="second.html"]`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<main data-test-ready="true">`
- XPath: `main`

**Failure 2:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<section class="fixture" aria-labelledby="frame-heading">       <h2 id="frame-heading">The failing control</h2>       <button type="button" id="target" class="fixture-control"></button>     </section>`
- XPath: `iframe[src$="first.html"]`

### https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced

#### Rule: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Buttons must have discernible text
- HTML: `<button type="button" id="test-target" data-node-version="0" aria-label=""><span aria-hidden="true">↪</span></button>`
- XPath: `#test-target`

### https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/

#### Rule: [color-contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<div id="geese-liked-hint" class="govuk-hint goose-liked-hint">     Select yes if you like geese   </div>`
- XPath: `#geese-liked-hint`

#### Rule: [document-title](https://dequeuniversity.com/rules/axe/4.14/document-title?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Documents must have <title> element to aid in navigation
- HTML: `<html lang="en" class="govuk-template ">`
- XPath: `html`

### https://mgifford.github.io/record-a-goose-sighting/steps/end/

#### Rule: [image-alt](https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright)
**Impact**: critical
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Images must have alternative text
- HTML: `<img class="app-inline-flag" src="/record-a-goose-sighting/public/images/canada-flag.svg" width="38" height="19">`
- XPath: `.app-inline-flag`

**Failure 2:**
- First identified: 2026-12-13
- Message: Images must have alternative text
- HTML: `<img src="/record-a-goose-sighting/public/images/goose-celebration.gif">`
- XPath: `.govuk-grid-column-two-thirds > img`

#### Rule: [link-name](https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Links must have discernible text
- HTML: `<a class="app-icon-link" href="https://en.wikipedia.org/wiki/Canada_goose"><i class="goose-icon"></i></a>`
- XPath: `.app-icon-link`


## Accessibility assessment coverage

**Automated accessibility findings are evidence, not proof of conformance.** Automated rules evaluate specific conditions and do not establish that a WCAG success criterion is met.

- Catalogue: `wcag-spine-2.2-2026-11-26`
- Conformance target: WCAG 2.2, Level AA
- Criteria with a mapped automated rule: 48 of 86
- Criteria where a rule produced a result: 21 of 86
- Criteria with no mapped automated rule: 38 of 86
- Criteria with a manual procedure: 39 of 86
- Criteria with a recorded human assessment: 0 in this report

No human assessment records are stored in the scan artifacts. The downloadable HTML report contains guided manual procedures and an assessment workspace that stores records in your browser or in a JSON file you export. Manual testing may also have been performed elsewhere and is not recorded here.

Limitations of this scan's automation:

- axe failed on 1 page(s); its results are partial.
- ALFA failed on 1 page(s); its results are partial.
- Equal Access failed on 1 page(s); its results are partial.
- AccessLint failed on 1 page(s); its results are partial.
- Sa11y records rule identifiers only for failures, so a rule's execution is unknown unless it failed.
- Frame and shadow-root coverage is bounded by each engine's own traversal. Findings inside frames may be attributed to the frame element in the top document.

See the HTML report for the per-criterion coverage table and the manual assessment workspace.

## 🔗 Multi-engine evidence

Raw observations are never merged by this section. A correlated issue needs the same resolved target and a compatible failure mechanism.

- Raw engine observations: 2129
- Correlated issues (2+ engines, same resolved target): 23
- Verified cross-engine equivalents: 0
- Equivalent but version-mismatched mappings: 23
- Inferred equivalents (no ACT mapping): 0
- Single-engine findings: 7
- Related but distinct findings: 1
- Target disagreements: 4
- Not comparable (different test conditions): 0
- Insufficient evidence (unresolved target or unmapped rule): 2023

### Observations per page and engine

| Page | accesslint | alfa | axe | equalAccess | sa11y |
|:---|---:---:|---:|---:|---:|---:|
| https://mgifford.github.io/record-a-goose-sighting/steps/answers/ | 0 | 538 | 0 | 64 | 0 |
| https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/ | 0 | 244 | 0 | 45 | 0 |
| https://mgifford.github.io/record-a-goose-sighting/resources/ | 0 | 144 | 0 | 6 | 1 |
| https://mgifford.github.io/record-a-goose-sighting/controls/ | 0 | 106 | 0 | 35 | 0 |
| https://mgifford.github.io/record-a-goose-sighting/blind-spots/ | 0 | 80 | 0 | 7 | 0 |
| https://mgifford.github.io/record-a-goose-sighting/lab/ | 0 | 71 | 0 | 3 | 0 |
| https://mgifford.github.io/record-a-goose-sighting/reading-levels/ | 0 | 48 | 0 | 17 | 0 |
| https://mgifford.github.io/record-a-goose-sighting/ | 0 | 38 | 0 | 9 | 0 |
| https://mgifford.github.io/record-a-goose-sighting/steps/end/ | 4 | 22 | 3 | 11 | 3 |
| https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ | 3 | 16 | 3 | 12 | 3 |
| https://mgifford.github.io/record-a-goose-sighting/steps/start/ | 0 | 19 | 2 | 11 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ | 2 | 10 | 2 | 14 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ | 3 | 17 | 2 | 5 | 1 |
| https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/ | 2 | 15 | 2 | 4 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/ | 0 | 10 | 4 | 11 | 0 |
| https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/ | 0 | 16 | 0 | 8 | 0 |
| https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/ | 1 | 15 | 1 | 3 | 1 |
| https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/ | 0 | 12 | 0 | 9 | 0 |
| https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/ | 0 | 8 | 2 | 10 | 0 |
| https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced | 1 | 9 | 1 | 6 | 1 |
| https://mgifford.github.io/record-a-goose-sighting/hedgehog/ | 1 | 9 | 1 | 5 | 1 |
| https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial | 1 | 9 | 1 | 5 | 1 |
| https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/ | 0 | 8 | 2 | 7 | 0 |
| https://mgifford.github.io/record-a-goose-sighting/wombat/ | 1 | 9 | 1 | 5 | 1 |
| https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial | 1 | 9 | 1 | 5 | 1 |

### Correlated findings

#### ACT 97a4e1 — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/

- Target: `dom:v1:8083378303a3d3bcaa6800bb6b17e5951fcd37e197369b7d8a4ee2f02531bdee:/html[1]/body[1]/main[1]/section[1]/button[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access, Sa11y
- ACT rules: 97a4e1
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r12` | `/html[1]/body[1]/main[1]/section[1]/button[1]` | xpath-absolute | `report.json#/results/31/alfa/failures/6` |
| AccessLint | `labels-and-names/button-name` | `#target` | css | `report.json#/results/31/accesslint/failures/0` |
| axe | `button-name` | `#target` | css | `report.json#/results/31/axe/failures/1` |
| Sa11y | `BTN_EMPTY` | `/html[1]/body[1]/main[1]/section[1]/button[1]` | xpath-absolute | `report.json#/results/31/sa11y/failures/0` |
| Equal Access | `input_label_exists` | `/html[1]/body[1]/main[1]/section[1]/button[1]` | xpath-absolute | `report.json#/results/31/equalAccess/failures/4` |

#### ACT 97a4e1 — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/

- Target: `dom:v1:b6c4c162ad9938a08c4878d15ffab7af8f2126e3fcfc103709af8c0418b8c759:/html[1]/body[1]/main[1]/section[1]/p[1]/button[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access, Sa11y
- ACT rules: 97a4e1
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r12` | `/html[1]/body[1]/main[1]/section[1]/p[1]/button[1]` | xpath-absolute | `report.json#/results/32/alfa/failures/5` |
| Sa11y | `BTN_EMPTY` | `/html[1]/body[1]/main[1]/section[1]/p[1]/button[1]` | xpath-absolute | `report.json#/results/32/sa11y/failures/0` |
| AccessLint | `labels-and-names/button-name` | `#unnamed-a` | css | `report.json#/results/32/accesslint/failures/0` |
| Equal Access | `input_label_exists` | `/html[1]/body[1]/main[1]/section[1]/p[1]/button[1]` | xpath-absolute | `report.json#/results/32/equalAccess/failures/3` |
| axe | `button-name` | `#unnamed-a` | css | `report.json#/results/32/axe/failures/0` |

#### ACT 97a4e1 — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/

- Target: `dom:v1:b6c4c162ad9938a08c4878d15ffab7af8f2126e3fcfc103709af8c0418b8c759:/html[1]/body[1]/main[1]/section[1]/p[1]/button[2]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access, Sa11y
- ACT rules: 97a4e1
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Sa11y | `BTN_EMPTY` | `/html[1]/body[1]/main[1]/section[1]/p[1]/button[2]` | xpath-absolute | `report.json#/results/32/sa11y/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r12` | `/html[1]/body[1]/main[1]/section[1]/p[1]/button[2]` | xpath-absolute | `report.json#/results/32/alfa/failures/6` |
| axe | `button-name` | `#unnamed-b` | css | `report.json#/results/32/axe/failures/1` |
| Equal Access | `input_label_exists` | `/html[1]/body[1]/main[1]/section[1]/p[1]/button[2]` | xpath-absolute | `report.json#/results/32/equalAccess/failures/5` |
| AccessLint | `labels-and-names/button-name` | `#unnamed-b` | css | `report.json#/results/32/accesslint/failures/1` |

#### ACT 97a4e1 — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/

- Target: `dom:v1:b6c4c162ad9938a08c4878d15ffab7af8f2126e3fcfc103709af8c0418b8c759:/html[1]/body[1]/main[1]/section[1]/p[1]/button[3]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access, Sa11y
- ACT rules: 97a4e1
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `labels-and-names/button-name` | `#unnamed-c` | css | `report.json#/results/32/accesslint/failures/2` |
| Equal Access | `input_label_exists` | `/html[1]/body[1]/main[1]/section[1]/p[1]/button[3]` | xpath-absolute | `report.json#/results/32/equalAccess/failures/7` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r12` | `/html[1]/body[1]/main[1]/section[1]/p[1]/button[3]` | xpath-absolute | `report.json#/results/32/alfa/failures/7` |
| axe | `button-name` | `#unnamed-c` | css | `report.json#/results/32/axe/failures/2` |
| Sa11y | `BTN_EMPTY` | `/html[1]/body[1]/main[1]/section[1]/p[1]/button[3]` | xpath-absolute | `report.json#/results/32/sa11y/failures/2` |

#### ACT 23a2a8 — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/

- Target: `dom:v1:583ee9e5f31f0a5c01c97a6a7514e6d2f5f97d167a4fcfd8353137d44e5f3015:/html[1]/body[1]/main[1]/section[1]/img[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access, Sa11y
- ACT rules: 23a2a8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `image-alt` | `#missing-alt` | css | `report.json#/results/30/axe/failures/0` |
| AccessLint | `text-alternatives/img-alt` | `#missing-alt` | css | `report.json#/results/30/accesslint/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r2` | `/html[1]/body[1]/main[1]/section[1]/img[1]` | xpath-absolute | `report.json#/results/30/alfa/failures/5` |
| Sa11y | `MISSING_ALT` | `/html[1]/body[1]/main[1]/section[1]/img[1]` | xpath-absolute | `report.json#/results/30/sa11y/failures/0` |
| Equal Access | `img_alt_valid` | `/html[1]/body[1]/main[1]/section[1]/img[1]` | xpath-absolute | `report.json#/results/30/equalAccess/failures/2` |

#### ACT 23a2a8 — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/

- Target: `dom:v1:5902db9591809f6ed9f1f3ca52802a9d437f206a602937e4aa7c9b424785f57a:/html[1]/body[1]/main[1]/section[1]/img[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access, Sa11y
- ACT rules: 23a2a8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Sa11y | `MISSING_ALT` | `/html[1]/body[1]/main[1]/section[1]/img[1]` | xpath-absolute | `report.json#/results/29/sa11y/failures/0` |
| AccessLint | `text-alternatives/img-alt` | `#missing-alt-a` | css | `report.json#/results/29/accesslint/failures/0` |
| axe | `image-alt` | `#missing-alt-a` | css | `report.json#/results/29/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r2` | `/html[1]/body[1]/main[1]/section[1]/img[1]` | xpath-absolute | `report.json#/results/29/alfa/failures/5` |
| Equal Access | `img_alt_valid` | `/html[1]/body[1]/main[1]/section[1]/img[1]` | xpath-absolute | `report.json#/results/29/equalAccess/failures/2` |

#### ACT 23a2a8 — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/

- Target: `dom:v1:5902db9591809f6ed9f1f3ca52802a9d437f206a602937e4aa7c9b424785f57a:/html[1]/body[1]/main[1]/section[1]/img[2]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access, Sa11y
- ACT rules: 23a2a8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `image-alt` | `#missing-alt-b` | css | `report.json#/results/29/axe/failures/1` |
| Sa11y | `MISSING_ALT` | `/html[1]/body[1]/main[1]/section[1]/img[2]` | xpath-absolute | `report.json#/results/29/sa11y/failures/1` |
| AccessLint | `text-alternatives/img-alt` | `#missing-alt-b` | css | `report.json#/results/29/accesslint/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r2` | `/html[1]/body[1]/main[1]/section[1]/img[2]` | xpath-absolute | `report.json#/results/29/alfa/failures/6` |
| Equal Access | `img_alt_valid` | `/html[1]/body[1]/main[1]/section[1]/img[2]` | xpath-absolute | `report.json#/results/29/equalAccess/failures/3` |

#### ACT 97a4e1 — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/

- Target: `dom:v1:f106beb7872548235adb453d8ab1db016e8fefe8939164cf64cee4a9382c5563:/html[1]/body[1]/main[1]/div[1]/button[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access, Sa11y
- ACT rules: 97a4e1
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `labels-and-names/button-name` | `#test-target` | css | `report.json#/results/15/accesslint/failures/0` |
| Equal Access | `input_label_exists` | `/html[1]/body[1]/main[1]/div[1]/button[1]` | xpath-absolute | `report.json#/results/15/equalAccess/failures/3` |
| axe | `button-name` | `#test-target` | css | `report.json#/results/15/axe/failures/0` |
| Sa11y | `BTN_EMPTY` | `/html[1]/body[1]/main[1]/div[1]/button[1]` | xpath-absolute | `report.json#/results/15/sa11y/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r12` | `/html[1]/body[1]/main[1]/div[1]/button[1]` | xpath-absolute | `report.json#/results/15/alfa/failures/2` |

#### ACT c487ae — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/

- Target: `dom:v1:70bf7a32e96c074b967a068503172a3ae17f576e4e2b89aeb98eda63523e47f1:/html[1]/body[1]/main[1]/section[1]/p[1]/a[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access, Sa11y
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `link-name` | `#target` | css | `report.json#/results/24/axe/failures/0` |
| Sa11y | `LINK_EMPTY` | `/html[1]/body[1]/main[1]/section[1]/p[1]/a[1]` | xpath-absolute | `report.json#/results/24/sa11y/failures/0` |
| Equal Access | `a_text_purpose` | `/html[1]/body[1]/main[1]/section[1]/p[1]/a[1]` | xpath-absolute | `report.json#/results/24/equalAccess/failures/2` |
| AccessLint | `navigable/link-name` | `#target` | css | `report.json#/results/24/accesslint/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r11` | `/html[1]/body[1]/main[1]/section[1]/p[1]/a[1]` | xpath-absolute | `report.json#/results/24/alfa/failures/0` |

#### ACT 23a2a8 — https://mgifford.github.io/record-a-goose-sighting/steps/end/

- Target: `dom:v1:e21669e848a8db8741bbadbbcaaefa716f0b4d0def62cd851f2e4cdbe78abd04:/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/img[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access, Sa11y
- ACT rules: 23a2a8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/img-alt` | `#main-content &gt; div &gt; div &gt; img` | css | `report.json#/results/44/accesslint/failures/1` |
| Equal Access | `img_alt_valid` | `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/img[1]` | xpath-absolute | `report.json#/results/44/equalAccess/failures/8` |
| axe | `image-alt` | `.govuk-grid-column-two-thirds &gt; img` | css | `report.json#/results/44/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r2` | `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/img[1]` | xpath-absolute | `report.json#/results/44/alfa/failures/5` |
| Sa11y | `MISSING_ALT` | `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/img[1]` | xpath-absolute | `report.json#/results/44/sa11y/failures/2` |

#### ACT 23a2a8 — https://mgifford.github.io/record-a-goose-sighting/steps/end/

- Target: `dom:v1:e21669e848a8db8741bbadbbcaaefa716f0b4d0def62cd851f2e4cdbe78abd04:/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]/img[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access, Sa11y
- ACT rules: 23a2a8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `image-alt` | `.app-inline-flag` | css | `report.json#/results/44/axe/failures/0` |
| Sa11y | `MISSING_ALT` | `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]/img[1]` | xpath-absolute | `report.json#/results/44/sa11y/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r2` | `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]/img[1]` | xpath-absolute | `report.json#/results/44/alfa/failures/4` |
| AccessLint | `text-alternatives/img-alt` | `#thank-you-count &gt; img` | css | `report.json#/results/44/accesslint/failures/0` |
| Equal Access | `img_alt_valid` | `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]/img[1]` | xpath-absolute | `report.json#/results/44/equalAccess/failures/7` |

#### ACT c487ae — https://mgifford.github.io/record-a-goose-sighting/steps/end/

- Target: `dom:v1:e21669e848a8db8741bbadbbcaaefa716f0b4d0def62cd851f2e4cdbe78abd04:/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[2]/p[1]/a[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access, Sa11y
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r11` | `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[2]/p[1]/a[1]` | xpath-absolute | `report.json#/results/44/alfa/failures/0` |
| Sa11y | `LINK_EMPTY_NO_LABEL` | `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[2]/p[1]/a[1]` | xpath-absolute | `report.json#/results/44/sa11y/failures/0` |
| AccessLint | `navigable/link-name` | `p &gt; a[href="https://en.wikipedia.org/wiki/Canada_goose"]` | css | `report.json#/results/44/accesslint/failures/3` |
| Equal Access | `a_text_purpose` | `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[2]/p[1]/a[1]` | xpath-absolute | `report.json#/results/44/equalAccess/failures/9` |
| axe | `link-name` | `.app-icon-link` | css | `report.json#/results/44/axe/failures/2` |

#### ACT 97a4e1 — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial

- Target: `dom:v1:64e8ce8f0aa7593af968172dd413afdd4c8383f6f2ff6723f3c1a07843c24c55:/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Sa11y
- ACT rules: 97a4e1
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r12` | `/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]` | xpath-absolute | `report.json#/results/16/alfa/failures/2` |
| AccessLint | `labels-and-names/button-name` | `#test-target` | css | `report.json#/results/16/accesslint/failures/0` |
| axe | `button-name` | `#test-target` | css | `report.json#/results/16/axe/failures/0` |
| Sa11y | `BTN_EMPTY` | `/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]` | xpath-absolute | `report.json#/results/16/sa11y/failures/0` |

#### ACT 97a4e1 — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced

- Target: `dom:v1:c7a6396f1b865d1e4e5fb6b1c042732d5635a07b2ca84e5eeec77fa2522b9b26:/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Sa11y
- ACT rules: 97a4e1
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Sa11y | `BTN_EMPTY` | `/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]` | xpath-absolute | `report.json#/results/37/sa11y/failures/0` |
| axe | `button-name` | `#test-target` | css | `report.json#/results/37/axe/failures/0` |
| AccessLint | `labels-and-names/button-name` | `#test-target` | css | `report.json#/results/37/accesslint/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r12` | `/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]` | xpath-absolute | `report.json#/results/37/alfa/failures/2` |

#### ACT 97a4e1 — https://mgifford.github.io/record-a-goose-sighting/hedgehog/

- Target: `dom:v1:64e8ce8f0aa7593af968172dd413afdd4c8383f6f2ff6723f3c1a07843c24c55:/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Sa11y
- ACT rules: 97a4e1
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `button-name` | `#test-target` | css | `report.json#/results/3/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r12` | `/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]` | xpath-absolute | `report.json#/results/3/alfa/failures/2` |
| Sa11y | `BTN_EMPTY` | `/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]` | xpath-absolute | `report.json#/results/3/sa11y/failures/0` |
| AccessLint | `labels-and-names/button-name` | `#test-target` | css | `report.json#/results/3/accesslint/failures/0` |

#### ACT e086e5 — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/

- Target: `dom:v1:af0453d8a42588bfa3b72837c2a319e914e12554ef528ecfec61ef4bcc0ae918:/html[1]/body[1]/main[1]/section[1]/p[1]/input[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/main[1]/section[1]/p[1]/input[1]` | xpath-absolute | `report.json#/results/26/alfa/failures/6` |
| AccessLint | `labels-and-names/form-label` | `#target` | css | `report.json#/results/26/accesslint/failures/0` |
| axe | `label` | `#target` | css | `report.json#/results/26/axe/failures/0` |
| Equal Access | `input_label_exists` | `/html[1]/body[1]/main[1]/section[1]/p[1]/input[1]` | xpath-absolute | `report.json#/results/26/equalAccess/failures/3` |

#### ACT 97a4e1 — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial

- Target: `dom:v1:9d8725732d1b725f10a2b6f81bcb7835f4727b4bff30d44ead5eb85db3793adc:/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Sa11y
- ACT rules: 97a4e1
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `button-name` | `#test-target` | css | `report.json#/results/18/axe/failures/0` |
| Sa11y | `BTN_EMPTY` | `/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]` | xpath-absolute | `report.json#/results/18/sa11y/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r12` | `/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]` | xpath-absolute | `report.json#/results/18/alfa/failures/2` |
| AccessLint | `labels-and-names/button-name` | `#test-target` | css | `report.json#/results/18/accesslint/failures/0` |

#### ACT 97a4e1 — https://mgifford.github.io/record-a-goose-sighting/wombat/

- Target: `dom:v1:9d8725732d1b725f10a2b6f81bcb7835f4727b4bff30d44ead5eb85db3793adc:/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Sa11y
- ACT rules: 97a4e1
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r12` | `/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]` | xpath-absolute | `report.json#/results/4/alfa/failures/2` |
| axe | `button-name` | `#test-target` | css | `report.json#/results/4/axe/failures/0` |
| AccessLint | `labels-and-names/button-name` | `#test-target` | css | `report.json#/results/4/accesslint/failures/0` |
| Sa11y | `BTN_EMPTY` | `/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]` | xpath-absolute | `report.json#/results/4/sa11y/failures/0` |

#### ACT 674b10 — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/

- Target: `dom:v1:97a3225b3c69e993b5802364c30a1c4f64e2b2346f8aa22c5ef2e3a367eae0c8:/html[1]/body[1]/main[1]/div[1]/span[1]` (resolved)
- Engines: AccessLint, axe, Equal Access
- ACT rules: 674b10
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `aria/aria-roles` | `#test-target` | css | `report.json#/results/13/accesslint/failures/0` |
| axe | `aria-roles` | `#test-target` | css | `report.json#/results/13/axe/failures/0` |
| Equal Access | `aria_role_allowed` | `/html[1]/body[1]/main[1]/div[1]/span[1]` | xpath-absolute | `report.json#/results/13/equalAccess/failures/2` |

#### ACT 674b10 — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/

- Target: `dom:v1:8083378303a3d3bcaa6800bb6b17e5951fcd37e197369b7d8a4ee2f02531bdee:/html[1]/body[1]/main[1]/section[1]/button[1]` (resolved)
- Engines: AccessLint, axe, Equal Access
- ACT rules: 674b10
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `aria_role_allowed` | `/html[1]/body[1]/main[1]/section[1]/button[1]` | xpath-absolute | `report.json#/results/31/equalAccess/failures/2` |
| AccessLint | `aria/aria-roles` | `#target` | css | `report.json#/results/31/accesslint/failures/1` |
| axe | `aria-roles` | `#target` | css | `report.json#/results/31/axe/failures/0` |

#### ACT 2779a5 — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/

- Target: `dom:v1:a662fa22ed0b9195e285df970f48348679644fc331b3c1ab87451afe004e3d70:/html[1]` (resolved)
- Engines: AccessLint, axe, Equal Access
- ACT rules: 2779a5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Sa11y. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `page_title_exists` | `/html[1]` | xpath-absolute | `report.json#/results/43/equalAccess/failures/0` |
| axe | `document-title` | `html` | css | `report.json#/results/43/axe/failures/1` |
| AccessLint | `navigable/document-title` | `html` | css | `report.json#/results/43/accesslint/failures/1` |

#### ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/

- Target: `dom:v1:a662fa22ed0b9195e285df970f48348679644fc331b3c1ab87451afe004e3d70:/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/form[1]/div[1]/fieldset[1]/div[1]` (resolved)
- Engines: AccessLint, axe, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `color-contrast` | `#geese-liked-hint` | css | `report.json#/results/43/axe/failures/0` |
| AccessLint | `distinguishable/color-contrast` | `#geese-liked-hint` | css | `report.json#/results/43/accesslint/failures/0` |
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/form[1]/div[1]/fieldset[1]/div[1]` | xpath-absolute | `report.json#/results/43/equalAccess/failures/10` |

#### ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/steps/end/

- Target: `dom:v1:e21669e848a8db8741bbadbbcaaefa716f0b4d0def62cd851f2e4cdbe78abd04:/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[10]` (resolved)
- Engines: AccessLint, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `distinguishable/color-contrast` | `#goose-whisper` | css | `report.json#/results/44/accesslint/failures/2` |
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[10]` | xpath-absolute | `report.json#/results/44/equalAccess/failures/10` |

### Single-engine findings

One engine reported each of these on a target no other engine reported at the same time. Silence is not a pass; these are review candidates, not confirmed misses.

- ACT 97a4e1 — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/
  - Target: `dom:v1:f483e9a86a41d1714683c8678a2609a4b51ce94733d7feb28091ad42afa50180:/html[1]/body[1]/main[1]/div[1]/iframe[2]`
  - Only engine: axe (button-name)
  - Mapped to the same ACT rule but silent here: Sa11y — a candidate for review.
  - Frame-scoped: reported inside a nested document (iframe[src$="second.html"] &gt; #target). Other engines may not scan frames, so their silence is not a missed detection.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/start/
  - Target: `dom:v1:dd752c1ae42c4b418c72a82f985a869d2a6a33fa98dd6e3eb7b66e33512afea0:/html[1]/body[1]/div[1]/main[1]/div[1]/div[2]/aside[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 97a4e1 — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/
  - Target: `dom:v1:e9702f8e50c4aa9cf3c73176db3055f3060e5aef2530122357418f55a8018957:/html[1]/body[1]/main[1]/iframe[1]`
  - Only engine: axe (button-name)
  - Mapped to the same ACT rule but silent here: Sa11y — a candidate for review.
  - Frame-scoped: reported inside a nested document (iframe &gt; iframe &gt; #target). Other engines may not scan frames, so their silence is not a missed detection.
- ACT 97a4e1 — https://mgifford.github.io/record-a-goose-sighting/lab/interaction/reveal-target/
  - Target: `dom:v1:929be598022fbee18635114b9d5b54eeac03783e53f869dc99bd5ee097fa357d:/html[1]/body[1]/main[1]/section[1]/div[1]/button[1]`
  - Only engine: Sa11y (BTN_EMPTY)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/resources/
  - Target: `dom:v1:98b78e2467c5b634bbaecd2f232ba44bc60045671da638b4add7ca84bb4ace4c:/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[1]/p[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 97a4e1 — https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/
  - Target: `dom:v1:73ca2aa52f2fb7859228ce9b9fb205e63509ed97ca0d81de81de064ef83fc157:/html[1]/body[1]/main[1]/iframe[1]`
  - Only engine: axe (button-name)
  - Mapped to the same ACT rule but silent here: Sa11y — a candidate for review.
  - Frame-scoped: reported inside a nested document (iframe &gt; #target). Other engines may not scan frames, so their silence is not a missed detection.
- ACT 97a4e1 — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/
  - Target: `dom:v1:f483e9a86a41d1714683c8678a2609a4b51ce94733d7feb28091ad42afa50180:/html[1]/body[1]/main[1]/div[1]/iframe[1]`
  - Only engine: axe (button-name)
  - Mapped to the same ACT rule but silent here: Sa11y — a candidate for review.
  - Frame-scoped: reported inside a nested document (iframe[src$="first.html"] &gt; #target). Other engines may not scan frames, so their silence is not a missed detection.

### Native rules without an ACT mapping

These rules cannot be compared across engines yet. An engine that stays silent on an unmapped rule is not evidence that it passed.

| Engine | Native rule | Observations |
|---|---|---:|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r66` | 888 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r73` | 475 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r111` | 241 |
| Equal Access | `style_focus_visible` | 62 |
| Equal Access | `text_quoted_correctly` | 52 |
| Equal Access | `style_color_misuse` | 49 |
| Equal Access | `style_highcontrast_visible` | 49 |
| Equal Access | `aria_article_label_unique` | 48 |
| Equal Access | `text_sensory_misuse` | 46 |
| Equal Access | `element_attribute_deprecated` | 20 |
| Equal Access | `aria_role_redundant` | 12 |
| Equal Access | `element_tabbable_unobscured` | 9 |
| Equal Access | `aria_main_label_visible` | 8 |
| Equal Access | `text_block_heading` | 6 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r57` | 5 |
| … | 20 more engine/rule pairs | |

### Target disagreements

- act:97a4e1 on https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:23a2a8 on https://mgifford.github.io/record-a-goose-sighting/steps/end/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:23a2a8 on https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:97a4e1 on https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/: 3 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.

### Related but distinct

- https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ — act:674b10 + act:97a4e1 (Distinct failure mechanisms on one target. Shown as related, never merged.)

## 🧪 ACT rule coverage

Grouped by W3C ACT rule, so engines can be compared on the same test. An engine that reports nothing is silent, not passing; single-engine findings are candidates for either a false positive or a missed detection and need review. Findings include observations whose target could not be resolved; the target count includes only resolved targets.

### [97a4e1 — Button has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/97a4e1/)

- W3C ACT rule: [97a4e1](https://www.w3.org/WAI/standards-guidelines/act/rules/97a4e1/)
- WCAG: 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, alfa, equalAccess, accesslint, sa11y
- Findings: 59 across 14 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-command-name` (verified), `button-name` (verified) | 14 |
| alfa | `sia-r12` (verified) | 14 |
| equalAccess | `input_label_exists` (verified) | 10 |
| accesslint | `labels-and-names/button-name` (verified) | 10 |
| sa11y | `BTN_EMPTY` (verified), `BTN_EMPTY_LABELLEDBY` (verified) | 11 |

### [23a2a8 — Image has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/23a2a8/)

- W3C ACT rule: [23a2a8](https://www.w3.org/WAI/standards-guidelines/act/rules/23a2a8/) (proposed)
- WCAG: 1.1.1
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, alfa, equalAccess, accesslint, sa11y
- Findings: 25 across 5 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `image-alt` (verified), `role-img-alt` (verified) | 5 |
| alfa | `sia-r2` (verified) | 5 |
| equalAccess | `img_alt_valid` (verified) | 5 |
| accesslint | `text-alternatives/img-alt` (verified) | 5 |
| sa11y | `ALT_UNPRONOUNCEABLE` (verified), `LINK_ALT_UNPRONOUNCEABLE` (verified), `MISSING_ALT` (verified), `MISSING_ALT_LINK` (verified), `MISSING_ALT_LINK_HAS_TEXT` (verified) | 5 |

### [674b10 — Role attribute has valid value](https://www.w3.org/WAI/standards-guidelines/act/rules/674b10/)

- W3C ACT rule: [674b10](https://www.w3.org/WAI/standards-guidelines/act/rules/674b10/)
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: axe, alfa, equalAccess, accesslint
- Findings: 18 across 2 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-roles` (verified) | 4 |
| alfa | `sia-r110` (verified), `sia-r21` (verified) | 8 |
| equalAccess | `aria_role_allowed` (verified) | 4 |
| accesslint | `aria/aria-roles` (verified) | 2 |

### [m6b1q3 — Menuitem has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/m6b1q3/)

- W3C ACT rule: [m6b1q3](https://www.w3.org/WAI/standards-guidelines/act/rules/m6b1q3/)
- WCAG: 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: axe
- Findings: 14 across 12 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `button-name` (verified) | 14 |
| alfa | `sia-r94` (verified) | 0 |
| equalAccess | `aria_widget_labelled` (verified) | 0 |
| accesslint | `labels-and-names/aria-command-name` (verified) | 0 |

### [e086e5 — Form field has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/e086e5/)

- W3C ACT rule: [e086e5](https://www.w3.org/WAI/standards-guidelines/act/rules/e086e5/)
- WCAG: 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: axe, alfa, equalAccess, accesslint
- Findings: 13 across 6 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-input-field-name` (verified), `label` (verified), `select-name` (verified) | 1 |
| alfa | `sia-r8` (verified) | 1 |
| equalAccess | `input_label_exists` (verified) | 10 |
| accesslint | `labels-and-names/form-label` (verified) | 1 |

### [c487ae — Link has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/c487ae/)

- W3C ACT rule: [c487ae](https://www.w3.org/WAI/standards-guidelines/act/rules/c487ae/) (proposed)
- WCAG: 1.1.1, 2.4.4, 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, alfa, equalAccess, accesslint, sa11y
- Findings: 10 across 2 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `area-alt` (verified), `link-name` (verified) | 2 |
| alfa | `sia-r11` (verified) | 2 |
| equalAccess | `a_text_purpose` (verified) | 2 |
| accesslint | `navigable/link-name` (verified) | 2 |
| sa11y | `LINK_EMPTY` (verified), `LINK_EMPTY_LABELLEDBY` (verified), `LINK_EMPTY_NO_LABEL` (verified), `LINK_IMAGE_NO_ALT_TEXT` (verified), `LINK_UNPRONOUNCEABLE` (verified) | 2 |

### [2779a5 — HTML page has non-empty title](https://www.w3.org/WAI/standards-guidelines/act/rules/2779a5/)

- W3C ACT rule: [2779a5](https://www.w3.org/WAI/standards-guidelines/act/rules/2779a5/)
- WCAG: 2.4.2
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, alfa, equalAccess, accesslint, sa11y
- Findings: 5 across 1 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `document-title` (verified) | 1 |
| alfa | `sia-r1` (verified) | 1 |
| equalAccess | `page_title_exists` (verified) | 1 |
| accesslint | `navigable/document-title` (verified) | 1 |
| sa11y | `META_TITLE` (verified) | 1 |

### [afw4f7 — Text has minimum contrast](https://www.w3.org/WAI/standards-guidelines/act/rules/afw4f7/)

- W3C ACT rule: [afw4f7](https://www.w3.org/WAI/standards-guidelines/act/rules/afw4f7/) (proposed)
- WCAG: 1.4.3
- Engines mapped: axe, equalAccess, accesslint
- Engines reporting: axe, equalAccess, accesslint
- Findings: 5 across 2 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `color-contrast` (verified) | 1 |
| equalAccess | `text_contrast_sufficient` (verified) | 2 |
| accesslint | `distinguishable/color-contrast` (verified) | 2 |

### [5effbb — Link in context is descriptive](https://www.w3.org/WAI/standards-guidelines/act/rules/5effbb/)

- W3C ACT rule: [5effbb](https://www.w3.org/WAI/standards-guidelines/act/rules/5effbb/) (proposed)
- WCAG: 2.4.4
- Engines mapped: sa11y
- Engines reporting: sa11y
- Findings: 2 across 2 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| sa11y | `LINK_STOPWORD` (verified) | 2 |

### [09o5cg — Text has enhanced contrast](https://www.w3.org/WAI/standards-guidelines/act/rules/09o5cg/)

- W3C ACT rule: [09o5cg](https://www.w3.org/WAI/standards-guidelines/act/rules/09o5cg/) (proposed)
- WCAG: 1.4.6
- Engines mapped: axe, accesslint
- Engines reporting: axe
- Findings: 1 across 1 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `color-contrast` (verified), `color-contrast-enhanced` (verified) | 1 |
| accesslint | `distinguishable/color-contrast-enhanced` (verified) | 0 |

## 🕓 Changes since the previous comparable run

- Comparability: comparable-with-unknown-conditions
- Condition uncertainty: one execution has no recorded scan context
- Condition uncertainty: engine versions are not recorded in both executions

- Previous correlated issues: 23
- Current correlated issues: 23
- Persisting: 23
- Changed evidence (same page element, document changed): 0
- Newly observed: 0
- Not observed in this run: 0 (this is not the same as fixed)
