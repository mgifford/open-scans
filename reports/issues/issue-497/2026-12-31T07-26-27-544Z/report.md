# Scan Report: Complete audit - Atomic Accessibility Inaccessible

- Issue: https://github.com/mgifford/open-scans/issues/497
- Submitted by: scheduled-scan
- Scanned at: 2026-12-31T07:26:21.796Z
- Engines requested: all supported engines
- Engines executed: axe, ALFA, Equal Access, AccessLint, Sa11y
- Observed engine versions: axe 4.14.1, ALFA 0.84.5, Equal Access 4.0.36, AccessLint 0.21.0, Sa11y 5.2.2
## What these findings are

Automated findings are potential accessibility issues, not a complete assessment of WCAG conformance.
More reported findings do not necessarily indicate better testing. Some findings require human review,
and some may be advisories or incorrect results.

- Engine observations: 39
- Unique reported occurrences: 39
- Unique remediation opportunities: 14
- Reported potential failures: 39
- Advisories: 0
- Findings needing review: 0
- Unresolved observations: 38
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

- Scan duration: 0.3 minutes
- Total URLs submitted: 1
- Accepted public URLs: 1
- Rejected URLs: 0
- 🎨 **Accessibility personalization (CSS media queries):**
  - 🌙 Dark mode: None of the scanned URLs support `prefers-color-scheme: dark`
  - ⚡ Reduced motion: None of the scanned URLs support `prefers-reduced-motion: reduce`
  - 🔍 High contrast: None of the scanned URLs support `prefers-contrast: more`
  - 🖥️ Forced colors: None of the scanned URLs support `forced-colors: active`
  - 🪟 Reduced transparency: None of the scanned URLs support `prefers-reduced-transparency: reduce`
