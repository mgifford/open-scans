# Scan Report: Complete audit - Report a Goose

- Issue: https://github.com/mgifford/open-scans/issues/401
- Submitted by: scheduled-scan
- Scanned at: 2026-12-19T13:20:33.525Z
- Engines requested: all supported engines
- Engines executed: axe, ALFA, Equal Access, AccessLint, Sa11y
- ⚠️ axe failed on 1 page(s): URL scan timeout exceeded
- ⚠️ ALFA failed on 1 page(s): URL scan timeout exceeded
- ⚠️ Equal Access failed on 1 page(s): URL scan timeout exceeded
- ⚠️ AccessLint failed on 1 page(s): URL scan timeout exceeded
- Observed engine versions: axe 4.14.0, ALFA 0.84.2, Equal Access 4.0.30, AccessLint 0.17.0, Sa11y 5.1.0
## What these findings are

Automated findings are potential accessibility issues, not a complete assessment of WCAG conformance.
More reported findings do not necessarily indicate better testing. Some findings require human review,
and some may be advisories or incorrect results.

- Engine observations: 2673
- Unique reported occurrences: 2673
- Unique remediation opportunities: 35
- Reported potential failures: 2673
- Advisories: 0
- Findings needing review: 0
- Unresolved observations: 2538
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

- Scan duration: 2.0 minutes
- Total URLs submitted: 50
- Accepted public URLs: 50
- Rejected URLs: 0
- 🎨 **Accessibility personalization (CSS media queries):**
  - 🌙 **Dark mode:** 34 of 50 URLs (68%) support `prefers-color-scheme: dark`
  - ⚡ **Reduced motion:** 44 of 50 URLs (88%) support `prefers-reduced-motion: reduce`
  - 🔍 **High contrast:** 34 of 50 URLs (68%) support `prefers-contrast: more`
  - 🖥️ **Forced colors:** 49 of 50 URLs (98%) support `forced-colors: active`
  - 🪟 Reduced transparency: None of the scanned URLs support `prefers-reduced-transparency: reduce`
