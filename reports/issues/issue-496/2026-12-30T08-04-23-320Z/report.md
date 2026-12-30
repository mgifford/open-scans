# Scan Report: Complete audit - Acme Widgets

- Issue: https://github.com/mgifford/open-scans/issues/496
- Submitted by: scheduled-scan
- Scanned at: 2026-12-30T08:04:22.043Z
- Engines requested: all supported engines
- Engines executed: axe, ALFA, Equal Access, AccessLint, Sa11y
- Observed engine versions: axe 4.14.1, ALFA 0.84.5, Equal Access 4.0.36, AccessLint 0.21.0, Sa11y 5.2.2
## What these findings are

Automated findings are potential accessibility issues, not a complete assessment of WCAG conformance.
More reported findings do not necessarily indicate better testing. Some findings require human review,
and some may be advisories or incorrect results.

- Engine observations: 656
- Unique reported occurrences: 656
- Unique remediation opportunities: 87
- Reported potential failures: 656
- Advisories: 0
- Findings needing review: 0
- Unresolved observations: 532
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

- Scan duration: 5.0 minutes
- Total URLs submitted: 10
- Accepted public URLs: 10
- Rejected URLs: 0
- 🎨 **Accessibility personalization (CSS media queries):**
  - 🌙 Dark mode: None of the scanned URLs support `prefers-color-scheme: dark`
  - ⚡ Reduced motion: None of the scanned URLs support `prefers-reduced-motion: reduce`
  - 🔍 High contrast: None of the scanned URLs support `prefers-contrast: more`
  - 🖥️ Forced colors: None of the scanned URLs support `forced-colors: active`
  - 🪟 Reduced transparency: None of the scanned URLs support `prefers-reduced-transparency: reduce`