- ALFA outcomes: 288 passed, 16 failed, 65 cantTell, 56 inapplicable
- axe outcomes: 295 passed, 1 failed, 26 cantTell, 53 inapplicable
- Equal Access outcomes: 678 passed, 11 failed (11 unique, 0 duplicate), 32 cantTell, 0 inapplicable
- Equal Access items to review (not failures): 29 across 9 rule(s): text_block_heading (15), application_content_accessible (4), img_alt_misuse (4), element_tabbable_unobscured (1), form_submit_button_exists (1), …
- AccessLint outcomes: 88 passed, 6 failed (6 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- Sa11y outcomes: 1 passed, 5 failed (5 unique, 0 duplicate), 6 warnings, 0 cantTell, 0 inapplicable
- Native warnings (not counted as WCAG failures): CONTRAST_WARNING (3), HEADING_MISSING_ONE (1), LINK_CLICK_HERE (1), SUS_ALT (1)
- Reflow risk outcomes (WCAG 1.4.10, indicator only — not a conformance verdict): 1 failed, 0 potential, 0 passed, 0 cantTell, 0 not executed
- Semantica11y outcomes (semantic HTML/ARIA suggestions, kept separate from WCAG violation counts): 0 errors, 10 warnings, 1 suggestions, 0 not executed
- Repeated observations within one engine: 0 (never merged across engines)
- Raw engine observations retained: 39
- Observations with unresolved or ambiguous targets: 0
- Correlated issues (2+ engines, same resolved target): 0 (0 ACT-verified, 0 inferred)
- Single-engine findings: 1; target disagreements: 0
- Related but distinct: 0; not comparable: 0

## 🔄 Changes Since Last Scan

- 🆕 **1 new unique issue(s)** detected for the first time in this scan
- ✅ **1 previously-tracked issue(s)** not detected in this scan (not necessarily resolved — see below)

### 🆕 New Issues

- **A11Y-7de8dfee** `rule:reflow-risk|light` (reflowRisk) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/

### ✅ Not Observed in This Scan

_Absence from this scan is not proof of resolution — the page may not have loaded, the rule may not have run, or the element may have moved. Retest and verify before closing the tracked issue._

- **A11Y-abab5c3e** `aria-expanded` (semantica11y) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-24

## 🎯 Pages with Most Errors

Focus your efforts on these pages to make the biggest impact. Scanner columns show raw failures; the Total column remains unique across the active scanners.

| Page | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Total Unique | Page Title |
|---|---:|---:|---:|---:|---:|---|
| [View Page](https://www.atomica11y.com/demos/basic-inaccessible-webpage/) | 1 | 16 | 11 | 6 | **34** | Inaccessible web page demo                  - [Updated 2027] Atomic Accessibility |

## 🧭 Reflow Risk (WCAG 1.4.10)

Page-level indicator: resizes to 320 CSS pixels wide and checks for horizontal overflow. This is a risk indicator, not a conformance verdict — see [Behavioral Accessibility Automation](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md) for what it can and cannot detect.

| Page | Result | Details | Page Title |
|---|---|---|---|
| [View Page](https://www.atomica11y.com/demos/basic-inaccessible-webpage/) | failed | Horizontal overflow detected: 24px of content overflowed the viewport at 320px width | Inaccessible web page demo                  - [Updated 2027] Atomic Accessibility |

## 🏷️ Semantic HTML & ARIA (Semantica11y)

Checks for non-semantic HTML and ARIA usage with suggestions for semantic improvements. These are suggestions, not WCAG conformance failures — see [semantica11y](https://npm.im/semantica11y) for the rule set.

| Page | Errors | Warnings | Suggestions | Corroborated | Page Title |
|---|---|---|---|---|---|
| [View Page](https://www.atomica11y.com/demos/basic-inaccessible-webpage/) | 0 | 10 | 1 | - | Inaccessible web page demo                  - [Updated 2027] Atomic Accessibility |

## 🔧 Most Common Issues (ALFA)

These ALFA accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| [SIA-R111](https://alfa.siteimprove.com/rules/sia-r111): Interactive elements have a sufficient target size | **1** of 1 | [View Rule](https://alfa.siteimprove.com/rules/sia-r111) |
| [SIA-R57](https://alfa.siteimprove.com/rules/sia-r57): Visible text content on the page is contained within a landmark region | **1** of 1 | [View Rule](https://alfa.siteimprove.com/rules/sia-r57) |
| [SIA-R59](https://alfa.siteimprove.com/rules/sia-r59): Document has at least one heading to identify its main content | **1** of 1 | [View Rule](https://alfa.siteimprove.com/rules/sia-r59) |
| [SIA-R66](https://alfa.siteimprove.com/rules/sia-r66): Text has enhanced contrast with its background | **1** of 1 | [View Rule](https://alfa.siteimprove.com/rules/sia-r66) |
| [SIA-R73](https://alfa.siteimprove.com/rules/sia-r73): Paragraphs of text have a line height that is not too small | **1** of 1 | [View Rule](https://alfa.siteimprove.com/rules/sia-r73) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue.


## 🔧 Most Common Issues (axe)

These axe accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| page-has-heading-one | **1** of 1 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/page-has-heading-one) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue. Consider fixing the most common issues first for maximum impact.

> 🤖 **Future Enhancement**: This report will soon include AI-powered fix suggestions for authenticated GitHub users (opt-in only, no auto-run AI).

## 🔍 Cross-Page Patterns: Common HTML Issues

These HTML patterns cause the same accessibility errors across multiple pages. **Fix the pattern once in your codebase to fix it everywhere!**

✅ No recurring HTML patterns found across multiple pages. Each issue appears to be page-specific.

## 🧭 Pattern and Container Inventory

**51 unique patterns** across 1 page(s) and 51 occurrence(s). Container categories are selector-derived candidates, not component ownership.

Locator coverage: 39 pattern(s) with selectors, 0 mixed, 11 HTML-only, 1 with no locator.

| Category | Unique patterns | Occurrences | Pages |
|---|---:|---:|---:|
| Document/page-level | 5 | 5 | 1 |
| Images | 5 | 5 | 1 |
| Links | 3 | 3 | 1 |
| Main content | 20 | 20 | 1 |
| Navigation | 7 | 7 | 1 |
| Unassigned | 11 | 11 | 1 |

### Patterns by container

| Container | Rule | Engine | Occurrences | Pages | Pattern ID |
|---|---|---|---:|---:|---|
| Document/page-level (document) | page-has-heading-one | axe-core | 1 | 1 | A11Y-PAT-01B82E5F6AA5 |
| Images (image) | text-alternatives/image-alt-words | AccessLint | 1 | 1 | A11Y-PAT-0840E0C2F0F2 |
| Main content (main) | aria_application_labelled | IBM Equal Access | 1 | 1 | A11Y-PAT-08B6FDCB5C25 |
| Main content (main) | ALT_FILE_EXT | Sa11y | 1 | 1 | A11Y-PAT-0D32BF5F080C |
| Unassigned | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-0F318C058C4F |
| Main content (main) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 1 | 1 | A11Y-PAT-1172F5BDDB81 |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 1 | 1 | A11Y-PAT-165B50FE3FEE |
| Unassigned | aria-structure | Semantica11y | 1 | 1 | A11Y-PAT-280CD995C86A |
| Images (image) | text-alternatives/image-alt-words | AccessLint | 1 | 1 | A11Y-PAT-2825A6943019 |
| Main content (main) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 1 | 1 | A11Y-PAT-33FEEF6A764E |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 1 | 1 | A11Y-PAT-37F9AE203D62 |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 1 | 1 | A11Y-PAT-3B87C82206ED |
| Document/page-level (document) | missing-key-landmark | Semantica11y | 1 | 1 | A11Y-PAT-40B770E01326 |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 1 | 1 | A11Y-PAT-443F860A24FC |
| Links (link) | native-label | Semantica11y | 1 | 1 | A11Y-PAT-45D4CB54ACBC |
| Unassigned | aria-structure | Semantica11y | 1 | 1 | A11Y-PAT-4DE1414B57AA |
| Document/page-level (document) | navigable/page-has-heading-one | AccessLint | 1 | 1 | A11Y-PAT-590E85FAE182 |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 1 | 1 | A11Y-PAT-5A9733376968 |
| Images (image) | text-alternatives/image-alt-words | AccessLint | 1 | 1 | A11Y-PAT-62CDDACAE14A |
| Main content (main) | https://alfa.siteimprove.com/rules/sia-r73 | Siteimprove ALFA | 1 | 1 | A11Y-PAT-632F4F29F3CB |

_Showing the first 20 of 51 patterns; see `patterns.csv` for all rows._


## Editorial, semantic and usability advisories

Native engine warnings that need human judgment. They are not WCAG failures or remediation opportunities.

| Rule | Engine | Instances |
| --- | --- | ---: |
| CONTRAST_WARNING | Sa11y | 3 |
| HEADING_MISSING_ONE | Sa11y | 1 |
| LINK_CLICK_HERE | Sa11y | 1 |
## 📊 Detailed Results

Complete scan results for all tested pages:

| Submitted URL | Final URL | Status | HTTP | Redirected | Time (ms) | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Duplicates | Notes |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| https://www.atomica11y.com/demos/basic-inaccessible-webpage/ | https://www.atomica11y.com/demos/basic-inaccessible-webpage/ | OK | 200 | no | 18614 | 1 | 16 | 11 | 6 | 0 | Inaccessible web page demo                  - [Updated 2027] Atomic Accessibility |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R59 (Document has at least one heading to identify its main content), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: page-has-heading-one |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_application_labelled, aria_content_in_landmark, aria_role_redundant, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: navigable/page-has-heading-one, text-alternatives/image-alt-words |

## Detailed Failure Information (ALFA)

### https://www.atomica11y.com/demos/basic-inaccessible-webpage/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-17
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[2]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-17
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[2]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-17
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[2]/nav[1]/ul[1]/li[3]/a[1]`

**Failure 4:**
- First identified: 2026-12-17
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[2]/nav[1]/ul[1]/li[4]/a[1]`

**Failure 5:**
- First identified: 2026-12-17
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[2]/nav[1]/ul[1]/li[5]/a[1]`

*... and 2 more failures for this rule*

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-17
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/a[2]/text()[1]`

#### Rule: [SIA-R59: Document has at least one heading to identify its main content](https://alfa.siteimprove.com/rules/sia-r59)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-17
- Message: The document does not have a heading element
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-17
- Message: The highest possible contrast of the text is 4.61:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[2]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-17
- Message: The highest possible contrast of the text is 4.61:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[4]/div[2]/div[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-17
- Message: The highest possible contrast of the text is 4.61:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[4]/div[3]/div[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-17
- Message: The highest possible contrast of the text is 4.61:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[4]/div[4]/div[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-17
- Message: The highest possible contrast of the text is 4.61:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[4]/div[5]/div[1]/text()[1]`

*... and 1 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-17
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/p[1]`

## Detailed Failure Information (axe)

### https://www.atomica11y.com/demos/basic-inaccessible-webpage/

#### Rule: [page-has-heading-one](https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-17
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Page should contain a level-one heading
- HTML: `<html lang="en">`
- XPath: `html`


## Accessibility assessment coverage

**Automated accessibility findings are evidence, not proof of conformance.** Automated rules evaluate specific conditions and do not establish that a WCAG success criterion is met.

- Catalogue: `wcag-spine-2.2-2026-11-26`
- Conformance target: WCAG 2.2, Level AA
- Criteria with a mapped automated rule: 48 of 86
- Criteria where a rule produced a result: 19 of 86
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

- Raw engine observations: 39
- Correlated issues (2+ engines, same resolved target): 0
- Verified cross-engine equivalents: 0
- Equivalent but version-mismatched mappings: 0
- Inferred equivalents (no ACT mapping): 0
- Single-engine findings: 1
- Related but distinct findings: 0
- Target disagreements: 0
- Not comparable (different test conditions): 0
- Insufficient evidence (unresolved target or unmapped rule): 38

### Observations per page and engine

| Page | accesslint | alfa | axe | equalAccess | sa11y |
|:---|---:---:|---:|---:|---:|---:|
| https://www.atomica11y.com/demos/basic-inaccessible-webpage/ | 6 | 16 | 1 | 11 | 5 |

### Correlated findings

No two engines reported the same failure mechanism on the same resolved target in this scan.

### Single-engine findings

One engine reported each of these on a target no other engine reported at the same time. Silence is not a pass; these are review candidates, not confirmed misses.

- ACT 5effbb — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
  - Target: `dom:v1:6613e97459a5243f32bcbb925921863e6a4f2c4b3378cf163f091f44299215eb:/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.

### Native rules without an ACT mapping

These rules cannot be compared across engines yet. An engine that stays silent on an unmapped rule is not evidence that it passed.

| Engine | Native rule | Observations |
|---|---|---:|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r111` | 7 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r66` | 6 |
| AccessLint | `text-alternatives/image-alt-words` | 5 |
| Equal Access | `aria_application_labelled` | 4 |
| Equal Access | `aria_role_redundant` | 4 |
| Sa11y | `ALT_FILE_EXT` | 4 |
| Equal Access | `element_attribute_deprecated` | 2 |
| AccessLint | `navigable/page-has-heading-one` | 1 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r57` | 1 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r59` | 1 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r73` | 1 |
| axe | `page-has-heading-one` | 1 |
| Equal Access | `aria_content_in_landmark` | 1 |

### Target disagreements

No engine reported the same failure mechanism on different targets.

### Related but distinct

No target had two different failure mechanisms reported.

## 🧪 ACT rule coverage

Grouped by W3C ACT rule, so engines can be compared on the same test. An engine that reports nothing is silent, not passing; single-engine findings are candidates for either a false positive or a missed detection and need review. Findings include observations whose target could not be resolved; the target count includes only resolved targets.

### [5effbb — Link in context is descriptive](https://www.w3.org/WAI/standards-guidelines/act/rules/5effbb/)

- W3C ACT rule: [5effbb](https://www.w3.org/WAI/standards-guidelines/act/rules/5effbb/) (proposed)
- WCAG: 2.4.4
- Engines mapped: sa11y
- Engines reporting: sa11y
- Findings: 1 across 1 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| sa11y | `LINK_STOPWORD` (verified) | 1 |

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
