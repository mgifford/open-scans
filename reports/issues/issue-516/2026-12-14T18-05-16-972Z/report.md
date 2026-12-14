# Scan Report: AMDL

- Issue: https://github.com/mgifford/open-scans/issues/516
- Submitted by: francisneedham
- Scanned at: 2026-12-14T18:04:50.537Z
- Engines requested: axe, AccessLint
- Engines executed: axe, AccessLint
- Observed engine versions: axe 4.14.0, AccessLint 0.17.0
## What these findings are

Automated findings are potential accessibility issues, not a complete assessment of WCAG conformance.
More reported findings do not necessarily indicate better testing. Some findings require human review,
and some may be advisories or incorrect results.

- Engine observations: 25
- Unique reported occurrences: 25
- Unique remediation opportunities: 14
- Reported potential failures: 25
- Advisories: 0
- Findings needing review: 0
- Unresolved observations: 23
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

- Scan duration: 0.6 minutes
- Total URLs submitted: 1
- Accepted public URLs: 1
- Rejected URLs: 0
- 🎨 **Accessibility personalization (CSS media queries):**
  - 🌙 Dark mode: None of the scanned URLs support `prefers-color-scheme: dark`
  - ⚡ **Reduced motion:** 1 of 1 URLs (100%) support `prefers-reduced-motion: reduce`
  - 🔍 High contrast: None of the scanned URLs support `prefers-contrast: more`
  - 🖥️ Forced colors: None of the scanned URLs support `forced-colors: active`
  - 🪟 Reduced transparency: None of the scanned URLs support `prefers-reduced-transparency: reduce`