- ALFA outcomes: 51307 passed, 1637 failed, 19 cantTell, 2658 inapplicable
- axe outcomes: 52532 passed, 4 failed, 525 cantTell, 4400 inapplicable
- Equal Access outcomes: 76902 passed, 893 failed (892 unique, 1 duplicate), 689 cantTell, 0 inapplicable
- AccessLint outcomes: 7764 passed, 38 failed (38 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- Sa11y outcomes: 13 passed, 101 failed (101 unique, 0 duplicate), 112 warnings, 0 cantTell, 0 inapplicable
- Native warnings (not counted as WCAG failures): LINK_IDENTICAL_NAME (98), IMAGE_DECORATIVE (5), QA_FAKE_LIST (3), LINK_FILE_EXT (2), CONTRAST_WARNING_GRAPHIC (1), LINK_NEW_TAB (1), QA_FAKE_HEADING (1), QA_UNDERLINE (1)
- Reflow risk outcomes (WCAG 1.4.10, indicator only — not a conformance verdict): 3 failed, 0 potential, 46 passed, 0 cantTell, 1 not executed
- Semantica11y outcomes (semantic HTML/ARIA suggestions, kept separate from WCAG violation counts): 0 errors, 77 warnings, 5 suggestions, 1 not executed
- Repeated observations within one engine: 1 (never merged across engines)
- Raw engine observations retained: 2673
- Observations with unresolved or ambiguous targets: 0
- Correlated issues (2+ engines, same resolved target): 0 (0 ACT-verified, 0 inferred)
- Single-engine findings: 135; target disagreements: 49
- Related but distinct: 0; not comparable: 0

## 🔄 Changes Since Last Scan

- 🆕 **3 new unique issue(s)** detected for the first time in this scan

### 🆕 New Issues

- **A11Y-f09505fa** `rule:reflow-risk|light` (reflowRisk) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-be0b3531** `rule:reflow-risk|light` (reflowRisk) — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
- **A11Y-69671686** `rule:reflow-risk|light` (reflowRisk) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/

## 🎯 Pages with Most Errors

Focus your efforts on these pages to make the biggest impact. Scanner columns show raw failures; the Total column remains unique across the active scanners.

| Page | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Total Unique | Page Title |
|---|---:|---:|---:|---:|---:|---|
| [View Page](https://mgifford.github.io/record-a-goose-sighting/steps/answers/) | 0 | 585 | 75 | 0 | **660** | Answers - Record a goose sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/) | 0 | 242 | 54 | 0 | **296** | Fixture catalogue |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/resources/) | 0 | 154 | 13 | 0 | **167** | Accessibility learning resources and test sites - Record a goose sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/controls/) | 0 | 114 | 49 | 0 | **163** | Conforming controls and false-positive candidates |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/lab/) | 0 | 68 | 12 | 0 | **80** | Animal reporting laboratory |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/steps/start/) | 2 | 29 | 18 | 0 | **49** | Start page - Record a goose sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/explore/statistics/) | 2 | 16 | 25 | 5 | **48** | Wildlife statistics — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/journeys/reference/) | 0 | 18 | 25 | 1 | **44** | Journey research reference — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/) | 0 | 27 | 15 | 0 | **42** | Worksheet - Record a goose sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/) | 0 | 22 | 15 | 1 | **38** | Record a Goose Sighting — accessibility research playground |

## 🧭 Reflow Risk (WCAG 1.4.10)

Page-level indicator: resizes to 320 CSS pixels wide and checks for horizontal overflow. This is a risk indicator, not a conformance verdict — see [Behavioral Accessibility Automation](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md) for what it can and cannot detect.

| Page | Result | Details | Page Title |
|---|---|---|---|
| [View Page](https://mgifford.github.io/record-a-goose-sighting/controls/) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | Conforming controls and false-positive candidates |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | Chart naming experiment — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/) | failed | Horizontal overflow detected: 66px of content overflowed the viewport at 320px width | Garden recording: display settings |

## 🏷️ Semantic HTML & ARIA (Semantica11y)

Checks for non-semantic HTML and ARIA usage with suggestions for semantic improvements. These are suggestions, not WCAG conformance failures — see [semantica11y](https://npm.im/semantica11y) for the rule set.

| Page | Errors | Warnings | Suggestions | Corroborated | Page Title |
|---|---|---|---|---|---|
| [View Page](https://mgifford.github.io/record-a-goose-sighting/) | 0 | 1 | 0 | - | Record a Goose Sighting — accessibility research playground |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/results/) | 0 | 4 | 0 | - | Independent test results — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/reference/) | 0 | 4 | 0 | - | Reference — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/steps/start/) | 0 | 1 | 1 | - | Start page - Record a goose sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/reference/methodology/) | 0 | 2 | 0 | - | Research methodology — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/reference/dataset/) | 0 | 2 | 0 | - | Dataset provenance — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/) | 0 | 8 | 0 | - | Axis scale experiment — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/explore/sightings/) | 0 | 2 | 0 | - | Browse wildlife observations — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/) | 0 | 6 | 0 | - | Chart naming experiment — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/) | 0 | 8 | 0 | - | Colour and series identification experiment — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/) | 0 | 6 | 0 | - | Hover-only values experiment — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/explore/map/) | 0 | 8 | 0 | - | Wildlife sightings map — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/explore/statistics/) | 0 | 8 | 0 | - | Wildlife statistics — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/journeys/reference/) | 0 | 12 | 0 | - | Journey research reference — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/) | 0 | 2 | 0 | - | AI-assisted accessibility evaluation — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/results/scenarios/) | 0 | 2 | 0 | - | Scenario coverage — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha) | 0 | 1 | 0 | - | Choose a session - Wildlife observation service |

## 🔧 Most Common Issues (ALFA)

These ALFA accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| [SIA-R111](https://alfa.siteimprove.com/rules/sia-r111): Interactive elements have a sufficient target size | **49** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r111) |
| [SIA-R66](https://alfa.siteimprove.com/rules/sia-r66): Text has enhanced contrast with its background | **15** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r66) |
| [SIA-R73](https://alfa.siteimprove.com/rules/sia-r73): Paragraphs of text have a line height that is not too small | **5** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r73) |
| [SIA-R78](https://alfa.siteimprove.com/rules/sia-r78): Headings of the same level are not immediately adjacent without intervening content | **2** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r78) |
| [SIA-R68](https://alfa.siteimprove.com/rules/sia-r68): Elements with an explicit ARIA role have the required owned/child elements | **1** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r68) |
| [SIA-R57](https://alfa.siteimprove.com/rules/sia-r57): Visible text content on the page is contained within a landmark region | **1** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r57) |
| [SIA-R56](https://alfa.siteimprove.com/rules/sia-r56): Landmarks with the same role are distinguishable by their accessible name | **1** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r56) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue.


## 🔧 Most Common Issues (axe)

These axe accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| region | **1** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/region) |
| landmark-unique | **1** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/landmark-unique) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue. Consider fixing the most common issues first for maximum impact.

> 🤖 **Future Enhancement**: This report will soon include AI-powered fix suggestions for authenticated GitHub users (opt-in only, no auto-run AI).

## 🔍 Cross-Page Patterns: Common HTML Issues

These HTML patterns cause the same accessibility errors across multiple pages. **Fix the pattern once in your codebase to fix it everywhere!**

✅ No recurring HTML patterns found across multiple pages. Each issue appears to be page-specific.

## 🧭 Pattern and Container Inventory

**1529 unique patterns** across 49 page(s) and 2757 occurrence(s). Container categories are selector-derived candidates, not component ownership.

Locator coverage: 1470 pattern(s) with selectors, 0 mixed, 58 HTML-only, 1 with no locator.

| Category | Unique patterns | Occurrences | Pages |
|---|---:|---:|---:|
| Header/banner | 3 | 7 | 6 |
| Buttons | 2 | 2 | 2 |
| Footer | 7 | 206 | 36 |
| Document/page-level | 16 | 186 | 49 |
| Links | 4 | 123 | 44 |
| Lists | 7 | 7 | 1 |
| Main content | 1381 | 1544 | 45 |
| Navigation | 48 | 596 | 49 |
| Unassigned | 61 | 86 | 18 |

### Patterns by container

| Container | Rule | Engine | Occurrences | Pages | Pattern ID |
|---|---|---|---:|---:|---|
| Navigation (navigation) | style_focus_visible | IBM Equal Access | 48 | 48 | A11Y-PAT-31C021B268FB |
| Navigation (navigation) | style_focus_visible | IBM Equal Access | 48 | 48 | A11Y-PAT-42C98CB9BD9E |
| Navigation (navigation) | LINK_STOPWORD | Sa11y | 48 | 48 | A11Y-PAT-69E84EBB7B3F |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 48 | 48 | A11Y-PAT-82B083E5FB3C |
| Navigation (navigation) | style_focus_visible | IBM Equal Access | 48 | 48 | A11Y-PAT-8494B0840EF3 |
| Navigation (navigation) | LINK_STOPWORD | Sa11y | 48 | 48 | A11Y-PAT-87104D4D91FA |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 48 | 48 | A11Y-PAT-9116DF540EC8 |
| Navigation (navigation) | style_focus_visible | IBM Equal Access | 48 | 48 | A11Y-PAT-92CD60A152CB |
| Navigation (navigation) | style_focus_visible | IBM Equal Access | 48 | 48 | A11Y-PAT-C9CE61129AC4 |
| Navigation (navigation) | style_focus_visible | IBM Equal Access | 48 | 48 | A11Y-PAT-D331B9957D69 |
| Navigation (navigation) | style_focus_visible | IBM Equal Access | 48 | 48 | A11Y-PAT-EEBC78F0009B |
| Links (link) | aria_content_in_landmark | IBM Equal Access | 44 | 44 | A11Y-PAT-672F8DA2A7F2 |
| Links (link) | element_tabbable_visible | IBM Equal Access | 44 | 44 | A11Y-PAT-C7994200CED2 |
| Document/page-level (document) | element_attribute_deprecated | IBM Equal Access | 39 | 39 | A11Y-PAT-DD650CAAD162 |
| Footer (contentinfo) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 34 | 34 | A11Y-PAT-08A4B859E2B0 |
| Document/page-level (document) | style_viewport_resizable | IBM Equal Access | 34 | 34 | A11Y-PAT-215100BBBC07 |
| Footer (contentinfo) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 34 | 34 | A11Y-PAT-23B58ED32076 |
| Links (link) | distinguishable/color-contrast | AccessLint | 34 | 34 | A11Y-PAT-6569D5708360 |
| Document/page-level (document) | style_highcontrast_visible | IBM Equal Access | 34 | 34 | A11Y-PAT-92A5C51786CF |
| Footer (contentinfo) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 34 | 34 | A11Y-PAT-A2FD1449440F |

_Showing the first 20 of 1529 patterns; see `patterns.csv` for all rows._


## Editorial, semantic and usability advisories

Native engine warnings that need human judgment. They are not WCAG failures or remediation opportunities.

| Rule | Engine | Instances |
| --- | --- | ---: |
| LINK_IDENTICAL_NAME | Sa11y | 98 |
| IMAGE_DECORATIVE | Sa11y | 5 |
| QA_FAKE_LIST | Sa11y | 3 |
## 📊 Detailed Results

Complete scan results for all tested pages:

| Submitted URL | Final URL | Status | HTTP | Redirected | Time (ms) | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Duplicates | Notes |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| https://mgifford.github.io/record-a-goose-sighting/ | https://mgifford.github.io/record-a-goose-sighting/ | OK | 200 | no | 23490 | 0 | 22 | 15 | 1 | 0 | Record a Goose Sighting — accessibility research playground |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R78 (Headings of the same level are not immediately adjacent without intervening content) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable, text_sensory_misuse |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/search/ | https://mgifford.github.io/record-a-goose-sighting/search/ | OK | 200 | no | 25419 | 0 | 9 | 21 | 1 | 0 | Search — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R68 (Elements with an explicit ARIA role have the required owned/child elements) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_child_valid, aria_content_in_landmark, element_attribute_deprecated, element_tabbable_unobscured, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable, text_block_heading |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/settings/ | https://mgifford.github.io/record-a-goose-sighting/settings/ | OK | 200 | no | 33160 | 0 | 11 | 15 | 1 | 0 | Accessibility settings — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, form_submit_button_exists, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable, text_sensory_misuse |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/ | https://mgifford.github.io/record-a-goose-sighting/explore/ | OK | 200 | no | 26176 | 0 | 13 | 13 | 1 | 0 | Explore fictional wildlife — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/journeys/ | https://mgifford.github.io/record-a-goose-sighting/journeys/ | OK | 200 | no | 27952 | 0 | 20 | 13 | 1 | 0 | User journeys — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/lab/ | https://mgifford.github.io/record-a-goose-sighting/lab/ | OK | 200 | no | 28231 | 0 | 68 | 12 | 0 | 0 | Animal reporting laboratory |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_tabbable_unobscured, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/learn/ | https://mgifford.github.io/record-a-goose-sighting/learn/ | OK | 200 | no | 28992 | 0 | 12 | 13 | 1 | 0 | Learn about accessibility testing — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/results/ | https://mgifford.github.io/record-a-goose-sighting/results/ | OK | 200 | no | 30160 | 0 | 14 | 17 | 1 | 0 | Independent test results — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/reference/ | https://mgifford.github.io/record-a-goose-sighting/reference/ | OK | 200 | no | 30657 | 0 | 8 | 19 | 1 | 0 | Reference — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid, element_tabbable_unobscured, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/steps/start/ | https://mgifford.github.io/record-a-goose-sighting/steps/start/ | OK | 200 | no | 30648 | 2 | 29 | 18 | 0 | 0 | Start page - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant, element_attribute_deprecated, img_alt_misuse, style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/ | https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/ | OK | 200 | no | 31223 | 0 | 27 | 15 | 0 | 0 | Worksheet - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_redundant, element_attribute_deprecated, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_quoted_correctly, text_sensory_misuse |
| https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/ | https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/ | OK | 200 | no | 37678 | 0 | 242 | 54 | 0 | 0 | Fixture catalogue |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_article_label_unique, aria_content_in_landmark, element_tabbable_visible, form_submit_button_exists, style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/resources/ | https://mgifford.github.io/record-a-goose-sighting/resources/ | OK | 200 | no | 35549 | 0 | 154 | 13 | 0 | 0 | Accessibility learning resources and test sites - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_redundant, element_attribute_deprecated, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_sensory_misuse |
| https://mgifford.github.io/record-a-goose-sighting/hedgehog/ | https://mgifford.github.io/record-a-goose-sighting/hedgehog/ | OK | 200 | no | 34142 | 0 | 6 | 12 | 0 | 0 | Report a hedgehog sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/wombat/ | https://mgifford.github.io/record-a-goose-sighting/wombat/ | OK | 200 | no | 35044 | 0 | 6 | 12 | 0 | 0 | Report a wombat sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/paca/ | https://mgifford.github.io/record-a-goose-sighting/paca/ | OK | 200 | no | 35982 | 0 | 6 | 12 | 0 | 0 | Report a paca sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/ | https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/ | OK | 200 | no | 37098 | 0 | 22 | 16 | 0 | 0 | Keyboard focus practice - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_redundant, element_attribute_deprecated, element_tabbable_unobscured, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_sensory_misuse |
| https://mgifford.github.io/record-a-goose-sighting/reference/methodology/ | https://mgifford.github.io/record-a-goose-sighting/reference/methodology/ | OK | 200 | no | 38274 | 0 | 8 | 17 | 1 | 0 | Research methodology — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid, element_tabbable_unobscured, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable, text_sensory_misuse |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/defects/ | https://mgifford.github.io/record-a-goose-sighting/defects/ | FAIL | - | no | 60000 | 0 | 0 | 0 | 0 | 0 | URL scan exceeded 60s timeout |
| https://mgifford.github.io/record-a-goose-sighting/controls/ | https://mgifford.github.io/record-a-goose-sighting/controls/ | OK | 200 | no | 44012 | 0 | 114 | 49 | 0 | 0 | Conforming controls and false-positive candidates |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_article_label_unique, aria_content_in_landmark, element_tabbable_unobscured, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_quoted_correctly, text_sensory_misuse |
| https://mgifford.github.io/record-a-goose-sighting/steps/answers/ | https://mgifford.github.io/record-a-goose-sighting/steps/answers/ | OK | 200 | no | 49521 | 0 | 585 | 75 | 0 | 1 | Answers - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_redundant, element_attribute_deprecated, element_tabbable_unobscured, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_block_heading, text_quoted_correctly, text_sensory_misuse |
| https://mgifford.github.io/record-a-goose-sighting/reference/dataset/ | https://mgifford.github.io/record-a-goose-sighting/reference/dataset/ | OK | 200 | no | 41140 | 0 | 11 | 15 | 1 | 0 | Dataset provenance — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/ | https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/ | OK | 200 | no | 41992 | 0 | 8 | 21 | 1 | 0 | Axis scale experiment — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid, element_tabbable_visible, figure_label_exists, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/sightings/ | https://mgifford.github.io/record-a-goose-sighting/explore/sightings/ | OK | 200 | no | 53915 | 0 | 8 | 17 | 1 | 0 | Browse wildlife observations — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable, text_sensory_misuse |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/ | https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/ | OK | 200 | no | 41916 | 0 | 8 | 21 | 1 | 0 | Chart naming experiment — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid, element_tabbable_visible, figure_label_exists, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable, svg_graphics_labelled |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/ | https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/ | OK | 200 | no | 41801 | 0 | 8 | 22 | 1 | 0 | Colour and series identification experiment — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid, element_tabbable_visible, figure_label_exists, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable, text_sensory_misuse |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/experiments/ | https://mgifford.github.io/record-a-goose-sighting/explore/experiments/ | OK | 200 | no | 40820 | 0 | 8 | 13 | 1 | 0 | Visualisation experiments — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/species/ | https://mgifford.github.io/record-a-goose-sighting/explore/species/ | OK | 200 | no | 40893 | 0 | 12 | 17 | 1 | 0 | Species information — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable, text_sensory_misuse |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/ | https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/ | OK | 200 | no | 41509 | 0 | 8 | 19 | 1 | 0 | Hover-only values experiment — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid, element_tabbable_visible, figure_label_exists, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/map/ | https://mgifford.github.io/record-a-goose-sighting/explore/map/ | OK | 200 | no | 42311 | 0 | 13 | 21 | 1 | 0 | Wildlife sightings map — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable, text_sensory_misuse |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/statistics/ | https://mgifford.github.io/record-a-goose-sighting/explore/statistics/ | OK | 200 | no | 42268 | 2 | 16 | 25 | 5 | 0 | Wildlife statistics — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R56 (Landmarks with the same role are distinguishable by their accessible name) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, aria_landmark_name_unique, aria_region_label_unique, element_attribute_deprecated, element_tabbable_role_valid, element_tabbable_visible, figure_label_exists, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/landmark-unique |
| https://mgifford.github.io/record-a-goose-sighting/journeys/reference/ | https://mgifford.github.io/record-a-goose-sighting/journeys/reference/ | OK | 200 | no | 42458 | 0 | 18 | 25 | 1 | 0 | Journey research reference — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/ | https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/ | OK | 200 | no | 40633 | 0 | 8 | 14 | 1 | 0 | Accessibility testing limitations — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable, text_sensory_misuse |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/ | https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/ | OK | 200 | no | 40938 | 0 | 8 | 15 | 1 | 0 | AI-assisted accessibility evaluation — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/ | https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/ | OK | 200 | no | 40560 | 0 | 8 | 13 | 1 | 0 | Assistive technology testing — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/ | https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/ | OK | 200 | no | 40661 | 0 | 8 | 13 | 1 | 0 | Manual accessibility testing — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/ | https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/ | OK | 200 | no | 40722 | 0 | 8 | 18 | 1 | 0 | Training exercises — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, list_markup_review, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/results/methodology/ | https://mgifford.github.io/record-a-goose-sighting/results/methodology/ | OK | 200 | no | 40651 | 0 | 8 | 13 | 1 | 0 | Result methodology — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/results/scenarios/ | https://mgifford.github.io/record-a-goose-sighting/results/scenarios/ | OK | 200 | no | 41501 | 0 | 8 | 15 | 1 | 0 | Scenario coverage — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/ | https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/ | OK | 200 | no | 42600 | 0 | 8 | 15 | 1 | 0 | Scenario reference — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable, text_sensory_misuse |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/ | https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/ | OK | 200 | no | 40070 | 0 | 3 | 16 | 0 | 0 | Garden recording: display settings |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_tabbable_visible, form_submit_button_exists, input_label_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_sensory_misuse |
| https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/ | https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/ | OK | 200 | no | 39789 | 0 | 4 | 11 | 0 | 0 | Forced colours focus indicators |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/ | https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/ | OK | 200 | no | 39914 | 0 | 4 | 12 | 0 | 0 | Reduced motion preference |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R78 (Headings of the same level are not immediately adjacent without intervening content) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_sensory_misuse |
| https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/ | https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/ | OK | 200 | no | 41106 | 0 | 10 | 13 | 1 | 0 | Report a goose sighting — task instructions — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha | https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha | OK | 200 | no | 40058 | 0 | 5 | 13 | 0 | 0 | Choose a session - Wildlife observation service |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_sensory_misuse |
| https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/ | https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/ | OK | 200 | no | 41355 | 0 | 10 | 13 | 1 | 0 | Book a wildlife observation session — task instructions — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/ | https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/ | OK | 200 | no | 41079 | 0 | 13 | 13 | 1 | 0 | Report a sighting in a component framework — task instructions — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/ | https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/ | OK | 200 | no | 41050 | 0 | 10 | 13 | 1 | 0 | Explore wildlife statistics — task instructions — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/ | https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/ | OK | 200 | no | 40908 | 0 | 10 | 13 | 1 | 0 | Find a service or reference — task instructions — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/ | https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/ | OK | 200 | no | 40952 | 0 | 10 | 13 | 1 | 0 | Change accessibility preferences — task instructions — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |

## Detailed Failure Information (ALFA)

### https://mgifford.github.io/record-a-goose-sighting/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[1]/li[1]/h3[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[1]/li[2]/h3[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[1]/li[3]/h3[1]/a[1]`

*... and 16 more failures for this rule*

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[1]/main[1]/h2[2]`

### https://mgifford.github.io/record-a-goose-sighting/search/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[3]/a[1]`

*... and 3 more failures for this rule*

#### Rule: [SIA-R68: Elements with an explicit ARIA role have the required owned/child elements](https://alfa.siteimprove.com/rules/sia-r68)
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-19
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The element owns no elements as required by its semantic role
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[1]`

### https://mgifford.github.io/record-a-goose-sighting/settings/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[1]/li[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[1]/li[4]/a[1]`

*... and 6 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/explore/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[1]/li[1]/h3[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[1]/li[2]/h3[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[1]/li[4]/h3[1]/a[1]`

*... and 8 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/journeys/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/dl[1]/dd[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/p[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[2]/dl[1]/dd[2]/a[1]`

*... and 15 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/lab/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[4]/a[1]/text()[1]`

*... and 61 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/learn/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[1]/li[1]/h2[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[1]/li[2]/h2[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[1]/li[4]/h2[1]/a[1]`

*... and 7 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/results/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[1]/li[3]/a[1]`

*... and 9 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/reference/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[3]/a[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/steps/start/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 10 more failures for this rule*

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
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/header[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/p[2]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]`

*... and 1 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 4 more failures for this rule*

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
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[2]/li[8]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[3]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[4]/a[1]/text()[1]`

*... and 1 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/header[1]/div[1]/p[1]`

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
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[3]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[4]`

*... and 7 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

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
- Message: The highest possible contrast of the text is 4.81:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[3]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[4]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[4]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[5]/a[1]/text()[1]`

*... and 192 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/resources/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 31 more failures for this rule*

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
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/header[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]`

**Failure 4:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[3]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[4]`

*... and 81 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/hedgehog/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[3]/text()[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/p[4]/a[1]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/wombat/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[3]/text()[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/p[4]/a[1]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/paca/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/nav[1]/p[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/nav[1]/p[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/nav[1]/p[1]/a[3]/text()[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/p[3]/a[1]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 6 more failures for this rule*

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
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/header[1]/div[1]/p[1]`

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
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[1]/p[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[2]/p[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/reference/methodology/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[3]/a[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/controls/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/section[1]/article[1]/dl[1]/dd[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/section[1]/article[2]/dl[1]/dd[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/section[1]/article[3]/dl[1]/dd[2]/a[1]`

*... and 19 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[3]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[3]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/section[1]/article[1]/dl[1]/dd[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/section[1]/article[2]/dl[1]/dd[2]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/section[1]/article[3]/dl[1]/dd[2]/a[1]/text()[1]`

*... and 85 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/steps/answers/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 8 more failures for this rule*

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

*... and 266 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/header[1]/div[1]/p[1]`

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
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/p[1]`

*... and 296 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/reference/dataset/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[2]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[2]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[2]/li[3]/a[1]`

*... and 6 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[3]/a[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/explore/sightings/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[3]/a[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[3]/a[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[3]/a[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/explore/experiments/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[3]/a[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/explore/species/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/p[3]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[2]/p[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[3]/p[3]/a[1]`

*... and 7 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[3]/a[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/explore/map/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[2]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[2]/ul[1]/li[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[2]/ul[1]/li[4]/a[1]`

*... and 8 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/explore/statistics/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/div[1]/div[1]/ul[1]/li[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/div[1]/div[1]/ul[1]/li[4]/a[1]`

*... and 10 more failures for this rule*

#### Rule: [SIA-R56: Landmarks with the same role are distinguishable by their accessible name](https://alfa.siteimprove.com/rules/sia-r56)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: Some `region` have the same name.
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]`

### https://mgifford.github.io/record-a-goose-sighting/journeys/reference/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/dl[1]/dd[3]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[2]/dl[1]/dd[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[3]/dl[1]/dd[3]/a[1]`

*... and 13 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[3]/a[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[3]/a[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[3]/a[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[3]/a[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[3]/a[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/results/methodology/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[3]/a[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/results/scenarios/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[3]/a[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[3]/a[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/section[1]/form[1]/p[1]/a[1]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[2]/a[1]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[4]/a[1]/text()[1]`

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-13
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/main[1]/div[1]/section[1]/h2[1]`

### https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/dl[1]/dd[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/p[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

*... and 5 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/p[1]/a[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 6.21:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/div[2]/span[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 6.21:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/form[1]/div[1]/button[1]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/dl[1]/dd[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/p[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

*... and 5 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/dl[1]/dd[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[3]/li[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[3]/li[2]/a[1]`

*... and 8 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/dl[1]/dd[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/p[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

*... and 5 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/dl[1]/dd[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/p[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

*... and 5 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/dl[1]/dd[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/p[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

*... and 5 more failures for this rule*

## Detailed Failure Information (axe)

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

### https://mgifford.github.io/record-a-goose-sighting/explore/statistics/

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-19
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<section class="goose-wide" aria-labelledby="chart-heading">`
- XPath: `section[aria-labelledby="chart-heading"]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<section class="goose-wide" aria-labelledby="chart-heading">`
- XPath: `section[aria-labelledby="chart-heading"]`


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

- Raw engine observations: 2673
- Correlated issues (2+ engines, same resolved target): 0
- Verified cross-engine equivalents: 0
- Equivalent but version-mismatched mappings: 0
- Inferred equivalents (no ACT mapping): 0
- Single-engine findings: 135
- Related but distinct findings: 0
- Target disagreements: 49
- Not comparable (different test conditions): 0
- Insufficient evidence (unresolved target or unmapped rule): 2538

### Observations per page and engine

| Page | accesslint | alfa | axe | equalAccess | sa11y |
|:---|---:---:|---:|---:|---:|---:|
| https://mgifford.github.io/record-a-goose-sighting/steps/answers/ | 0 | 585 | 0 | 75 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/ | 0 | 242 | 0 | 54 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/resources/ | 0 | 154 | 0 | 13 | 3 |
| https://mgifford.github.io/record-a-goose-sighting/controls/ | 0 | 114 | 0 | 49 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/lab/ | 0 | 68 | 0 | 12 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/steps/start/ | 0 | 29 | 2 | 18 | 4 |
| https://mgifford.github.io/record-a-goose-sighting/explore/statistics/ | 5 | 16 | 2 | 25 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/journeys/reference/ | 1 | 18 | 0 | 25 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/ | 0 | 27 | 0 | 15 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/ | 1 | 22 | 0 | 15 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/ | 0 | 22 | 0 | 16 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/explore/map/ | 1 | 13 | 0 | 21 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/journeys/ | 1 | 20 | 0 | 13 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/results/ | 1 | 14 | 0 | 17 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/ | 1 | 8 | 0 | 22 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/search/ | 1 | 9 | 0 | 21 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/ | 1 | 8 | 0 | 21 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/ | 1 | 8 | 0 | 21 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/explore/species/ | 1 | 12 | 0 | 17 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/ | 1 | 8 | 0 | 19 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/reference/ | 1 | 8 | 0 | 19 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/explore/ | 1 | 13 | 0 | 13 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/ | 1 | 13 | 0 | 13 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/ | 1 | 8 | 0 | 18 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/reference/dataset/ | 1 | 11 | 0 | 15 | 2 |

### Correlated findings

No two engines reported the same failure mechanism on the same resolved target in this scan.

### Single-engine findings

One engine reported each of these on a target no other engine reported at the same time. Silence is not a pass; these are review candidates, not confirmed misses.

- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
  - Target: `dom:v1:f085eb90a21ae57921d4898ac5bd48fbe4dd90bc29975e313e7e91e990988b76:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/
  - Target: `dom:v1:774716e485799836770747dc33b7347d1c33a67f4aa7d9b36f82a0adc3c8fa77:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/
  - Target: `dom:v1:1256d59047a8ac8e5a0abdb9cbdabf21bf1a453de17b3ef45c1a3ed2cc67b97a:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/resources/
  - Target: `dom:v1:8abbbd4635b5ed4fbf83c56cb8ab24ffefacb0cf2e7d16c37c27faa60afbf3b4:/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[1]/p[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
  - Target: `dom:v1:c5d21e9269ba3e0c0304caef8ebcb2cbfa59a028797c44c090ed9687b02460d9:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/
  - Target: `dom:v1:0bec608e67ab6693f6ac86a09119d40e82d5160478b2e08f289fa01747db9533:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/
  - Target: `dom:v1:2bb0c4cfce00d1bed2237497e1f0d1413674c8a246c4227d1d0e404621710820:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/species/
  - Target: `dom:v1:70e1cc27387144a86c4c6583ade8e1cc260a8eb70d8f12424a805e7396312555:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/
  - Target: `dom:v1:762fc6dc461e2e0b16fbcdd2ef9198f9f5bf5e1945907d1d8a20bdcadca44f7c:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
  - Target: `dom:v1:7383b18d6589fccdabf347741229ea7c28f91df8b95cec104c863a3a62e0fb2a:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
  - Target: `dom:v1:34eb00c5a0e64d3cabcb8a288ffd29cd012faf0a80fb921560d95ad2ac60cc77:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/
  - Target: `dom:v1:33747d3d1ae05ef40ab99d25ac99c6c424144d2e1b80d078b44f374e400f861f:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
  - Target: `dom:v1:cc4270b499c891aaada06ca881d54af4f2de9539fc04c23512c1d18d763627f3:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/results/
  - Target: `dom:v1:1c8dbd5389b3b694d1624054da05e4c8e4b485ae5b1b37eff09baa50ea45b7f9:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
  - Target: `dom:v1:7383b18d6589fccdabf347741229ea7c28f91df8b95cec104c863a3a62e0fb2a:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/
  - Target: `dom:v1:d0ce771d7a2d43f432dd238494062a05a0abac0baa9b6dcfd93a0bf27364ee1b:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
  - Target: `dom:v1:cef64e60105afa1aa598804a30be6bed4b5db02c23b59b15f7ceff3a20edeb22:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
  - Target: `dom:v1:0d11bb2473fe0f9815dcdf538805ec9a8ab620bcc2ef44e74a476cf812d64154:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/settings/
  - Target: `dom:v1:061a538393e5bc9b96f87d0ab2cda25a52ddec8df45b3fe31c736581c00c10df:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
  - Target: `dom:v1:6174a278dbd974640ebbb61088ec3dfc76b511df3543be12933024e3aba3dbe2:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
  - Target: `dom:v1:036d6551a615eb676a11c99419aa91cdb169aa12cb8b3984fca045c0b0430a5d:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/search/
  - Target: `dom:v1:2650f829c943c4293b38db376d49fd0ebc3b26de145df439c321571e438a093c:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/resources/
  - Target: `dom:v1:8abbbd4635b5ed4fbf83c56cb8ab24ffefacb0cf2e7d16c37c27faa60afbf3b4:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha
  - Target: `dom:v1:3fd8e2433aee81ea5086d428cd5753db3d51cf478fd8af4d9e7a8d501096e6b0:/html[1]/body[1]/div[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/
  - Target: `dom:v1:0afc582644d4169103ee748e986000554812c67290ce144964c2baa54927f673:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/results/methodology/
  - Target: `dom:v1:6bbc04aba30921649d844ab88f53ea8b6a35ac77bd3d19a2088da30b775459f2:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
  - Target: `dom:v1:327c589e3444f668f90b961080b7943fdb88f432015586cbfe600d1ad3dd26fc:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/paca/
  - Target: `dom:v1:633eeda252522ba55534bfb5bc83d51998210b4e34a0ad017cb3ce16d971aee8:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
  - Target: `dom:v1:cef64e60105afa1aa598804a30be6bed4b5db02c23b59b15f7ceff3a20edeb22:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
  - Target: `dom:v1:5d6afb8909a31425fec426bf06f5dcbef136c0ed1863636e06bbade5d2282ef8:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
  - Target: `dom:v1:34eb00c5a0e64d3cabcb8a288ffd29cd012faf0a80fb921560d95ad2ac60cc77:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/map/
  - Target: `dom:v1:78060e57455a8feb0a169a408114326085f07ff192854ae7b6b1b3656093dd86:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/
  - Target: `dom:v1:0afc582644d4169103ee748e986000554812c67290ce144964c2baa54927f673:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/start/
  - Target: `dom:v1:cb50a7ccb743b43d920822de803bb6761c22a1d7a096a143ba102f879f9da64b:/html[1]/body[1]/div[1]/main[1]/div[1]/div[2]/aside[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/
  - Target: `dom:v1:7078acbc6e95dc028980c07c8126fcf5b0a3d03d7a58dd8167403cfc0ac53db7:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
  - Target: `dom:v1:76028d62eb671a18517ed736530997913c2666724db20a002e379286c305a07b:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
  - Target: `dom:v1:cef64e60105afa1aa598804a30be6bed4b5db02c23b59b15f7ceff3a20edeb22:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
  - Target: `dom:v1:ce44da6f89a86d119842aa42560a7f439f34158f945801dc8db700b5b5e3df1c:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
  - Target: `dom:v1:c874b41a1f7473e15caac319df73740773e6411e01efb2d4c5410da17e42d393:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/results/
  - Target: `dom:v1:1c8dbd5389b3b694d1624054da05e4c8e4b485ae5b1b37eff09baa50ea45b7f9:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
  - Target: `dom:v1:2827b593cded5a52ad668e3379df535a56468d5eb68e0d008c6513915b56a304:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/journeys/
  - Target: `dom:v1:d0ce771d7a2d43f432dd238494062a05a0abac0baa9b6dcfd93a0bf27364ee1b:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
  - Target: `dom:v1:76028d62eb671a18517ed736530997913c2666724db20a002e379286c305a07b:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/
  - Target: `dom:v1:0afc582644d4169103ee748e986000554812c67290ce144964c2baa54927f673:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
  - Target: `dom:v1:5780ec98068b106794dbd6c1f16612a41affa38a577dd0d65b2c52a54979eaf0:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
  - Target: `dom:v1:0d11bb2473fe0f9815dcdf538805ec9a8ab620bcc2ef44e74a476cf812d64154:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
  - Target: `dom:v1:327c589e3444f668f90b961080b7943fdb88f432015586cbfe600d1ad3dd26fc:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
  - Target: `dom:v1:1ad5067ceb9a362417aacff38c3d91a5140dabbe429144ac6c29a93149683b3c:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
  - Target: `dom:v1:fe9b54e216f3e1abfd057bf660720e2f2c29c7252f1a5aea6117bb977d7d83d1:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/
  - Target: `dom:v1:33747d3d1ae05ef40ab99d25ac99c6c424144d2e1b80d078b44f374e400f861f:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
  - Target: `dom:v1:c5d21e9269ba3e0c0304caef8ebcb2cbfa59a028797c44c090ed9687b02460d9:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
  - Target: `dom:v1:cb6b0280448a4f01871d36e0314bee745c5a805be826f1626b94771c30e2fa04:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/settings/
  - Target: `dom:v1:061a538393e5bc9b96f87d0ab2cda25a52ddec8df45b3fe31c736581c00c10df:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/
  - Target: `dom:v1:762fc6dc461e2e0b16fbcdd2ef9198f9f5bf5e1945907d1d8a20bdcadca44f7c:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/species/
  - Target: `dom:v1:70e1cc27387144a86c4c6583ade8e1cc260a8eb70d8f12424a805e7396312555:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
  - Target: `dom:v1:1ad5067ceb9a362417aacff38c3d91a5140dabbe429144ac6c29a93149683b3c:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
  - Target: `dom:v1:c04b4c683df473c1c7fd04872018efb9dd1bc46e7aaa70f2c92495d1285a6ccd:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
  - Target: `dom:v1:cc4270b499c891aaada06ca881d54af4f2de9539fc04c23512c1d18d763627f3:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
  - Target: `dom:v1:2827b593cded5a52ad668e3379df535a56468d5eb68e0d008c6513915b56a304:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
  - Target: `dom:v1:4caa4097d18b3bb72464be9399b4680d16808e7a2a9859d07d08439acb902eb7:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/paca/
  - Target: `dom:v1:633eeda252522ba55534bfb5bc83d51998210b4e34a0ad017cb3ce16d971aee8:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
  - Target: `dom:v1:0354a82138abdf2028a0226e15ca45634ba96dc71978a6e1bc32b4d6b0e98e84:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
  - Target: `dom:v1:5d6afb8909a31425fec426bf06f5dcbef136c0ed1863636e06bbade5d2282ef8:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/
  - Target: `dom:v1:a8eb4af3e853732366028ab5bcc1520467765ee68a5f3c223c952ab77bec1dcc:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
  - Target: `dom:v1:4caa4097d18b3bb72464be9399b4680d16808e7a2a9859d07d08439acb902eb7:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
  - Target: `dom:v1:f085eb90a21ae57921d4898ac5bd48fbe4dd90bc29975e313e7e91e990988b76:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
  - Target: `dom:v1:327c589e3444f668f90b961080b7943fdb88f432015586cbfe600d1ad3dd26fc:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/results/methodology/
  - Target: `dom:v1:6bbc04aba30921649d844ab88f53ea8b6a35ac77bd3d19a2088da30b775459f2:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/map/
  - Target: `dom:v1:78060e57455a8feb0a169a408114326085f07ff192854ae7b6b1b3656093dd86:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/resources/
  - Target: `dom:v1:8abbbd4635b5ed4fbf83c56cb8ab24ffefacb0cf2e7d16c37c27faa60afbf3b4:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/reference/
  - Target: `dom:v1:c7fa69a9d166a9c9e39497f9963408cd533ab5fceca79d4285970c266b9a9253:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
  - Target: `dom:v1:cc4270b499c891aaada06ca881d54af4f2de9539fc04c23512c1d18d763627f3:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
  - Target: `dom:v1:c874b41a1f7473e15caac319df73740773e6411e01efb2d4c5410da17e42d393:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
  - Target: `dom:v1:682bdffcd2ba9a0c64a770c939aaecb1811830929dc6f056ac31c445bd7f5540:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
  - Target: `dom:v1:3b9fd35f8fced7c09b4d87474ae049f5d52fd735274c7c50b80465521f3456e5:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/start/
  - Target: `dom:v1:cb50a7ccb743b43d920822de803bb6761c22a1d7a096a143ba102f879f9da64b:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/controls/
  - Target: `dom:v1:3d9917f3441895e00d17656c154b13f95f6a4374262bfd0e4253e22bec8cc597:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/
  - Target: `dom:v1:0bec608e67ab6693f6ac86a09119d40e82d5160478b2e08f289fa01747db9533:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
  - Target: `dom:v1:34eb00c5a0e64d3cabcb8a288ffd29cd012faf0a80fb921560d95ad2ac60cc77:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
  - Target: `dom:v1:c04b4c683df473c1c7fd04872018efb9dd1bc46e7aaa70f2c92495d1285a6ccd:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
  - Target: `dom:v1:036d6551a615eb676a11c99419aa91cdb169aa12cb8b3984fca045c0b0430a5d:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/results/
  - Target: `dom:v1:1c8dbd5389b3b694d1624054da05e4c8e4b485ae5b1b37eff09baa50ea45b7f9:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/
  - Target: `dom:v1:7078acbc6e95dc028980c07c8126fcf5b0a3d03d7a58dd8167403cfc0ac53db7:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha
  - Target: `dom:v1:3fd8e2433aee81ea5086d428cd5753db3d51cf478fd8af4d9e7a8d501096e6b0:/html[1]/body[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
  - Target: `dom:v1:5780ec98068b106794dbd6c1f16612a41affa38a577dd0d65b2c52a54979eaf0:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
  - Target: `dom:v1:682bdffcd2ba9a0c64a770c939aaecb1811830929dc6f056ac31c445bd7f5540:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
  - Target: `dom:v1:7383b18d6589fccdabf347741229ea7c28f91df8b95cec104c863a3a62e0fb2a:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
  - Target: `dom:v1:6174a278dbd974640ebbb61088ec3dfc76b511df3543be12933024e3aba3dbe2:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
  - Target: `dom:v1:cb6b0280448a4f01871d36e0314bee745c5a805be826f1626b94771c30e2fa04:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/
  - Target: `dom:v1:7078acbc6e95dc028980c07c8126fcf5b0a3d03d7a58dd8167403cfc0ac53db7:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/reference/
  - Target: `dom:v1:c7fa69a9d166a9c9e39497f9963408cd533ab5fceca79d4285970c266b9a9253:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/controls/
  - Target: `dom:v1:3d9917f3441895e00d17656c154b13f95f6a4374262bfd0e4253e22bec8cc597:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
  - Target: `dom:v1:cb8cd3765aa35d637607a53200f04def051bfc3dadccff810f54df5e132cda1a:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
  - Target: `dom:v1:cb6b0280448a4f01871d36e0314bee745c5a805be826f1626b94771c30e2fa04:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/species/
  - Target: `dom:v1:70e1cc27387144a86c4c6583ade8e1cc260a8eb70d8f12424a805e7396312555:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/
  - Target: `dom:v1:d0ce771d7a2d43f432dd238494062a05a0abac0baa9b6dcfd93a0bf27364ee1b:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
  - Target: `dom:v1:7bf3639b1b4721d6b47c7e64bc9d554c2f7e6e9f1169265f14e6eff3c82f0137:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/
  - Target: `dom:v1:774716e485799836770747dc33b7347d1c33a67f4aa7d9b36f82a0adc3c8fa77:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
  - Target: `dom:v1:cb8cd3765aa35d637607a53200f04def051bfc3dadccff810f54df5e132cda1a:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/start/
  - Target: `dom:v1:cb50a7ccb743b43d920822de803bb6761c22a1d7a096a143ba102f879f9da64b:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
  - Target: `dom:v1:f085eb90a21ae57921d4898ac5bd48fbe4dd90bc29975e313e7e91e990988b76:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
  - Target: `dom:v1:1ad5067ceb9a362417aacff38c3d91a5140dabbe429144ac6c29a93149683b3c:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/results/methodology/
  - Target: `dom:v1:6bbc04aba30921649d844ab88f53ea8b6a35ac77bd3d19a2088da30b775459f2:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/learn/
  - Target: `dom:v1:762fc6dc461e2e0b16fbcdd2ef9198f9f5bf5e1945907d1d8a20bdcadca44f7c:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
  - Target: `dom:v1:682bdffcd2ba9a0c64a770c939aaecb1811830929dc6f056ac31c445bd7f5540:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/wombat/
  - Target: `dom:v1:9a5bcb49bef33ba474fad61b2d83db9edf0828c9f65caa44da562e954f31667e:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
  - Target: `dom:v1:c5d21e9269ba3e0c0304caef8ebcb2cbfa59a028797c44c090ed9687b02460d9:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/wombat/
  - Target: `dom:v1:9a5bcb49bef33ba474fad61b2d83db9edf0828c9f65caa44da562e954f31667e:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/
  - Target: `dom:v1:a8eb4af3e853732366028ab5bcc1520467765ee68a5f3c223c952ab77bec1dcc:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
  - Target: `dom:v1:6174a278dbd974640ebbb61088ec3dfc76b511df3543be12933024e3aba3dbe2:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/
  - Target: `dom:v1:0bec608e67ab6693f6ac86a09119d40e82d5160478b2e08f289fa01747db9533:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
  - Target: `dom:v1:5780ec98068b106794dbd6c1f16612a41affa38a577dd0d65b2c52a54979eaf0:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
  - Target: `dom:v1:7bf3639b1b4721d6b47c7e64bc9d554c2f7e6e9f1169265f14e6eff3c82f0137:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/
  - Target: `dom:v1:1256d59047a8ac8e5a0abdb9cbdabf21bf1a453de17b3ef45c1a3ed2cc67b97a:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT bc4a75 — https://mgifford.github.io/record-a-goose-sighting/search/
  - Target: `dom:v1:2650f829c943c4293b38db376d49fd0ebc3b26de145df439c321571e438a093c:/html[1]/body[1]/div[1]/main[1]/ul[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r68)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
  - Target: `dom:v1:4caa4097d18b3bb72464be9399b4680d16808e7a2a9859d07d08439acb902eb7:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
  - Target: `dom:v1:2827b593cded5a52ad668e3379df535a56468d5eb68e0d008c6513915b56a304:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
  - Target: `dom:v1:3b9fd35f8fced7c09b4d87474ae049f5d52fd735274c7c50b80465521f3456e5:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
  - Target: `dom:v1:0354a82138abdf2028a0226e15ca45634ba96dc71978a6e1bc32b4d6b0e98e84:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
  - Target: `dom:v1:fe9b54e216f3e1abfd057bf660720e2f2c29c7252f1a5aea6117bb977d7d83d1:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
  - Target: `dom:v1:0d11bb2473fe0f9815dcdf538805ec9a8ab620bcc2ef44e74a476cf812d64154:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
  - Target: `dom:v1:ce44da6f89a86d119842aa42560a7f439f34158f945801dc8db700b5b5e3df1c:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
  - Target: `dom:v1:ce44da6f89a86d119842aa42560a7f439f34158f945801dc8db700b5b5e3df1c:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/search/
  - Target: `dom:v1:2650f829c943c4293b38db376d49fd0ebc3b26de145df439c321571e438a093c:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/settings/
  - Target: `dom:v1:061a538393e5bc9b96f87d0ab2cda25a52ddec8df45b3fe31c736581c00c10df:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/
  - Target: `dom:v1:2bb0c4cfce00d1bed2237497e1f0d1413674c8a246c4227d1d0e404621710820:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
  - Target: `dom:v1:cb8cd3765aa35d637607a53200f04def051bfc3dadccff810f54df5e132cda1a:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/map/
  - Target: `dom:v1:78060e57455a8feb0a169a408114326085f07ff192854ae7b6b1b3656093dd86:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
  - Target: `dom:v1:7bf3639b1b4721d6b47c7e64bc9d554c2f7e6e9f1169265f14e6eff3c82f0137:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
  - Target: `dom:v1:5d6afb8909a31425fec426bf06f5dcbef136c0ed1863636e06bbade5d2282ef8:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/reference/
  - Target: `dom:v1:c7fa69a9d166a9c9e39497f9963408cd533ab5fceca79d4285970c266b9a9253:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - No comparable rule: Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
  - Target: `dom:v1:3b9fd35f8fced7c09b4d87474ae049f5d52fd735274c7c50b80465521f3456e5:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/search/
  - Target: `dom:v1:2650f829c943c4293b38db376d49fd0ebc3b26de145df439c321571e438a093c:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/
  - Target: `dom:v1:33747d3d1ae05ef40ab99d25ac99c6c424144d2e1b80d078b44f374e400f861f:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/
  - Target: `dom:v1:2bb0c4cfce00d1bed2237497e1f0d1413674c8a246c4227d1d0e404621710820:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)

### Native rules without an ACT mapping

These rules cannot be compared across engines yet. An engine that stays silent on an unmapped rule is not evidence that it passed.

| Engine | Native rule | Observations |
|---|---|---:|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r66` | 686 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r111` | 529 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r73` | 413 |
| Equal Access | `style_focus_visible` | 388 |
| Equal Access | `aria_article_label_unique` | 53 |
| Equal Access | `text_quoted_correctly` | 50 |
| Equal Access | `style_color_misuse` | 49 |
| Equal Access | `style_highcontrast_visible` | 49 |
| Equal Access | `text_sensory_misuse` | 47 |
| Equal Access | `aria_content_in_landmark` | 46 |
| Equal Access | `element_attribute_deprecated` | 44 |
| Equal Access | `element_tabbable_visible` | 44 |
| Equal Access | `element_tabbable_role_valid` | 37 |
| Equal Access | `style_viewport_resizable` | 34 |
| Equal Access | `element_tabbable_unobscured` | 16 |
| … | 19 more engine/rule pairs | |

### Target disagreements

- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/lab/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/resources/: 3 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/explore/species/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/learn/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/journeys/reference/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/journeys/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/paca/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/explore/map/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/steps/start/: 3 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/explore/experiments/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/hedgehog/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/steps/answers/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/results/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/reference/dataset/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/results/scenarios/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/settings/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/explore/sightings/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/reference/methodology/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/results/methodology/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/reference/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/controls/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/explore/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/wombat/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/explore/statistics/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/search/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.

### Related but distinct

No target had two different failure mechanisms reported.

## 🧪 ACT rule coverage

Grouped by W3C ACT rule, so engines can be compared on the same test. An engine that reports nothing is silent, not passing; single-engine findings are candidates for either a false positive or a missed detection and need review. Findings include observations whose target could not be resolved; the target count includes only resolved targets.

### [5effbb — Link in context is descriptive](https://www.w3.org/WAI/standards-guidelines/act/rules/5effbb/)

- W3C ACT rule: [5effbb](https://www.w3.org/WAI/standards-guidelines/act/rules/5effbb/) (proposed)
- WCAG: 2.4.4
- Engines mapped: sa11y
- Engines reporting: sa11y
- Findings: 100 across 100 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| sa11y | `LINK_STOPWORD` (verified) | 100 |

### [afw4f7 — Text has minimum contrast](https://www.w3.org/WAI/standards-guidelines/act/rules/afw4f7/)

- W3C ACT rule: [afw4f7](https://www.w3.org/WAI/standards-guidelines/act/rules/afw4f7/) (proposed)
- WCAG: 1.4.3
- Engines mapped: axe, equalAccess, accesslint
- Engines reporting: accesslint
- Findings: 34 across 34 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `color-contrast` (verified) | 0 |
| equalAccess | `text_contrast_sufficient` (verified) | 0 |
| accesslint | `distinguishable/color-contrast` (verified) | 34 |

### [bc4a75](https://www.w3.org/WAI/standards-guidelines/act/rules/bc4a75/)

- W3C ACT rule: [bc4a75](https://www.w3.org/WAI/standards-guidelines/act/rules/bc4a75/)
- Engines mapped: axe, alfa
- Engines reporting: alfa
- Findings: 1 across 1 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-required-children` (verified) | 0 |
| alfa | `sia-r68` (verified) | 1 |

## 🕓 Changes since the previous comparable run

- Comparability: comparable-with-unknown-conditions
- Condition uncertainty: one execution has no recorded scan context
- Condition uncertainty: engine versions are not recorded in both executions

- Previous correlated issues: 0
- Current correlated issues: 0
- Persisting: 0
- Changed evidence (same page element, document changed): 0
- Newly observed: 0
- Not observed in this run: 0 (this is not the same as fixed)
