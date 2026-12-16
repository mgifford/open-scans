# Scan Report: Complete audit - Accessible University Before

- Issue: https://github.com/mgifford/open-scans/issues/494
- Submitted by: scheduled-scan
- Scanned at: 2026-12-16T18:07:50.672Z
- Engines requested: all supported engines
- Engines executed: axe, ALFA, Equal Access, AccessLint, Sa11y
- Observed engine versions: axe 4.14.0, ALFA 0.84.2, Equal Access 4.0.30, AccessLint 0.17.0, Sa11y 5.1.0
## What these findings are

Automated findings are potential accessibility issues, not a complete assessment of WCAG conformance.
More reported findings do not necessarily indicate better testing. Some findings require human review,
and some may be advisories or incorrect results.

- Engine observations: 572
- Unique reported occurrences: 572
- Unique remediation opportunities: 72
- Reported potential failures: 572
- Advisories: 0
- Findings needing review: 0
- Unresolved observations: 450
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

- Scan duration: 1.2 minutes
- Total URLs submitted: 3
- Accepted public URLs: 3
- Rejected URLs: 0
- 🎨 **Accessibility personalization (CSS media queries):**
  - 🌙 Dark mode: None of the scanned URLs support `prefers-color-scheme: dark`
  - ⚡ **Reduced motion:** 2 of 3 URLs (67%) support `prefers-reduced-motion: reduce`
  - 🔍 High contrast: None of the scanned URLs support `prefers-contrast: more`
  - 🖥️ Forced colors: None of the scanned URLs support `forced-colors: active`
  - 🪟 Reduced transparency: None of the scanned URLs support `prefers-reduced-transparency: reduce`