- ALFA outcomes: 0 passed, 0 failed, 0 cantTell, 0 inapplicable
- axe outcomes: 608 passed, 8 failed, 1 cantTell, 43 inapplicable
- Equal Access outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- AccessLint outcomes: 77 passed, 17 failed (17 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- Sa11y outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 warnings, 0 cantTell, 0 inapplicable
- Reflow risk outcomes (WCAG 1.4.10, indicator only — not a conformance verdict): 0 failed, 0 potential, 1 passed, 0 cantTell, 0 not executed
- Semantica11y outcomes (semantic HTML/ARIA suggestions, kept separate from WCAG violation counts): 1 errors, 18 warnings, 0 suggestions, 0 not executed
- Repeated observations within one engine: 0 (never merged across engines)
- Raw engine observations retained: 25
- Observations with unresolved or ambiguous targets: 1
- Correlated issues (2+ engines, same resolved target): 0 (0 ACT-verified, 0 inferred)
- Single-engine findings: 2; target disagreements: 0
- Related but distinct: 0; not comparable: 0

## 🔄 Changes Since Last Scan

- 🆕 **41 new unique issue(s)** detected for the first time in this scan

### 🆕 New Issues

- **A11Y-f5a6509d** `wcag:wcag131|light` (axe) — https://amdlcircle.com/
- **A11Y-66d4581a** `wcag:wcag412|light` (axe) — https://amdlcircle.com/
- **A11Y-446e0263** `rule:heading-order|light` (axe) — https://amdlcircle.com/
- **A11Y-1a6f8eee** `rule:landmark-unique|light` (axe) — https://amdlcircle.com/
- **A11Y-d0f59a61** `wcag:wcag244+wcag412|light` (axe) — https://amdlcircle.com/
- **A11Y-f43ddb1c** `wcag:wcag244+wcag412|light` (axe) — https://amdlcircle.com/
- **A11Y-7cf82c3e** `wcag:wcag244+wcag412|light` (axe) — https://amdlcircle.com/
- **A11Y-508cb3ea** `rule:page-has-heading-one|light` (axe) — https://amdlcircle.com/
- **A11Y-aa4887f7** `rule:keyboard-accessible/nested-interactive|light` (accesslint) — https://amdlcircle.com/
- **A11Y-0a8b977c** `rule:navigable/page-has-heading-one|light` (accesslint) — https://amdlcircle.com/
- **A11Y-93655b6f** `rule:navigable/heading-order|light` (accesslint) — https://amdlcircle.com/
- **A11Y-302f7b6a** `rule:navigable/heading-order|light` (accesslint) — https://amdlcircle.com/
- **A11Y-229028b0** `rule:navigable/empty-heading|light` (accesslint) — https://amdlcircle.com/
- **A11Y-85b10838** `rule:navigable/empty-heading|light` (accesslint) — https://amdlcircle.com/
- **A11Y-814331e8** `rule:navigable/empty-heading|light` (accesslint) — https://amdlcircle.com/
- **A11Y-0e7ebec4** `rule:navigable/empty-heading|light` (accesslint) — https://amdlcircle.com/
- **A11Y-27b09397** `rule:navigable/empty-heading|light` (accesslint) — https://amdlcircle.com/
- **A11Y-89e447dc** `rule:navigable/link-name|light` (accesslint) — https://amdlcircle.com/
- **A11Y-26d7fb09** `rule:navigable/link-name|light` (accesslint) — https://amdlcircle.com/
- **A11Y-536ef6b9** `rule:navigable/link-name|light` (accesslint) — https://amdlcircle.com/
- **A11Y-f0a7659d** `rule:landmarks/landmark-unique|light` (accesslint) — https://amdlcircle.com/
- **A11Y-f77cdc59** `rule:landmarks/landmark-unique|light` (accesslint) — https://amdlcircle.com/
- **A11Y-3fc98a2b** `rule:landmarks/region|light` (accesslint) — https://amdlcircle.com/
- **A11Y-b93df70e** `rule:labels-and-names/button-name|light` (accesslint) — https://amdlcircle.com/
- **A11Y-ab78bf8f** `rule:aria-landmarks|light` (semantica11y) — https://amdlcircle.com/
- **A11Y-aa4bdd39** `rule:heading-hierarchy|light` (semantica11y) — https://amdlcircle.com/
- **A11Y-158c282d** `rule:heading-hierarchy|light` (semantica11y) — https://amdlcircle.com/
- **A11Y-010e27f6** `rule:heading-hierarchy|light` (semantica11y) — https://amdlcircle.com/
- **A11Y-976683b0** `rule:aria-actions|light` (semantica11y) — https://amdlcircle.com/
- **A11Y-53110abe** `rule:aria-actions|light` (semantica11y) — https://amdlcircle.com/
- **A11Y-8ef42835** `rule:aria-actions|light` (semantica11y) — https://amdlcircle.com/
- **A11Y-598fde90** `rule:aria-actions|light` (semantica11y) — https://amdlcircle.com/
- **A11Y-fe4791ea** `rule:aria-actions|light` (semantica11y) — https://amdlcircle.com/
- **A11Y-367a410c** `rule:aria-actions|light` (semantica11y) — https://amdlcircle.com/
- **A11Y-46536bc3** `rule:aria-actions|light` (semantica11y) — https://amdlcircle.com/
- **A11Y-d114ec1a** `rule:aria-actions|light` (semantica11y) — https://amdlcircle.com/
- **A11Y-9e681947** `rule:aria-actions|light` (semantica11y) — https://amdlcircle.com/
- **A11Y-09ba8d0a** `rule:aria-actions|light` (semantica11y) — https://amdlcircle.com/
- **A11Y-0358f2cb** `rule:aria-actions|light` (semantica11y) — https://amdlcircle.com/
- **A11Y-abc525a9** `rule:aria-expanded|light` (semantica11y) — https://amdlcircle.com/
- **A11Y-00e24bc4** `rule:native-label|light` (semantica11y) — https://amdlcircle.com/

## 🎯 Pages with Most Errors

Focus your efforts on these pages to make the biggest impact. Scanner columns show raw failures; the Total column remains unique across the active scanners.

| Page | axe Errors | AccessLint Errors | Total Unique | Page Title |
|---|---:|---:|---:|---|
| [View Page](https://amdlcircle.com/) | 8 | 17 | **25** | Just a moment... |

## 🧭 Reflow Risk (WCAG 1.4.10)

Page-level indicator: resizes to 320 CSS pixels wide and checks for horizontal overflow. This is a risk indicator, not a conformance verdict — see [Behavioral Accessibility Automation](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md) for what it can and cannot detect.

✅ No horizontal overflow detected at 320px width on any scanned page!

## 🏷️ Semantic HTML & ARIA (Semantica11y)

Checks for non-semantic HTML and ARIA usage with suggestions for semantic improvements. These are suggestions, not WCAG conformance failures — see [semantica11y](https://npm.im/semantica11y) for the rule set.

| Page | Errors | Warnings | Suggestions | Corroborated | Page Title |
|---|---|---|---|---|---|
| [View Page](https://amdlcircle.com/) | 1 | 18 | 0 | - | Just a moment... |

## 🔧 Most Common Issues (ALFA)

These ALFA accessibility issues appear most frequently across your pages:

✅ No ALFA failed rules detected!

## 🔧 Most Common Issues (axe)

These axe accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| aria-required-parent | **1** of 1 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/aria-required-parent) |
| button-name | **1** of 1 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/button-name) |
| heading-order | **1** of 1 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/heading-order) |
| landmark-unique | **1** of 1 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/landmark-unique) |
| link-name | **1** of 1 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/link-name) |
| page-has-heading-one | **1** of 1 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/page-has-heading-one) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue. Consider fixing the most common issues first for maximum impact.