- ALFA outcomes: 1934 passed, 443 failed, 20 cantTell, 603 inapplicable
- axe outcomes: 1816 passed, 67 failed, 2 cantTell, 619 inapplicable
- Equal Access outcomes: 4532 passed, 67 failed (67 unique, 0 duplicate), 75 cantTell, 0 inapplicable
- Equal Access items to review (not failures): 73 across 12 rule(s): style_focus_visible (30), style_color_misuse (9), style_highcontrast_visible (9), input_label_visible (7), text_sensory_misuse (6), …
- AccessLint outcomes: 891 passed, 49 failed (49 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- Sa11y outcomes: 1 passed, 30 failed (30 unique, 0 duplicate), 23 warnings, 0 cantTell, 0 inapplicable
- Native warnings (not counted as WCAG failures): LABELS_PLACEHOLDER (16), LINK_IMAGE_ALT (3), QA_UNDERLINE (2), QA_FAKE_LIST (1), SUS_ALT (1)
- Reflow risk outcomes (WCAG 1.4.10, indicator only — not a conformance verdict): 6 failed, 0 potential, 4 passed, 0 cantTell, 0 not executed
- Semantica11y outcomes (semantic HTML/ARIA suggestions, kept separate from WCAG violation counts): 27 errors, 15 warnings, 12 suggestions, 0 not executed
- Repeated observations within one engine: 0 (never merged across engines)
- Raw engine observations retained: 656
- Observations with unresolved or ambiguous targets: 0
- Correlated issues (2+ engines, same resolved target): 31 (0 ACT-verified, 0 inferred)
- Single-engine findings: 20; target disagreements: 6
- Related but distinct: 2; not comparable: 0

## 🔄 Changes Since Last Scan

- 🆕 **6 new unique issue(s)** detected for the first time in this scan

### 🆕 New Issues

- **A11Y-26e27fb4** `rule:reflow-risk|light` (reflowRisk) — https://fyvr.net/data-good.html
- **A11Y-f09d0138** `rule:reflow-risk|light` (reflowRisk) — https://fyvr.net/data-bad.html
- **A11Y-6c585a80** `rule:reflow-risk|light` (reflowRisk) — https://fyvr.net/content-good.html
- **A11Y-f1e5ecf5** `rule:reflow-risk|light` (reflowRisk) — https://fyvr.net/content-bad.html
- **A11Y-e053fe49** `rule:reflow-risk|light` (reflowRisk) — https://fyvr.net/apply.html
- **A11Y-c75b3cce** `rule:reflow-risk|light` (reflowRisk) — https://fyvr.net/apply-bad.html

## 📝 Duplicate Page Titles

Pages should have a descriptive, unique `<title>` so users can tell them apart in browser tabs, history, and bookmarks ([WCAG 2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html)).

- **"Acme Widgets"** — 2 pages:
  - https://fyvr.net/
  - https://fyvr.net/index.html

## 🎯 Pages with Most Errors

Focus your efforts on these pages to make the biggest impact. Scanner columns show raw failures; the Total column remains unique across the active scanners.

| Page | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Total Unique | Page Title |
|---|---:|---:|---:|---:|---:|---|
| [View Page](https://fyvr.net/apply-bad.html) | 30 | 64 | 32 | 29 | **155** | Apply to Acme - the bad version \| Acme Widgets |
| [View Page](https://fyvr.net/content-bad.html) | 22 | 83 | 19 | 14 | **138** | About Acme - Bad \| Acme Widgets |
| [View Page](https://fyvr.net/data-bad.html) | 1 | 72 | 10 | 0 | **83** | Product Grid - bad \| Acme Widgets |
| [View Page](https://fyvr.net/data-good.html) | 0 | 57 | 0 | 0 | **57** | Product Grid \| Acme Widgets |
| [View Page](https://fyvr.net/content-good.html) | 0 | 53 | 1 | 0 | **54** | About Acme \| Acme Widgets |
| [View Page](https://fyvr.net/apply.html) | 0 | 49 | 0 | 0 | **49** | Apply to Acme \| Acme Widgets |
| [View Page](https://fyvr.net/thankyou.html) | 9 | 25 | 2 | 1 | **37** | Thnank you for applying \| Acme Widgets |
| [View Page](https://fyvr.net/) | 0 | 18 | 0 | 0 | **18** | Acme Widgets |
| [View Page](https://fyvr.net/index.html) | 0 | 18 | 0 | 0 | **18** | Acme Widgets |
| [View Page](https://fyvr.net/www.intuit.com) | 5 | 4 | 3 | 5 | **17** | 404 Not Found |

## 🧭 Reflow Risk (WCAG 1.4.10)

Page-level indicator: resizes to 320 CSS pixels wide and checks for horizontal overflow. This is a risk indicator, not a conformance verdict — see [Behavioral Accessibility Automation](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md) for what it can and cannot detect.

| Page | Result | Details | Page Title |
|---|---|---|---|
| [View Page](https://fyvr.net/data-good.html) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | Product Grid \| Acme Widgets |
| [View Page](https://fyvr.net/data-bad.html) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | Product Grid - bad \| Acme Widgets |
| [View Page](https://fyvr.net/content-good.html) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | About Acme \| Acme Widgets |
| [View Page](https://fyvr.net/content-bad.html) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | About Acme - Bad \| Acme Widgets |
| [View Page](https://fyvr.net/apply.html) | failed | Horizontal overflow detected: 15px of content overflowed the viewport at 320px width | Apply to Acme \| Acme Widgets |
| [View Page](https://fyvr.net/apply-bad.html) | failed | Horizontal overflow detected: 68px of content overflowed the viewport at 320px width | Apply to Acme - the bad version \| Acme Widgets |

## 🏷️ Semantic HTML & ARIA (Semantica11y)

Checks for non-semantic HTML and ARIA usage with suggestions for semantic improvements. These are suggestions, not WCAG conformance failures — see [semantica11y](https://npm.im/semantica11y) for the rule set.

| Page | Errors | Warnings | Suggestions | Corroborated | Page Title |
|---|---|---|---|---|---|
| [View Page](https://fyvr.net/) | 0 | 1 | 1 | - | Acme Widgets |
| [View Page](https://fyvr.net/index.html) | 0 | 1 | 1 | - | Acme Widgets |
| [View Page](https://fyvr.net/data-good.html) | 0 | 7 | 1 | - | Product Grid \| Acme Widgets |
| [View Page](https://fyvr.net/content-good.html) | 0 | 1 | 1 | - | About Acme \| Acme Widgets |
| [View Page](https://fyvr.net/content-bad.html) | 3 | 3 | 1 | - | About Acme - Bad \| Acme Widgets |
| [View Page](https://fyvr.net/apply.html) | 0 | 1 | 1 | - | Apply to Acme \| Acme Widgets |
| [View Page](https://fyvr.net/apply-bad.html) | 24 | 1 | 1 | - | Apply to Acme - the bad version \| Acme Widgets |

## 🔧 Most Common Issues (ALFA)

These ALFA accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| [SIA-R111](https://alfa.siteimprove.com/rules/sia-r111): Interactive elements have a sufficient target size | **9** of 10 | [View Rule](https://alfa.siteimprove.com/rules/sia-r111) |
| [SIA-R66](https://alfa.siteimprove.com/rules/sia-r66): Text has enhanced contrast with its background | **9** of 10 | [View Rule](https://alfa.siteimprove.com/rules/sia-r66) |
| [SIA-R78](https://alfa.siteimprove.com/rules/sia-r78): Headings of the same level are not immediately adjacent without intervening content | **5** of 10 | [View Rule](https://alfa.siteimprove.com/rules/sia-r78) |
| [SIA-R4](https://alfa.siteimprove.com/rules/sia-r4): The html element has a non-empty lang attribute | **2** of 10 | [View Rule](https://alfa.siteimprove.com/rules/sia-r4) |
| [SIA-R42](https://alfa.siteimprove.com/rules/sia-r42): Elements with an explicit ARIA role have the required parent element | **2** of 10 | [View Rule](https://alfa.siteimprove.com/rules/sia-r42) |
| [SIA-R57](https://alfa.siteimprove.com/rules/sia-r57): Visible text content on the page is contained within a landmark region | **1** of 10 | [View Rule](https://alfa.siteimprove.com/rules/sia-r57) |
| [SIA-R1](https://alfa.siteimprove.com/rules/sia-r1): The document has a non-empty <title> element | **1** of 10 | [View Rule](https://alfa.siteimprove.com/rules/sia-r1) |
| [SIA-R11](https://alfa.siteimprove.com/rules/sia-r11): Link elements have an accessible name | **1** of 10 | [View Rule](https://alfa.siteimprove.com/rules/sia-r11) |
| [SIA-R2](https://alfa.siteimprove.com/rules/sia-r2): Images have an accessible name or are marked as decorative | **1** of 10 | [View Rule](https://alfa.siteimprove.com/rules/sia-r2) |
| [SIA-R28](https://alfa.siteimprove.com/rules/sia-r28) | **1** of 10 | [View Rule](https://alfa.siteimprove.com/rules/sia-r28) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue.


## 🔧 Most Common Issues (axe)

These axe accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| region | **5** of 10 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/region) |
| aria-allowed-role | **3** of 10 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/aria-allowed-role) |
| listitem | **3** of 10 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/listitem) |
| html-has-lang | **2** of 10 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/html-has-lang) |
| area-alt | **1** of 10 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/area-alt) |
| blink | **1** of 10 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/blink) |
| color-contrast | **1** of 10 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/color-contrast) |
| document-title | **1** of 10 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/document-title) |
| heading-order | **1** of 10 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/heading-order) |
| image-alt | **1** of 10 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/image-alt) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue. Consider fixing the most common issues first for maximum impact.

> 🤖 **Future Enhancement**: This report will soon include AI-powered fix suggestions for authenticated GitHub users (opt-in only, no auto-run AI).

## 🔍 Cross-Page Patterns: Common HTML Issues

These HTML patterns cause the same accessibility errors across multiple pages. **Fix the pattern once in your codebase to fix it everywhere!**

### 🎯 Top Patterns to Fix (Highest Impact)

#### Pattern 1: Affects 3 page(s) - 3 occurrence(s)

**Scanner**: axe
**Rule**: [listitem](https://dequeuniversity.com/rules/axe/4.14/listitem?application=playwright)
**Impact**: serious
**Issue**: <li> elements must be contained in a <ul> or <ol>

**HTML Pattern**:
```html
<li class="pure-menu-item"><a href="index.html" class="pure-menu-link">Home</a></li>
```

**XPath** (use in browser DevTools):
```
li:nth-child(1)
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('li:nth-child(1)')`
5. The element will be highlighted

**Affected Pages**:
- https://fyvr.net/content-bad.html
- https://fyvr.net/apply-bad.html
- https://fyvr.net/thankyou.html

---

#### Pattern 2: Affects 3 page(s) - 3 occurrence(s)

**Scanner**: axe
**Rule**: [listitem](https://dequeuniversity.com/rules/axe/4.14/listitem?application=playwright)
**Impact**: serious
**Issue**: <li> elements must be contained in a <ul> or <ol>

**HTML Pattern**:
```html
<li class="pure-menu-item"><a href="data-good.html" class="pure-menu-link">Products - Good</a></li>
```

**XPath** (use in browser DevTools):
```
li:nth-child(2)
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('li:nth-child(2)')`
5. The element will be highlighted

**Affected Pages**:
- https://fyvr.net/content-bad.html
- https://fyvr.net/apply-bad.html
- https://fyvr.net/thankyou.html

---

#### Pattern 3: Affects 3 page(s) - 3 occurrence(s)

**Scanner**: axe
**Rule**: [listitem](https://dequeuniversity.com/rules/axe/4.14/listitem?application=playwright)
**Impact**: serious
**Issue**: <li> elements must be contained in a <ul> or <ol>

**HTML Pattern**:
```html
<li class="pure-menu-item"><a href="data-bad.html" class="pure-menu-link">Products - Bad</a></li>
```

**XPath** (use in browser DevTools):
```
li:nth-child(3)
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('li:nth-child(3)')`
5. The element will be highlighted

**Affected Pages**:
- https://fyvr.net/content-bad.html
- https://fyvr.net/apply-bad.html
- https://fyvr.net/thankyou.html

---

#### Pattern 4: Affects 3 page(s) - 3 occurrence(s)

**Scanner**: axe
**Rule**: [listitem](https://dequeuniversity.com/rules/axe/4.14/listitem?application=playwright)
**Impact**: serious
**Issue**: <li> elements must be contained in a <ul> or <ol>

**HTML Pattern**:
```html
<li class="pure-menu-item"><a href="content-good.html" class="pure-menu-link">About - Good</a></li>
```

**XPath** (use in browser DevTools):
```
li:nth-child(4)
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('li:nth-child(4)')`
5. The element will be highlighted

**Affected Pages**:
- https://fyvr.net/content-bad.html
- https://fyvr.net/apply-bad.html
- https://fyvr.net/thankyou.html

---

#### Pattern 5: Affects 3 page(s) - 3 occurrence(s)

**Scanner**: axe
**Rule**: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate
**Issue**: All page content should be contained by landmarks

**HTML Pattern**:
```html
<a class="pure-menu-heading" href="index.html">Acme</a>
```

**XPath** (use in browser DevTools):
```
.pure-menu-heading
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('.pure-menu-heading')`
5. The element will be highlighted

**Affected Pages**:
- https://fyvr.net/content-bad.html
- https://fyvr.net/apply-bad.html
- https://fyvr.net/thankyou.html

---

#### Pattern 6: Affects 2 page(s) - 2 occurrence(s)

**Scanner**: axe
**Rule**: [aria-allowed-role](https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright)
**Impact**: minor
**Issue**: ARIA role should be appropriate for the element

**HTML Pattern**:
```html
<ul class="pure-menu-list" role="navigation">
```

**XPath** (use in browser DevTools):
```
ul
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('ul')`
5. The element will be highlighted

**Affected Pages**:
- https://fyvr.net/content-bad.html
- https://fyvr.net/thankyou.html

---

#### Pattern 7: Affects 2 page(s) - 2 occurrence(s)

**Scanner**: axe
**Rule**: [listitem](https://dequeuniversity.com/rules/axe/4.14/listitem?application=playwright)
**Impact**: serious
**Issue**: <li> elements must be contained in a <ul> or <ol>

**HTML Pattern**:
```html
<li class="pure-menu-item"><a href="apply.html" class="pure-menu-link">Apply - Good</a></li>
```

**XPath** (use in browser DevTools):
```
li:nth-child(6)
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('li:nth-child(6)')`
5. The element will be highlighted

**Affected Pages**:
- https://fyvr.net/content-bad.html
- https://fyvr.net/apply-bad.html

---

#### Pattern 8: Affects 2 page(s) - 2 occurrence(s)

**Scanner**: axe
**Rule**: [listitem](https://dequeuniversity.com/rules/axe/4.14/listitem?application=playwright)
**Impact**: serious
**Issue**: <li> elements must be contained in a <ul> or <ol>

**HTML Pattern**:
```html
<li class="pure-menu-item"><a href="apply-bad.html" class="pure-menu-link">Apply - Bad</a></li>
```

**XPath** (use in browser DevTools):
```
li:nth-child(7)
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('li:nth-child(7)')`
5. The element will be highlighted

**Affected Pages**:
- https://fyvr.net/content-bad.html
- https://fyvr.net/thankyou.html

---

#### Pattern 9: Affects 2 page(s) - 2 occurrence(s)

**Scanner**: axe
**Rule**: [listitem](https://dequeuniversity.com/rules/axe/4.14/listitem?application=playwright)
**Impact**: serious
**Issue**: <li> elements must be contained in a <ul> or <ol>

**HTML Pattern**:
```html
<li class="pure-menu-item"><a href="content-bad.html" class="pure-menu-link">About - Bad</a></li>
```

**XPath** (use in browser DevTools):
```
li:nth-child(5)
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('li:nth-child(5)')`
5. The element will be highlighted

**Affected Pages**:
- https://fyvr.net/apply-bad.html
- https://fyvr.net/thankyou.html

---

> 💡 **Pro Tip**: These patterns likely come from shared components or templates in your codebase. Fix them in the component/template source, and the fix will propagate to all affected pages.

## 🧭 Pattern and Container Inventory

**485 unique patterns** across 10 page(s) and 716 occurrence(s). Container categories are selector-derived candidates, not component ownership.

Locator coverage: 472 pattern(s) with selectors, 0 mixed, 9 HTML-only, 4 with no locator.

| Category | Unique patterns | Occurrences | Pages |
|---|---:|---:|---:|
| Header/banner | 1 | 5 | 5 |
| Document/page-level | 18 | 33 | 10 |
| Forms | 1 | 1 | 1 |
| Form controls | 65 | 70 | 2 |
| Headings | 7 | 7 | 2 |
| Images | 5 | 6 | 1 |
| Links | 9 | 30 | 9 |
| Lists | 42 | 167 | 9 |
| Main content | 304 | 346 | 9 |
| Navigation | 6 | 14 | 8 |
| Unassigned | 27 | 37 | 7 |

### Patterns by container

| Container | Rule | Engine | Occurrences | Pages | Pattern ID |
|---|---|---|---:|---:|---|
| Document/page-level (document) | missing-key-landmark | Semantica11y | 12 | 10 | A11Y-PAT-668E710F24F0 |
| Lists (list) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 9 | 9 | A11Y-PAT-259C8A5ED087 |
| Lists (list) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 9 | 9 | A11Y-PAT-2CFDE7DEBE77 |
| Links (link) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 9 | 9 | A11Y-PAT-30857418FABB |
| Lists (list) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 9 | 9 | A11Y-PAT-547F7437EF71 |
| Links (link) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 9 | 9 | A11Y-PAT-60CE70EC85EE |
| Lists (list) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 9 | 9 | A11Y-PAT-70585227208D |
| Lists (list) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 9 | 9 | A11Y-PAT-BBD10540FD6B |
| Lists (list) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 9 | 9 | A11Y-PAT-C160AB1BE080 |
| Lists (list) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 9 | 9 | A11Y-PAT-D503CA5DB15F |
| Lists (list) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 8 | 8 | A11Y-PAT-035CEDD0CDC9 |
| Lists (list) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 8 | 8 | A11Y-PAT-4B2189738E7F |
| Lists (list) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 8 | 8 | A11Y-PAT-6E3470830FD7 |
| Lists (list) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 8 | 8 | A11Y-PAT-A125CB0BC529 |
| Lists (list) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 8 | 8 | A11Y-PAT-B97149D23CBE |
| Lists (list) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 8 | 8 | A11Y-PAT-D2DD26C59151 |
| Main content (main) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 7 | 7 | A11Y-PAT-573FA4F80CFE |
| Lists (list) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 7 | 7 | A11Y-PAT-9991D3432217 |
| Unassigned | reflow-risk | Reflow risk indicator | 6 | 6 | A11Y-PAT-DC7AD7A49AA2 |
| Form controls (form-control) | missing-form-labels | Semantica11y | 6 | 2 | A11Y-PAT-1B2CFE66486A |

_Showing the first 20 of 485 patterns; see `patterns.csv` for all rows._


## Editorial, semantic and usability advisories

Native engine warnings that need human judgment. They are not WCAG failures or remediation opportunities.

| Rule | Engine | Instances |
| --- | --- | ---: |
| LABELS_PLACEHOLDER | Sa11y | 16 |
| LINK_IMAGE_ALT | Sa11y | 3 |
| QA_UNDERLINE | Sa11y | 2 |
## 📊 Detailed Results

Complete scan results for all tested pages:

| Submitted URL | Final URL | Status | HTTP | Redirected | Time (ms) | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Duplicates | Notes |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| https://fyvr.net/ | https://fyvr.net/ | OK | 200 | no | 20004 | 0 | 18 | 0 | 0 | 0 | Acme Widgets |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R78 (Headings of the same level are not immediately adjacent without intervening content) |
| https://fyvr.net/index.html | https://fyvr.net/index.html | OK | 200 | no | 23542 | 0 | 18 | 0 | 0 | 0 | Acme Widgets |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R78 (Headings of the same level are not immediately adjacent without intervening content) |
| https://fyvr.net/data-good.html | https://fyvr.net/data-good.html | OK | 200 | no | 27686 | 0 | 57 | 0 | 0 | 0 | Product Grid \| Acme Widgets |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
| https://fyvr.net/data-bad.html | https://fyvr.net/data-bad.html | OK | 200 | no | 32130 | 1 | 72 | 10 | 0 | 0 | Product Grid - bad \| Acme Widgets |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, table_headers_exists, table_headers_related |
| https://fyvr.net/content-good.html | https://fyvr.net/content-good.html | OK | 200 | no | 31334 | 0 | 53 | 1 | 0 | 0 | About Acme \| Acme Widgets |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://fyvr.net/content-bad.html | https://fyvr.net/content-bad.html | OK | 200 | no | 31364 | 22 | 83 | 19 | 14 | 0 | About Acme - Bad \| Acme Widgets |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R1 (The document has a non-empty <title> element), SIA-R11 (Link elements have an accessible name), SIA-R111 (Interactive elements have a sufficient target size), SIA-R2 (Images have an accessible name or are marked as decorative), SIA-R28, SIA-R4 (The html element has a non-empty lang attribute), SIA-R42 (Elements with an explicit ARIA role have the required parent element), SIA-R53 (Headings do not skip heading levels in the document outline), SIA-R66 (Text has enhanced contrast with its background), SIA-R69 (Text has sufficient contrast with its background), SIA-R70 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: area-alt, aria-allowed-role, blink, color-contrast, document-title, heading-order, html-has-lang, image-alt, input-image-alt, link-name, listitem, marquee, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: a_text_purpose, area_alt_exists, aria_content_in_landmark, aria_eventhandler_role_valid, aria_role_valid, blink_elem_deprecated, element_attribute_deprecated, html_lang_exists, imagebutton_alt_exists, imagemap_alt_exists, img_alt_valid, marquee_elem_avoid, page_title_exists, text_contrast_sufficient |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: aria/aria-allowed-role, distinguishable/color-contrast, enough-time/blink, enough-time/marquee, navigable/document-title, navigable/heading-order, navigable/link-name, readable/html-has-lang, text-alternatives/area-alt, text-alternatives/img-alt, text-alternatives/input-image-alt |
| https://fyvr.net/apply.html | https://fyvr.net/apply.html | OK | 200 | no | 31862 | 0 | 49 | 0 | 0 | 0 | Apply to Acme \| Acme Widgets |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R78 (Headings of the same level are not immediately adjacent without intervening content) |
| https://fyvr.net/apply-bad.html | https://fyvr.net/apply-bad.html | OK | 200 | no | 37852 | 30 | 64 | 32 | 29 | 0 | Apply to Acme - the bad version \| Acme Widgets |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R110, SIA-R111 (Interactive elements have a sufficient target size), SIA-R18 (ARIA states and properties are allowed for the element on which they are specified), SIA-R19, SIA-R20, SIA-R21, SIA-R47, SIA-R66 (Text has enhanced contrast with its background), SIA-R78 (Headings of the same level are not immediately adjacent without intervening content), SIA-R8 (Form fields have an accessible name) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-allowed-attr, aria-allowed-role, aria-roles, aria-valid-attr, aria-valid-attr-value, label, listitem, meta-viewport, region, select-name |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_attribute_allowed, aria_attribute_valid, aria_attribute_value_valid, aria_content_in_landmark, aria_eventhandler_role_valid, aria_role_allowed, aria_role_valid, input_checkboxes_grouped, input_label_exists |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: aria/aria-allowed-attr, aria/aria-allowed-role, aria/aria-roles, aria/aria-valid-attr, distinguishable/meta-viewport, labels-and-names/form-label, labels-and-names/label-placeholder-only |
| https://fyvr.net/www.intuit.com | https://fyvr.net/www.intuit.com | FAIL | 404 | no | 31916 | 5 | 4 | 3 | 5 | 0 | 404 Not Found |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R4 (The html element has a non-empty lang attribute), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, html_lang_exists, skip_main_exists |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/landmark-main, landmarks/region, readable/html-has-lang |
| https://fyvr.net/thankyou.html | https://fyvr.net/thankyou.html | OK | 200 | no | 33299 | 9 | 25 | 2 | 1 | 0 | Thnank you for applying \| Acme Widgets |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R42 (Elements with an explicit ARIA role have the required parent element), SIA-R66 (Text has enhanced contrast with its background), SIA-R78 (Headings of the same level are not immediately adjacent without intervening content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-allowed-role, listitem, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, aria_role_valid |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: aria/aria-allowed-role |

## Detailed Failure Information (ALFA)

### https://fyvr.net/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]`

*... and 3 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]/text()[1]`

*... and 4 more failures for this rule*

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-23
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[1]/main[1]/header[1]/h2[1]`

### https://fyvr.net/index.html

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]`

*... and 3 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]/text()[1]`

*... and 4 more failures for this rule*

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-23
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[1]/main[1]/header[1]/h2[1]`

### https://fyvr.net/data-good.html

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]`

*... and 3 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]/text()[1]`

*... and 44 more failures for this rule*

### https://fyvr.net/data-bad.html

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]`

**Failure 4:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]`

**Failure 5:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[5]/a[1]`

*... and 2 more failures for this rule*

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-23
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-23
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-23
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-23
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[5]/a[1]/text()[1]`

*... and 2 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]/text()[1]`

*... and 53 more failures for this rule*

### https://fyvr.net/content-good.html

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]`

*... and 3 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]/text()[1]`

*... and 40 more failures for this rule*

### https://fyvr.net/content-bad.html

#### Rule: [SIA-R1: The document has a non-empty <title> element](https://alfa.siteimprove.com/rules/sia-r1)
**WCAG**: [SC 2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- Message: The document does not have a `<title>` element The first `<title>` element has no text content
- XPath: `/`

#### Rule: [SIA-R11: Link elements have an accessible name](https://alfa.siteimprove.com/rules/sia-r11)
**WCAG**: [SC 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context), [SC 2.4.9](https://www.w3.org/TR/WCAG22/), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The link does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/p[2]/a[1]`

**Failure 2:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The link does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/div[1]/map[1]/area[1]`

**Failure 3:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The link does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/a[1]`

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]`

*... and 3 more failures for this rule*

#### Rule: [SIA-R2: Images have an accessible name or are marked as decorative](https://alfa.siteimprove.com/rules/sia-r2)
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The image does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/p[1]/img[1]`

**Failure 2:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The image does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/div[1]/img[1]`

#### Rule: [SIA-R28](https://alfa.siteimprove.com/rules/sia-r28)

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The `<input type="image">` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/input[1]`

#### Rule: [SIA-R4: The html element has a non-empty lang attribute](https://alfa.siteimprove.com/rules/sia-r4)
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The `lang` attribute is either missing, empty, or only whitespace
- XPath: `/html[1]`

#### Rule: [SIA-R42: Elements with an explicit ARIA role have the required parent element](https://alfa.siteimprove.com/rules/sia-r42)
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- Message: The element is not owned by an element of its required context role
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: The element is not owned by an element of its required context role
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]`

**Failure 3:**
- First identified: 2026-12-23
- Message: The element is not owned by an element of its required context role
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]`

**Failure 4:**
- First identified: 2026-12-23
- Message: The element is not owned by an element of its required context role
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]`

**Failure 5:**
- First identified: 2026-12-23
- Message: The element is not owned by an element of its required context role
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[5]`

*... and 2 more failures for this rule*

#### Rule: [SIA-R53: Headings do not skip heading levels in the document outline](https://alfa.siteimprove.com/rules/sia-r53)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by sa11y** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The heading skips one or more levels
- XPath: `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/h3[1]`

**Failure 2:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by sa11y** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The heading skips one or more levels
- XPath: `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/h4[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]/text()[1]`

*... and 51 more failures for this rule*

#### Rule: [SIA-R69: Text has sufficient contrast with its background](https://alfa.siteimprove.com/rules/sia-r69)
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum), [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AA)

**Failure 1:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 4.48:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/p[6]/text()[1]`

#### Rule: [SIA-R70](https://alfa.siteimprove.com/rules/sia-r70)

**Failure 1:**
- First identified: 2026-12-23
- Message: The document contains deprecated elements
- XPath: `/`

### https://fyvr.net/apply.html

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]`

*... and 3 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]/text()[1]`

*... and 35 more failures for this rule*

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-23
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[1]/main[1]/header[1]/h2[1]`

### https://fyvr.net/apply-bad.html

#### Rule: [SIA-R110](https://alfa.siteimprove.com/rules/sia-r110)

**Failure 1:**
- First identified: 2026-12-23
- Message: The element does not have a valid role
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[1]/span[2]/@role`

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/a[1]`

#### Rule: [SIA-R18: ARIA states and properties are allowed for the element on which they are specified](https://alfa.siteimprove.com/rules/sia-r18)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-23
- Message: The attribute is not allowed for the element on which it is specified
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/span[8]/input[1]/@aria-selected`

#### Rule: [SIA-R19](https://alfa.siteimprove.com/rules/sia-r19)

**Failure 1:**
- First identified: 2026-12-23
- Message: The attribute does not have a valid value
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/span[8]/input[1]/@aria-selected`

#### Rule: [SIA-R20](https://alfa.siteimprove.com/rules/sia-r20)

**Failure 1:**
- First identified: 2026-12-23
- Message: The attribute is not defined
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/span[1]/@aria-super`

#### Rule: [SIA-R21](https://alfa.siteimprove.com/rules/sia-r21)

**Failure 1:**
- First identified: 2026-12-23
- Message: The element does not have at least one valid role
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[1]/span[2]/@role`

#### Rule: [SIA-R47](https://alfa.siteimprove.com/rules/sia-r47)

**Failure 1:**
- First identified: 2026-12-23
- Message: The `<meta>` element restricts the ability to zoom
- XPath: `/html[1]/head[1]/meta[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]/text()[1]`

*... and 35 more failures for this rule*

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-23
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[1]/main[1]/header[1]/h2[1]`

#### Rule: [SIA-R8: Form fields have an accessible name](https://alfa.siteimprove.com/rules/sia-r8)
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The form field does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[2]/select[1]`

**Failure 2:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The form field does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[2]/input[3]`

**Failure 3:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The form field does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[2]/span[6]/input[1]`

**Failure 4:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The form field does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/input[1]`

**Failure 5:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The form field does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/input[2]`

*... and 11 more failures for this rule*

### https://fyvr.net/www.intuit.com

#### Rule: [SIA-R4: The html element has a non-empty lang attribute](https://alfa.siteimprove.com/rules/sia-r4)
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The `lang` attribute is either missing, empty, or only whitespace
- XPath: `/html[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/p[2]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-23
- Message: The document has no tabbable descendants
- XPath: `/`

### https://fyvr.net/thankyou.html

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]`

*... and 3 more failures for this rule*

#### Rule: [SIA-R42: Elements with an explicit ARIA role have the required parent element](https://alfa.siteimprove.com/rules/sia-r42)
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- Message: The element is not owned by an element of its required context role
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: The element is not owned by an element of its required context role
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]`

**Failure 3:**
- First identified: 2026-12-23
- Message: The element is not owned by an element of its required context role
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]`

**Failure 4:**
- First identified: 2026-12-23
- Message: The element is not owned by an element of its required context role
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]`

**Failure 5:**
- First identified: 2026-12-23
- Message: The element is not owned by an element of its required context role
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[5]`

*... and 2 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]/text()[1]`

*... and 4 more failures for this rule*

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-23
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[1]/main[1]/header[1]/h2[1]`

## Detailed Failure Information (axe)

### https://fyvr.net/data-bad.html

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-23
- Message: All page content should be contained by landmarks
- HTML: `<div id="menu">`
- XPath: `#menu`

### https://fyvr.net/content-bad.html

#### Rule: [area-alt](https://dequeuniversity.com/rules/axe/4.14/area-alt?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- Message: Active <area> elements must have alternative text
- HTML: `<area shape="rect" coords="0,0,82,126" href="http://theconcourse.deadspin.com/how-wile-e-coyote-explains-the-world-1752248034">`
- XPath: `area`

#### Rule: [aria-allowed-role](https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright)
**Impact**: minor

**Failure 1:**
- First identified: 2026-12-23
- Message: ARIA role should be appropriate for the element
- HTML: `<ul class="pure-menu-list" role="navigation">`
- XPath: `ul`

#### Rule: [blink](https://dequeuniversity.com/rules/axe/4.14/blink?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- Message: <blink> elements are deprecated and must not be used
- HTML: `<blink>make your own</blink>`
- XPath: `blink`

#### Rule: [color-contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-23
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<p class="grey bad">Help make Acme better</p>`
- XPath: `.grey`

#### Rule: [document-title](https://dequeuniversity.com/rules/axe/4.14/document-title?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Documents must have <title> element to aid in navigation
- HTML: `<html>`
- XPath: `html`

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-23
- Message: Heading levels should only increase by one
- HTML: `<h3 class="content-subhead">Acme's Place in  History</h3>`
- XPath: `h3`

**Failure 2:**
- First identified: 2026-12-23
- Message: Heading levels should only increase by one
- HTML: `<h4>Ordered and Definition Lists</h4>`
- XPath: `h4`

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: <html> element must have a lang attribute
- HTML: `<html>`
- XPath: `html`

#### Rule: [image-alt](https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright)
**Impact**: critical
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- Message: Images must have alternative text
- HTML: `<img src="images/coyote.png" style="float:right">`
- XPath: `p:nth-child(2) > img`

**Failure 2:**
- First identified: 2026-12-23
- Message: Images must have alternative text
- HTML: `<img src="images/coyote.png" width="145" height="126" usemap="#planetmap">`
- XPath: `img[width="145"]`

#### Rule: [input-image-alt](https://dequeuniversity.com/rules/axe/4.14/input-image-alt?application=playwright)
**Impact**: critical
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- Message: Image buttons must have alternative text
- HTML: `<input type="image" style="float: right" src="images/coyote.png" height="150" width="50">`
- XPath: `input`

#### Rule: [link-name](https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- Message: Links must have discernible text
- HTML: `<a href="https://hbr.org/2009/08/coyotes-vs-road-runners-managi"><img src="images/graph-beherens.gif" alt=""></a>`
- XPath: `p:nth-child(3) > a`

**Failure 2:**
- First identified: 2026-12-23
- Message: Links must have discernible text
- HTML: `<a href="www.intuit.com"></a>`
- XPath: `a[href$="www.intuit.com"]`

#### Rule: [listitem](https://dequeuniversity.com/rules/axe/4.14/listitem?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- Message: <li> elements must be contained in a <ul> or <ol>
- HTML: `<li class="pure-menu-item"><a href="index.html" class="pure-menu-link">Home</a></li>`
- XPath: `li:nth-child(1)`

**Failure 2:**
- First identified: 2026-12-23
- Message: <li> elements must be contained in a <ul> or <ol>
- HTML: `<li class="pure-menu-item"><a href="data-good.html" class="pure-menu-link">Products - Good</a></li>`
- XPath: `li:nth-child(2)`

**Failure 3:**
- First identified: 2026-12-23
- Message: <li> elements must be contained in a <ul> or <ol>
- HTML: `<li class="pure-menu-item"><a href="data-bad.html" class="pure-menu-link">Products - Bad</a></li>`
- XPath: `li:nth-child(3)`

**Failure 4:**
- First identified: 2026-12-23
- Message: <li> elements must be contained in a <ul> or <ol>
- HTML: `<li class="pure-menu-item"><a href="content-good.html" class="pure-menu-link">About - Good</a></li>`
- XPath: `li:nth-child(4)`

**Failure 5:**
- First identified: 2026-12-23
- Message: <li> elements must be contained in a <ul> or <ol>
- HTML: `<li class="pure-menu-item"><a href="content-bad.html" class="pure-menu-link pure-menu-selected" aria-current="page">About - Bad</a></li>`
- XPath: `li:nth-child(5)`

*... and 2 more failures for this rule*

#### Rule: [marquee](https://dequeuniversity.com/rules/axe/4.14/marquee?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- Message: <marquee> elements are deprecated and must not be used
- HTML: `<marquee>This page was originally created on November 16, 2015.</marquee>`
- XPath: `marquee`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-23
- Message: All page content should be contained by landmarks
- HTML: `<a class="pure-menu-heading" href="index.html">Acme</a>`
- XPath: `.pure-menu-heading`

### https://fyvr.net/apply-bad.html

#### Rule: [aria-allowed-attr](https://dequeuniversity.com/rules/axe/4.14/aria-allowed-attr?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Elements must only use supported ARIA attributes
- HTML: `<input type="checkbox" name="contact" id="contact" aria-selected="not yet">`
- XPath: `#contact`

#### Rule: [aria-allowed-role](https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright)
**Impact**: minor

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: ARIA role should be appropriate for the element
- HTML: `<ul id="mainNav" class="pure-menu-list" role="navigation">`
- XPath: `#mainNav`

#### Rule: [aria-roles](https://dequeuniversity.com/rules/axe/4.14/aria-roles?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- Message: ARIA roles used must conform to valid values
- HTML: `<span class="label" role="contact">First Name</span>`
- XPath: `span[role="contact"]`

#### Rule: [aria-valid-attr-value](https://dequeuniversity.com/rules/axe/4.14/aria-valid-attr-value?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: ARIA attributes must conform to valid values
- HTML: `<input type="checkbox" name="contact" id="contact" aria-selected="not yet">`
- XPath: `#contact`

#### Rule: [aria-valid-attr](https://dequeuniversity.com/rules/axe/4.14/aria-valid-attr?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- Message: ARIA attributes must conform to valid names
- HTML: `<span class="legend" aria-super="true">Current Employer</span>`
- XPath: `span[aria-super="true"]`

#### Rule: [label](https://dequeuniversity.com/rules/axe/4.14/label?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Form elements must have labels
- HTML: `<input type="text" name="z" id="z">`
- XPath: `#z`

**Failure 2:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Form elements must have labels
- HTML: `<input type="checkbox" name="current" id="current">`
- XPath: `#current`

**Failure 3:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Form elements must have labels
- HTML: `<input type="text" name="co" id="co">`
- XPath: `#co`

**Failure 4:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Form elements must have labels
- HTML: `<input type="text" id="jo" name="jo">`
- XPath: `#jo`

**Failure 5:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Form elements must have labels
- HTML: `<input type="text" name="ezip" id="ezip">`
- XPath: `#ezip`

*... and 9 more failures for this rule*

#### Rule: [listitem](https://dequeuniversity.com/rules/axe/4.14/listitem?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- Message: <li> elements must be contained in a <ul> or <ol>
- HTML: `<li class="pure-menu-item"><a href="index.html" class="pure-menu-link">Home</a></li>`
- XPath: `li:nth-child(1)`

**Failure 2:**
- First identified: 2026-12-23
- Message: <li> elements must be contained in a <ul> or <ol>
- HTML: `<li class="pure-menu-item"><a href="data-good.html" class="pure-menu-link">Products - Good</a></li>`
- XPath: `li:nth-child(2)`

**Failure 3:**
- First identified: 2026-12-23
- Message: <li> elements must be contained in a <ul> or <ol>
- HTML: `<li class="pure-menu-item"><a href="data-bad.html" class="pure-menu-link">Products - Bad</a></li>`
- XPath: `li:nth-child(3)`

**Failure 4:**
- First identified: 2026-12-23
- Message: <li> elements must be contained in a <ul> or <ol>
- HTML: `<li class="pure-menu-item"><a href="content-good.html" class="pure-menu-link">About - Good</a></li>`
- XPath: `li:nth-child(4)`

**Failure 5:**
- First identified: 2026-12-23
- Message: <li> elements must be contained in a <ul> or <ol>
- HTML: `<li class="pure-menu-item"><a href="content-bad.html" class="pure-menu-link">About - Bad</a></li>`
- XPath: `li:nth-child(5)`

*... and 2 more failures for this rule*

#### Rule: [meta-viewport](https://dequeuniversity.com/rules/axe/4.14/meta-viewport?application=playwright)
**Impact**: moderate
**WCAG**: [SC 1.4.4](https://www.w3.org/WAI/WCAG22/Understanding/resize-text) (Level AA)

**Failure 1:**
- First identified: 2026-12-23
- Message: Zooming and scaling must not be disabled
- HTML: `<meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no">`
- XPath: `meta[name="viewport"]`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-23
- Message: All page content should be contained by landmarks
- HTML: `<a class="pure-menu-heading" href="index.html">Acme</a>`
- XPath: `.pure-menu-heading`

#### Rule: [select-name](https://dequeuniversity.com/rules/axe/4.14/select-name?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Select element must have an accessible name
- HTML: `<select id="st" name="st">            <option>California</option>            <option>Not California</option>            </select>`
- XPath: `#st`

**Failure 2:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Select element must have an accessible name
- HTML: `<select id="estate" name="estate">            <option>California</option>            <option>Not California</option>            </select>`
- XPath: `#estate`

### https://fyvr.net/www.intuit.com

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: <html> element must have a lang attribute
- HTML: `<html><head> <title>404 Not Found</title> </head><body> <h1>Not Found</h1> <p>The requested URL was not found on this server.</p> <p>Additionally, a 404 Not Found error was encountered while trying to use an ErrorDocument to handle the request.</p>  </body></html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Document should have one main landmark
- HTML: `<html><head> <title>404 Not Found</title> </head><body> <h1>Not Found</h1> <p>The requested URL was not found on this server.</p> <p>Additionally, a 404 Not Found error was encountered while trying to use an ErrorDocument to handle the request.</p>  </body></html>`
- XPath: `html`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-23
- Message: All page content should be contained by landmarks
- HTML: `<h1>Not Found</h1>`
- XPath: `h1`

**Failure 2:**
- First identified: 2026-12-23
- Message: All page content should be contained by landmarks
- HTML: `<p>The requested URL was not found on this server.</p>`
- XPath: `p:nth-child(2)`

**Failure 3:**
- First identified: 2026-12-23
- Message: All page content should be contained by landmarks
- HTML: `<p>Additionally, a 404 Not Found error was encountered while trying to use an ErrorDocument to handle the request.</p>`
- XPath: `p:nth-child(3)`

### https://fyvr.net/thankyou.html

#### Rule: [aria-allowed-role](https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright)
**Impact**: minor

**Failure 1:**
- First identified: 2026-12-23
- Message: ARIA role should be appropriate for the element
- HTML: `<ul class="pure-menu-list" role="navigation">`
- XPath: `ul`

#### Rule: [listitem](https://dequeuniversity.com/rules/axe/4.14/listitem?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- Message: <li> elements must be contained in a <ul> or <ol>
- HTML: `<li class="pure-menu-item"><a href="index.html" class="pure-menu-link">Home</a></li>`
- XPath: `li:nth-child(1)`

**Failure 2:**
- First identified: 2026-12-23
- Message: <li> elements must be contained in a <ul> or <ol>
- HTML: `<li class="pure-menu-item"><a href="data-good.html" class="pure-menu-link">Products - Good</a></li>`
- XPath: `li:nth-child(2)`

**Failure 3:**
- First identified: 2026-12-23
- Message: <li> elements must be contained in a <ul> or <ol>
- HTML: `<li class="pure-menu-item"><a href="data-bad.html" class="pure-menu-link">Products - Bad</a></li>`
- XPath: `li:nth-child(3)`

**Failure 4:**
- First identified: 2026-12-23
- Message: <li> elements must be contained in a <ul> or <ol>
- HTML: `<li class="pure-menu-item"><a href="content-good.html" class="pure-menu-link">About - Good</a></li>`
- XPath: `li:nth-child(4)`

**Failure 5:**
- First identified: 2026-12-23
- Message: <li> elements must be contained in a <ul> or <ol>
- HTML: `<li class="pure-menu-item"><a href="content-bad.html" class="pure-menu-link">About - Bad</a></li>`
- XPath: `li:nth-child(5)`

*... and 2 more failures for this rule*

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-23
- Message: All page content should be contained by landmarks
- HTML: `<a class="pure-menu-heading" href="index.html">Acme</a>`
- XPath: `.pure-menu-heading`


## Accessibility assessment coverage

**Automated accessibility findings are evidence, not proof of conformance.** Automated rules evaluate specific conditions and do not establish that a WCAG success criterion is met.

- Catalogue: `wcag-spine-2.2-2026-11-26`
- Conformance target: WCAG 2.2, Level AA
- Criteria with a mapped automated rule: 48 of 86
- Criteria where a rule produced a result: 22 of 86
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

- Raw engine observations: 656
- Correlated issues (2+ engines, same resolved target): 31
- Verified cross-engine equivalents: 0
- Equivalent but version-mismatched mappings: 31
- Inferred equivalents (no ACT mapping): 0
- Single-engine findings: 20
- Related but distinct findings: 2
- Target disagreements: 6
- Not comparable (different test conditions): 0
- Insufficient evidence (unresolved target or unmapped rule): 532

### Observations per page and engine

| Page | accesslint | alfa | axe | equalAccess | sa11y |
|:---|---:---:|---:|---:|---:|---:|
| https://fyvr.net/apply-bad.html | 29 | 64 | 30 | 32 | 17 |
| https://fyvr.net/content-bad.html | 14 | 83 | 22 | 19 | 11 |
| https://fyvr.net/data-bad.html | 0 | 72 | 1 | 10 | 1 |
| https://fyvr.net/data-good.html | 0 | 57 | 0 | 0 | 0 |
| https://fyvr.net/content-good.html | 0 | 53 | 0 | 1 | 0 |
| https://fyvr.net/apply.html | 0 | 49 | 0 | 0 | 0 |
| https://fyvr.net/thankyou.html | 1 | 25 | 9 | 2 | 0 |
| https://fyvr.net/ | 0 | 18 | 0 | 0 | 0 |
| https://fyvr.net/index.html | 0 | 18 | 0 | 0 | 0 |
| https://fyvr.net/www.intuit.com | 5 | 4 | 5 | 3 | 1 |

### Correlated findings

#### ACT c487ae — https://fyvr.net/content-bad.html

- Target: `dom:v1:82b349e781bf989827d0e89bc22e3f927f5ae4d231d23387ce9f1a494c9eaf93:/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/a[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access, Sa11y
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r11` | `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/5/alfa/failures/3` |
| Equal Access | `a_text_purpose` | `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/5/equalAccess/failures/13` |
| Sa11y | `LINK_EMPTY` | `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/5/sa11y/failures/3` |
| axe | `link-name` | `a[href$="www.intuit.com"]` | css | `report.json#/results/5/axe/failures/12` |
| AccessLint | `navigable/link-name` | `div &gt; a[href="www.intuit.com"]` | css | `report.json#/results/5/accesslint/failures/11` |

#### ACT e086e5 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[2]/input[3]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[2]/input[3]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/7` |
| AccessLint | `labels-and-names/form-label` | `#z` | css | `report.json#/results/7/accesslint/failures/2` |
| axe | `label` | `#z` | css | `report.json#/results/7/axe/failures/5` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[2]/input[3]` | xpath-absolute | `report.json#/results/7/alfa/failures/49` |

#### ACT e086e5 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[2]/select[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `labels-and-names/form-label` | `#st` | css | `report.json#/results/7/accesslint/failures/1` |
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[2]/select[1]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/6` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[2]/select[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/48` |
| axe | `select-name` | `#st` | css | `report.json#/results/7/axe/failures/28` |

#### ACT e086e5 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[2]/span[6]/input[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[2]/span[6]/input[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/50` |
| AccessLint | `labels-and-names/form-label` | `#current` | css | `report.json#/results/7/accesslint/failures/3` |
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[2]/span[6]/input[1]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/8` |
| axe | `label` | `#current` | css | `report.json#/results/7/axe/failures/6` |

#### ACT e086e5 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/input[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/input[1]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/10` |
| axe | `label` | `#co` | css | `report.json#/results/7/axe/failures/7` |
| AccessLint | `labels-and-names/form-label` | `#co` | css | `report.json#/results/7/accesslint/failures/4` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/input[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/51` |

#### ACT e086e5 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/input[2]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/input[2]` | xpath-absolute | `report.json#/results/7/alfa/failures/52` |
| axe | `label` | `#jo` | css | `report.json#/results/7/axe/failures/8` |
| AccessLint | `labels-and-names/form-label` | `#jo` | css | `report.json#/results/7/accesslint/failures/5` |
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/input[2]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/11` |

#### ACT e086e5 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/input[5]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `label` | `#ezip` | css | `report.json#/results/7/axe/failures/9` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/input[5]` | xpath-absolute | `report.json#/results/7/alfa/failures/54` |
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/input[5]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/14` |
| AccessLint | `labels-and-names/form-label` | `#ezip` | css | `report.json#/results/7/accesslint/failures/7` |

#### ACT e086e5 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/input[6]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `labels-and-names/form-label` | `#start` | css | `report.json#/results/7/accesslint/failures/9` |
| axe | `label` | `#start` | css | `report.json#/results/7/axe/failures/11` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/input[6]` | xpath-absolute | `report.json#/results/7/alfa/failures/56` |
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/input[6]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/18` |

#### ACT e086e5 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/select[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/select[1]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/13` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/select[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/53` |
| axe | `select-name` | `#estate` | css | `report.json#/results/7/axe/failures/29` |
| AccessLint | `labels-and-names/form-label` | `#estate` | css | `report.json#/results/7/accesslint/failures/6` |

#### ACT e086e5 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/span[8]/input[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `label` | `#contact` | css | `report.json#/results/7/axe/failures/10` |
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/span[8]/input[1]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/17` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/span[8]/input[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/55` |
| AccessLint | `labels-and-names/form-label` | `#contact` | css | `report.json#/results/7/accesslint/failures/8` |

#### ACT e086e5 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/input[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/input[1]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/19` |
| AccessLint | `labels-and-names/form-label` | `#uni` | css | `report.json#/results/7/accesslint/failures/10` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/input[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/57` |
| axe | `label` | `#uni` | css | `report.json#/results/7/axe/failures/12` |

#### ACT e086e5 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/input[2]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/input[2]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/21` |
| axe | `label` | `#grad` | css | `report.json#/results/7/axe/failures/13` |
| AccessLint | `labels-and-names/form-label` | `#grad` | css | `report.json#/results/7/accesslint/failures/11` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/input[2]` | xpath-absolute | `report.json#/results/7/alfa/failures/58` |

#### ACT 23a2a8 — https://fyvr.net/content-bad.html

- Target: `dom:v1:82b349e781bf989827d0e89bc22e3f927f5ae4d231d23387ce9f1a494c9eaf93:/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/div[1]/img[1]` (resolved)
- Engines: ALFA, axe, Equal Access, Sa11y
- ACT rules: 23a2a8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `img_alt_valid` | `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/div[1]/img[1]` | xpath-absolute | `report.json#/results/5/equalAccess/failures/10` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r2` | `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/div[1]/img[1]` | xpath-absolute | `report.json#/results/5/alfa/failures/13` |
| axe | `image-alt` | `img[width="145"]` | css | `report.json#/results/5/axe/failures/9` |
| Sa11y | `MISSING_ALT` | `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/div[1]/img[1]` | xpath-absolute | `report.json#/results/5/sa11y/failures/6` |

#### ACT 59796f — https://fyvr.net/content-bad.html

- Target: `dom:v1:82b349e781bf989827d0e89bc22e3f927f5ae4d231d23387ce9f1a494c9eaf93:/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/input[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: 59796f
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `imagebutton_alt_exists` | `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/input[1]` | xpath-absolute | `report.json#/results/5/equalAccess/failures/8` |
| axe | `input-image-alt` | `input` | css | `report.json#/results/5/axe/failures/10` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r28` | `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/input[1]` | xpath-absolute | `report.json#/results/5/alfa/failures/14` |
| AccessLint | `text-alternatives/input-image-alt` | `div &gt; input` | css | `report.json#/results/5/accesslint/failures/2` |

#### ACT b5c3f8 — https://fyvr.net/content-bad.html

- Target: `dom:v1:82b349e781bf989827d0e89bc22e3f927f5ae4d231d23387ce9f1a494c9eaf93:/html[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Sa11y. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `html-has-lang` | `html` | css | `report.json#/results/5/axe/failures/7` |
| AccessLint | `readable/html-has-lang` | `html` | css | `report.json#/results/5/accesslint/failures/12` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r4` | `/html[1]` | xpath-absolute | `report.json#/results/5/alfa/failures/15` |
| Equal Access | `html_lang_exists` | `/html[1]` | xpath-absolute | `report.json#/results/5/equalAccess/failures/0` |

#### ACT b5c3f8 — https://fyvr.net/www.intuit.com

- Target: `dom:v1:4bb450e418ea3b98ddffbdc9e4edc73ecfa14a52abeccc8bbf2d627a89396e9e:/html[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Sa11y. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `html-has-lang` | `html` | css | `report.json#/results/8/axe/failures/0` |
| Equal Access | `html_lang_exists` | `/html[1]` | xpath-absolute | `report.json#/results/8/equalAccess/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r4` | `/html[1]` | xpath-absolute | `report.json#/results/8/alfa/failures/0` |
| AccessLint | `readable/html-has-lang` | `html` | css | `report.json#/results/8/accesslint/failures/4` |

#### ACT b4f0c3 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/head[1]/meta[2]` (resolved)
- Engines: AccessLint, ALFA, axe
- ACT rules: b4f0c3
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Sa11y. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-viewport` | `meta[name="viewport"]` | css | `report.json#/results/7/axe/failures/26` |
| AccessLint | `distinguishable/meta-viewport` | `head &gt; meta[name="viewport"]` | css | `report.json#/results/7/accesslint/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r47` | `/html[1]/head[1]/meta[2]` | xpath-absolute | `report.json#/results/7/alfa/failures/6` |

#### ACT e086e5 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/div[1]/span[2]/input[1]` (resolved)
- Engines: ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/div[1]/span[2]/input[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/59` |
| axe | `label` | `input[value="a"]` | css | `report.json#/results/7/axe/failures/14` |
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/div[1]/span[2]/input[1]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/23` |

#### ACT e086e5 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/div[1]/span[3]/input[1]` (resolved)
- Engines: ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/div[1]/span[3]/input[1]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/25` |
| axe | `label` | `input[value="b"]` | css | `report.json#/results/7/axe/failures/15` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/div[1]/span[3]/input[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/60` |

#### ACT e086e5 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/div[1]/span[4]/input[1]` (resolved)
- Engines: ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/div[1]/span[4]/input[1]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/27` |
| axe | `label` | `input[value="c"]` | css | `report.json#/results/7/axe/failures/16` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/div[1]/span[4]/input[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/61` |

#### ACT e086e5 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/div[1]/span[5]/input[1]` (resolved)
- Engines: ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/div[1]/span[5]/input[1]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/29` |
| axe | `label` | `input[value="d"]` | css | `report.json#/results/7/axe/failures/17` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/div[1]/span[5]/input[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/62` |

#### ACT e086e5 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/div[1]/span[6]/input[1]` (resolved)
- Engines: ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `label` | `input[value="f"]` | css | `report.json#/results/7/axe/failures/18` |
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/div[1]/span[6]/input[1]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/31` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/div[1]/span[6]/input[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/63` |

#### ACT 23a2a8 — https://fyvr.net/content-bad.html

- Target: `dom:v1:82b349e781bf989827d0e89bc22e3f927f5ae4d231d23387ce9f1a494c9eaf93:/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/p[1]/img[1]` (resolved)
- Engines: ALFA, Equal Access, Sa11y
- ACT rules: 23a2a8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: axe, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r2` | `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/p[1]/img[1]` | xpath-absolute | `report.json#/results/5/alfa/failures/12` |
| Equal Access | `img_alt_valid` | `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/p[1]/img[1]` | xpath-absolute | `report.json#/results/5/equalAccess/failures/4` |
| Sa11y | `MISSING_ALT` | `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/p[1]/img[1]` | xpath-absolute | `report.json#/results/5/sa11y/failures/4` |

#### ACT 2779a5 — https://fyvr.net/content-bad.html

- Target: `dom:v1:82b349e781bf989827d0e89bc22e3f927f5ae4d231d23387ce9f1a494c9eaf93:/html[1]` (resolved)
- Engines: AccessLint, axe, Equal Access
- ACT rules: 2779a5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, Sa11y. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `page_title_exists` | `/html[1]` | xpath-absolute | `report.json#/results/5/equalAccess/failures/1` |
| axe | `document-title` | `html` | css | `report.json#/results/5/axe/failures/4` |
| AccessLint | `navigable/document-title` | `html` | css | `report.json#/results/5/accesslint/failures/7` |

#### ACT c487ae — https://fyvr.net/content-bad.html

- Target: `dom:v1:82b349e781bf989827d0e89bc22e3f927f5ae4d231d23387ce9f1a494c9eaf93:/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/div[1]/map[1]/area[1]` (resolved)
- Engines: ALFA, axe, Equal Access
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint, Sa11y. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `area-alt` | `area` | css | `report.json#/results/5/axe/failures/0` |
| Equal Access | `a_text_purpose` | `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/div[1]/map[1]/area[1]` | xpath-absolute | `report.json#/results/5/equalAccess/failures/12` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r11` | `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/div[1]/map[1]/area[1]` | xpath-absolute | `report.json#/results/5/alfa/failures/2` |

#### ACT 5c01ea — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/span[8]/input[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: 5c01ea
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: AccessLint, Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `aria_attribute_valid` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/span[8]/input[1]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/16` |
| axe | `aria-allowed-attr` | `#contact` | css | `report.json#/results/7/axe/failures/0` |

#### ACT 5f99a7 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/span[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: 5f99a7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, AccessLint. Silence is not a pass.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `aria_attribute_allowed` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/span[1]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/9` |
| axe | `aria-valid-attr` | `span[aria-super="true"]` | css | `report.json#/results/7/axe/failures/4` |

#### ACT 674b10 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[1]/span[2]` (resolved)
- Engines: axe, Equal Access
- ACT rules: 674b10
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, AccessLint. Silence is not a pass.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `aria_role_allowed` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[1]/span[2]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/2` |
| axe | `aria-roles` | `span[role="contact"]` | css | `report.json#/results/7/axe/failures/2` |

#### ACT 6a7281 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/span[8]/input[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: 6a7281
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, AccessLint. Silence is not a pass.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `aria_attribute_value_valid` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/span[8]/input[1]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/15` |
| axe | `aria-valid-attr-value` | `#contact` | css | `report.json#/results/7/axe/failures/3` |

#### ACT afw4f7 — https://fyvr.net/content-bad.html

- Target: `dom:v1:82b349e781bf989827d0e89bc22e3f927f5ae4d231d23387ce9f1a494c9eaf93:/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/p[6]` (resolved)
- Engines: axe, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: ALFA, Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/p[6]` | xpath-absolute | `report.json#/results/5/equalAccess/failures/14` |
| axe | `color-contrast` | `.grey` | css | `report.json#/results/5/axe/failures/3` |

#### ACT c487ae — https://fyvr.net/content-bad.html

- Target: `dom:v1:82b349e781bf989827d0e89bc22e3f927f5ae4d231d23387ce9f1a494c9eaf93:/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/p[2]/a[1]` (resolved)
- Engines: ALFA, Equal Access
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: axe, AccessLint, Sa11y. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r11` | `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/p[2]/a[1]` | xpath-absolute | `report.json#/results/5/alfa/failures/1` |
| Equal Access | `a_text_purpose` | `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/p[2]/a[1]` | xpath-absolute | `report.json#/results/5/equalAccess/failures/6` |

### Single-engine findings

One engine reported each of these on a target no other engine reported at the same time. Silence is not a pass; these are review candidates, not confirmed misses.

- ACT ff89c9 — https://fyvr.net/content-bad.html
  - Target: `dom:v1:82b349e781bf989827d0e89bc22e3f927f5ae4d231d23387ce9f1a494c9eaf93:/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[5]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r42)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: AccessLint, Sa11y.
- ACT 97a4e1 — https://fyvr.net/apply-bad.html
  - Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/input[3]`
  - Only engine: Equal Access (input_label_exists)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint, Sa11y — a candidate for review.
- ACT ff89c9 — https://fyvr.net/thankyou.html
  - Target: `dom:v1:ec6ec7aace4cdc7a9f578eb9f70439fdd9da1d86f76726cb356e434bfad5b498:/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r42)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: AccessLint, Sa11y.
- ACT c487ae — https://fyvr.net/content-bad.html
  - Target: `dom:v1:82b349e781bf989827d0e89bc22e3f927f5ae4d231d23387ce9f1a494c9eaf93:/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/p[2]/a[1]/img[1]`
  - Only engine: Sa11y (LINK_IMAGE_NO_ALT_TEXT)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access, AccessLint — a candidate for review.
- ACT ff89c9 — https://fyvr.net/content-bad.html
  - Target: `dom:v1:82b349e781bf989827d0e89bc22e3f927f5ae4d231d23387ce9f1a494c9eaf93:/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[7]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r42)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: AccessLint, Sa11y.
- ACT ff89c9 — https://fyvr.net/thankyou.html
  - Target: `dom:v1:ec6ec7aace4cdc7a9f578eb9f70439fdd9da1d86f76726cb356e434bfad5b498:/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r42)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: AccessLint, Sa11y.
- ACT c487ae — https://fyvr.net/content-bad.html
  - Target: `dom:v1:82b349e781bf989827d0e89bc22e3f927f5ae4d231d23387ce9f1a494c9eaf93:/html[1]/body[1]/div[1]/a[1]`
  - Only engine: Sa11y (LINK_EMPTY_NO_LABEL)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access, AccessLint — a candidate for review.
- ACT ff89c9 — https://fyvr.net/content-bad.html
  - Target: `dom:v1:82b349e781bf989827d0e89bc22e3f927f5ae4d231d23387ce9f1a494c9eaf93:/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r42)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: AccessLint, Sa11y.
- ACT ff89c9 — https://fyvr.net/thankyou.html
  - Target: `dom:v1:ec6ec7aace4cdc7a9f578eb9f70439fdd9da1d86f76726cb356e434bfad5b498:/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[5]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r42)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: AccessLint, Sa11y.
- ACT ff89c9 — https://fyvr.net/content-bad.html
  - Target: `dom:v1:82b349e781bf989827d0e89bc22e3f927f5ae4d231d23387ce9f1a494c9eaf93:/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r42)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: AccessLint, Sa11y.
- ACT 97a4e1 — https://fyvr.net/apply-bad.html
  - Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[1]/input[2]`
  - Only engine: Equal Access (input_label_exists)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint, Sa11y — a candidate for review.
- ACT ff89c9 — https://fyvr.net/content-bad.html
  - Target: `dom:v1:82b349e781bf989827d0e89bc22e3f927f5ae4d231d23387ce9f1a494c9eaf93:/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r42)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: AccessLint, Sa11y.
- ACT ff89c9 — https://fyvr.net/thankyou.html
  - Target: `dom:v1:ec6ec7aace4cdc7a9f578eb9f70439fdd9da1d86f76726cb356e434bfad5b498:/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r42)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: AccessLint, Sa11y.
- ACT ff89c9 — https://fyvr.net/content-bad.html
  - Target: `dom:v1:82b349e781bf989827d0e89bc22e3f927f5ae4d231d23387ce9f1a494c9eaf93:/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r42)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: AccessLint, Sa11y.
- ACT ff89c9 — https://fyvr.net/thankyou.html
  - Target: `dom:v1:ec6ec7aace4cdc7a9f578eb9f70439fdd9da1d86f76726cb356e434bfad5b498:/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r42)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: AccessLint, Sa11y.
- ACT ff89c9 — https://fyvr.net/content-bad.html
  - Target: `dom:v1:82b349e781bf989827d0e89bc22e3f927f5ae4d231d23387ce9f1a494c9eaf93:/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r42)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: AccessLint, Sa11y.
- ACT 97a4e1 — https://fyvr.net/apply-bad.html
  - Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[1]/input[1]`
  - Only engine: Equal Access (input_label_exists)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint, Sa11y — a candidate for review.
- ACT ff89c9 — https://fyvr.net/thankyou.html
  - Target: `dom:v1:ec6ec7aace4cdc7a9f578eb9f70439fdd9da1d86f76726cb356e434bfad5b498:/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[7]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r42)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: AccessLint, Sa11y.
- ACT 97a4e1 — https://fyvr.net/apply-bad.html
  - Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[2]/input[1]`
  - Only engine: Equal Access (input_label_exists)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint, Sa11y — a candidate for review.
- ACT ff89c9 — https://fyvr.net/thankyou.html
  - Target: `dom:v1:ec6ec7aace4cdc7a9f578eb9f70439fdd9da1d86f76726cb356e434bfad5b498:/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r42)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: AccessLint, Sa11y.

### Native rules without an ACT mapping

These rules cannot be compared across engines yet. An engine that stays silent on an unmapped rule is not evidence that it passed.

| Engine | Native rule | Observations |
|---|---|---:|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r66` | 315 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r111` | 64 |
| axe | `listitem` | 21 |
| Equal Access | `aria_content_in_landmark` | 12 |
| Sa11y | `LABELS_NO_FOR_ATTRIBUTE` | 11 |
| AccessLint | `labels-and-names/label-placeholder-only` | 8 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r57` | 7 |
| axe | `region` | 7 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r78` | 5 |
| Equal Access | `input_checkboxes_grouped` | 5 |
| Sa11y | `LABELS_MISSING_LABEL` | 5 |
| Equal Access | `element_attribute_deprecated` | 4 |
| AccessLint | `aria/aria-allowed-role` | 3 |
| AccessLint | `landmarks/region` | 3 |
| axe | `aria-allowed-role` | 3 |
| … | 28 more engine/rule pairs | |

### Target disagreements

- act:e086e5 on https://fyvr.net/apply-bad.html: 16 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:ff89c9 on https://fyvr.net/content-bad.html: 7 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:c487ae on https://fyvr.net/content-bad.html: 5 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:23a2a8 on https://fyvr.net/content-bad.html: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:97a4e1 on https://fyvr.net/apply-bad.html: 4 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:ff89c9 on https://fyvr.net/thankyou.html: 7 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.

### Related but distinct

- https://fyvr.net/apply-bad.html — act:5c01ea + act:6a7281 + act:e086e5 (Distinct failure mechanisms on one target. Shown as related, never merged.)
- https://fyvr.net/content-bad.html — act:2779a5 + act:b5c3f8 (Distinct failure mechanisms on one target. Shown as related, never merged.)

## 🧪 ACT rule coverage

Grouped by W3C ACT rule, so engines can be compared on the same test. An engine that reports nothing is silent, not passing; single-engine findings are candidates for either a false positive or a missed detection and need review. Findings include observations whose target could not be resolved; the target count includes only resolved targets.

### [e086e5 — Form field has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/e086e5/)

- W3C ACT rule: [e086e5](https://www.w3.org/WAI/standards-guidelines/act/rules/e086e5/)
- WCAG: 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: axe, alfa, equalAccess, accesslint
- Findings: 68 across 20 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-input-field-name` (verified), `label` (verified), `select-name` (verified) | 16 |
| alfa | `sia-r8` (verified) | 16 |
| equalAccess | `input_label_exists` (verified) | 20 |
| accesslint | `labels-and-names/form-label` (verified) | 16 |

### [97a4e1 — Button has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/97a4e1/)

- W3C ACT rule: [97a4e1](https://www.w3.org/WAI/standards-guidelines/act/rules/97a4e1/)
- WCAG: 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: equalAccess
- Silent but executed: axe, alfa, accesslint, sa11y (not a pass)
- Findings: 20 across 20 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-command-name` (verified), `button-name` (verified) | 0 |
| alfa | `sia-r12` (verified) | 0 |
| equalAccess | `input_label_exists` (verified) | 20 |
| accesslint | `labels-and-names/button-name` (verified) | 0 |
| sa11y | `BTN_EMPTY` (verified), `BTN_EMPTY_LABELLEDBY` (verified) | 0 |

### [c487ae — Link has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/c487ae/)

- W3C ACT rule: [c487ae](https://www.w3.org/WAI/standards-guidelines/act/rules/c487ae/) (proposed)
- WCAG: 1.1.1, 2.4.4, 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, alfa, equalAccess, accesslint, sa11y
- Findings: 14 across 5 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `area-alt` (verified), `link-name` (verified) | 3 |
| alfa | `sia-r11` (verified) | 3 |
| equalAccess | `a_text_purpose` (verified) | 3 |
| accesslint | `navigable/link-name` (verified) | 2 |
| sa11y | `LINK_EMPTY` (verified), `LINK_EMPTY_LABELLEDBY` (verified), `LINK_EMPTY_NO_LABEL` (verified), `LINK_IMAGE_NO_ALT_TEXT` (verified), `LINK_UNPRONOUNCEABLE` (verified) | 3 |

### [ff89c9](https://www.w3.org/WAI/standards-guidelines/act/rules/ff89c9/)

- W3C ACT rule: [ff89c9](https://www.w3.org/WAI/standards-guidelines/act/rules/ff89c9/)
- Engines mapped: axe, alfa, equalAccess
- Engines reporting: alfa
- Silent but executed: axe, equalAccess (not a pass)
- Findings: 14 across 14 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-required-children` (verified), `aria-required-parent` (verified) | 0 |
| alfa | `sia-r42` (verified) | 14 |
| equalAccess | `aria_parent_required` (verified) | 0 |

### [23a2a8 — Image has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/23a2a8/)

- W3C ACT rule: [23a2a8](https://www.w3.org/WAI/standards-guidelines/act/rules/23a2a8/) (proposed)
- WCAG: 1.1.1
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, alfa, equalAccess, accesslint, sa11y
- Findings: 10 across 2 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `image-alt` (verified), `role-img-alt` (verified) | 2 |
| alfa | `sia-r2` (verified) | 2 |
| equalAccess | `img_alt_valid` (verified) | 2 |
| accesslint | `text-alternatives/img-alt` (verified) | 2 |
| sa11y | `ALT_UNPRONOUNCEABLE` (verified), `LINK_ALT_UNPRONOUNCEABLE` (verified), `MISSING_ALT` (verified), `MISSING_ALT_LINK` (verified), `MISSING_ALT_LINK_HAS_TEXT` (verified) | 2 |

### [b5c3f8](https://www.w3.org/WAI/standards-guidelines/act/rules/b5c3f8/)

- W3C ACT rule: [b5c3f8](https://www.w3.org/WAI/standards-guidelines/act/rules/b5c3f8/)
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, alfa, equalAccess, accesslint, sa11y
- Findings: 10 across 2 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `html-has-lang` (verified) | 2 |
| alfa | `sia-r4` (verified) | 2 |
| equalAccess | `html_lang_exists` (verified) | 2 |
| accesslint | `readable/html-has-lang` (verified) | 2 |
| sa11y | `META_LANG` (verified) | 2 |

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

### [59796f](https://www.w3.org/WAI/standards-guidelines/act/rules/59796f/)

- W3C ACT rule: [59796f](https://www.w3.org/WAI/standards-guidelines/act/rules/59796f/)
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: axe, alfa, equalAccess, accesslint
- Findings: 4 across 1 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `input-image-alt` (verified) | 1 |
| alfa | `sia-r28` (verified) | 1 |
| equalAccess | `imagebutton_alt_exists` (verified) | 1 |
| accesslint | `text-alternatives/input-image-alt` (verified) | 1 |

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

### [5c01ea](https://www.w3.org/WAI/standards-guidelines/act/rules/5c01ea/)

- W3C ACT rule: [5c01ea](https://www.w3.org/WAI/standards-guidelines/act/rules/5c01ea/)
- Engines mapped: axe, alfa, equalAccess
- Engines reporting: axe, alfa, equalAccess
- Findings: 3 across 1 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-allowed-attr` (verified), `aria-prohibited-attr` (verified) | 1 |
| alfa | `sia-r18` (verified) | 1 |
| equalAccess | `aria_attribute_valid` (verified) | 1 |

### [6a7281](https://www.w3.org/WAI/standards-guidelines/act/rules/6a7281/)

- W3C ACT rule: [6a7281](https://www.w3.org/WAI/standards-guidelines/act/rules/6a7281/)
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: axe, alfa, equalAccess
- Silent but executed: accesslint (not a pass)
- Findings: 3 across 1 resolved target(s)
- Coverage: multiple-engines-with-silence — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-valid-attr-value` (verified) | 1 |
| alfa | `sia-r19` (verified) | 1 |
| equalAccess | `aria_attribute_value_valid` (verified) | 1 |
| accesslint | `aria/aria-valid-attr-value` (verified) | 0 |

### [afw4f7 — Text has minimum contrast](https://www.w3.org/WAI/standards-guidelines/act/rules/afw4f7/)

- W3C ACT rule: [afw4f7](https://www.w3.org/WAI/standards-guidelines/act/rules/afw4f7/) (proposed)
- WCAG: 1.4.3
- Engines mapped: axe, equalAccess, accesslint
- Engines reporting: axe, equalAccess, accesslint
- Findings: 3 across 1 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `color-contrast` (verified) | 1 |
| equalAccess | `text_contrast_sufficient` (verified) | 1 |
| accesslint | `distinguishable/color-contrast` (verified) | 1 |

### [bf051a](https://www.w3.org/WAI/standards-guidelines/act/rules/bf051a/)

- W3C ACT rule: [bf051a](https://www.w3.org/WAI/standards-guidelines/act/rules/bf051a/)
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: sa11y
- Silent but executed: axe, alfa, equalAccess, accesslint (not a pass)
- Findings: 2 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `html-lang-valid` (verified) | 0 |
| alfa | `sia-r5` (verified) | 0 |
| equalAccess | `html_lang_valid` (verified) | 0 |
| accesslint | `readable/html-lang-valid` (verified) | 0 |
| sa11y | `META_LANG` (verified), `META_LANG_VALID` (verified) | 2 |

### [09o5cg — Text has enhanced contrast](https://www.w3.org/WAI/standards-guidelines/act/rules/09o5cg/)

- W3C ACT rule: [09o5cg](https://www.w3.org/WAI/standards-guidelines/act/rules/09o5cg/) (proposed)
- WCAG: 1.4.6
- Engines mapped: axe, accesslint
- Engines reporting: axe
- Silent but executed: accesslint (not a pass)
- Findings: 1 across 1 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `color-contrast` (verified), `color-contrast-enhanced` (verified) | 1 |
| accesslint | `distinguishable/color-contrast-enhanced` (verified) | 0 |

### [46ca7f — Element marked as decorative is not exposed](https://www.w3.org/WAI/standards-guidelines/act/rules/46ca7f/)

- W3C ACT rule: [46ca7f](https://www.w3.org/WAI/standards-guidelines/act/rules/46ca7f/) (proposed)
- WCAG: 1.1.1
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: equalAccess
- Silent but executed: axe, alfa, accesslint (not a pass)
- Findings: 1 across 1 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `presentation-role-conflict` (verified) | 0 |
| alfa | `sia-r86` (verified) | 0 |
| equalAccess | `aria_attribute_valid` (verified) | 1 |
| accesslint | `aria/presentation-role-conflict` (verified) | 0 |

### [kb1m8s](https://www.w3.org/WAI/standards-guidelines/act/rules/kb1m8s/)

- W3C ACT rule: [kb1m8s](https://www.w3.org/WAI/standards-guidelines/act/rules/kb1m8s/)
- Engines mapped: alfa
- Engines reporting: alfa
- Findings: 1 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| alfa | `sia-r18` (verified) | 1 |

## 🕓 Changes since the previous comparable run

- Comparability: comparable-with-unknown-conditions
- Condition uncertainty: one execution has no recorded scan context
- Condition uncertainty: engine versions are not recorded in both executions

- Previous correlated issues: 31
- Current correlated issues: 31
- Persisting: 31
- Changed evidence (same page element, document changed): 0
- Newly observed: 0
- Not observed in this run: 0 (this is not the same as fixed)