- ALFA outcomes: 1580 passed, 247 failed, 44 cantTell, 145 inapplicable
- axe outcomes: 1362 passed, 77 failed, 10 cantTell, 145 inapplicable
- Equal Access outcomes: 3176 passed, 115 failed (115 unique, 0 duplicate), 61 cantTell, 0 inapplicable
- AccessLint outcomes: 226 passed, 56 failed (56 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- Sa11y outcomes: 9 passed, 77 failed (77 unique, 0 duplicate), 30 warnings, 0 cantTell, 0 inapplicable
- Native warnings (not counted as WCAG failures): LINK_IMAGE_ALT (8), QA_DOCUMENT (4), CONTRAST_WARNING (3), LINK_CLICK_HERE (3), QA_PDF (3), LABELS_PLACEHOLDER (2), LINK_FILE_EXT (2), SUS_ALT (2), HEADING_MISSING_ONE (1), IMAGE_DECORATIVE (1), LINK_IDENTICAL_NAME (1)
- Reflow risk outcomes (WCAG 1.4.10, indicator only — not a conformance verdict): 2 failed, 0 potential, 1 passed, 0 cantTell, 0 not executed
- Semantica11y outcomes (semantic HTML/ARIA suggestions, kept separate from WCAG violation counts): 21 errors, 6 warnings, 3 suggestions, 0 not executed
- Repeated observations within one engine: 0 (never merged across engines)
- Raw engine observations retained: 572
- Observations with unresolved or ambiguous targets: 3
- Correlated issues (2+ engines, same resolved target): 35 (0 ACT-verified, 0 inferred)
- Single-engine findings: 17; target disagreements: 7
- Related but distinct: 1; not comparable: 0

## 🔄 Changes Since Last Scan

- 🆕 **2 new unique issue(s)** detected for the first time in this scan

### 🆕 New Issues

- **A11Y-c8e83b37** `rule:reflow-risk|light` (reflowRisk) — https://openassessittoolkit.github.io/accessible_u/before_u.html
- **A11Y-b5c29940** `rule:reflow-risk|light` (reflowRisk) — https://projects.accesscomputing.uw.edu/au/

## 🎯 Pages with Most Errors

Focus your efforts on these pages to make the biggest impact. Scanner columns show raw failures; the Total column remains unique across the active scanners.

| Page | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Total Unique | Page Title |
|---|---:|---:|---:|---:|---:|---|
| [View Page](https://openassessittoolkit.github.io/accessible_u/before_u.html) | 77 | 197 | 86 | 56 | **416** | Before - Accessible University Demo Site - Inaccessible Version |
| [View Page](https://openassessittoolkit.github.io/accessible_u/after_u.html) | 0 | 32 | 21 | 0 | **53** | After - Accessible University Demo Site - Accessible Version |
| [View Page](https://projects.accesscomputing.uw.edu/au/) | 0 | 18 | 8 | 0 | **26** | Accessible University Demo Site |

## 🧭 Reflow Risk (WCAG 1.4.10)

Page-level indicator: resizes to 320 CSS pixels wide and checks for horizontal overflow. This is a risk indicator, not a conformance verdict — see [Behavioral Accessibility Automation](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md) for what it can and cannot detect.

| Page | Result | Details | Page Title |
|---|---|---|---|
| [View Page](https://openassessittoolkit.github.io/accessible_u/before_u.html) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | Before - Accessible University Demo Site - Inaccessible Version |
| [View Page](https://projects.accesscomputing.uw.edu/au/) | failed | Horizontal overflow detected: 2px of content overflowed the viewport at 320px width | Accessible University Demo Site |

## 🏷️ Semantic HTML & ARIA (Semantica11y)

Checks for non-semantic HTML and ARIA usage with suggestions for semantic improvements. These are suggestions, not WCAG conformance failures — see [semantica11y](https://npm.im/semantica11y) for the rule set.

| Page | Errors | Warnings | Suggestions | Corroborated | Page Title |
|---|---|---|---|---|---|
| [View Page](https://openassessittoolkit.github.io/accessible_u/before_u.html) | 19 | 1 | 3 | - | Before - Accessible University Demo Site - Inaccessible Version |
| [View Page](https://openassessittoolkit.github.io/accessible_u/after_u.html) | 2 | 5 | 0 | - | After - Accessible University Demo Site - Accessible Version |

## 🔧 Most Common Issues (ALFA)

These ALFA accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| [SIA-R111](https://alfa.siteimprove.com/rules/sia-r111): Interactive elements have a sufficient target size | **3** of 3 | [View Rule](https://alfa.siteimprove.com/rules/sia-r111) |
| [SIA-R66](https://alfa.siteimprove.com/rules/sia-r66): Text has enhanced contrast with its background | **2** of 3 | [View Rule](https://alfa.siteimprove.com/rules/sia-r66) |
| [SIA-R73](https://alfa.siteimprove.com/rules/sia-r73): Paragraphs of text have a line height that is not too small | **2** of 3 | [View Rule](https://alfa.siteimprove.com/rules/sia-r73) |
| [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74) | **2** of 3 | [View Rule](https://alfa.siteimprove.com/rules/sia-r74) |
| [SIA-R11](https://alfa.siteimprove.com/rules/sia-r11): Link elements have an accessible name | **1** of 3 | [View Rule](https://alfa.siteimprove.com/rules/sia-r11) |
| [SIA-R110](https://alfa.siteimprove.com/rules/sia-r110) | **1** of 3 | [View Rule](https://alfa.siteimprove.com/rules/sia-r110) |
| [SIA-R2](https://alfa.siteimprove.com/rules/sia-r2): Images have an accessible name or are marked as decorative | **1** of 3 | [View Rule](https://alfa.siteimprove.com/rules/sia-r2) |
| [SIA-R20](https://alfa.siteimprove.com/rules/sia-r20) | **1** of 3 | [View Rule](https://alfa.siteimprove.com/rules/sia-r20) |
| [SIA-R21](https://alfa.siteimprove.com/rules/sia-r21) | **1** of 3 | [View Rule](https://alfa.siteimprove.com/rules/sia-r21) |
| [SIA-R4](https://alfa.siteimprove.com/rules/sia-r4): The html element has a non-empty lang attribute | **1** of 3 | [View Rule](https://alfa.siteimprove.com/rules/sia-r4) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue.


## 🔧 Most Common Issues (axe)

These axe accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| aria-roles | **1** of 3 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/aria-roles) |
| aria-valid-attr | **1** of 3 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/aria-valid-attr) |
| color-contrast | **1** of 3 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/color-contrast) |
| html-has-lang | **1** of 3 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/html-has-lang) |
| image-alt | **1** of 3 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/image-alt) |
| label | **1** of 3 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/label) |
| landmark-one-main | **1** of 3 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/landmark-one-main) |
| link-name | **1** of 3 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/link-name) |
| list | **1** of 3 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/list) |
| meta-viewport | **1** of 3 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/meta-viewport) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue. Consider fixing the most common issues first for maximum impact.

> 🤖 **Future Enhancement**: This report will soon include AI-powered fix suggestions for authenticated GitHub users (opt-in only, no auto-run AI).

## 🔍 Cross-Page Patterns: Common HTML Issues

These HTML patterns cause the same accessibility errors across multiple pages. **Fix the pattern once in your codebase to fix it everywhere!**

✅ No recurring HTML patterns found across multiple pages. Each issue appears to be page-specific.

## 🧭 Pattern and Container Inventory

**584 unique patterns** across 3 page(s) and 604 occurrence(s). Container categories are selector-derived candidates, not component ownership.

Locator coverage: 572 pattern(s) with selectors, 0 mixed, 8 HTML-only, 4 with no locator.

| Category | Unique patterns | Occurrences | Pages |
|---|---:|---:|---:|
| Buttons | 8 | 10 | 2 |
| Complementary content | 14 | 14 | 1 |
| Footer | 8 | 8 | 2 |
| Dialogs | 1 | 1 | 1 |
| Document/page-level | 81 | 85 | 3 |
| Forms | 57 | 57 | 1 |
| Form controls | 24 | 32 | 2 |
| Headings | 24 | 24 | 1 |
| Images | 21 | 27 | 1 |
| Links | 106 | 106 | 2 |
| Lists | 58 | 58 | 1 |
| Main content | 33 | 33 | 2 |
| Navigation | 64 | 64 | 3 |
| Tables | 49 | 49 | 1 |
| Unassigned | 36 | 36 | 2 |

### Patterns by container

| Container | Rule | Engine | Occurrences | Pages | Pattern ID |
|---|---|---|---:|---:|---|
| Images (image) | image-alt | Semantica11y | 7 | 1 | A11Y-PAT-F452311169F6 |
| Form controls (form-control) | missing-form-labels | Semantica11y | 6 | 1 | A11Y-PAT-866E32627E17 |
| Buttons (button) | aria-expanded | Semantica11y | 3 | 1 | A11Y-PAT-C4EC50A72199 |
| Form controls (form-control) | missing-form-labels | Semantica11y | 3 | 1 | A11Y-PAT-F185DE5F6D42 |
| Document/page-level (document) | missing-key-landmark | Semantica11y | 3 | 1 | A11Y-PAT-FE45128D1899 |
| Document/page-level (document) | style_color_misuse | IBM Equal Access | 2 | 2 | A11Y-PAT-780221BAE5FE |
| Document/page-level (document) | style_highcontrast_visible | IBM Equal Access | 2 | 2 | A11Y-PAT-C53BA3D8402B |
| Form controls (form-control) | missing-form-labels | Semantica11y | 2 | 2 | A11Y-PAT-EF1324909A7E |
| Headings (heading) | aria_content_in_landmark | IBM Equal Access | 1 | 1 | A11Y-PAT-005E81D1C38E |
| Tables (table) | https://alfa.siteimprove.com/rules/sia-r57 | Siteimprove ALFA | 1 | 1 | A11Y-PAT-0200DB49148D |
| Main content (main) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 1 | 1 | A11Y-PAT-02D343CA9427 |
| Links (link) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 1 | 1 | A11Y-PAT-02D86EEDFE4C |
| Main content (main) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 1 | 1 | A11Y-PAT-02ED9D89504D |
| Links (link) | navigable/link-name | AccessLint | 1 | 1 | A11Y-PAT-036DDD232BE6 |
| Document/page-level (document) | readable/html-has-lang | AccessLint | 1 | 1 | A11Y-PAT-037A48EF2009 |
| Lists (list) | QA_IN_PAGE_LINK | Sa11y | 1 | 1 | A11Y-PAT-03F96BC10741 |
| Tables (table) | https://alfa.siteimprove.com/rules/sia-r57 | Siteimprove ALFA | 1 | 1 | A11Y-PAT-044CB33E18E4 |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 1 | 1 | A11Y-PAT-04981DE5B767 |
| Lists (list) | QA_IN_PAGE_LINK | Sa11y | 1 | 1 | A11Y-PAT-0542F1669B69 |
| Tables (table) | https://alfa.siteimprove.com/rules/sia-r57 | Siteimprove ALFA | 1 | 1 | A11Y-PAT-061BF49D796E |

_Showing the first 20 of 584 patterns; see `patterns.csv` for all rows._


## Editorial, semantic and usability advisories

Native engine warnings that need human judgment. They are not WCAG failures or remediation opportunities.

| Rule | Engine | Instances |
| --- | --- | ---: |
| LINK_IMAGE_ALT | Sa11y | 8 |
| QA_DOCUMENT | Sa11y | 4 |
| LINK_CLICK_HERE | Sa11y | 3 |
## 📊 Detailed Results

Complete scan results for all tested pages:

| Submitted URL | Final URL | Status | HTTP | Redirected | Time (ms) | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Duplicates | Notes |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| https://openassessittoolkit.github.io/accessible_u/before_u.html | https://openassessittoolkit.github.io/accessible_u/before_u.html | OK | 200 | no | 19886 | 77 | 197 | 86 | 56 | 0 | Before - Accessible University Demo Site - Inaccessible Version |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R11 (Link elements have an accessible name), SIA-R110, SIA-R111 (Interactive elements have a sufficient target size), SIA-R2 (Images have an accessible name or are marked as decorative), SIA-R20, SIA-R21, SIA-R4 (The html element has a non-empty lang attribute), SIA-R47, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R69 (Text has sufficient contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R74, SIA-R8 (Form fields have an accessible name) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-roles, aria-valid-attr, color-contrast, html-has-lang, image-alt, label, landmark-one-main, link-name, list, meta-viewport, page-has-heading-one, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: a_text_purpose, aria_attribute_allowed, aria_child_valid, aria_content_in_landmark, aria_role_allowed, element_id_unique, element_tabbable_unobscured, element_tabbable_visible, html_lang_exists, html_skipnav_exists, img_alt_valid, input_checkboxes_grouped, input_label_exists, input_label_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, table_headers_exists, table_headers_related, text_block_heading, text_contrast_sufficient, text_sensory_misuse |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: adaptable/list-children, aria/aria-roles, aria/aria-valid-attr, distinguishable/color-contrast, distinguishable/link-in-text-block, distinguishable/meta-viewport, labels-and-names/form-label, labels-and-names/label-placeholder-only, landmarks/landmark-main, landmarks/region, navigable/link-name, navigable/page-has-heading-one, readable/html-has-lang, text-alternatives/img-alt |
| https://openassessittoolkit.github.io/accessible_u/after_u.html | https://openassessittoolkit.github.io/accessible_u/after_u.html | OK | 200 | no | 24267 | 0 | 32 | 21 | 0 | 0 | After - Accessible University Demo Site - Accessible Version |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R74 |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_keyboard_handler_exists, element_tabbable_unobscured, element_tabbable_visible, input_label_after, input_label_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_contrast_sufficient, text_sensory_misuse, widget_tabbable_single |
| https://projects.accesscomputing.uw.edu/au/ | https://projects.accesscomputing.uw.edu/au/ | OK | 200 | no | 25077 | 0 | 18 | 8 | 0 | 0 | Accessible University Demo Site |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R80 (Line heights of paragraphs of text are not defined using absolute units) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_tabbable_unobscured, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_sensory_misuse |

## Detailed Failure Information (ALFA)

### https://openassessittoolkit.github.io/accessible_u/before_u.html

#### Rule: [SIA-R11: Link elements have an accessible name](https://alfa.siteimprove.com/rules/sia-r11)
**WCAG**: [SC 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context), [SC 2.4.9](https://www.w3.org/TR/WCAG22/), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The link does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/div[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The link does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The link does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The link does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/nav[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The link does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/nav[1]/ul[1]/a[1]`

*... and 1 more failures for this rule*

#### Rule: [SIA-R110](https://alfa.siteimprove.com/rules/sia-r110)

**Failure 1:**
- First identified: 2026-12-15
- Message: The element does not have a valid role
- XPath: `/html[1]/body[1]/div[4]/@role`

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by sa11y** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by sa11y** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by sa11y** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[3]/a[1]`

*... and 10 more failures for this rule*

#### Rule: [SIA-R2: Images have an accessible name or are marked as decorative](https://alfa.siteimprove.com/rules/sia-r2)
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The image does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/div[1]/a[1]/img[1]`

**Failure 2:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The image does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/a[1]/img[1]`

**Failure 3:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The image does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[2]/div[1]/img[1]`

**Failure 4:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The image does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[2]/div[2]/img[1]`

**Failure 5:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The image does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/p[2]/img[1]`

*... and 1 more failures for this rule*

#### Rule: [SIA-R20](https://alfa.siteimprove.com/rules/sia-r20)

**Failure 1:**
- First identified: 2026-12-15
- Message: The attribute is not defined
- XPath: `/html[1]/body[1]/div[4]/@aria-foo`

#### Rule: [SIA-R21](https://alfa.siteimprove.com/rules/sia-r21)

**Failure 1:**
- First identified: 2026-12-15
- Message: The element does not have at least one valid role
- XPath: `/html[1]/body[1]/div[4]/@role`

#### Rule: [SIA-R4: The html element has a non-empty lang attribute](https://alfa.siteimprove.com/rules/sia-r4)
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The `lang` attribute is either missing, empty, or only whitespace
- XPath: `/html[1]`

#### Rule: [SIA-R47](https://alfa.siteimprove.com/rules/sia-r47)

**Failure 1:**
- First identified: 2026-12-15
- Message: The `<meta>` element restricts the ability to zoom
- XPath: `/html[1]/head[1]/meta[2]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-15
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-15
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-15
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-15
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[4]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-15
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[5]/a[1]/text()[1]`

*... and 91 more failures for this rule*

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-15
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-15
- Message: The highest possible contrast of the text is 3.54:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-15
- Message: The highest possible contrast of the text is 3.54:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-15
- Message: The highest possible contrast of the text is 4.2:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-15
- Message: The highest possible contrast of the text is 4.2:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-15
- Message: The highest possible contrast of the text is 4.2:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[4]/a[1]/text()[1]`

*... and 19 more failures for this rule*

#### Rule: [SIA-R69: Text has sufficient contrast with its background](https://alfa.siteimprove.com/rules/sia-r69)
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum), [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AA)

**Failure 1:**
- First identified: 2026-12-15
- Message: The highest possible contrast of the text is 3.54:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-15
- Message: The highest possible contrast of the text is 3.54:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-15
- Message: The highest possible contrast of the text is 4.2:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-15
- Message: The highest possible contrast of the text is 4.2:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-15
- Message: The highest possible contrast of the text is 4.2:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[4]/a[1]/text()[1]`

*... and 18 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[2]/p[1]`

**Failure 2:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-15
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/p[2]`

**Failure 4:**
- First identified: 2026-12-15
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[1]/p[1]`

**Failure 5:**
- First identified: 2026-12-15
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[1]/p[2]`

*... and 5 more failures for this rule*

#### Rule: [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74)

**Failure 1:**
- First identified: 2026-12-15
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-15
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[1]/p[2]`

#### Rule: [SIA-R8: Form fields have an accessible name](https://alfa.siteimprove.com/rules/sia-r8)
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The form field does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[2]/input[1]`

**Failure 2:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The form field does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[3]/input[1]`

**Failure 3:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The form field does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[4]/input[1]`

**Failure 4:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The form field does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[5]/div[2]/div[1]/input[1]`

**Failure 5:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The form field does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[5]/div[2]/div[2]/input[1]`

*... and 4 more failures for this rule*

### https://openassessittoolkit.github.io/accessible_u/after_u.html

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-15
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/header[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-15
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/header[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-15
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/nav[1]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-15
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/nav[1]/div[1]/div[1]/ul[1]/li[2]/button[1]`

**Failure 5:**
- First identified: 2026-12-15
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/nav[1]/div[1]/div[1]/ul[1]/li[3]/button[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-15
- Message: The highest possible contrast of the text is 5.14:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/header[1]/nav[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-15
- Message: The highest possible contrast of the text is 5.14:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/header[1]/nav[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-15
- Message: The highest possible contrast of the text is 3.13:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/nav[1]/div[1]/div[1]/form[1]/button[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-15
- Message: The highest possible contrast of the text is 5.14:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/main[1]/div[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-15
- Message: The highest possible contrast of the text is 5.14:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/main[1]/div[1]/ul[1]/li[3]/a[1]/text()[1]`

*... and 6 more failures for this rule*

#### Rule: [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74)

**Failure 1:**
- First identified: 2026-12-15
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/aside[1]/section[1]/div[1]/ol[1]/li[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-15
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/aside[1]/section[1]/div[1]/ol[1]/li[2]/p[1]`

### https://projects.accesscomputing.uw.edu/au/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/ul[1]/li[3]/a[1]`

**Failure 4:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/ul[1]/li[4]/a[1]`

**Failure 5:**
- First identified: 2026-12-15
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[1]/a[1]`

*... and 8 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-15
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/main[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/main[1]/p[2]`

**Failure 3:**
- First identified: 2026-12-15
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/main[1]/p[3]`

**Failure 4:**
- First identified: 2026-12-15
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/main[1]/p[4]`

#### Rule: [SIA-R80: Line heights of paragraphs of text are not defined using absolute units](https://alfa.siteimprove.com/rules/sia-r80)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-15
- Message: The line height is specified using an absolute unit
- XPath: `/html[1]/body[1]/main[1]/div[1]/p[1]`

## Detailed Failure Information (axe)

### https://openassessittoolkit.github.io/accessible_u/before_u.html

#### Rule: [aria-roles](https://dequeuniversity.com/rules/axe/4.14/aria-roles?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-15
- Message: ARIA roles used must conform to valid values
- HTML: `<div id="footer" role="bottom" aria-foo="yes"><span>.</span></div>`
- XPath: `div[role="bottom"]`

#### Rule: [aria-valid-attr](https://dequeuniversity.com/rules/axe/4.14/aria-valid-attr?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-15
- Message: ARIA attributes must conform to valid names
- HTML: `<div id="footer" role="bottom" aria-foo="yes"><span>.</span></div>`
- XPath: `div[role="bottom"]`

#### Rule: [color-contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-15
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<a href="before_u.html" aria-current="page" aria-label="before version with problems">Before</a>`
- XPath: `a[href$="before_u.html"]`

**Failure 2:**
- First identified: 2026-12-15
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<a href="after_u.html" aria-label="after version with fixes">After</a>`
- XPath: `a[aria-label="after version with fixes"]`

**Failure 3:**
- First identified: 2026-12-15
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<a class="nav-link dropdown-toggle" href="#" data-toggle="dropdown">                   About               </a>`
- XPath: `.dropdown.nav-item:nth-child(2) > .dropdown-toggle.nav-link[data-toggle="dropdown"]`

**Failure 4:**
- First identified: 2026-12-15
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<a class="nav-link dropdown-toggle" href="#" data-toggle="dropdown">                   Academics               </a>`
- XPath: `.dropdown.nav-item:nth-child(3) > .dropdown-toggle.nav-link[data-toggle="dropdown"]`

**Failure 5:**
- First identified: 2026-12-15
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<a class="nav-link dropdown-toggle" href="#" data-toggle="dropdown">                   Admissions               </a>`
- XPath: `.dropdown.nav-item:nth-child(4) > .dropdown-toggle.nav-link[data-toggle="dropdown"]`

*... and 16 more failures for this rule*

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: <html> element must have a lang attribute
- HTML: `<html>`
- XPath: `html`

#### Rule: [image-alt](https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright)
**Impact**: critical
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Images must have alternative text
- HTML: `<img id="logo" src="images/8675309-l-o-g-o-before.png">`
- XPath: `#logo`

**Failure 2:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Images must have alternative text
- HTML: `<img src="images/8675309-before_brass_band.jpg">`
- XPath: `a[href="somepage.html?ref=Slide%201"] > img`

**Failure 3:**
- First identified: 2026-12-15
- Message: Images must have alternative text
- HTML: `<img src="images/8675309-arrow-left.png">`
- XPath: `img[src$="8675309-arrow-left.png"]`

**Failure 4:**
- First identified: 2026-12-15
- Message: Images must have alternative text
- HTML: `<img src="images/8675309-arrow-right.png">`
- XPath: `img[src$="8675309-arrow-right.png"]`

**Failure 5:**
- First identified: 2026-12-15
- Message: Images must have alternative text
- HTML: `<img style="float:left;max-width:200px;margin-right:10px" src="images/8675309-block.jpg">`
- XPath: `img[src$="8675309-block.jpg"]`

*... and 1 more failures for this rule*

#### Rule: [label](https://dequeuniversity.com/rules/axe/4.14/label?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-15
- Message: Form elements must have labels
- HTML: `<input type="text" name="name" class="form-control">`
- XPath: `input[name="name"]`

**Failure 2:**
- First identified: 2026-12-15
- Message: Form elements must have labels
- HTML: `<input type="text" name="email" class="form-control">`
- XPath: `input[name="email"]`

**Failure 3:**
- First identified: 2026-12-15
- Message: Form elements must have labels
- HTML: `<input type="text" name="country" class="form-control">`
- XPath: `input[name="country"]`

**Failure 4:**
- First identified: 2026-12-15
- Message: Form elements must have labels
- HTML: `<input type="checkbox">`
- XPath: `.major:nth-child(1) > input[type="checkbox"]`

**Failure 5:**
- First identified: 2026-12-15
- Message: Form elements must have labels
- HTML: `<input type="checkbox">`
- XPath: `.major:nth-child(2) > input[type="checkbox"]`

*... and 4 more failures for this rule*

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Document should have one main landmark
- HTML: `<html>`
- XPath: `html`

#### Rule: [link-name](https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-15
- Message: Links must have discernible text
- HTML: `<a class="logo-link" href="/">         <img id="logo" src="images/8675309-l-o-g-o-before.png">       </a>`
- XPath: `.logo-link`

**Failure 2:**
- First identified: 2026-12-15
- Message: Links must have discernible text
- HTML: `<a href="somepage.html?ref=Slide%201">                       <img src="images/8675309-before_brass_band.jpg">                     </a>`
- XPath: `a[href="somepage.html?ref=Slide%201"]`

**Failure 3:**
- First identified: 2026-12-15
- Message: Links must have discernible text
- HTML: `<a href="https://twitter.com">           </a>`
- XPath: `.container:nth-child(1) > a[href$="twitter.com"]`

**Failure 4:**
- First identified: 2026-12-15
- Message: Links must have discernible text
- HTML: `<a href="https://twitter.com">             </a>`
- XPath: `nav > a[href$="twitter.com"]`

**Failure 5:**
- First identified: 2026-12-15
- Message: Links must have discernible text
- HTML: `<a href="https://twitter.com">               </a>`
- XPath: `.list-unstyled > a[href$="twitter.com"]`

*... and 1 more failures for this rule*

#### Rule: [list](https://dequeuniversity.com/rules/axe/4.14/list?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-15
- Message: <ul> and <ol> must only directly contain <li>, <script> or <template> elements
- HTML: `<ul class="list-unstyled"><a href="https://twitter.com">               </a><li><a href="https://twitter.com"></a><a href="#">Contact Us</a></li>               <li><a href="#">Directions</a></li>             </ul>`
- XPath: `.main-footer > .container:nth-child(1) > nav > .list-unstyled`

#### Rule: [meta-viewport](https://dequeuniversity.com/rules/axe/4.14/meta-viewport?application=playwright)
**Impact**: moderate
**WCAG**: [SC 1.4.4](https://www.w3.org/WAI/WCAG22/Understanding/resize-text) (Level AA)

**Failure 1:**
- First identified: 2026-12-15
- Message: Zooming and scaling must not be disabled
- HTML: `<meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no">`
- XPath: `meta[name="viewport"]`

#### Rule: [page-has-heading-one](https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Page should contain a level-one heading
- HTML: `<html>`
- XPath: `html`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-15
- Message: All page content should be contained by landmarks
- HTML: `<a class="logo-link" href="/">         <img id="logo" src="images/8675309-l-o-g-o-before.png">       </a>`
- XPath: `.logo-link`

**Failure 2:**
- First identified: 2026-12-15
- Message: All page content should be contained by landmarks
- HTML: `<li class="nav-item active">               <a class="nav-link" href="#">Home</a>             </li>`
- XPath: `.active.nav-item`

**Failure 3:**
- First identified: 2026-12-15
- Message: All page content should be contained by landmarks
- HTML: `<a class="nav-link dropdown-toggle" href="#" data-toggle="dropdown">                   About               </a>`
- XPath: `.dropdown.nav-item:nth-child(2) > .dropdown-toggle.nav-link[data-toggle="dropdown"]`

**Failure 4:**
- First identified: 2026-12-15
- Message: All page content should be contained by landmarks
- HTML: `<a class="nav-link dropdown-toggle" href="#" data-toggle="dropdown">                   Academics               </a>`
- XPath: `.dropdown.nav-item:nth-child(3) > .dropdown-toggle.nav-link[data-toggle="dropdown"]`

**Failure 5:**
- First identified: 2026-12-15
- Message: All page content should be contained by landmarks
- HTML: `<a class="nav-link dropdown-toggle" href="#" data-toggle="dropdown">                   Admissions               </a>`
- XPath: `.dropdown.nav-item:nth-child(4) > .dropdown-toggle.nav-link[data-toggle="dropdown"]`

*... and 23 more failures for this rule*


## Accessibility assessment coverage

**Automated accessibility findings are evidence, not proof of conformance.** Automated rules evaluate specific conditions and do not establish that a WCAG success criterion is met.

- Catalogue: `wcag-spine-2.2-2026-11-26`
- Conformance target: WCAG 2.2, Level AA
- Criteria with a mapped automated rule: 48 of 86
- Criteria where a rule produced a result: 23 of 86
- Criteria with no mapped automated rule: 38 of 86
- Criteria with a manual procedure: 39 of 86
- Criteria with a recorded human assessment: 0 in this report

No human assessment records are stored in the scan artifacts. The downloadable HTML report contains guided manual procedures and an assessment workspace that stores records in your browser or in a JSON file you export. Manual testing may also have been performed elsewhere and is not recorded here.

Limitations of this scan's automation:

- Equal Access records rule identifiers only for failures, so a rule's execution is unknown unless it failed.
- AccessLint records rule identifiers only for failures, so a rule's execution is unknown unless it failed.
- Sa11y records rule identifiers only for failures, so a rule's execution is unknown unless it failed.
- Frame and shadow-root coverage is bounded by each engine's own traversal. Findings inside frames may be attributed to the frame element in the top document.
- Every accepted page was scanned.

See the HTML report for the per-criterion coverage table and the manual assessment workspace.

## 🔗 Multi-engine evidence

Raw observations are never merged by this section. A correlated issue needs the same resolved target and a compatible failure mechanism.

- Raw engine observations: 572
- Correlated issues (2+ engines, same resolved target): 35
- Verified cross-engine equivalents: 0
- Equivalent but version-mismatched mappings: 35
- Inferred equivalents (no ACT mapping): 0
- Single-engine findings: 17
- Related but distinct findings: 1
- Target disagreements: 7
- Not comparable (different test conditions): 0
- Insufficient evidence (unresolved target or unmapped rule): 450

### Observations per page and engine

| Page | accesslint | alfa | axe | equalAccess | sa11y |
|:---|---:---:|---:|---:|---:|---:|
| https://openassessittoolkit.github.io/accessible_u/before_u.html | 56 | 197 | 77 | 86 | 69 |
| https://openassessittoolkit.github.io/accessible_u/after_u.html | 0 | 32 | 0 | 21 | 6 |
| https://projects.accesscomputing.uw.edu/au/ | 0 | 18 | 0 | 8 | 2 |

### Correlated findings

#### ACT 23a2a8 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[1]/a[1]/img[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access, Sa11y
- ACT rules: 23a2a8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r2` | `/html[1]/body[1]/div[1]/div[1]/a[1]/img[1]` | xpath-absolute | `report.json#/results/0/alfa/failures/22` |
| Sa11y | `MISSING_ALT_LINK` | `/html[1]/body[1]/div[1]/div[1]/a[1]/img[1]` | xpath-absolute | `report.json#/results/0/sa11y/failures/27` |
| axe | `image-alt` | `#logo` | css | `report.json#/results/0/axe/failures/24` |
| Equal Access | `img_alt_valid` | `/html[1]/body[1]/div[1]/div[1]/a[1]/img[1]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/7` |
| AccessLint | `text-alternatives/img-alt` | `#logo` | css | `report.json#/results/0/accesslint/failures/0` |

#### ACT 23a2a8 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/a[1]/img[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access, Sa11y
- ACT rules: 23a2a8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/img-alt` | `a[href="somepage.html?ref=Slide%201"] &gt; img` | css | `report.json#/results/0/accesslint/failures/1` |
| axe | `image-alt` | `a[href="somepage.html?ref=Slide%201"] &gt; img` | css | `report.json#/results/0/axe/failures/25` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r2` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/a[1]/img[1]` | xpath-absolute | `report.json#/results/0/alfa/failures/23` |
| Equal Access | `img_alt_valid` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/a[1]/img[1]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/12` |
| Sa11y | `MISSING_ALT_LINK` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/a[1]/img[1]` | xpath-absolute | `report.json#/results/0/sa11y/failures/28` |

#### ACT 23a2a8 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[6]/img[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access, Sa11y
- ACT rules: 23a2a8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `img_alt_valid` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[6]/img[1]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/58` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r2` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[6]/img[1]` | xpath-absolute | `report.json#/results/0/alfa/failures/27` |
| Sa11y | `MISSING_ALT` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[6]/img[1]` | xpath-absolute | `report.json#/results/0/sa11y/failures/34` |
| axe | `image-alt` | `img[src$="captcha.png"]` | css | `report.json#/results/0/axe/failures/29` |
| AccessLint | `text-alternatives/img-alt` | `#captcha &gt; img` | css | `report.json#/results/0/accesslint/failures/7` |

#### ACT c487ae — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/nav[1]/a[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access, Sa11y
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Sa11y | `LINK_EMPTY` | `/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/nav[1]/a[1]` | xpath-absolute | `report.json#/results/0/sa11y/failures/24` |
| AccessLint | `navigable/link-name` | `nav &gt; a[href="https://twitter.com"]` | css | `report.json#/results/0/accesslint/failures/37` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r11` | `/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/nav[1]/a[1]` | xpath-absolute | `report.json#/results/0/alfa/failures/3` |
| axe | `link-name` | `nav &gt; a[href$="twitter.com"]` | css | `report.json#/results/0/axe/failures/43` |
| Equal Access | `a_text_purpose` | `/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/nav[1]/a[1]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/67` |

#### ACT c487ae — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/nav[1]/ul[1]/a[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access, Sa11y
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Sa11y | `LINK_EMPTY` | `/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/nav[1]/ul[1]/a[1]` | xpath-absolute | `report.json#/results/0/sa11y/failures/25` |
| AccessLint | `navigable/link-name` | `ul &gt; a[href="https://twitter.com"]` | css | `report.json#/results/0/accesslint/failures/38` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r11` | `/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/nav[1]/ul[1]/a[1]` | xpath-absolute | `report.json#/results/0/alfa/failures/4` |
| axe | `link-name` | `.list-unstyled &gt; a[href$="twitter.com"]` | css | `report.json#/results/0/axe/failures/44` |
| Equal Access | `a_text_purpose` | `/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/nav[1]/ul[1]/a[1]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/70` |

#### ACT 23a2a8 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[2]/div[1]/img[1]` (resolved)
- Engines: ALFA, axe, Equal Access, Sa11y
- ACT rules: 23a2a8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r2` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[2]/div[1]/img[1]` | xpath-absolute | `report.json#/results/0/alfa/failures/24` |
| Sa11y | `MISSING_ALT` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[2]/div[1]/img[1]` | xpath-absolute | `report.json#/results/0/sa11y/failures/31` |
| axe | `image-alt` | `img[src$="8675309-arrow-left.png"]` | css | `report.json#/results/0/axe/failures/26` |
| Equal Access | `img_alt_valid` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[2]/div[1]/img[1]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/13` |

#### ACT 23a2a8 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[2]/div[2]/img[1]` (resolved)
- Engines: ALFA, axe, Equal Access, Sa11y
- ACT rules: 23a2a8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `img_alt_valid` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[2]/div[2]/img[1]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/14` |
| axe | `image-alt` | `img[src$="8675309-arrow-right.png"]` | css | `report.json#/results/0/axe/failures/27` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r2` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[2]/div[2]/img[1]` | xpath-absolute | `report.json#/results/0/alfa/failures/25` |
| Sa11y | `MISSING_ALT` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[2]/div[2]/img[1]` | xpath-absolute | `report.json#/results/0/sa11y/failures/32` |

#### ACT 23a2a8 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/p[2]/img[1]` (resolved)
- Engines: ALFA, axe, Equal Access, Sa11y
- ACT rules: 23a2a8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `img_alt_valid` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/p[2]/img[1]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/24` |
| axe | `image-alt` | `img[src$="8675309-block.jpg"]` | css | `report.json#/results/0/axe/failures/28` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r2` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/p[2]/img[1]` | xpath-absolute | `report.json#/results/0/alfa/failures/26` |
| Sa11y | `MISSING_ALT` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/p[2]/img[1]` | xpath-absolute | `report.json#/results/0/sa11y/failures/33` |

#### ACT b5c3f8 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Sa11y. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `html-has-lang` | `html` | css | `report.json#/results/0/axe/failures/23` |
| Equal Access | `html_lang_exists` | `/html[1]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r4` | `/html[1]` | xpath-absolute | `report.json#/results/0/alfa/failures/30` |
| AccessLint | `readable/html-has-lang` | `html` | css | `report.json#/results/0/accesslint/failures/43` |

#### ACT c487ae — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[1]/a[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Sa11y. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `navigable/link-name` | `#banner &gt; a[href="/"]` | css | `report.json#/results/0/accesslint/failures/34` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r11` | `/html[1]/body[1]/div[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/0/alfa/failures/0` |
| axe | `link-name` | `.logo-link` | css | `report.json#/results/0/axe/failures/40` |
| Equal Access | `a_text_purpose` | `/html[1]/body[1]/div[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/6` |

#### ACT e086e5 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[6]/input[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[6]/input[1]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/57` |
| AccessLint | `labels-and-names/form-label` | `#captcha &gt; input[name="captcha"]` | css | `report.json#/results/0/accesslint/failures/52` |
| axe | `label` | `input[name="captcha"]` | css | `report.json#/results/0/axe/failures/38` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[6]/input[1]` | xpath-absolute | `report.json#/results/0/alfa/failures/196` |

#### ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/a[1]` (resolved)
- Engines: AccessLint, axe, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: ALFA, Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/a[1]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/28` |
| AccessLint | `distinguishable/color-contrast` | `section &gt; a[href="cheatsheet.html"]` | css | `report.json#/results/0/accesslint/failures/23` |
| axe | `color-contrast` | `a[href$="cheatsheet.html"]` | css | `report.json#/results/0/axe/failures/13` |

#### ACT b4f0c3 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/head[1]/meta[2]` (resolved)
- Engines: AccessLint, ALFA, axe
- ACT rules: b4f0c3
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Sa11y. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r47` | `/html[1]/head[1]/meta[2]` | xpath-absolute | `report.json#/results/0/alfa/failures/31` |
| AccessLint | `distinguishable/meta-viewport` | `head &gt; meta[name="viewport"]` | css | `report.json#/results/0/accesslint/failures/9` |
| axe | `meta-viewport` | `meta[name="viewport"]` | css | `report.json#/results/0/axe/failures/47` |

#### ACT c487ae — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/a[1]` (resolved)
- Engines: ALFA, axe, Equal Access
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint, Sa11y. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `link-name` | `a[href="somepage.html?ref=Slide%201"]` | css | `report.json#/results/0/axe/failures/41` |
| Equal Access | `a_text_purpose` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/11` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r11` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/0/alfa/failures/1` |

#### ACT c487ae — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/a[1]` (resolved)
- Engines: ALFA, Equal Access, Sa11y
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: axe, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `a_text_purpose` | `/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/65` |
| Sa11y | `LINK_EMPTY` | `/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/0/sa11y/failures/23` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r11` | `/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/0/alfa/failures/2` |

#### ACT c487ae — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]` (resolved)
- Engines: ALFA, Equal Access, Sa11y
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: axe, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `a_text_purpose` | `/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/72` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r11` | `/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]` | xpath-absolute | `report.json#/results/0/alfa/failures/5` |
| Sa11y | `LINK_EMPTY` | `/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]` | xpath-absolute | `report.json#/results/0/sa11y/failures/26` |

#### ACT e086e5 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[2]/input[1]` (resolved)
- Engines: ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `label` | `input[name="name"]` | css | `report.json#/results/0/axe/failures/30` |
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[2]/input[1]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/41` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[2]/input[1]` | xpath-absolute | `report.json#/results/0/alfa/failures/188` |

#### ACT e086e5 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[3]/input[1]` (resolved)
- Engines: ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[3]/input[1]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/43` |
| axe | `label` | `input[name="email"]` | css | `report.json#/results/0/axe/failures/31` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[3]/input[1]` | xpath-absolute | `report.json#/results/0/alfa/failures/189` |

#### ACT e086e5 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[4]/input[1]` (resolved)
- Engines: ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[4]/input[1]` | xpath-absolute | `report.json#/results/0/alfa/failures/190` |
| axe | `label` | `input[name="country"]` | css | `report.json#/results/0/axe/failures/32` |
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[4]/input[1]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/45` |

#### ACT 23a2a8 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[1]/div[2]/a[1]/img[1]` (resolved)
- Engines: AccessLint, Sa11y
- ACT rules: 23a2a8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: axe, ALFA, Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/img-alt` | `a[href="somepage.html?ref=Slide%202"] &gt; img` | css | `report.json#/results/0/accesslint/failures/2` |
| Sa11y | `MISSING_ALT_LINK` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[1]/div[2]/a[1]/img[1]` | xpath-absolute | `report.json#/results/0/sa11y/failures/29` |

#### ACT 23a2a8 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[1]/div[3]/a[1]/img[1]` (resolved)
- Engines: AccessLint, Sa11y
- ACT rules: 23a2a8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: axe, ALFA, Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/img-alt` | `a[href="somepage.html?ref=Slide%203"] &gt; img` | css | `report.json#/results/0/accesslint/failures/3` |
| Sa11y | `MISSING_ALT_LINK` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[1]/div[3]/a[1]/img[1]` | xpath-absolute | `report.json#/results/0/sa11y/failures/30` |

#### ACT 5f99a7 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[4]` (resolved)
- Engines: axe, Equal Access
- ACT rules: 5f99a7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, AccessLint. Silence is not a pass.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `aria_attribute_allowed` | `/html[1]/body[1]/div[4]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/83` |
| axe | `aria-valid-attr` | `div[role="bottom"]` | css | `report.json#/results/0/axe/failures/1` |

#### ACT 674b10 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[4]` (resolved)
- Engines: axe, Equal Access
- ACT rules: 674b10
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, AccessLint. Silence is not a pass.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `aria_role_allowed` | `/html[1]/body[1]/div[4]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/84` |
| axe | `aria-roles` | `div[role="bottom"]` | css | `report.json#/results/0/axe/failures/0` |

#### ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: ALFA, Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `color-contrast` | `a[href$="before_u.html"]` | css | `report.json#/results/0/axe/failures/2` |
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/4` |

#### ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[2]/p[1]/a[1]` (resolved)
- Engines: AccessLint, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: axe. Silence is not a pass.
- No comparable rule: ALFA, Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[2]/p[1]/a[1]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/18` |
| AccessLint | `distinguishable/color-contrast` | `p &gt; a[href="https://www.merriam-webster.com/dictionary/fictional"]` | css | `report.json#/results/0/accesslint/failures/18` |

#### ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[2]/p[1]/a[2]` (resolved)
- Engines: AccessLint, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: axe. Silence is not a pass.
- No comparable rule: ALFA, Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[2]/p[1]/a[2]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/19` |
| AccessLint | `distinguishable/color-contrast` | `p &gt; a[href="https://en.wikipedia.org/wiki/University"]` | css | `report.json#/results/0/accesslint/failures/19` |

#### ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[2]/p[1]/a[3]` (resolved)
- Engines: AccessLint, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: axe. Silence is not a pass.
- No comparable rule: ALFA, Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `distinguishable/color-contrast` | `p &gt; a[href="https://www.merriam-webster.com/dictionary/problems"]` | css | `report.json#/results/0/accesslint/failures/20` |
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[2]/p[1]/a[3]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/20` |

#### ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/p[2]/a[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: ALFA, Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/p[2]/a[1]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/26` |
| axe | `color-contrast` | `a[href$="issues.html"]` | css | `report.json#/results/0/axe/failures/11` |

#### ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[4]/div[1]/div[2]` (resolved)
- Engines: axe, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: ALFA, Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[1]/div[4]/div[1]/div[2]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/75` |
| axe | `color-contrast` | `.sub-footer` | css | `report.json#/results/0/axe/failures/18` |

#### ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[4]/div[1]/div[2]/a[2]` (resolved)
- Engines: axe, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: ALFA, Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[1]/div[4]/div[1]/div[2]/a[2]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/80` |
| axe | `color-contrast` | `.sub-footer &gt; a[rel="license"]` | css | `report.json#/results/0/axe/failures/20` |

#### ACT e086e5 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[5]/div[2]/div[1]/input[1]` (resolved)
- Engines: ALFA, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: axe, AccessLint. Silence is not a pass.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[5]/div[2]/div[1]/input[1]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/47` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[5]/div[2]/div[1]/input[1]` | xpath-absolute | `report.json#/results/0/alfa/failures/191` |

#### ACT e086e5 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[5]/div[2]/div[2]/input[1]` (resolved)
- Engines: ALFA, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: axe, AccessLint. Silence is not a pass.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[5]/div[2]/div[2]/input[1]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/49` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[5]/div[2]/div[2]/input[1]` | xpath-absolute | `report.json#/results/0/alfa/failures/192` |

#### ACT e086e5 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[5]/div[2]/div[3]/input[1]` (resolved)
- Engines: ALFA, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: axe, AccessLint. Silence is not a pass.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[5]/div[2]/div[3]/input[1]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/51` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[5]/div[2]/div[3]/input[1]` | xpath-absolute | `report.json#/results/0/alfa/failures/193` |

#### ACT e086e5 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[5]/div[2]/div[4]/input[1]` (resolved)
- Engines: ALFA, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: axe, AccessLint. Silence is not a pass.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[5]/div[2]/div[4]/input[1]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/53` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[5]/div[2]/div[4]/input[1]` | xpath-absolute | `report.json#/results/0/alfa/failures/194` |

#### ACT e086e5 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[5]/div[2]/div[5]/input[1]` (resolved)
- Engines: ALFA, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: axe, AccessLint. Silence is not a pass.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[5]/div[2]/div[5]/input[1]` | xpath-absolute | `report.json#/results/0/alfa/failures/195` |
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[5]/div[2]/div[5]/input[1]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/55` |

### Single-engine findings

One engine reported each of these on a target no other engine reported at the same time. Silence is not a pass; these are review candidates, not confirmed misses.

- ACT 5effbb — https://projects.accesscomputing.uw.edu/au/
  - Target: `dom:v1:59881dfdb9fe334032e6b10031b7e554c1bd05a8bca9e9dd17d8cf6b91f4a17c:/html[1]/body[1]/header[1]/nav[1]/ul[1]/li[4]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[4]/div[1]/div[2]/p[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT 5effbb — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[4]/div[1]/div[2]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT 97a4e1 — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[2]/div[1]/button[1]`
  - Only engine: Equal Access (input_label_exists)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint, Sa11y — a candidate for review.
- ACT 5effbb — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/p[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/p[2]/a[2]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://projects.accesscomputing.uw.edu/au/
  - Target: `dom:v1:59881dfdb9fe334032e6b10031b7e554c1bd05a8bca9e9dd17d8cf6b91f4a17c:/html[1]/body[1]/main[1]/ol[2]/li[3]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/after_u.html
  - Target: `dom:v1:3885f12b61ea36e224cb9cc13062003af338e58461570d8fcfa32ff539b737c0:/html[1]/body[1]/div[1]/div[2]/div[1]/main[1]/div[1]/ul[1]/li[3]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[1]/h5[1]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[1]/h5[2]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/p[2]/a[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[4]/div[1]/div[2]/p[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/after_u.html
  - Target: `dom:v1:3885f12b61ea36e224cb9cc13062003af338e58461570d8fcfa32ff539b737c0:/html[1]/body[1]/div[1]/div[2]/div[1]/main[1]/div[1]/ul[1]/li[2]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA, Sa11y.

### Native rules without an ACT mapping

These rules cannot be compared across engines yet. An engine that stays silent on an unmapped rule is not evidence that it passed.

| Engine | Native rule | Observations |
|---|---|---:|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r57` | 96 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r111` | 47 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r66` | 35 |
| axe | `region` | 28 |
| Sa11y | `CONTRAST_ERROR` | 25 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r69` | 23 |
| Sa11y | `QA_IN_PAGE_LINK` | 21 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r73` | 14 |
| Equal Access | `aria_content_in_landmark` | 12 |
| Equal Access | `style_focus_visible` | 10 |
| Sa11y | `LABELS_MISSING_LABEL` | 9 |
| Equal Access | `element_tabbable_unobscured` | 7 |
| Equal Access | `text_block_heading` | 6 |
| Equal Access | `element_tabbable_visible` | 5 |
| Equal Access | `input_checkboxes_grouped` | 5 |
| … | 28 more engine/rule pairs | |

### Target disagreements

- act:afw4f7 on https://openassessittoolkit.github.io/accessible_u/before_u.html: 17 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:e086e5 on https://openassessittoolkit.github.io/accessible_u/before_u.html: 9 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:c487ae on https://openassessittoolkit.github.io/accessible_u/before_u.html: 6 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://projects.accesscomputing.uw.edu/au/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:23a2a8 on https://openassessittoolkit.github.io/accessible_u/before_u.html: 8 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://openassessittoolkit.github.io/accessible_u/before_u.html: 3 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://openassessittoolkit.github.io/accessible_u/after_u.html: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.

### Related but distinct

- https://openassessittoolkit.github.io/accessible_u/before_u.html — act:5f99a7 + act:674b10 (Distinct failure mechanisms on one target. Shown as related, never merged.)

## 🧪 ACT rule coverage

Grouped by W3C ACT rule, so engines can be compared on the same test. An engine that reports nothing is silent, not passing; single-engine findings are candidates for either a false positive or a missed detection and need review. Findings include observations whose target could not be resolved; the target count includes only resolved targets.

### [afw4f7 — Text has minimum contrast](https://www.w3.org/WAI/standards-guidelines/act/rules/afw4f7/)

- W3C ACT rule: [afw4f7](https://www.w3.org/WAI/standards-guidelines/act/rules/afw4f7/) (proposed)
- WCAG: 1.4.3
- Engines mapped: axe, equalAccess, accesslint
- Engines reporting: axe, equalAccess, accesslint
- Findings: 61 across 19 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `color-contrast` (verified) | 21 |
| equalAccess | `text_contrast_sufficient` (verified) | 19 |
| accesslint | `distinguishable/color-contrast` (verified) | 21 |

### [e086e5 — Form field has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/e086e5/)

- W3C ACT rule: [e086e5](https://www.w3.org/WAI/standards-guidelines/act/rules/e086e5/)
- WCAG: 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: axe, alfa, equalAccess, accesslint
- Findings: 37 across 10 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-input-field-name` (verified), `label` (verified), `select-name` (verified) | 9 |
| alfa | `sia-r8` (verified) | 9 |
| equalAccess | `input_label_exists` (verified) | 10 |
| accesslint | `labels-and-names/form-label` (verified) | 9 |

### [23a2a8 — Image has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/23a2a8/)

- W3C ACT rule: [23a2a8](https://www.w3.org/WAI/standards-guidelines/act/rules/23a2a8/) (proposed)
- WCAG: 1.1.1
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, alfa, equalAccess, accesslint, sa11y
- Findings: 34 across 8 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `image-alt` (verified), `role-img-alt` (verified) | 6 |
| alfa | `sia-r2` (verified) | 6 |
| equalAccess | `img_alt_valid` (verified) | 6 |
| accesslint | `text-alternatives/img-alt` (verified) | 8 |
| sa11y | `ALT_UNPRONOUNCEABLE` (verified), `LINK_ALT_UNPRONOUNCEABLE` (verified), `MISSING_ALT` (verified), `MISSING_ALT_LINK` (verified), `MISSING_ALT_LINK_HAS_TEXT` (verified) | 8 |

### [c487ae — Link has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/c487ae/)

- W3C ACT rule: [c487ae](https://www.w3.org/WAI/standards-guidelines/act/rules/c487ae/) (proposed)
- WCAG: 1.1.1, 2.4.4, 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, alfa, equalAccess, accesslint, sa11y
- Findings: 28 across 6 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `area-alt` (verified), `link-name` (verified) | 6 |
| alfa | `sia-r11` (verified) | 6 |
| equalAccess | `a_text_purpose` (verified) | 6 |
| accesslint | `navigable/link-name` (verified) | 6 |
| sa11y | `LINK_EMPTY` (verified), `LINK_EMPTY_LABELLEDBY` (verified), `LINK_EMPTY_NO_LABEL` (verified), `LINK_IMAGE_NO_ALT_TEXT` (verified), `LINK_UNPRONOUNCEABLE` (verified) | 4 |

### [09o5cg — Text has enhanced contrast](https://www.w3.org/WAI/standards-guidelines/act/rules/09o5cg/)

- W3C ACT rule: [09o5cg](https://www.w3.org/WAI/standards-guidelines/act/rules/09o5cg/) (proposed)
- WCAG: 1.4.6
- Engines mapped: axe, accesslint
- Engines reporting: axe
- Silent but executed: accesslint (not a pass)
- Findings: 21 across 5 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `color-contrast` (verified), `color-contrast-enhanced` (verified) | 21 |
| accesslint | `distinguishable/color-contrast-enhanced` (verified) | 0 |

### [97a4e1 — Button has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/97a4e1/)

- W3C ACT rule: [97a4e1](https://www.w3.org/WAI/standards-guidelines/act/rules/97a4e1/)
- WCAG: 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: equalAccess
- Silent but executed: axe, alfa, accesslint, sa11y (not a pass)
- Findings: 10 across 10 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-command-name` (verified), `button-name` (verified) | 0 |
| alfa | `sia-r12` (verified) | 0 |
| equalAccess | `input_label_exists` (verified) | 10 |
| accesslint | `labels-and-names/button-name` (verified) | 0 |
| sa11y | `BTN_EMPTY` (verified), `BTN_EMPTY_LABELLEDBY` (verified) | 0 |

### [5effbb — Link in context is descriptive](https://www.w3.org/WAI/standards-guidelines/act/rules/5effbb/)

- W3C ACT rule: [5effbb](https://www.w3.org/WAI/standards-guidelines/act/rules/5effbb/) (proposed)
- WCAG: 2.4.4
- Engines mapped: sa11y
- Engines reporting: sa11y
- Findings: 5 across 5 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| sa11y | `LINK_STOPWORD` (verified) | 5 |

### [674b10 — Role attribute has valid value](https://www.w3.org/WAI/standards-guidelines/act/rules/674b10/)

- W3C ACT rule: [674b10](https://www.w3.org/WAI/standards-guidelines/act/rules/674b10/)
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: axe, alfa, equalAccess, accesslint
- Findings: 5 across 1 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-roles` (verified) | 1 |
| alfa | `sia-r110` (verified), `sia-r21` (verified) | 2 |
| equalAccess | `aria_role_allowed` (verified) | 1 |
| accesslint | `aria/aria-roles` (verified) | 1 |

### [b5c3f8](https://www.w3.org/WAI/standards-guidelines/act/rules/b5c3f8/)

- W3C ACT rule: [b5c3f8](https://www.w3.org/WAI/standards-guidelines/act/rules/b5c3f8/)
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, alfa, equalAccess, accesslint, sa11y
- Findings: 5 across 1 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `html-has-lang` (verified) | 1 |
| alfa | `sia-r4` (verified) | 1 |
| equalAccess | `html_lang_exists` (verified) | 1 |
| accesslint | `readable/html-has-lang` (verified) | 1 |
| sa11y | `META_LANG` (verified) | 1 |

### [5f99a7](https://www.w3.org/WAI/standards-guidelines/act/rules/5f99a7/)

- W3C ACT rule: [5f99a7](https://www.w3.org/WAI/standards-guidelines/act/rules/5f99a7/)
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: axe, alfa, equalAccess, accesslint
- Findings: 4 across 1 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-valid-attr` (verified) | 1 |
| alfa | `sia-r20` (verified) | 1 |
| equalAccess | `aria_attribute_allowed` (verified) | 1 |
| accesslint | `aria/aria-valid-attr` (verified) | 1 |

### [b4f0c3 — Meta viewport allows for zoom](https://www.w3.org/WAI/standards-guidelines/act/rules/b4f0c3/)

- W3C ACT rule: [b4f0c3](https://www.w3.org/WAI/standards-guidelines/act/rules/b4f0c3/) (proposed)
- WCAG: 1.4.4, 1.4.10
- Engines mapped: axe, alfa, accesslint, sa11y
- Engines reporting: axe, alfa, accesslint, sa11y
- Findings: 4 across 1 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `meta-viewport` (verified) | 1 |
| alfa | `sia-r47` (verified) | 1 |
| accesslint | `distinguishable/meta-viewport` (verified) | 1 |
| sa11y | `META_MAX` (verified), `META_SCALABLE` (verified) | 1 |

### [bf051a](https://www.w3.org/WAI/standards-guidelines/act/rules/bf051a/)

- W3C ACT rule: [bf051a](https://www.w3.org/WAI/standards-guidelines/act/rules/bf051a/)
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: sa11y
- Silent but executed: axe, alfa, equalAccess, accesslint (not a pass)
- Findings: 1 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `html-lang-valid` (verified) | 0 |
| alfa | `sia-r5` (verified) | 0 |
| equalAccess | `html_lang_valid` (verified) | 0 |
| accesslint | `readable/html-lang-valid` (verified) | 0 |
| sa11y | `META_LANG` (verified), `META_LANG_VALID` (verified) | 1 |

## 🕓 Changes since the previous comparable run

- Comparability: comparable-with-unknown-conditions
- Condition uncertainty: one execution has no recorded scan context
- Condition uncertainty: engine versions are not recorded in both executions

- Previous correlated issues: 35
- Current correlated issues: 35
- Persisting: 35
- Changed evidence (same page element, document changed): 0
- Newly observed: 0
- Not observed in this run: 0 (this is not the same as fixed)