> 🤖 **Future Enhancement**: This report will soon include AI-powered fix suggestions for authenticated GitHub users (opt-in only, no auto-run AI).

## 🔍 Cross-Page Patterns: Common HTML Issues

These HTML patterns cause the same accessibility errors across multiple pages. **Fix the pattern once in your codebase to fix it everywhere!**

✅ No recurring HTML patterns found across multiple pages. Each issue appears to be page-specific.

## 🧭 Pattern and Container Inventory

**41 unique patterns** across 1 page(s) and 44 occurrence(s). Container categories are selector-derived candidates, not component ownership.

Locator coverage: 24 pattern(s) with selectors, 0 mixed, 17 HTML-only, 0 with no locator.

| Category | Unique patterns | Occurrences | Pages |
|---|---:|---:|---:|
| Buttons | 15 | 17 | 1 |
| Document/page-level | 2 | 2 | 1 |
| Headings | 8 | 8 | 1 |
| Links | 6 | 6 | 1 |
| Lists | 2 | 3 | 1 |
| Navigation | 3 | 3 | 1 |
| Unassigned | 5 | 5 | 1 |

### Patterns by container

| Container | Rule | Engine | Occurrences | Pages | Pattern ID |
|---|---|---|---:|---:|---|
| Buttons (button) | aria-actions | Semantica11y | 2 | 1 | A11Y-PAT-6D4D0D70DDF8 |
| Lists (list) | keyboard-accessible/nested-interactive | AccessLint | 2 | 1 | A11Y-PAT-7F7037FC0EFF |
| Buttons (button) | aria-expanded | Semantica11y | 2 | 1 | A11Y-PAT-E7EEE81610A5 |
| Headings (heading) | navigable/empty-heading | AccessLint | 1 | 1 | A11Y-PAT-02BC6A76ABBD |
| Buttons (button) | native-label | Semantica11y | 1 | 1 | A11Y-PAT-14EB68CD4D52 |
| Buttons (button) | aria-actions | Semantica11y | 1 | 1 | A11Y-PAT-1C9FD0A9B5A4 |
| Unassigned | heading-hierarchy | Semantica11y | 1 | 1 | A11Y-PAT-31761452B499 |
| Navigation (navigation) | landmarks/landmark-unique | AccessLint | 1 | 1 | A11Y-PAT-38DCCB6F74CD |
| Headings (heading) | navigable/heading-order | AccessLint | 1 | 1 | A11Y-PAT-398EA695912E |
| Buttons (button) | aria-actions | Semantica11y | 1 | 1 | A11Y-PAT-579C087FFBED |
| Buttons (button) | aria-actions | Semantica11y | 1 | 1 | A11Y-PAT-58E2DFFA0E70 |
| Links (link) | link-name | axe-core | 1 | 1 | A11Y-PAT-6DA50FE23A5E |
| Buttons (button) | aria-actions | Semantica11y | 1 | 1 | A11Y-PAT-71E795577C1F |
| Document/page-level (document) | page-has-heading-one | axe-core | 1 | 1 | A11Y-PAT-76485CEFEFF8 |
| Headings (heading) | heading-order | axe-core | 1 | 1 | A11Y-PAT-774BC8278C0E |
| Links (link) | navigable/link-name | AccessLint | 1 | 1 | A11Y-PAT-778F1C729301 |
| Headings (heading) | navigable/empty-heading | AccessLint | 1 | 1 | A11Y-PAT-77B985C05DDD |
| Unassigned | heading-hierarchy | Semantica11y | 1 | 1 | A11Y-PAT-7A58B2358770 |
| Links (link) | link-name | axe-core | 1 | 1 | A11Y-PAT-8275A0BE95B4 |
| Lists (list) | aria-required-parent | axe-core | 1 | 1 | A11Y-PAT-8455C8963FC2 |

_Showing the first 20 of 41 patterns; see `patterns.csv` for all rows._

## 📊 Detailed Results

Complete scan results for all tested pages:

| Submitted URL | Final URL | Status | HTTP | Redirected | Time (ms) | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Duplicates | Notes |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| https://amdlcircle.com/ | https://amdlcircle.com/ | FAIL | 403 | no | 33610 | 8 | 0 | 0 | 17 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-required-parent, button-name, heading-order, landmark-unique, link-name, page-has-heading-one |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: keyboard-accessible/nested-interactive, labels-and-names/button-name, landmarks/landmark-unique, landmarks/region, navigable/empty-heading, navigable/heading-order, navigable/link-name, navigable/page-has-heading-one |

## Detailed Failure Information (ALFA)

## Detailed Failure Information (axe)

### https://amdlcircle.com/

#### Rule: [aria-required-parent](https://dequeuniversity.com/rules/axe/4.14/aria-required-parent?application=playwright)
**Impact**: critical
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-14
- Message: Certain ARIA roles must be contained by particular parents
- HTML: `<span class="wpml-ls-native" role="menuitem">IT</span>`
- XPath: `.elementor-sticky--active > .elementor-container.elementor-column-gap-default > .elementor-element-0704b33.elementor-top-column[data-id="0704b33"] > .elementor-widget-wrap.elementor-element-populated > .elementor-element-419c374.elementor-widget-wpml-language-switcher[data-id="419c374"] > .elementor-widget-container > .wpml-elementor-ls > .wpml-ls-statics-shortcode_actions.wpml-ls.wpml-ls-legacy-list-horizontal > ul[role="menu"] > .wpml-ls-item-it.wpml-ls-current-language.wpml-ls-first-item > .wpml-ls-link[href$="amdlcircle.com/"][role="menuitem"] > .wpml-ls-native[role="menuitem"]`

#### Rule: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-14
- Message: Buttons must have discernible text
- HTML: `<button class="close_nav exit nav_btn"></button>`
- XPath: `.elementor-sticky--active > .elementor-container.elementor-column-gap-default > .elementor-element-1a574ad.elementor-top-column[data-id="1a574ad"] > .elementor-widget-wrap.elementor-element-populated > .elementor-element-d9db1fc.elementor-widget-shortcode[data-id="d9db1fc"] > .elementor-widget-container > .side_tab > .header > .exit.nav_btn`

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-14
- Message: Heading levels should only increase by one
- HTML: `<h4 class="elementor-heading-title elementor-size-default">Siamo uno studio creativo multidisciplinare, sviluppiamo progetti per favorire le relazioni umane</h4>`
- XPath: `.elementor-element-7a49e8c > .elementor-widget-container > h4`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-14
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav aria-label="Menu" class="elementor-nav-menu--main elementor-nav-menu__container elementor-nav-menu--layout-horizontal e--pointer-underline e--animation-fade">`
- XPath: `.elementor-sticky--active > .elementor-container.elementor-column-gap-default > .elementor-element-1a574ad.elementor-top-column[data-id="1a574ad"] > .elementor-widget-wrap.elementor-element-populated > .elementor-element-827e653.elementor-hidden-tablet.elementor-hidden-phone > .elementor-widget-container > .elementor-nav-menu--main.elementor-nav-menu--layout-horizontal.e--pointer-underline`

#### Rule: [link-name](https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-14
- Message: Links must have discernible text
- HTML: `<a class="anim from-bottom" href="https://www.instagram.com/amdlcircle/"><div class="instagram"></div></a>`
- XPath: `.elementor-sticky--active > .elementor-container.elementor-column-gap-default > .elementor-element-1a574ad.elementor-top-column[data-id="1a574ad"] > .elementor-widget-wrap.elementor-element-populated > .elementor-element-d9db1fc.elementor-widget-shortcode[data-id="d9db1fc"] > .elementor-widget-container > .side_tab > .footer > .social_links > .from-bottom.anim:nth-child(1)`

**Failure 2:**
- First identified: 2026-12-14
- Message: Links must have discernible text
- HTML: `<a class="anim from-bottom" href="https://www.pinterest.it/amdlcircle/_created/"><div class="pinterest"></div></a>`
- XPath: `.elementor-sticky--active > .elementor-container.elementor-column-gap-default > .elementor-element-1a574ad.elementor-top-column[data-id="1a574ad"] > .elementor-widget-wrap.elementor-element-populated > .elementor-element-d9db1fc.elementor-widget-shortcode[data-id="d9db1fc"] > .elementor-widget-container > .side_tab > .footer > .social_links > .from-bottom.anim:nth-child(2)`

**Failure 3:**
- First identified: 2026-12-14
- Message: Links must have discernible text
- HTML: `<a class="anim from-bottom" href="https://www.linkedin.com/company/amdlcircle/"><div class="linkedin"></div></a>`
- XPath: `.elementor-sticky--active > .elementor-container.elementor-column-gap-default > .elementor-element-1a574ad.elementor-top-column[data-id="1a574ad"] > .elementor-widget-wrap.elementor-element-populated > .elementor-element-d9db1fc.elementor-widget-shortcode[data-id="d9db1fc"] > .elementor-widget-container > .side_tab > .footer > .social_links > .from-bottom.anim:nth-child(3)`

#### Rule: [page-has-heading-one](https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-14
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Page should contain a level-one heading
- HTML: `<html lang="it-IT">`
- XPath: `html`


## Accessibility assessment coverage

**Automated accessibility findings are evidence, not proof of conformance.** Automated rules evaluate specific conditions and do not establish that a WCAG success criterion is met.

- Catalogue: `wcag-spine-2.2-2026-11-26`
- Conformance target: WCAG 2.2, Level AA
- Criteria with a mapped automated rule: 48 of 86
- Criteria where a rule produced a result: 15 of 86
- Criteria with no mapped automated rule: 38 of 86
- Criteria with a manual procedure: 39 of 86
- Criteria with a recorded human assessment: 0 in this report

No human assessment records are stored in the scan artifacts. The downloadable HTML report contains guided manual procedures and an assessment workspace that stores records in your browser or in a JSON file you export. Manual testing may also have been performed elsewhere and is not recorded here.

Limitations of this scan's automation:

- AccessLint records rule identifiers only for failures, so a rule's execution is unknown unless it failed.
- Frame and shadow-root coverage is bounded by each engine's own traversal. Findings inside frames may be attributed to the frame element in the top document.
- Every accepted page was scanned.

See the HTML report for the per-criterion coverage table and the manual assessment workspace.

## 🔗 Multi-engine evidence

Raw observations are never merged by this section. A correlated issue needs the same resolved target and a compatible failure mechanism.

- Raw engine observations: 25
- Correlated issues (2+ engines, same resolved target): 0
- Verified cross-engine equivalents: 0
- Equivalent but version-mismatched mappings: 0
- Inferred equivalents (no ACT mapping): 0
- Single-engine findings: 2
- Related but distinct findings: 0
- Target disagreements: 0
- Not comparable (different test conditions): 0
- Insufficient evidence (unresolved target or unmapped rule): 23

### Observations per page and engine

| Page | accesslint | axe |
|:---|---:---:|---:|
| https://amdlcircle.com/ | 17 | 8 |

### Correlated findings

No two engines reported the same failure mechanism on the same resolved target in this scan.

### Single-engine findings

One engine reported each of these on a target no other engine reported at the same time. Silence is not a pass; these are review candidates, not confirmed misses.

- ACT ff89c9 — https://amdlcircle.com/
  - Target: `dom:v1:c940d437f5065aa4c7dffb1626558579a7a509670a9c7250c6a4976754673f57:/html[1]/body[1]/header[1]/section[1]/div[1]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/span[1]`
  - Only engine: axe (aria-required-parent)
  - No comparable rule: AccessLint.
- ACT 97a4e1 — https://amdlcircle.com/
  - Target: `dom:v1:c940d437f5065aa4c7dffb1626558579a7a509670a9c7250c6a4976754673f57:/html[1]/body[1]/header[1]/section[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/button[1]`
  - Only engine: axe (button-name)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.

### Native rules without an ACT mapping

These rules cannot be compared across engines yet. An engine that stays silent on an unmapped rule is not evidence that it passed.

| Engine | Native rule | Observations |
|---|---|---:|
| AccessLint | `navigable/empty-heading` | 5 |
| AccessLint | `keyboard-accessible/nested-interactive` | 2 |
| AccessLint | `landmarks/landmark-unique` | 2 |
| AccessLint | `navigable/heading-order` | 2 |
| AccessLint | `landmarks/region` | 1 |
| AccessLint | `navigable/page-has-heading-one` | 1 |
| axe | `heading-order` | 1 |
| axe | `landmark-unique` | 1 |
| axe | `page-has-heading-one` | 1 |

### Target disagreements

No engine reported the same failure mechanism on different targets.

### Related but distinct

No target had two different failure mechanisms reported.

## 🧪 ACT rule coverage

Grouped by W3C ACT rule, so engines can be compared on the same test. An engine that reports nothing is silent, not passing; single-engine findings are candidates for either a false positive or a missed detection and need review. Findings include observations whose target could not be resolved; the target count includes only resolved targets.

### [c487ae — Link has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/c487ae/)

- W3C ACT rule: [c487ae](https://www.w3.org/WAI/standards-guidelines/act/rules/c487ae/) (proposed)
- WCAG: 1.1.1, 2.4.4, 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, accesslint
- Findings: 6 across 0 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `area-alt` (verified), `link-name` (verified) | 3 |
| alfa | `sia-r11` (verified) | 0 |
| equalAccess | `a_text_purpose` (verified) | 0 |
| accesslint | `navigable/link-name` (verified) | 3 |
| sa11y | `LINK_EMPTY` (verified), `LINK_EMPTY_LABELLEDBY` (verified), `LINK_EMPTY_NO_LABEL` (verified), `LINK_IMAGE_NO_ALT_TEXT` (verified), `LINK_UNPRONOUNCEABLE` (verified) | 0 |

### [97a4e1 — Button has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/97a4e1/)

- W3C ACT rule: [97a4e1](https://www.w3.org/WAI/standards-guidelines/act/rules/97a4e1/)
- WCAG: 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, accesslint
- Findings: 2 across 1 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-command-name` (verified), `button-name` (verified) | 1 |
| alfa | `sia-r12` (verified) | 0 |
| equalAccess | `input_label_exists` (verified) | 0 |
| accesslint | `labels-and-names/button-name` (verified) | 1 |
| sa11y | `BTN_EMPTY` (verified), `BTN_EMPTY_LABELLEDBY` (verified) | 0 |

### [ff89c9](https://www.w3.org/WAI/standards-guidelines/act/rules/ff89c9/)

- W3C ACT rule: [ff89c9](https://www.w3.org/WAI/standards-guidelines/act/rules/ff89c9/)
- Engines mapped: axe, alfa, equalAccess
- Engines reporting: axe
- Findings: 1 across 1 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-required-children` (verified), `aria-required-parent` (verified) | 1 |
| alfa | `sia-r42` (verified) | 0 |
| equalAccess | `aria_parent_required` (verified) | 0 |

### [m6b1q3 — Menuitem has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/m6b1q3/)

- W3C ACT rule: [m6b1q3](https://www.w3.org/WAI/standards-guidelines/act/rules/m6b1q3/)
- WCAG: 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: axe
- Silent but executed: accesslint (not a pass)
- Findings: 1 across 1 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `button-name` (verified) | 1 |
| alfa | `sia-r94` (verified) | 0 |
| equalAccess | `aria_widget_labelled` (verified) | 0 |
| accesslint | `labels-and-names/aria-command-name` (verified) | 0 |
