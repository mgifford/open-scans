# Scan Report: LocalGov Drupal

- Issue: https://github.com/mgifford/open-scans/issues/38
- Submitted by: scheduled-scan
- Scanned at: 2026-12-12T19:54:16.569Z
- Engines requested: axe, equalaccess
- Engines executed: axe
- ⚠️ axe failed on 3 page(s): Skipped because initial URL fetch failed
## What these findings are

Automated findings are potential accessibility issues, not a complete assessment of WCAG conformance.
More reported findings do not necessarily indicate better testing. Some findings require human review,
and some may be advisories or incorrect results.

- Engine observations: 3226
- Unique reported occurrences: 3220
- Unique remediation opportunities: 95
- Reported potential failures: 3226
- Advisories: 0
- Findings needing review: 0
- Unresolved observations: 2770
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

- Scan duration: 1.1 minutes
- Total URLs submitted: 70
- Accepted public URLs: 70
- Rejected URLs: 0
- 🎨 **Accessibility personalization (CSS media queries):**
  - 🌙 **Dark mode:** 12 of 70 URLs (17%) support `prefers-color-scheme: dark`
  - ⚡ **Reduced motion:** 52 of 70 URLs (74%) support `prefers-reduced-motion: reduce`
  - 🔍 **High contrast:** 8 of 70 URLs (11%) support `prefers-contrast: more`
  - 🖥️ **Forced colors:** 9 of 70 URLs (13%) support `forced-colors: active`
  - 🪟 Reduced transparency: None of the scanned URLs support `prefers-reduced-transparency: reduce`
- ALFA outcomes: 0 passed, 0 failed, 0 cantTell, 0 inapplicable
- axe outcomes: 64210 passed, 388 failed, 590 cantTell, 3751 inapplicable
- Equal Access outcomes: 152087 passed, 2838 failed (2835 unique, 3 duplicate), 2321 cantTell, 0 inapplicable
- AccessLint outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- Sa11y outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 warnings, 0 cantTell, 0 inapplicable
- Reflow risk outcomes (WCAG 1.4.10, indicator only — not a conformance verdict): 11 failed, 0 potential, 56 passed, 0 cantTell, 3 not executed
- Semantica11y outcomes (semantic HTML/ARIA suggestions, kept separate from WCAG violation counts): 2265 errors, 1931 warnings, 32 suggestions, 3 not executed
- Repeated observations within one engine: 6 (never merged across engines)
- Raw engine observations retained: 3226
- Observations with unresolved or ambiguous targets: 0
- Correlated issues (2+ engines, same resolved target): 47 (0 ACT-verified, 0 inferred)
- Single-engine findings: 353; target disagreements: 31
- Related but distinct: 1; not comparable: 0

## 📝 Duplicate Page Titles

Pages should have a descriptive, unique `<title>` so users can tell them apart in browser tabs, history, and bookmarks ([WCAG 2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html)).

- **"403 Forbidden"** — 4 pages:
  - https://www.woking.gov.uk/
  - https://www.eastcambs.gov.uk/
  - https://www.lbbd.gov.uk/
  - https://www.redcar-cleveland.gov.uk/
- **"Just a moment..."** — 3 pages:
  - https://www.dumfriesandgalloway.gov.uk/
  - https://www.newport.gov.uk/
  - https://www.tipperarycoco.ie/
- **"ERROR: The request could not be satisfied"** — 2 pages:
  - https://www.northtyneside.gov.uk/
  - https://www.royalgreenwich.gov.uk/
- **"Human Verification"** — 2 pages:
  - https://southhams.gov.uk/
  - https://westdevon.gov.uk/

## 🎯 Pages with Most Errors

Focus your efforts on these pages to make the biggest impact. Scanner columns show raw failures; the Total column remains unique across the active scanners.

| Page | axe Errors | Equal Access Errors | Total Unique | Page Title |
|---|---:|---:|---:|---|
| [View Page](https://www.kingston.gov.uk/) | 0 | 298 | **298** | Homepage \| Royal Borough of Kingston upon Thames |
| [View Page](https://haringey.gov.uk/) | 3 | 195 | **198** | Welcome to Haringey Council \| Haringey Council |
| [View Page](https://new.calderdale.gov.uk/) | 30 | 109 | **139** | Welcome to Calderdale Council \| Calderdale Council |
| [View Page](https://www.sstaffs.gov.uk/) | 9 | 100 | **109** | Welcome to South Staffordshire Council - Homepage \| South Staffordshire District Council |
| [View Page](https://www.bedford.gov.uk/) | 6 | 89 | **95** | Homepage \| Bedford Borough Council |
| [View Page](https://www.westnorthants.gov.uk/) | 5 | 84 | **89** | West Northamptonshire Council |
| [View Page](https://www.leeds.gov.uk/) | 0 | 88 | **88** | Welcome to Leeds \| Leeds.gov.uk |
| [View Page](https://laois.ie/) | 10 | 75 | **85** | Homepage \| Laois County Council |
| [View Page](https://www.n-kesteven.gov.uk/) | 0 | 75 | **75** | Welcome to North Kesteven District Council |
| [View Page](https://www.havant.gov.uk/) | 9 | 65 | **74** | Homepage \| Havant Borough Council |

## 🧭 Reflow Risk (WCAG 1.4.10)

Page-level indicator: resizes to 320 CSS pixels wide and checks for horizontal overflow. This is a risk indicator, not a conformance verdict — see [Behavioral Accessibility Automation](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md) for what it can and cannot detect.

| Page | Result | Details | Page Title |
|---|---|---|---|
| [View Page](https://www.luton.gov.uk/) | failed | Horizontal overflow detected: 12px of content overflowed the viewport at 320px width | Luton Borough Council \| Luton Borough Council |
| [View Page](https://www.kingston.gov.uk/) | failed | Horizontal overflow detected: 34px of content overflowed the viewport at 320px width | Homepage \| Royal Borough of Kingston upon Thames |
| [View Page](https://www.northtyneside.gov.uk/) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | ERROR: The request could not be satisfied |
| [View Page](https://www.galway.ie/en) | failed | Horizontal overflow detected: 32px of content overflowed the viewport at 320px width | Galway County Council \| Galway County Council |
| [View Page](https://laois.ie/) | failed | Horizontal overflow detected: 26px of content overflowed the viewport at 320px width | Homepage \| Laois County Council |
| [View Page](https://www.royalgreenwich.gov.uk/) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | ERROR: The request could not be satisfied |
| [View Page](https://www.northumberland.gov.uk/) | failed | Horizontal overflow detected: 17px of content overflowed the viewport at 320px width | Northumberland County Council \| Northumberland County Council |
| [View Page](https://www.argyll-bute.gov.uk/) | failed | Horizontal overflow detected: 8px of content overflowed the viewport at 320px width | Welcome to Argyll &amp; Bute Council \| Argyll and Bute Council |
| [View Page](https://www.cumberland.gov.uk/) | failed | Horizontal overflow detected: 24px of content overflowed the viewport at 320px width | Welcome to Cumberland \| Cumberland Council |
| [View Page](https://www.bedford.gov.uk/) | failed | Horizontal overflow detected: 29px of content overflowed the viewport at 320px width | Homepage \| Bedford Borough Council |
| [View Page](https://www.westnorthants.gov.uk/) | failed | Horizontal overflow detected: 5px of content overflowed the viewport at 320px width | West Northamptonshire Council |

## 🏷️ Semantic HTML & ARIA (Semantica11y)

Checks for non-semantic HTML and ARIA usage with suggestions for semantic improvements. These are suggestions, not WCAG conformance failures — see [semantica11y](https://npm.im/semantica11y) for the rule set.

| Page | Errors | Warnings | Suggestions | Corroborated | Page Title |
|---|---|---|---|---|---|
| [View Page](https://www.clarecoco.ie/) | 4 | 6 | 0 | - | Homepage \| Clare County Council |
| [View Page](https://www.leicester.gov.uk/) | 13 | 3 | 0 | - | Homepage \| Leicester City Council |
| [View Page](https://www.luton.gov.uk/) | 6 | 93 | 0 | - | Luton Borough Council \| Luton Borough Council |
| [View Page](https://www.staffordshire.gov.uk/) | 12 | 17 | 0 | - | Home \| Staffordshire County Council |
| [View Page](https://www.newark-sherwooddc.gov.uk/) | 1 | 7 | 0 | - | Homepage \| Newark and Sherwood District Council |
| [View Page](https://www.leeds.gov.uk/) | 2 | 6 | 0 | - | Welcome to Leeds \| Leeds.gov.uk |
| [View Page](https://www.merton.gov.uk/) | 1 | 40 | 0 | - | Welcome to Merton \| Merton Council |
| [View Page](https://www.dumfriesandgalloway.gov.uk/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.solihull.gov.uk/) | 6 | 38 | 0 | - | Homepage \| Solihull Metropolitan Borough Council |
| [View Page](https://www.kingston.gov.uk/) | 7 | 23 | 0 | - | Homepage \| Royal Borough of Kingston upon Thames |
| [View Page](https://www.erewash.gov.uk/) | 5 | 5 | 0 | - | Homepage \| Erewash Borough Council |
| [View Page](https://www.galway.ie/en) | 1 | 3 | 0 | - | Galway County Council \| Galway County Council |
| [View Page](https://www.gedling.gov.uk/) | 2 | 2 | 0 | - | Welcome to Gedling \| Gedling Borough Council |
| [View Page](https://haringey.gov.uk/) | 21 | 48 | 0 | - | Welcome to Haringey Council \| Haringey Council |
| [View Page](https://www.newport.gov.uk/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://carlow.ie/) | 3 | 40 | 0 | - | Welcome to Carlow County Council |
| [View Page](https://www.londoncouncils.gov.uk/) | 4 | 10 | 0 | - | London Councils is the collective of local government in London \| London Councils |
| [View Page](https://www.rbwm.gov.uk/) | 8 | 2 | 0 | - | https://www.rbwm.gov.uk/ |
| [View Page](https://schools.essex.gov.uk/) | 3 | 2 | 0 | - | Essex Schools InfoLink \| Essex Schools Infolink |
| [View Page](https://laois.ie/) | 1 | 27 | 0 | - | Homepage \| Laois County Council |
| [View Page](https://www.southwark.gov.uk/) | 12 | 7 | 0 | - | Hello, welcome to Southwark \| Southwark Council |
| [View Page](https://www.northumberland.gov.uk/) | 3 | 4 | 0 | - | Northumberland County Council \| Northumberland County Council |
| [View Page](https://www.galwaycity.ie/) | 4 | 72 | 0 | - | Welcome to Galway City Council |
| [View Page](https://www.ipswich.gov.uk/) | 0 | 6 | 0 | - | Ipswich homepage \| ipswich.gov.uk |
| [View Page](https://www.tamworth.gov.uk/) | 1 | 3 | 0 | - | Home \| Tamworth Borough Council |
| [View Page](https://www.argyll-bute.gov.uk/) | 0 | 5 | 0 | - | Welcome to Argyll &amp; Bute Council \| Argyll and Bute Council |
| [View Page](https://www.canterbury.gov.uk/) | 7 | 4 | 0 | - | How can we help? \| Canterbury City Council |
| [View Page](https://www.cumberland.gov.uk/) | 3 | 7 | 0 | - | Welcome to Cumberland \| Cumberland Council |
| [View Page](https://www.easthants.gov.uk/) | 1 | 3 | 0 | - | Homepage \| East Hampshire District Council |
| [View Page](https://www.essex.gov.uk/) | 3 | 1 | 0 | - | Welcome to Essex \| Essex County Council |
| [View Page](https://www.lbhf.gov.uk/) | 2033 | 1162 | 0 | - | https://www.lbhf.gov.uk/ |
| [View Page](https://www.hart.gov.uk/) | 10 | 3 | 0 | - | Homepage \| Hart District Council |
| [View Page](https://www.havant.gov.uk/) | 4 | 3 | 0 | - | Homepage \| Havant Borough Council |
| [View Page](https://www.n-kesteven.gov.uk/) | 2 | 7 | 0 | - | Welcome to North Kesteven District Council |
| [View Page](https://www.northyorks.gov.uk/) | 2 | 2 | 0 | - | Home \| North Yorkshire Council |
| [View Page](https://www.rutland.gov.uk/) | 3 | 7 | 0 | - | Homepage \| Rutland County Council |
| [View Page](https://www.surreyheath.gov.uk/) | 3 | 3 | 0 | - | Welcome to surreyheath.gov.uk |
| [View Page](https://www.tipperarycoco.ie/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.westmorlandandfurness.gov.uk/) | 4 | 6 | 0 | - | Welcome to Westmorland and Furness \| Westmorland and Furness Council |
| [View Page](https://www.wirral.gov.uk/) | 6 | 4 | 0 | - | Homepage \| wirral.gov.uk |
| [View Page](https://www.wokingham.gov.uk/) | 1 | 5 | 0 | - | Wokingham Council |
| [View Page](https://www.northdevon.gov.uk/) | 0 | 5 | 0 | - | https://www.northdevon.gov.uk/ |
| [View Page](https://www.southkesteven.gov.uk/) | 1 | 5 | 0 | - | Welcome to South Kesteven District Council - Homepage \| South Kesteven District Council |
| [View Page](https://www.sstaffs.gov.uk/) | 18 | 10 | 0 | - | Welcome to South Staffordshire Council - Homepage \| South Staffordshire District Council |
| [View Page](https://www.knowsley.gov.uk/) | 8 | 5 | 0 | - | Home \| Knowsley Council |
| [View Page](https://new.calderdale.gov.uk/) | 1 | 3 | 0 | - | Welcome to Calderdale Council \| Calderdale Council |
| [View Page](https://www.elmbridge.gov.uk/) | 3 | 12 | 0 | - | Home \| Elmbridge Borough Council |
| [View Page](https://www.bedford.gov.uk/) | 8 | 76 | 0 | - | Homepage \| Bedford Borough Council |
| [View Page](https://www.rbkc.gov.uk/) | 0 | 2 | 1 | - | Homepage \| Royal Borough of Kensington and Chelsea |
| [View Page](https://www.milton-keynes.gov.uk/) | 3 | 10 | 0 | - | Milton Keynes City Council |
| [View Page](https://www.sheffield.gov.uk/) | 2 | 8 | 0 | - | Homepage \| Sheffield City Council |
| [View Page](https://www.west-lindsey.gov.uk/) | 2 | 7 | 0 | - | Welcome to West Lindsey District Council |
| [View Page](https://www.bracknell-forest.gov.uk/) | 1 | 73 | 0 | - | Bracknell Forest Council \| |
| [View Page](https://www.croydon.gov.uk/) | 5 | 4 | 0 | - | Welcome to croydon.gov.uk \| Croydon Council |
| [View Page](https://www.walthamforest.gov.uk/) | 1 | 2 | 0 | - | Home \| London Borough of Waltham Forest |
| [View Page](https://www.westminster.gov.uk/) | 1 | 4 | 0 | - | Homepage \| Westminster City Council |
| [View Page](https://www.westnorthants.gov.uk/) | 2 | 2 | 0 | - | West Northamptonshire Council |
| [View Page](https://www.brighton-hove.gov.uk/) | 0 | 1 | 4 | - | Brighton &amp; Hove City Council |
| [View Page](https://www.lambeth.gov.uk/) | 7 | 10 | 0 | - | Welcome to Lambeth \| Lambeth Council |

## 🔧 Most Common Issues (ALFA)

These ALFA accessibility issues appear most frequently across your pages:

✅ No ALFA failed rules detected!

## 🔧 Most Common Issues (axe)

These axe accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| region | **47** of 70 | [View Rule](https://dequeuniversity.com/rules/axe/4.11/region) |
| label-content-name-mismatch | **14** of 70 | [View Rule](https://dequeuniversity.com/rules/axe/4.11/label-content-name-mismatch) |
| color-contrast | **11** of 70 | [View Rule](https://dequeuniversity.com/rules/axe/4.11/color-contrast) |
| landmark-one-main | **9** of 70 | [View Rule](https://dequeuniversity.com/rules/axe/4.11/landmark-one-main) |
| html-has-lang | **7** of 70 | [View Rule](https://dequeuniversity.com/rules/axe/4.11/html-has-lang) |
| landmark-no-duplicate-contentinfo | **6** of 70 | [View Rule](https://dequeuniversity.com/rules/axe/4.11/landmark-no-duplicate-contentinfo) |
| page-has-heading-one | **6** of 70 | [View Rule](https://dequeuniversity.com/rules/axe/4.11/page-has-heading-one) |
| landmark-unique | **5** of 70 | [View Rule](https://dequeuniversity.com/rules/axe/4.11/landmark-unique) |
| meta-refresh | **4** of 70 | [View Rule](https://dequeuniversity.com/rules/axe/4.11/meta-refresh) |
| aria-dialog-name | **4** of 70 | [View Rule](https://dequeuniversity.com/rules/axe/4.11/aria-dialog-name) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue. Consider fixing the most common issues first for maximum impact.

> 🤖 **Future Enhancement**: This report will soon include AI-powered fix suggestions for authenticated GitHub users (opt-in only, no auto-run AI).

## 🔍 Cross-Page Patterns: Common HTML Issues

These HTML patterns cause the same accessibility errors across multiple pages. **Fix the pattern once in your codebase to fix it everywhere!**

### 🎯 Top Patterns to Fix (Highest Impact)

#### Pattern 1: Affects 19 page(s) - 19 occurrence(s)

**Scanner**: axe
**Rule**: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate
**Issue**: All page content should be contained by landmarks

**HTML Pattern**:
```html
<a href="#main-content" class="visually-hidden focusable skip-link">
      Skip to main content
    </a>
```

**XPath** (use in browser DevTools):
```
.focusable
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('.focusable')`
5. The element will be highlighted

**Affected Pages**:
- https://beta.luton.gov.uk/
- https://www.staffordshire.gov.uk/
- https://www.solihull.gov.uk/
- https://carlow.ie/
- https://schools.essex.gov.uk/
- *...and 14 more page(s)*

---

#### Pattern 2: Affects 8 page(s) - 8 occurrence(s)

**Scanner**: axe
**Rule**: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate
**Issue**: All page content should be contained by landmarks

**HTML Pattern**:
```html
<div class="banner__image">
```

**XPath** (use in browser DevTools):
```
.banner--primary > .banner__image
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('.banner--primary > .banner__image')`
5. The element will be highlighted

**Affected Pages**:
- https://beta.luton.gov.uk/
- https://www.solihull.gov.uk/
- https://www.galway.ie/
- https://schools.essex.gov.uk/
- https://laois.ie/
- *...and 3 more page(s)*

---

#### Pattern 3: Affects 7 page(s) - 8 occurrence(s)

**Scanner**: axe
**Rule**: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate
**Issue**: All page content should be contained by landmarks

**HTML Pattern**:
```html
<div class="localgov-alert-banner__content">
```

**XPath** (use in browser DevTools):
```
.localgov-alert-banner__content
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('.localgov-alert-banner__content')`
5. The element will be highlighted

**Affected Pages**:
- https://www.solihull.gov.uk/
- https://www.canterbury.gov.uk/
- https://www.northyorks.gov.uk/
- https://www.northdevon.gov.uk
- https://www.sstaffs.gov.uk/
- *...and 2 more page(s)*

---

#### Pattern 4: Affects 5 page(s) - 5 occurrence(s)

**Scanner**: axe
**Rule**: [landmark-no-duplicate-contentinfo](https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-contentinfo?application=playwright)
**Impact**: moderate
**Issue**: Document should not have more than one contentinfo landmark

**HTML Pattern**:
```html
<div class="eu-cookie-compliance-banner eu-cookie-compliance-banner-info eu-cookie-compliance-banner--categories cookies-notice" role="contentinfo" aria-label="cookienotice" aria-hidden="false">
```

**XPath** (use in browser DevTools):
```
.eu-cookie-compliance-banner
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('.eu-cookie-compliance-banner')`
5. The element will be highlighted

**Affected Pages**:
- https://schools.essex.gov.uk/
- https://www.canterbury.gov.uk/
- https://www.essex.gov.uk/
- https://www.knowsley.gov.uk/
- https://www.croydon.gov.uk/

---

#### Pattern 5: Affects 4 page(s) - 8 occurrence(s)

**Scanner**: axe
**Rule**: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**Issue**: Delayed refresh under 20 hours must not be used

**HTML Pattern**:
```html
<meta http-equiv="refresh" content="360">
```

**XPath** (use in browser DevTools):
```
meta[http-equiv="refresh"]
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('meta[http-equiv="refresh"]')`
5. The element will be highlighted

**Affected Pages**:
- https://www.dumfriesandgalloway.gov.uk/
- https://www.newport.gov.uk/
- https://www.tipperarycoco.ie/
- https://www.rbkc.gov.uk/

---

#### Pattern 6: Affects 4 page(s) - 4 occurrence(s)

**Scanner**: axe
**Rule**: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate
**Issue**: All page content should be contained by landmarks

**HTML Pattern**:
```html
<div class="js-form-item form-item js-form-type-textfield form-item-s js-form-item-s">
```

**XPath** (use in browser DevTools):
```
.js-form-type-textfield
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('.js-form-type-textfield')`
5. The element will be highlighted

**Affected Pages**:
- https://www.solihull.gov.uk/
- https://www.galway.ie/
- https://laois.ie/
- https://cumberland.gov.uk/

---

#### Pattern 7: Affects 4 page(s) - 4 occurrence(s)

**Scanner**: axe
**Rule**: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**Issue**: <html> element must have a lang attribute

**HTML Pattern**:
```html
<html><head><title>403 Forbidden</title></head>
<body>
<center><h1>403 Forbidden</h1></center>








</body></html>
```

**XPath** (use in browser DevTools):
```
html
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('html')`
5. The element will be highlighted

**Affected Pages**:
- https://www.woking.gov.uk/
- https://www.eastcambs.gov.uk
- https://www.lbbd.gov.uk/
- https://www.redcar-cleveland.gov.uk/

---

#### Pattern 8: Affects 4 page(s) - 4 occurrence(s)

**Scanner**: axe
**Rule**: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate
**Issue**: Document should have one main landmark

**HTML Pattern**:
```html
<html><head><title>403 Forbidden</title></head>
<body>
<center><h1>403 Forbidden</h1></center>








</body></html>
```

**XPath** (use in browser DevTools):
```
html
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('html')`
5. The element will be highlighted

**Affected Pages**:
- https://www.woking.gov.uk/
- https://www.eastcambs.gov.uk
- https://www.lbbd.gov.uk/
- https://www.redcar-cleveland.gov.uk/

---

#### Pattern 9: Affects 4 page(s) - 4 occurrence(s)

**Scanner**: axe
**Rule**: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate
**Issue**: All page content should be contained by landmarks

**HTML Pattern**:
```html
<center><h1>403 Forbidden</h1></center>
```

**XPath** (use in browser DevTools):
```
center
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('center')`
5. The element will be highlighted

**Affected Pages**:
- https://www.woking.gov.uk/
- https://www.eastcambs.gov.uk
- https://www.lbbd.gov.uk/
- https://www.redcar-cleveland.gov.uk/

---

#### Pattern 10: Affects 3 page(s) - 4 occurrence(s)

**Scanner**: axe
**Rule**: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate
**Issue**: All page content should be contained by landmarks

**HTML Pattern**:
```html
<div class="field field--name-field-landing-banner field--type-entity-reference field--label-hidden field__item">
```

**XPath** (use in browser DevTools):
```
.field--name-field-landing-banner
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('.field--name-field-landing-banner')`
5. The element will be highlighted

**Affected Pages**:
- https://www.easthants.gov.uk/
- https://www.havant.gov.uk/
- https://www.bedford.gov.uk/

---

#### Pattern 11: Affects 3 page(s) - 3 occurrence(s)

**Scanner**: axe
**Rule**: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate
**Issue**: All page content should be contained by landmarks

**HTML Pattern**:
```html
<div class="js-form-item form-item js-form-type-search-api-autocomplete form-item-s js-form-item-s">
```

**XPath** (use in browser DevTools):
```
form[data-drupal-form-fields="edit-s--6,edit-type--6"] > .js-form-type-search-api-autocomplete.form-item-s.js-form-item-s
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('form[data-drupal-form-fields="edit-s--6,edit-type--6"] > .js-form-type-search-api-autocomplete.form-item-s.js-form-item-s')`
5. The element will be highlighted

**Affected Pages**:
- https://www.staffordshire.gov.uk/
- https://www.knowsley.gov.uk/
- https://www.sheffield.gov.uk/

---

#### Pattern 12: Affects 3 page(s) - 3 occurrence(s)

**Scanner**: axe
**Rule**: [aria-dialog-name](https://dequeuniversity.com/rules/axe/4.14/aria-dialog-name?application=playwright)
**Impact**: serious
**Issue**: ARIA dialog and alertdialog nodes should have an accessible name

**HTML Pattern**:
```html
<div id="prefix-overlay-outer" tabindex="0" role="dialog" aria-modal="true" aria-describedby="prefix-overlay-step1">
```

**XPath** (use in browser DevTools):
```
#prefix-overlay-outer
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('#prefix-overlay-outer')`
5. The element will be highlighted

**Affected Pages**:
- https://www.erewash.gov.uk/
- https://www.sstaffs.gov.uk/
- https://www.bedford.gov.uk/

---

#### Pattern 13: Affects 3 page(s) - 3 occurrence(s)

**Scanner**: axe
**Rule**: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate
**Issue**: All page content should be contained by landmarks

**HTML Pattern**:
```html
<div class="lgd-region lgd-region--banner region region-banner">
```

**XPath** (use in browser DevTools):
```
.lgd-region--banner
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('.lgd-region--banner')`
5. The element will be highlighted

**Affected Pages**:
- https://galwaycity.ie/
- https://www.ipswich.gov.uk/
- https://www.tamworth.gov.uk

---

#### Pattern 14: Affects 3 page(s) - 3 occurrence(s)

**Scanner**: axe
**Rule**: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate
**Issue**: Document should have one main landmark

**HTML Pattern**:
```html
<html lang="en">
```

**XPath** (use in browser DevTools):
```
html
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('html')`
5. The element will be highlighted

**Affected Pages**:
- https://southhams.gov.uk/
- https://westdevon.gov.uk/
- https://www.brighton-hove.gov.uk/

---

#### Pattern 15: Affects 2 page(s) - 6 occurrence(s)

**Scanner**: axe
**Rule**: [color-contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright)
**Impact**: serious
**Issue**: Elements must meet minimum color contrast ratio thresholds

**HTML Pattern**:
```html
<p class="css-jg567y">Opted In</p>
```

**XPath** (use in browser DevTools):
```
div:nth-child(2) > .css-cf00qb > .css-jg567y
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('div:nth-child(2) > .css-cf00qb > .css-jg567y')`
5. The element will be highlighted

**Affected Pages**:
- https://www.staffordshire.gov.uk/
- https://www.milton-keynes.gov.uk/

---

> 💡 **Pro Tip**: These patterns likely come from shared components or templates in your codebase. Fix them in the component/template source, and the fix will propagate to all affected pages.

## 🧭 Pattern and Container Inventory

**4960 unique patterns** across 67 page(s) and 7459 occurrence(s). Container categories are selector-derived candidates, not component ownership.

Locator coverage: 4575 pattern(s) with selectors, 0 mixed, 374 HTML-only, 11 with no locator.

| Category | Unique patterns | Occurrences | Pages |
|---|---:|---:|---:|
| Header/banner | 231 | 232 | 42 |
| Buttons | 549 | 747 | 56 |
| Complementary content | 3 | 3 | 2 |
| Footer | 222 | 222 | 43 |
| Dialogs | 68 | 68 | 26 |
| Document/page-level | 391 | 414 | 67 |
| Forms | 132 | 132 | 25 |
| Form controls | 207 | 220 | 50 |
| Frames and embeds | 36 | 37 | 7 |
| Headings | 74 | 74 | 36 |
| Images | 7 | 9 | 6 |
| Links | 320 | 2361 | 53 |
| Lists | 43 | 71 | 9 |
| Live regions | 1 | 1 | 1 |
| Main content | 957 | 957 | 50 |
| Navigation | 238 | 238 | 39 |
| Search | 2 | 2 | 2 |
| Tables | 200 | 200 | 1 |
| Unassigned | 1279 | 1471 | 55 |

### Patterns by container

| Container | Rule | Engine | Occurrences | Pages | Pattern ID |
|---|---|---|---:|---:|---|
| Links (link) | native-label | Semantica11y | 1095 | 1 | A11Y-PAT-81D98A6C8625 |
| Links (link) | native-label | Semantica11y | 931 | 1 | A11Y-PAT-F2C01F450F32 |
| Unassigned | aria-structure | Semantica11y | 51 | 1 | A11Y-PAT-722FF335B0A2 |
| Unassigned | aria-structure | Semantica11y | 46 | 1 | A11Y-PAT-E2CDD252538F |
| Unassigned | aria-structure | Semantica11y | 28 | 1 | A11Y-PAT-0E9729D531D5 |
| Unassigned | aria-structure | Semantica11y | 28 | 1 | A11Y-PAT-16C080AFCDD5 |
| Buttons (button) | aria-expanded | Semantica11y | 20 | 1 | A11Y-PAT-02681FD8EEB3 |
| Buttons (button) | aria-actions | Semantica11y | 20 | 1 | A11Y-PAT-0BEB0A4A926D |
| Buttons (button) | aria-expanded | Semantica11y | 20 | 1 | A11Y-PAT-32B4B34FA4F0 |
| Buttons (button) | aria-actions | Semantica11y | 20 | 1 | A11Y-PAT-3D1980CE26B6 |
| Buttons (button) | aria-expanded | Semantica11y | 20 | 1 | A11Y-PAT-B684A1827293 |
| Lists (list) | aria-structure | Semantica11y | 18 | 1 | A11Y-PAT-12E3FE698550 |
| Unassigned | aria-structure | Semantica11y | 16 | 1 | A11Y-PAT-7269AD625A08 |
| Buttons (button) | aria-actions | Semantica11y | 14 | 1 | A11Y-PAT-B236B773D91B |
| Buttons (button) | aria-expanded | Semantica11y | 14 | 1 | A11Y-PAT-E8B63DCDC932 |
| Buttons (button) | aria-actions | Semantica11y | 11 | 1 | A11Y-PAT-32F74E2E52A5 |
| Unassigned | aria-structure | Semantica11y | 11 | 1 | A11Y-PAT-38FE3E38F279 |
| Buttons (button) | aria-expanded | Semantica11y | 11 | 1 | A11Y-PAT-B372D29D60A2 |
| Buttons (button) | aria-expanded | Semantica11y | 9 | 1 | A11Y-PAT-7F8E1B9FC94F |
| Form controls (form-control) | missing-form-labels | Semantica11y | 9 | 1 | A11Y-PAT-8D070C584B1E |

_Showing the first 20 of 4960 patterns; see `patterns.csv` for all rows._

## 📊 Detailed Results

Complete scan results for all tested pages:

| Submitted URL | Final URL | Status | HTTP | Redirected | Time (ms) | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Duplicates | Notes |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| https://www.clarecoco.ie | https://www.clarecoco.ie/ | OK | 200 | no | 4166 | 7 | 0 | 54 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: color-contrast |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_attribute_valid, aria_keyboard_handler_exists, aria_widget_labelled, element_attribute_deprecated, element_id_unique, element_tabbable_unobscured, input_checkboxes_grouped, input_label_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, svg_graphics_labelled, target_spacing_sufficient, text_block_heading, text_contrast_sufficient |
| https://www.leicester.gov.uk | https://www.leicester.gov.uk/ | OK | 200 | no | 13851 | 0 | 0 | 42 | 0 | 1 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_attribute_valid, aria_content_in_landmark, aria_descendant_valid, aria_form_label_unique, element_attribute_deprecated, element_id_unique, element_tabbable_role_valid, element_tabbable_unobscured, input_label_visible, label_name_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_block_heading, text_sensory_misuse |
| https://beta.luton.gov.uk/ | https://www.luton.gov.uk/ | OK | 200 | yes | 15720 | 4 | 0 | 46 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, aria_form_label_unique, aria_keyboard_handler_exists, aria_role_redundant, element_attribute_deprecated, element_id_unique, element_tabbable_unobscured, input_label_after, input_label_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_block_heading |
| https://www.staffordshire.gov.uk/ | https://www.staffordshire.gov.uk/ | OK | 200 | no | 29372 | 13 | 0 | 25 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-allowed-role, aria-command-name, aria-required-parent, color-contrast, link-name, list, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, aria_form_label_unique, element_id_unique, element_tabbable_unobscured, input_label_visible, label_name_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_block_heading |
| https://www.newark-sherwooddc.gov.uk/ | https://www.newark-sherwooddc.gov.uk/ | OK | 200 | no | 23219 | 0 | 0 | 45 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_id_unique, element_tabbable_role_valid, element_tabbable_unobscured, element_tabbable_visible, input_label_visible, label_ref_valid, style_color_misuse, style_focus_visible, style_highcontrast_visible, svg_graphics_labelled, text_block_heading, text_contrast_sufficient, text_sensory_misuse |
| https://leeds.gov.uk | https://www.leeds.gov.uk/ | OK | 200 | yes | 36238 | 0 | 0 | 88 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, caption_track_exists, element_attribute_deprecated, element_id_unique, element_tabbable_role_valid, element_tabbable_unobscured, input_label_visible, media_keyboard_controllable, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable, svg_graphics_labelled, text_block_heading, text_contrast_sufficient, text_sensory_misuse |
| https://www.merton.gov.uk | https://www.merton.gov.uk/ | OK | 200 | no | 19848 | 2 | 0 | 15 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_attribute_valid, aria_content_in_landmark, aria_eventhandler_role_valid, element_attribute_deprecated, element_tabbable_unobscured, input_checkboxes_grouped, style_background_decorative, style_color_misuse, style_highcontrast_visible |
| https://www.dumfriesandgalloway.gov.uk/ | https://www.dumfriesandgalloway.gov.uk/ | FAIL | 403 | no | 35740 | 2 | 0 | 7 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated, meta_refresh_delay, style_color_misuse, style_highcontrast_visible |
| https://www.solihull.gov.uk/ | https://www.solihull.gov.uk/ | OK | 200 | no | 18562 | 5 | 0 | 51 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, aria_role_redundant, element_tabbable_unobscured, input_label_after, input_label_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_block_heading, text_sensory_misuse |
| https://www.woking.gov.uk/ | https://www.woking.gov.uk/ | FAIL | 403 | no | 16061 | 3 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, html_lang_exists, skip_main_exists |
| https://www.kingston.gov.uk | https://www.kingston.gov.uk/ | OK | 200 | no | 22862 | 0 | 0 | 298 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_attribute_redundant, aria_form_label_unique, aria_id_unique, aria_keyboard_handler_exists, element_tabbable_role_valid, element_tabbable_unobscured, element_tabbable_visible, form_interaction_review, input_checkboxes_grouped, input_label_visible, label_name_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_block_heading, text_contrast_sufficient, text_sensory_misuse, widget_tabbable_exists, widget_tabbable_single |
| https://www.erewash.gov.uk/ | https://www.erewash.gov.uk/ | OK | 200 | no | 19950 | 3 | 0 | 47 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-dialog-name, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_tabbable_role_valid, element_tabbable_unobscured, input_label_visible, style_background_decorative, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_block_heading, text_sensory_misuse |
| https://www.northtyneside.gov.uk/ | https://www.northtyneside.gov.uk/ | FAIL | 403 | no | 15320 | 5 | 0 | 8 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, html_lang_exists, skip_main_exists |
| https://www.spelthorne.gov.uk/ | https://www.spelthorne.gov.uk/ | FAIL | - | no | 10494 | 0 | 0 | 0 | 0 | 0 | fetch failed |
| https://www.galway.ie/ | https://www.galway.ie/en | OK | 200 | yes | 19215 | 6 | 0 | 35 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch, region, scrollable-region-focusable |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_id_unique, element_tabbable_unobscured, heading_markup_misuse, label_name_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_block_heading, text_contrast_sufficient |
| https://www.gedling.gov.uk | https://www.gedling.gov.uk/ | OK | 200 | no | 21421 | 2 | 0 | 53 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch, target-size |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_attribute_valid, aria_form_label_unique, element_attribute_deprecated, element_id_unique, element_tabbable_unobscured, label_name_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, svg_graphics_labelled, text_block_heading, text_sensory_misuse |
| https://haringey.gov.uk/ | https://haringey.gov.uk/ | OK | 200 | no | 19894 | 3 | 0 | 195 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-no-duplicate-banner, landmark-unique, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, aria_form_label_unique, aria_keyboard_handler_exists, aria_role_redundant, element_attribute_deprecated, element_id_unique, element_tabbable_unobscured, form_label_unique, input_label_after, input_label_visible, input_onchange_review, script_select_review, style_background_decorative, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable, text_block_heading |
| https://www.newport.gov.uk/ | https://www.newport.gov.uk/ | FAIL | 403 | no | 36828 | 2 | 0 | 7 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated, meta_refresh_delay, style_color_misuse, style_highcontrast_visible |
| https://carlow.ie/ | https://carlow.ie/ | OK | 200 | no | 21510 | 2 | 0 | 48 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, aria_form_label_unique, aria_role_redundant, element_attribute_deprecated, element_id_unique, element_tabbable_unobscured, input_label_after, input_label_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable, svg_graphics_labelled, text_block_heading |
| https://www.londoncouncils.gov.uk/ | https://www.londoncouncils.gov.uk/ | OK | 200 | no | 20779 | 0 | 0 | 19 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_attribute_valid, aria_content_in_landmark, aria_form_label_unique, element_attribute_deprecated, element_tabbable_unobscured, input_label_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_block_heading |
| https://www.rbwm.gov.uk/ | https://www.rbwm.gov.uk/ | OK | 202 | no | 18020 | 6 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: html_skipnav_exists, page_title_exists, skip_main_exists, style_highcontrast_visible |
| https://schools.essex.gov.uk/ | https://schools.essex.gov.uk/ | OK | 200 | no | 18295 | 6 | 0 | 14 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: color-contrast, landmark-no-duplicate-contentinfo, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, aria_id_unique, element_attribute_deprecated, element_tabbable_unobscured, input_label_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_contrast_sufficient |
| https://laois.ie/ | https://laois.ie/ | OK | 200 | no | 20231 | 10 | 0 | 75 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: color-contrast, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_unobscured, input_label_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, svg_graphics_labelled, text_block_heading, text_contrast_sufficient, text_sensory_misuse |
| https://southwark.gov.uk | https://www.southwark.gov.uk/ | OK | 200 | yes | 24382 | 4 | 0 | 46 | 0 | 1 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch, region, target-size |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_attribute_valid, aria_content_in_landmark, aria_descendant_valid, aria_form_label_unique, aria_id_unique, element_attribute_deprecated, element_tabbable_unobscured, element_tabbable_visible, input_checkboxes_grouped, input_label_visible, label_name_visible, label_ref_valid, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_block_heading |
| https://www.royalgreenwich.gov.uk/ | https://www.royalgreenwich.gov.uk/ | FAIL | 403 | no | 14954 | 5 | 0 | 8 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, html_lang_exists, skip_main_exists |
| https://northumberland.gov.uk/ | https://www.northumberland.gov.uk/ | OK | 200 | yes | 21922 | 10 | 0 | 55 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: color-contrast, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, aria_role_redundant, element_id_unique, element_tabbable_unobscured, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable, text_block_heading, text_contrast_sufficient |
| https://galwaycity.ie/ | https://www.galwaycity.ie/ | OK | 200 | yes | 21797 | 3 | 0 | 43 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: page-has-heading-one, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_unobscured, heading_markup_misuse, img_alt_misuse, input_label_after, input_label_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, svg_graphics_labelled, target_spacing_sufficient, text_block_heading, text_quoted_correctly |
| https://www.ipswich.gov.uk/ | https://www.ipswich.gov.uk/ | OK | 200 | no | 22619 | 1 | 0 | 24 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_unobscured, input_label_visible, style_background_decorative, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_block_heading, text_contrast_sufficient |
| https://www.eastcambs.gov.uk | https://www.eastcambs.gov.uk/ | FAIL | 403 | no | 16528 | 3 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, html_lang_exists, skip_main_exists |
| https://www.tamworth.gov.uk | https://www.tamworth.gov.uk/ | OK | 200 | no | 21551 | 3 | 0 | 24 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: page-has-heading-one, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_attribute_redundant, aria_attribute_valid, aria_content_in_landmark, element_attribute_deprecated, element_tabbable_unobscured, element_tabbable_visible, frame_src_valid, html_skipnav_exists, input_label_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, target_spacing_sufficient, text_block_heading |
| https://argyll-bute.gov.uk/ | https://www.argyll-bute.gov.uk/ | OK | 200 | yes | 27613 | 1 | 0 | 47 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_child_valid, aria_content_in_landmark, element_attribute_deprecated, element_tabbable_unobscured, element_tabbable_visible, input_checkboxes_grouped, input_label_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_block_heading, text_contrast_sufficient, text_sensory_misuse |
| https://www.canterbury.gov.uk/ | https://www.canterbury.gov.uk/ | OK | 200 | no | 18860 | 8 | 0 | 60 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-title-only, landmark-no-duplicate-contentinfo, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_attribute_redundant, aria_content_in_landmark, aria_form_label_unique, element_attribute_deprecated, element_tabbable_role_valid, element_tabbable_unobscured, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_block_heading |
| https://cumberland.gov.uk/ | https://www.cumberland.gov.uk/ | OK | 200 | yes | 19829 | 2 | 0 | 16 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, aria_role_redundant, element_attribute_deprecated, element_tabbable_unobscured, input_label_visible, label_name_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, svg_graphics_labelled, text_block_heading |
| https://www.easthants.gov.uk/ | https://www.easthants.gov.uk/ | OK | 200 | no | 21066 | 6 | 0 | 34 | 0 | 2 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid, element_tabbable_unobscured, input_label_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, svg_graphics_labelled, text_block_heading, text_sensory_misuse |
| https://www.eaststaffsbc.gov.uk/ | https://www.eaststaffsbc.gov.uk/ | FAIL | - | no | 10493 | 0 | 0 | 0 | 0 | 0 | fetch failed |
| https://www.essex.gov.uk/ | https://www.essex.gov.uk/ | OK | 200 | no | 17178 | 6 | 0 | 9 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-title-only, landmark-no-duplicate-contentinfo, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_unobscured, input_label_visible, style_color_misuse, style_highcontrast_visible, style_viewport_resizable |
| https://www.lbhf.gov.uk/ | https://www.lbhf.gov.uk/ | OK | 202 | no | 30109 | 53 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch, landmark-unique, page-has-heading-one, region, target-size |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: html_skipnav_exists, page_title_exists, skip_main_exists, style_highcontrast_visible |
| https://www.hart.gov.uk/ | https://www.hart.gov.uk/ | OK | 200 | no | 18221 | 7 | 0 | 22 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch, page-has-heading-one |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_attribute_valid, element_attribute_deprecated, element_tabbable_unobscured, label_name_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_block_heading, text_sensory_misuse |
| https://www.havant.gov.uk/ | https://www.havant.gov.uk/ | OK | 200 | no | 20088 | 9 | 0 | 65 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-dialog-name, color-contrast, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_attribute_redundant, aria_content_in_landmark, aria_id_unique, element_attribute_deprecated, element_id_unique, element_tabbable_role_valid, element_tabbable_unobscured, input_label_visible, label_name_visible, style_background_decorative, style_color_misuse, style_focus_visible, style_highcontrast_visible, svg_graphics_labelled, target_spacing_sufficient, text_block_heading, text_contrast_sufficient |
| https://www.n-kesteven.gov.uk/ | https://www.n-kesteven.gov.uk/ | OK | 200 | no | 19971 | 0 | 0 | 75 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_unobscured, element_tabbable_visible, input_label_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable, text_block_heading |
| https://www.northyorks.gov.uk/ | https://www.northyorks.gov.uk/ | OK | 200 | no | 19306 | 3 | 0 | 35 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-title-only, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_unobscured, input_label_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_contrast_sufficient, text_sensory_misuse |
| https://www.rutland.gov.uk/ | https://www.rutland.gov.uk/ | OK | 200 | no | 20308 | 4 | 0 | 52 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: image-redundant-alt, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_unobscured, img_alt_redundant, input_label_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable, target_spacing_sufficient, text_block_heading, text_contrast_sufficient |
| https://www.surreyheath.gov.uk/ | https://www.surreyheath.gov.uk/ | OK | 200 | no | 18358 | 0 | 0 | 23 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_attribute_valid, aria_content_in_landmark, element_attribute_deprecated, element_tabbable_visible, input_checkboxes_grouped, input_label_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_block_heading, text_sensory_misuse |
| https://www.tipperarycoco.ie/ | https://www.tipperarycoco.ie/ | FAIL | 403 | no | 35913 | 2 | 0 | 7 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated, meta_refresh_delay, style_color_misuse, style_highcontrast_visible |
| https://westmorlandandfurness.gov.uk/ | https://www.westmorlandandfurness.gov.uk/ | OK | 200 | yes | 22729 | 4 | 0 | 22 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-no-duplicate-banner, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_banner_single, aria_content_in_landmark, aria_role_redundant, element_attribute_deprecated, element_tabbable_role_valid, element_tabbable_unobscured, frame_src_valid, input_label_visible, label_name_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, svg_graphics_labelled |
| https://www.wirral.gov.uk/ | https://www.wirral.gov.uk/ | OK | 200 | no | 19857 | 5 | 0 | 30 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: color-contrast, image-alt, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_unobscured, form_submit_button_exists, img_alt_valid, input_label_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, svg_graphics_labelled, text_contrast_sufficient |
| https://www.wokingham.gov.uk/ | https://www.wokingham.gov.uk/ | OK | 200 | no | 20708 | 6 | 0 | 36 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, label-content-name-mismatch, landmark-contentinfo-is-top-level, landmark-no-duplicate-contentinfo, landmark-unique, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_attribute_valid, aria_content_in_landmark, aria_contentinfo_label_unique, element_attribute_deprecated, element_orientation_unlocked, element_tabbable_unobscured, input_label_visible, label_name_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, svg_graphics_labelled, target_spacing_sufficient |
| https://southhams.gov.uk/ | https://southhams.gov.uk/ | FAIL | 405 | no | 16712 | 5 | 0 | 10 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-one-main, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, skip_main_exists, style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://westdevon.gov.uk/ | https://westdevon.gov.uk/ | FAIL | 405 | no | 16616 | 5 | 0 | 10 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-one-main, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, skip_main_exists, style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://www.northdevon.gov.uk | https://www.northdevon.gov.uk/ | OK | 202 | no | 19820 | 8 | 0 | 4 | 0 | 1 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: html_skipnav_exists, page_title_exists, skip_main_exists, style_highcontrast_visible |
| https://www.southkesteven.gov.uk/ | https://www.southkesteven.gov.uk/ | OK | 200 | no | 19201 | 8 | 0 | 37 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, image-redundant-alt, link-name, page-has-heading-one |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: a_text_purpose, aria_attribute_valid, aria_content_in_landmark, element_attribute_deprecated, element_tabbable_unobscured, img_alt_redundant, input_label_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_block_heading, text_sensory_misuse |
| https://www.sstaffs.gov.uk/ | https://www.sstaffs.gov.uk/ | OK | 200 | no | 21517 | 9 | 0 | 100 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-dialog-name, color-contrast, meta-viewport-large, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_attribute_valid, aria_content_in_landmark, aria_form_label_unique, element_attribute_deprecated, element_id_unique, element_tabbable_role_valid, element_tabbable_unobscured, input_label_visible, label_ref_valid, style_background_decorative, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_block_heading, text_contrast_sufficient, text_sensory_misuse, widget_tabbable_single |
| https://www.knowsley.gov.uk/ | https://www.knowsley.gov.uk/ | OK | 200 | no | 25764 | 20 | 0 | 37 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: empty-heading, label-content-name-mismatch, landmark-no-duplicate-contentinfo, link-name, region, role-img-alt |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: a_text_purpose, aria_accessiblename_exists, aria_content_in_landmark, element_attribute_deprecated, element_tabbable_unobscured, element_tabbable_visible, frame_src_valid, heading_content_exists, html_lang_exists, html_skipnav_exists, input_label_visible, label_name_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable, text_sensory_misuse |
| https://new.calderdale.gov.uk/ | https://new.calderdale.gov.uk/ | OK | 200 | no | 29874 | 30 | 0 | 109 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-allowed-role, color-contrast, frame-title, label-content-name-mismatch, region, svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_attribute_valid, aria_content_in_landmark, aria_hidden_nontabbable, aria_id_unique, aria_region_labelled, element_attribute_deprecated, element_tabbable_unobscured, element_tabbable_visible, figure_label_exists, frame_src_valid, heading_content_exists, html_skipnav_exists, input_label_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, svg_graphics_labelled, text_block_heading, text_contrast_sufficient, text_sensory_misuse |
| https://www.elmbridge.gov.uk | https://www.elmbridge.gov.uk/ | OK | 200 | no | 18518 | 8 | 0 | 47 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-banner-is-top-level, landmark-no-duplicate-banner, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_banner_label_unique, aria_banner_single, aria_landmark_name_unique, element_attribute_deprecated, element_tabbable_unobscured, input_label_visible, style_background_decorative, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_block_heading |
| https://www.bedford.gov.uk/ | https://www.bedford.gov.uk/ | OK | 200 | no | 19344 | 6 | 0 | 89 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-dialog-name, heading-order, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_attribute_valid, aria_content_in_landmark, aria_form_label_unique, element_attribute_deprecated, element_id_unique, element_tabbable_role_valid, element_tabbable_unobscured, input_checkboxes_grouped, input_label_after, input_label_visible, label_name_visible, style_background_decorative, style_color_misuse, style_focus_visible, style_highcontrast_visible, svg_graphics_labelled, target_spacing_sufficient, text_block_heading, text_sensory_misuse |
| https://www.lbbd.gov.uk/ | https://www.lbbd.gov.uk/ | FAIL | 403 | no | 15836 | 3 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, html_lang_exists, skip_main_exists |
| https://www.blackburn.gov.uk/ | https://www.blackburn.gov.uk/ | FAIL | - | no | 10491 | 0 | 0 | 0 | 0 | 0 | fetch failed |
| https://www.rbkc.gov.uk/ | https://www.rbkc.gov.uk/ | OK | 200 | no | 38142 | 2 | 0 | 68 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_banner_label_unique, aria_banner_single, aria_form_label_unique, aria_landmark_name_unique, aria_role_redundant, element_id_unique, element_tabbable_unobscured, frame_src_valid, frame_title_exists, html_lang_exists, html_skipnav_exists, input_label_visible, label_name_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, svg_graphics_labelled, text_block_heading, text_contrast_sufficient, widget_tabbable_exists |
| https://www.milton-keynes.gov.uk/ | https://www.milton-keynes.gov.uk/ | OK | 200 | no | 20266 | 22 | 0 | 31 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-allowed-role, aria-required-children, aria-required-parent, button-name, color-contrast, list, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_unobscured, input_label_visible, label_name_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, svg_graphics_labelled, text_block_heading, text_sensory_misuse |
| https://www.redcar-cleveland.gov.uk/ | https://www.redcar-cleveland.gov.uk/ | FAIL | 403 | no | 16181 | 3 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, html_lang_exists, skip_main_exists |
| https://www.sheffield.gov.uk/ | https://www.sheffield.gov.uk/ | OK | 200 | no | 18446 | 5 | 0 | 35 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_unobscured, element_tabbable_visible, input_label_visible, label_name_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, svg_graphics_labelled, text_block_heading, text_contrast_sufficient, text_sensory_misuse |
| https://www.west-lindsey.gov.uk/ | https://www.west-lindsey.gov.uk/ | OK | 200 | no | 20276 | 0 | 0 | 69 | 0 | 1 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, aria_descendant_valid, element_attribute_deprecated, element_tabbable_unobscured, element_tabbable_visible, input_label_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable, text_block_heading |
| https://www.bracknell-forest.gov.uk/ | https://www.bracknell-forest.gov.uk/ | OK | 200 | no | 17325 | 3 | 0 | 30 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: tabindex |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, aria_role_redundant, element_attribute_deprecated, element_tabbable_role_valid, element_tabbable_unobscured, element_tabbable_visible, input_label_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_block_heading, text_contrast_sufficient |
| https://www.croydon.gov.uk/ | https://www.croydon.gov.uk/ | OK | 200 | no | 20769 | 6 | 0 | 33 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch, landmark-no-duplicate-contentinfo, landmark-unique, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_attribute_valid, aria_complementary_label_visible, aria_content_in_landmark, aria_descendant_valid, element_attribute_deprecated, element_tabbable_visible, frame_src_valid, input_label_exists, input_label_visible, label_name_visible, label_ref_valid, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_block_heading, widget_tabbable_single |
| https://www.walthamforest.gov.uk/ | https://www.walthamforest.gov.uk/ | OK | 200 | no | 20580 | 3 | 0 | 34 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, aria_role_redundant, element_attribute_deprecated, element_tabbable_unobscured, element_tabbable_visible, input_label_exists, label_name_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, style_viewport_resizable, text_block_heading, text_sensory_misuse |
| https://www.westminster.gov.uk/ | https://www.westminster.gov.uk/ | OK | 200 | no | 27435 | 2 | 0 | 41 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, aria_id_unique, aria_role_redundant, element_tabbable_unobscured, label_name_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, svg_graphics_labelled, target_spacing_sufficient, text_block_heading |
| https://www.westnorthants.gov.uk | https://www.westnorthants.gov.uk/ | OK | 200 | no | 22059 | 5 | 0 | 84 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, aria_keyboard_handler_exists, aria_widget_labelled, element_attribute_deprecated, input_label_visible, label_name_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, svg_graphics_labelled, text_block_heading, widget_tabbable_exists, widget_tabbable_single |
| https://www.brighton-hove.gov.uk/ | https://www.brighton-hove.gov.uk/ | OK | 200 | no | 15404 | 9 | 0 | 21 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: color-contrast, document-title, frame-title, html-has-lang, landmark-one-main, page-has-heading-one, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, frame_src_valid, frame_title_exists, html_lang_exists, html_skipnav_exists, page_title_exists, skip_main_exists, style_color_misuse, style_highcontrast_visible, text_block_heading, text_contrast_sufficient |
| https://www.lambeth.gov.uk/ | https://www.lambeth.gov.uk/ | OK | 200 | no | 18128 | 0 | 0 | 20 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, aria_role_redundant, element_attribute_deprecated, element_tabbable_unobscured, form_submit_button_exists, input_label_visible, label_name_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_block_heading, text_sensory_misuse |

## Detailed Failure Information (ALFA)

## Detailed Failure Information (axe)

### https://www.clarecoco.ie

#### Rule: [color-contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<h2>Clare County Council</h2>`
- XPath: `#block-bbd-localgov-clarecountycouncil > h2`

**Failure 2:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<h2 id="block-bbd-localgov-quicklinks-menu">Quicklinks</h2>`
- XPath: `#block-bbd-localgov-quicklinks-menu`

**Failure 3:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<h2 id="block-bbd-localgov-help-menu">Help</h2>`
- XPath: `#block-bbd-localgov-help-menu`

**Failure 4:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<h2 id="block-bbd-localgov-terms-menu">Terms</h2>`
- XPath: `#block-bbd-localgov-terms-menu`

**Failure 5:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<h2>Google translate</h2>`
- XPath: `#block-bbd-localgov-gtranslate-block > h2`

*... and 2 more failures for this rule*

### https://beta.luton.gov.uk/

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">       Skip to main content     </a>`
- XPath: `.focusable`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="banner__image">`
- XPath: `.banner--primary > .banner__image`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="field field--name-localgov-title field--type-string field--label-hidden field__item">How can we help?</div>`
- XPath: `.field--name-localgov-title`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<input data-drupal-selector="edit-s" data-search-api-auto...="localgov_sitewide_se..." class="form-autocomplete fo..." data-autocomplete-pa...="/search_api_autocomp..." placeholder="Search" type="text" id="edit-s" name="s" value="" size="30" maxlength="128" required="required" ...>`
- XPath: `.beta-search-box > .views-exposed-form.block-localgov-search.block-localgov-sitewide-search-block > form > .js-form-item.form-item.js-form-type-search-api-autocomplete > .form-autocomplete.form-text.required`

### https://www.staffordshire.gov.uk/

#### Rule: [aria-allowed-role](https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright)
**Impact**: minor

**Failure 1:**
- First identified: 2026-12-12
- Message: ARIA role should be appropriate for the element
- HTML: `<button role="listitem" class="qc-cmp2-list-item-header" aria-label="Opt-Outs" aria-live="polite">`
- XPath: `.qc-cmp2-list-item-header`

#### Rule: [aria-command-name](https://dequeuniversity.com/rules/axe/4.14/aria-command-name?application=playwright)
**Impact**: serious
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: ARIA commands must have an accessible name
- HTML: `<div id="cbb" class="cbb" tabindex="0" role="button">`
- XPath: `#google_ads_iframe_\/31781941\/can_staffordshirecc_0`

#### Rule: [aria-required-parent](https://dequeuniversity.com/rules/axe/4.14/aria-required-parent?application=playwright)
**Impact**: critical
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Certain ARIA roles must be contained by particular parents
- HTML: `<button role="listitem" class="qc-cmp2-list-item-header" aria-label="Opt-Outs" aria-live="polite">`
- XPath: `.qc-cmp2-list-item-header`

#### Rule: [color-contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<p class="css-jg567y">Opted In</p>`
- XPath: `div:nth-child(2) > .css-cf00qb > .css-jg567y`

**Failure 2:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<p class="css-jg567y">Opted In</p>`
- XPath: `div:nth-child(3) > .css-cf00qb > .css-jg567y`

**Failure 3:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<p class="css-jg567y">Opted In</p>`
- XPath: `div:nth-child(4) > .css-cf00qb > .css-jg567y`

#### Rule: [link-name](https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Links must have discernible text
- HTML: `<a id="aw0" target="_blank" href="https://googleads.g...." onfocus="ss('aw0')" onmousedown="st('aw0')" onmouseover="ss('aw0')" onclick="ha('aw0')">`
- XPath: `#google_ads_iframe_\/31781941\/can_staffordshirecc_0`

#### Rule: [list](https://dequeuniversity.com/rules/axe/4.14/list?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <ul> and <ol> must only directly contain <li>, <script> or <template> elements
- HTML: `<ul class="qc-cmp2-consent-list css-12exy1k">`
- XPath: `.css-12exy1k`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">       Skip to main content     </a>`
- XPath: `.focusable`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<h1>Welcome to Staffordshire</h1>`
- XPath: `h1`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="js-form-item form-item js-form-type-search-api-autocomplete form-item-s js-form-item-s">`
- XPath: `form[data-drupal-form-fields="edit-s--6,edit-type--6"] > .js-form-type-search-api-autocomplete.form-item-s.js-form-item-s`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="field field--name-localgov-image field--type-entity-reference field--label-hidden field__item">`
- XPath: `.field--name-localgov-image`

**Failure 5:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div style="padding-right: 5px; font-size: 0.8em;">Advertisement</div>`
- XPath: `#div-gpt-ad-staffordshirecc-leaderboard-1-parent > div:nth-child(2)`

### https://www.merton.gov.uk

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="lgd-region lgd-region--content-title region region-content-title">`
- XPath: `.lgd-region--content-title`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="lgd-region lgd-region--content-title region region-content-title">`
- XPath: `.lgd-region--content-title`

### https://www.dumfriesandgalloway.gov.uk/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-12
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.solihull.gov.uk/

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">       Skip to main content     </a>`
- XPath: `.focusable`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="localgov-alert-banner__content">`
- XPath: `.localgov-alert-banner__content`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="banner__content-inner">`
- XPath: `.banner__content-inner`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="js-form-item form-item js-form-type-textfield form-item-s js-form-item-s">`
- XPath: `.js-form-type-textfield`

**Failure 5:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="banner__image">`
- XPath: `.banner__image`

### https://www.woking.gov.uk/

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <html> element must have a lang attribute
- HTML: `<html><head><title>403 Forbidden</title></head> <body> <center><h1>403 Forbidden</h1></center>         </body></html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Document should have one main landmark
- HTML: `<html><head><title>403 Forbidden</title></head> <body> <center><h1>403 Forbidden</h1></center>         </body></html>`
- XPath: `html`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<center><h1>403 Forbidden</h1></center>`
- XPath: `center`

### https://www.erewash.gov.uk/

#### Rule: [aria-dialog-name](https://dequeuniversity.com/rules/axe/4.14/aria-dialog-name?application=playwright)
**Impact**: serious

**Failure 1:**
- First identified: 2026-12-12
- Message: ARIA dialog and alertdialog nodes should have an accessible name
- HTML: `<div class="eu-cookie-compliance-banner eu-cookie-compliance-banner-info eu-cookie-compliance-banner--opt-in" role="dialog" aria-hidden="false" data-once="data-table">`
- XPath: `.eu-cookie-compliance-banner`

**Failure 2:**
- First identified: 2026-12-12
- Message: ARIA dialog and alertdialog nodes should have an accessible name
- HTML: `<div id="prefix-overlay-outer" tabindex="0" role="dialog" aria-modal="true" aria-describedby="prefix-overlay-step1">`
- XPath: `#prefix-overlay-outer`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="az-services-wrapper">`
- XPath: `.az-services-wrapper`

### https://www.northtyneside.gov.uk/

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <html> element must have a lang attribute
- HTML: `<html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Document should have one main landmark
- HTML: `<html>`
- XPath: `html`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<h1>403 ERROR</h1>`
- XPath: `h1`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<h2>The request could not be satisfied.</h2>`
- XPath: `h2`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<pre>Generated by cloudfront (CloudFront) Request ID: 5Tw1X_AHw8j-g2nJCl9IJyyurnJn6G5ddavpZm2a3pjvLohONVp8Rg== </pre>`
- XPath: `pre`

### https://www.galway.ie/

#### Rule: [label-content-name-mismatch](https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<button aria-label="Open accessibility overlay" class="reciteme__trigger" data-once="recitemetrigger">   Accessibility tools </button>`
- XPath: `.reciteme__trigger`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="banner__image">`
- XPath: `.banner__image`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<h1>`
- XPath: `h1`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="js-form-item form-item js-form-type-textfield form-item-s js-form-item-s">`
- XPath: `.js-form-item`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a aria-label="Back to top" class="back-to-top" data-min-content-viewport-ratio="1.5" href="#main-content" hidden="" data-once="back-to-top">`
- XPath: `.back-to-top`

#### Rule: [scrollable-region-focusable](https://dequeuniversity.com/rules/axe/4.14/scrollable-region-focusable?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.1.1](https://www.w3.org/WAI/WCAG22/Understanding/keyboard), [SC 2.1.3](https://www.w3.org/WAI/WCAG22/Understanding/keyboard-no-exception) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Scrollable region must have keyboard access
- HTML: `<div id="uc-cmp-description" class="overflow">`
- XPath: `#usercentrics-cmp-ui,#uc-cmp-description`

### https://www.gedling.gov.uk

#### Rule: [label-content-name-mismatch](https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<button type="submit" class="bbd-translation-go notranslate" aria-label="Submit translation request">Go</button>`
- XPath: `.bbd-translation-go`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-12
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="/translation-disclaimer">Translation disclaimer</a>`
- XPath: `a[href$="translation-disclaimer"]`

### https://haringey.gov.uk/

#### Rule: [landmark-no-duplicate-banner](https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-banner?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Document should not have more than one banner landmark
- HTML: `<header class="lgd-header" data-once="allStickyHeaders">`
- XPath: `.lgd-header`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<div class="search-block-form block block-search block-search-form-block" data-drupal-selector="search-block-form" id="block-searchform" role="search">`
- XPath: `#block-searchform`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">   Skip to main content </a>`
- XPath: `.focusable`

### https://www.newport.gov.uk/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-12
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://carlow.ie/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Heading levels should only increase by one
- HTML: `<h3 class="box-link__title">     <a class="box-link__link" href="/planning-and-building/development-management/planning-permission">               Online Planning     </a>   </h3>`
- XPath: `.box-links-listing__list-item.lgd-row__one-quarter:nth-child(1) > .box-link.paragraph--type--localgov-box-link > .box-link__title`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">       Skip to main content     </a>`
- XPath: `.focusable`

### https://www.rbwm.gov.uk/

#### Rule: [label-content-name-mismatch](https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="https://mailchi.mp/rbwm.gov.uk/residentnewsletter" class="field-group-link feature-card ext" data-extlink="" aria-label="(link is external)" target="_blank" rel="noopener noreferrer" title="(opens in a new window)">`
- XPath: `.field__item:nth-child(1) > .paragraph--type--feature-card.bg-colour-purple.paragraph > .feature-card.ext[title="(opens in a new window)"]`

**Failure 2:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="https://rbwm.moderngov.co.uk/mgMemberIndex.aspx?bcr=1" class="field-group-link feature-card ext" data-extlink="" aria-label="(link is external)" target="_blank" rel="noopener noreferrer" title="(opens in a new window)">`
- XPath: `.field__item:nth-child(3) > .paragraph--type--feature-card.bg-colour-purple.paragraph > .feature-card.ext[title="(opens in a new window)"]`

**Failure 3:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="https://rbwm.moderngov.co.uk/uuCoverPage.aspx?bcr=1" class="field-group-link feature-card ext" data-extlink="" aria-label="(link is external)" target="_blank" rel="noopener noreferrer" title="(opens in a new window)">`
- XPath: `.field__item:nth-child(4) > .paragraph--type--feature-card.bg-colour-purple.paragraph > .feature-card.ext[title="(opens in a new window)"]`

**Failure 4:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="https://rbwm.moderngov.co.uk/mgEPetitionListDisplay.aspx?bcr=1" class="field-group-link feature-card ext" data-extlink="" aria-label="(link is external)" target="_blank" rel="noopener noreferrer" title="(opens in a new window)">`
- XPath: `.field__item:nth-child(5) > .paragraph--type--feature-card.bg-colour-purple.paragraph > .feature-card.ext[title="(opens in a new window)"]`

**Failure 5:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="https://rbwm.moderngov.co.uk/mgParishCouncilDetails.aspx?bcr=1" class="field-group-link feature-card ext" data-extlink="" aria-label="(link is external)" target="_blank" rel="noopener noreferrer" title="(opens in a new window)">`
- XPath: `.field__item:nth-child(6) > .paragraph--type--feature-card.bg-colour-purple.paragraph > .feature-card.ext[title="(opens in a new window)"]`

*... and 1 more failures for this rule*

### https://schools.essex.gov.uk/

#### Rule: [color-contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<a href="https://eur02.safeli..." class="ext" data-extlink="" target="_blank" rel="noopener noreferrer" title="(opens in a new wind...">`
- XPath: `p > a[data-extlink=""][rel="noopener noreferrer"][title="(opens in a new window)"]`

#### Rule: [landmark-no-duplicate-contentinfo](https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-contentinfo?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Document should not have more than one contentinfo landmark
- HTML: `<div class="eu-cookie-compliance-banner eu-cookie-compliance-banner-info eu-cookie-compliance-banner--categories cookies-notice" role="contentinfo" aria-label="cookienotice" aria-hidden="false">`
- XPath: `.eu-cookie-compliance-banner`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">       Skip to main content     </a>`
- XPath: `.focusable`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="banner__image">`
- XPath: `.banner__image`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<h1 class="page-title">Essex Schools InfoLink</h1>`
- XPath: `h1`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<input data-drupal-selector="edit-s" placeholder="Search" type="text" id="edit-s" name="s" value="" size="30" maxlength="128" class="form-text required" required="required" data-once="essex-search-tooltip">`
- XPath: `#edit-s`

### https://laois.ie/

#### Rule: [color-contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<p>Your links to community and updates!</p>`
- XPath: `.lgd-page-section--bg-colour-6.lgd-page-section--padding-top-largest.lgd-page-section--padding-bottom-medium > .padding-horizontal.lgd-container > .layout--onecol.layout.lgd-row > .layout__region--content.lgd-row__full.layout__region > .text > .field--name-localgov-text.field--type-text-long.field--label-hidden > p`

**Failure 2:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<span>Fógra go mbeidh Bainistíocht Tráchta Sealadach ar an L-71764 Béal Locha,&nbsp;Cúil an tSúdaire, Co. Laoise</span>`
- XPath: `.views-row:nth-child(1) > .lgd-teaser.lgd-teaser--localgov-news-article.node--type-localgov-news-article > .lgd-teaser__content.lgd-teaser__content--localgov-news-article > h3 > a[rel="bookmark"] > span`

**Failure 3:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<span>Notification of Temporary Traffic Management at the following location L-71764 Baylough Bridge, Portarlington, Co. Laois</span>`
- XPath: `.views-row:nth-child(2) > .lgd-teaser.lgd-teaser--localgov-news-article.node--type-localgov-news-article > .lgd-teaser__content.lgd-teaser__content--localgov-news-article > h3 > a[rel="bookmark"] > span`

**Failure 4:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<span>Notification of Temporary Traffic Management at the following location R-434 Moyne, Durrow, Co. Laois</span>`
- XPath: `.views-row:nth-child(3) > .lgd-teaser.lgd-teaser--localgov-news-article.node--type-localgov-news-article > .lgd-teaser__content.lgd-teaser__content--localgov-news-article > h3 > a[rel="bookmark"] > span`

**Failure 5:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<span>Notification of temporary road closure at L-3856 Shanragh, Co. Laois.</span>`
- XPath: `.views-row:nth-child(4) > .lgd-teaser.lgd-teaser--localgov-news-article.node--type-localgov-news-article > .lgd-teaser__content.lgd-teaser__content--localgov-news-article > h3 > a[rel="bookmark"] > span`

*... and 1 more failures for this rule*

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">       Skip to main content     </a>`
- XPath: `.focusable`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="banner__image">`
- XPath: `.banner__image`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="field field--name-field-banner-text field--type-text-long field--label-hidden field__item"><h2>Welcome to</h2><h1>Laois County Council</h1><p>How can we help you?</p></div>`
- XPath: `.field--name-field-banner-text`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="js-form-item form-item js-form-type-textfield form-item-s js-form-item-s">`
- XPath: `.js-form-item`

### https://southwark.gov.uk

#### Rule: [label-content-name-mismatch](https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="https://services.southwark.gov.uk/mysouthwark/" class="ext" data-extlink="" target="_blank" rel="noopener noreferrer" title="(opens in a new window)" aria-label="(opens in a new window)">`
- XPath: `.menu--main > .menu-item > a[aria-label="(opens in a new window)"][title="(opens in a new window)"][data-extlink=""]`

**Failure 2:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="https://moderngov.southwark.gov.uk/mgMemberIndex.aspx?bcr=1" class="ext" data-extlink="" target="_blank" rel="noopener noreferrer" title="(opens in a new window)" aria-label="(opens in a new window)">`
- XPath: `.menu-item:nth-child(3) > a[aria-label="(opens in a new window)"][title="(opens in a new window)"][data-extlink=""]`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">       Skip to main content     </a>`
- XPath: `.focusable`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-12
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a target="_blank" href="https://translate.google.com/" class="google-translate-icon ext" aria-label="powered by Google Translate" data-extlink="" rel="noopener noreferrer" title="(opens in a new window)">`
- XPath: `.google-translate-icon`

### https://www.royalgreenwich.gov.uk/

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <html> element must have a lang attribute
- HTML: `<html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Document should have one main landmark
- HTML: `<html>`
- XPath: `html`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<h1>403 ERROR</h1>`
- XPath: `h1`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<h2>The request could not be satisfied.</h2>`
- XPath: `h2`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<pre>Generated by cloudfront (CloudFront) Request ID: MSmtWjEmGWGHRykjy3jdIbuWeeWc4utjQl8LkJoWmdKBeXY1alt3gA== </pre>`
- XPath: `pre`

### https://northumberland.gov.uk/

#### Rule: [color-contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<span class="date">26 November 2026</span>`
- XPath: `.view-ncc-homepage-news-featured-items-with-image > .view-content > .views-row:nth-child(1) > article > .card-item-link > .content > .date`

**Failure 2:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<span class="date">15 November 2026</span>`
- XPath: `a[href$="consultations-and-events"] > .content > .date`

**Failure 3:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<span class="date">11 December 2026</span>`
- XPath: `.view-ncc-homepage-news-featured-items-with-image > .view-content > .views-row:nth-child(3) > article > .card-item-link > .content > .date`

**Failure 4:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<span class="date">09 December 2026</span>`
- XPath: `a[href$="water-safety-winter"] > .content > .date`

**Failure 5:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<span class="date">09 December 2026</span>`
- XPath: `a[href$="signage-revamp-village"] > .content > .date`

*... and 2 more failures for this rule*

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div id="silktide-banner" class="bottomRight">`
- XPath: `#silktide-banner`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable">       Skip to main content     </a>`
- XPath: `.focusable`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="hero__overlay">`
- XPath: `.hero__overlay`

### https://galwaycity.ie/

#### Rule: [page-has-heading-one](https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Page should contain a level-one heading
- HTML: `<html lang="en" dir="ltr" class="sticky-header-html js" style="--lgd-sticky-header-position: 0px; --lgd-sticky-header-height: 100px;">`
- XPath: `html`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">       Skip to main content     </a>`
- XPath: `.focusable`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="lgd-region lgd-region--banner region region-banner">`
- XPath: `.lgd-region--banner`

### https://www.ipswich.gov.uk/

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="lgd-region lgd-region--banner region region-banner">`
- XPath: `.lgd-region--banner`

### https://www.eastcambs.gov.uk

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <html> element must have a lang attribute
- HTML: `<html><head><title>403 Forbidden</title></head> <body> <center><h1>403 Forbidden</h1></center>         </body></html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Document should have one main landmark
- HTML: `<html><head><title>403 Forbidden</title></head> <body> <center><h1>403 Forbidden</h1></center>         </body></html>`
- XPath: `html`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<center><h1>403 Forbidden</h1></center>`
- XPath: `center`

### https://www.tamworth.gov.uk

#### Rule: [page-has-heading-one](https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Page should contain a level-one heading
- HTML: `<html lang="en" dir="ltr" class="sticky-header-html js" style="--lgd-sticky-header-position: 0px; --lgd-sticky-header-height: 116px;">`
- XPath: `html`

**Failure 2:**
- First identified: 2026-12-12
- Message: Page should contain a level-one heading
- HTML: `<html lang="en" class="overflow-hidden h-full w-full">`
- XPath: `#connect-frame`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="lgd-region lgd-region--banner region region-banner">`
- XPath: `.lgd-region--banner`

### https://argyll-bute.gov.uk/

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">       Skip to main content     </a>`
- XPath: `.focusable`

### https://www.canterbury.gov.uk/

#### Rule: [label-title-only](https://dequeuniversity.com/rules/axe/4.14/label-title-only?application=playwright)
**Impact**: serious

**Failure 1:**
- First identified: 2026-12-12
- Message: Form elements should have a visible label
- HTML: `<input title="Search" autocomplete="off" data-drupal-selector="edit-search-query" type="text" id="edit-search-query--2" name="search_query" value="" size="60" maxlength="128" placeholder="Search" class="form-text required" required="required" aria-required="true">`
- XPath: `#edit-search-query--2`

**Failure 2:**
- First identified: 2026-12-12
- Message: Form elements should have a visible label
- HTML: `<input title="Search" autocomplete="off" data-drupal-selector="edit-search-query" type="text" id="edit-search-query" name="search_query" value="" size="60" maxlength="128" placeholder="Search" class="form-text required" required="required" aria-required="true">`
- XPath: `#edit-search-query`

#### Rule: [landmark-no-duplicate-contentinfo](https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-contentinfo?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Document should not have more than one contentinfo landmark
- HTML: `<div class="eu-cookie-compliance-banner eu-cookie-compliance-banner-info eu-cookie-compliance-banner--categories cookies-notice" role="contentinfo" aria-label="cookienotice" aria-hidden="false">`
- XPath: `.eu-cookie-compliance-banner`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">       Skip to main content     </a>`
- XPath: `.focusable`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="localgov-alert-banner__content">`
- XPath: `.localgov-alert-banner__content`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="banner__image">`
- XPath: `.banner__image`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="field field--name-localgov-title field--type-string field--label-above field__item"> 	<h1>Welcome to 		<span class="banner-title-name">Canterbury</span> 	</h1></div>`
- XPath: `.field--name-localgov-title`

**Failure 5:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="js-form-item form-item js-form-type-textfield form-item-search-query js-form-item-search-query form-no-label">`
- XPath: `#batch-job-form > .js-form-item.form-item.js-form-type-textfield`

### https://cumberland.gov.uk/

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<h1>Welcome to Cumberland</h1>`
- XPath: `h1`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="js-form-item form-item js-form-type-textfield form-item-s js-form-item-s">`
- XPath: `.js-form-type-textfield`

### https://www.easthants.gov.uk/

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="field field--name-field-landing-banner field--type-entity-reference field--label-hidden field__item">`
- XPath: `.field--name-field-landing-banner`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div id="block-ehdc-theme-homepagebannercontent" class="block block-block-content block-block-content11a73b7a-c7d1-4bc7-9f28-d2a74be1554b">`
- XPath: `#block-ehdc-theme-homepagebannercontent`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<input placeholder="Search" data-drupal-selector="edit-s" data-search-api-auto...="localgov_sitewide_se..." class="form-autocomplete fo..." data-autocomplete-pa...="/search_api_autocomp..." type="text" id="edit-s" name="s" value="" size="30" maxlength="128" required="required" ...>`
- XPath: `#edit-s`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="field field--name-field-landing-banner field--type-entity-reference field--label-hidden field__item">`
- XPath: `.field--name-field-landing-banner`

### https://www.essex.gov.uk/

#### Rule: [label-title-only](https://dequeuniversity.com/rules/axe/4.14/label-title-only?application=playwright)
**Impact**: serious

**Failure 1:**
- First identified: 2026-12-12
- Message: Form elements should have a visible label
- HTML: `<input title="Enter the terms you ..." autocomplete="off" placeholder="Search Essex County ..." onfocus="this.placeholder = '..." onblur="this.placeholder = '..." data-drupal-selector="edit-search-keys" type="text" id="edit-search-keys" name="search_keys" value="" size="60" maxlength="128" ...>`
- XPath: `#edit-search-keys`

#### Rule: [landmark-no-duplicate-contentinfo](https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-contentinfo?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Document should not have more than one contentinfo landmark
- HTML: `<div class="eu-cookie-compliance-banner eu-cookie-compliance-banner-info eu-cookie-compliance-banner--categories cookies-notice" role="contentinfo" aria-label="cookienotice" aria-hidden="false">`
- XPath: `.eu-cookie-compliance-banner`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">       Skip to main content     </a>`
- XPath: `.focusable`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="banner__image">`
- XPath: `.banner__image`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<h1 class="page-title">Welcome to Essex</h1>`
- XPath: `h1`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<h2>Search</h2>`
- XPath: `#block-ecc-theme-gov-cludosearchblock > h2`

### https://www.lbhf.gov.uk/

#### Rule: [label-content-name-mismatch](https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<button class="lgd-header__toggle lgd-header__toggle--primary" data-target="lgd-header__nav--primary" aria-controls="lgd-header__nav--primary" aria-expanded="false" aria-label="Toggle Primary Navigation" data-header-aside-menu="">`
- XPath: `.lgd-header__toggle--primary`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<div data-parent-id="our-services-id" class="lgd-header__nav lbhf-header-drawer-item lbhf-header-drawer-item__sm" id="our-services-drawer" tabindex="-1" aria-labelledby="our-services-id" role="region">`
- XPath: `#our-services-drawer`

#### Rule: [page-has-heading-one](https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Page should contain a level-one heading
- HTML: `<html lang="en" dir="ltr" prefix="og: https://ogp.me/ns#" class="sticky-header-html">`
- XPath: `html`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">       Skip to main content     </a>`
- XPath: `.focusable`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-12
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<button class="lbhf-menu-horizontal-header__link lbhf-menu-horizontal-header__link--chevron closed">                 <span>Menu</span>               </button>`
- XPath: `.lbhf-menu-horizontal-header__link`

**Failure 2:**
- First identified: 2026-12-12
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="/apply-it" data-drupal-link-system-path="node/6440">Apply for it</a>`
- XPath: `#our-services-drawer > .navigation--lbhf-do-it-online.block-menu[aria-labelledby="block-doitonline-menu"] > .menu--lbhf_do_it_online.menu > .menu-item:nth-child(1) > a[href$="apply-it"][data-drupal-link-system-path="node/6440"]`

**Failure 3:**
- First identified: 2026-12-12
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="/book-it" data-drupal-link-system-path="node/6437">Book it</a>`
- XPath: `#our-services-drawer > .navigation--lbhf-do-it-online.block-menu[aria-labelledby="block-doitonline-menu"] > .menu--lbhf_do_it_online.menu > .menu-item:nth-child(2) > a[href$="book-it"][data-drupal-link-system-path="node/6437"]`

**Failure 4:**
- First identified: 2026-12-12
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="/check-it" data-drupal-link-system-path="node/6439">Check it</a>`
- XPath: `#our-services-drawer > .navigation--lbhf-do-it-online.block-menu[aria-labelledby="block-doitonline-menu"] > .menu--lbhf_do_it_online.menu > .menu-item:nth-child(3) > a[href$="check-it"][data-drupal-link-system-path="node/6439"]`

**Failure 5:**
- First identified: 2026-12-12
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="/secure-online-payments" data-drupal-link-system-path="node/6423">Pay it</a>`
- XPath: `#our-services-drawer > .navigation--lbhf-do-it-online.block-menu[aria-labelledby="block-doitonline-menu"] > .menu--lbhf_do_it_online.menu > .menu-item:nth-child(4) > a[href$="secure-online-payments"][data-drupal-link-system-path="node/6423"]`

*... and 44 more failures for this rule*

### https://www.hart.gov.uk/

#### Rule: [label-content-name-mismatch](https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="https://ip.e-paycapi..." class="ext" data-extlink="" aria-label="(link is external)" target="_blank" rel="noopener nofollow no..." title="(opens in a new wind..." data-once="extlink-accessibilit...">`
- XPath: `.field__item:nth-child(1) > .paragraph--type--service-pull-out-card.paragraph.paragraph--view-mode--default > .field--name-topic-list-links.localgov-topics--localgov-services-sublanding.field--type-link > .field__items > .field__item:nth-child(1) > p > .ext[data-extlink=""][aria-label="(link is external)"]`

**Failure 2:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="https://ip.e-paycapi..." class="ext" data-extlink="" aria-label="(link is external)" target="_blank" rel="noopener nofollow no..." title="(opens in a new wind..." data-once="extlink-accessibilit...">`
- XPath: `h3 > .ext[data-extlink=""][aria-label="(link is external)"]`

**Failure 3:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="https://ip.e-paycapi..." class="ext" data-extlink="" aria-label="(link is external)" target="_blank" rel="noopener nofollow no..." title="(opens in a new wind..." data-once="extlink-accessibilit...">`
- XPath: `.field__item:nth-child(4) > .paragraph--type--service-pull-out-card.paragraph.paragraph--view-mode--default > .field--name-topic-list-links.localgov-topics--localgov-services-sublanding.field--type-link > .field__items > .field__item:nth-child(1) > p > .ext[data-extlink=""][aria-label="(link is external)"]`

**Failure 4:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="https://ip.e-paycapi..." class="ext" data-extlink="" aria-label="(link is external)" target="_blank" rel="noopener nofollow no..." title="(opens in a new wind..." data-once="extlink-accessibilit...">`
- XPath: `.field__item:nth-child(3) > p > .ext[data-extlink=""][aria-label="(link is external)"]`

**Failure 5:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="https://ip.e-paycapi..." class="ext" data-extlink="" aria-label="(link is external)" target="_blank" rel="noopener nofollow no..." title="(opens in a new wind..." data-once="extlink-accessibilit...">`
- XPath: `.field__item:nth-child(4) > p > .ext[data-extlink=""][aria-label="(link is external)"]`

*... and 1 more failures for this rule*

#### Rule: [page-has-heading-one](https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Page should contain a level-one heading
- HTML: `<html lang="en" dir="ltr" class="sticky-header-html js" style="--lgd-sticky-header-position: 0px; --lgd-sticky-header-height: 93px;">`
- XPath: `html`

### https://www.havant.gov.uk/

#### Rule: [aria-dialog-name](https://dequeuniversity.com/rules/axe/4.14/aria-dialog-name?application=playwright)
**Impact**: serious

**Failure 1:**
- First identified: 2026-12-12
- Message: ARIA dialog and alertdialog nodes should have an accessible name
- HTML: `<div id="prefix-overlay-outer" tabindex="0" role="dialog" aria-labelledby="#prefix-overlay-header" aria-describedby="#prefix-overlay-step1" style="height: 349px;">`
- XPath: `#prefix-overlay-outer`

#### Rule: [color-contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<div class="field field--name-localgov-news-date field--type-datetime field--label-hidden field__item">11 December 2026</div>`
- XPath: `.views-row:nth-child(1) > a[rel="bookmark"] > .wlgd-news-card > .node--type-localgov-news-article.node--view-mode-news-list > .field--name-localgov-news-date.field--type-datetime.field--label-hidden`

**Failure 2:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<div class="field field--name-localgov-news-date field--type-datetime field--label-hidden field__item">10 December 2026</div>`
- XPath: `.views-row:nth-child(2) > a[rel="bookmark"] > .wlgd-news-card > .node--type-localgov-news-article.node--view-mode-news-list > .field--name-localgov-news-date.field--type-datetime.field--label-hidden`

**Failure 3:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<div class="field field--name-localgov-news-date field--type-datetime field--label-hidden field__item">10 December 2026</div>`
- XPath: `.views-row:nth-child(3) > a[rel="bookmark"] > .wlgd-news-card > .node--type-localgov-news-article.node--view-mode-news-list > .field--name-localgov-news-date.field--type-datetime.field--label-hidden`

**Failure 4:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<a href="/news">See More News</a>`
- XPath: `a[href$="news"]`

**Failure 5:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<button class="more-services lgd-header__toggle-icon">Show more services</button>`
- XPath: `.more-services`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="field field--name-field-landing-banner field--type-entity-reference field--label-hidden field__item">`
- XPath: `.field--name-field-landing-banner`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div id="block-havant-theme-homepagebannercontent" class="block block-block-content block-block-content11a73b7a-c7d1-4bc7-9f28-d2a74be1554b">`
- XPath: `#block-havant-theme-homepagebannercontent`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<input placeholder="Search" data-drupal-selector="edit-s" type="text" id="edit-s" name="s" value="" size="30" maxlength="128" class="form-text required" required="required" aria-required="true">`
- XPath: `#edit-s`

### https://www.northyorks.gov.uk/

#### Rule: [label-title-only](https://dequeuniversity.com/rules/axe/4.14/label-title-only?application=playwright)
**Impact**: serious

**Failure 1:**
- First identified: 2026-12-12
- Message: Form elements should have a visible label
- HTML: `<input title="Search" data-drupal-selector="edit-keys" placeholder="Search our website" id="edit-keys--AEaHeqOW9_U" type="search" name="keys" value="" size="15" maxlength="128" class="form-search" style="background: rgb(255, 255, 255);">`
- XPath: `#edit-keys--AEaHeqOW9_U`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div id="block-nyccfrontpagequickactions" class="frontpage-quickactions block block-block-content block-block-contentc440986d-db47-4f2c-9348-b3ac6b93a7d7">`
- XPath: `#block-nyccfrontpagequickactions`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="localgov-alert-banner__content">`
- XPath: `.localgov-alert-banner__content`

### https://www.rutland.gov.uk/

#### Rule: [image-redundant-alt](https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright)
**Impact**: minor

**Failure 1:**
- First identified: 2026-12-12
- Message: Alternative text of images should not be repeated as text
- HTML: `<img loading="lazy" src="/sites/default/files/styles/footer_icons/public/2022-09/group_19.png?itok=caeYrV6F" width="66" height="66" alt="Customer feedback" data-once="allImages">`
- XPath: `img[alt="Customer feedback"]`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<select class="gt_selector notranslate" aria-label="Select Language">`
- XPath: `select`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="title-wrapper">                        <div class="field field--name-field-title field--type-string field--label-hidden field__item"><h1>Welcome to Rutland County Council</h1> </div>                </div>`
- XPath: `.title-wrapper`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<input autocomplete="off" data-drupal-selector="edit-search-keys" type="text" id="edit-search-keys--2" name="search_keys" value="" size="60" maxlength="128" placeholder="Search" class="form-text">`
- XPath: `#edit-search-keys--2`

### https://www.tipperarycoco.ie/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-12
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://westmorlandandfurness.gov.uk/

#### Rule: [landmark-no-duplicate-banner](https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-banner?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Document should not have more than one banner landmark
- HTML: `<header class="lgd-header" aria-label="Navigation" data-once="allStickyHeaders">`
- XPath: `header`

**Failure 2:**
- First identified: 2026-12-12
- Message: Document should not have more than one banner landmark
- HTML: `<header class="lgd-header" aria-label="Navigation" data-once="allStickyHeaders">`
- XPath: `header`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="rc-anchor-invisible-text"><span>protected by <strong>reCAPTCHA</strong></span><div class="rc-anchor-pt"></div></div>`
- XPath: `iframe[title="reCAPTCHA"]`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="rc-anchor-invisible-text"><span>protected by <strong>reCAPTCHA</strong></span><div class="rc-anchor-pt"></div></div>`
- XPath: `iframe[title="reCAPTCHA"]`

### https://www.wirral.gov.uk/

#### Rule: [color-contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<span class="checkbox-toggle-off" aria-hidden="true">Off</span>`
- XPath: `.checkbox-toggle-off`

**Failure 2:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<div class="skiptranslate goog-te-gadget" dir="ltr" style="">`
- XPath: `.goog-te-gadget`

**Failure 3:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<a class="VIpgJd-ZVi9od-l4eHX-hSRGPd" href="https://translate.google.com" target="_blank"><img src="https://www.gstatic.com/images/branding/googlelogo/1x/googlelogo_color_42x16dp.png" width="37px" height="14px" style="padding-right: 3px" alt="Google Translate">Translate</a>`
- XPath: `.VIpgJd-ZVi9od-l4eHX-hSRGPd`

#### Rule: [image-alt](https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright)
**Impact**: critical
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Images must have alternative text
- HTML: `<img loading="lazy" src="https://wirralview.com/sites/default/files/styles/teaser_compact_extra_large/public/2025-03/youthmarket150325-39_900x500.jpg?h=d1ee6398&amp;itok=p8hHrscD" width="1170" height="600" class="img-fluid" data-clarity-loaded="rniqjv">`
- XPath: `img[data-clarity-loaded="rniqjv"]`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">       Skip to main content     </a>`
- XPath: `.visually-hidden`

### https://www.wokingham.gov.uk/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Heading levels should only increase by one
- HTML: `<h4 class="heading heading--small">             Connect with us       </h4>`
- XPath: `h4`

#### Rule: [label-content-name-mismatch](https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<button type="button" aria-label="more information about our Cookie policy" class="find-more-button eu-cookie-compliance-more-button find-more-button-processed" tabindex="0">More info</button>`
- XPath: `.find-more-button`

#### Rule: [landmark-contentinfo-is-top-level](https://dequeuniversity.com/rules/axe/4.14/landmark-contentinfo-is-top-level?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Contentinfo landmark should not be contained in another landmark
- HTML: `<div data-dismiss-alert-token="alert-93--1ed811f4a8c0096fc8842e268faf4d9643e71adc" class="alert alert--announcement hidden" role="contentinfo">`
- XPath: `.alert`

#### Rule: [landmark-no-duplicate-contentinfo](https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-contentinfo?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Document should not have more than one contentinfo landmark
- HTML: `<div data-dismiss-alert-token="alert-93--1ed811f4a8c0096fc8842e268faf4d9643e71adc" class="alert alert--announcement hidden" role="contentinfo">`
- XPath: `.alert`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<div data-dismiss-alert-token="alert-93--1ed811f4a8c0096fc8842e268faf4d9643e71adc" class="alert alert--announcement hidden" role="contentinfo">`
- XPath: `.alert`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="footer-banner__text">         <h2 class="heading heading--main">             Sign up to the Wokingham Borough Council Newsletter       </h2>                <p class="paragraph">       Get the latest news and updates within the area.   </p>           </div>`
- XPath: `.footer-banner__text`

### https://southhams.gov.uk/

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Document should have one main landmark
- HTML: `<html lang="en">`
- XPath: `html`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div><h1 tabindex="-1" style="font-weight: normal; color: rgb(221, 107, 16); outline-color: rgba(0, 0, 0, 0);">Let's confirm you are human</h1></div>`
- XPath: `div:nth-child(3)`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div id="root-instructions" style="text-align: initial; align-self: center; line-height: 22px;"><p>Complete the security check before continuing. This step verifies that you are not a bot, which helps to protect your account and prevent spam.</p></div>`
- XPath: `#root-instructions`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<label for="amzn-captcha-lang-select" style="font-size: 0.875em; flex-basis: 100%;">Select language</label>`
- XPath: `label`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<select class="amzn-captcha-lang-selector" id="amzn-captcha-lang-select">`
- XPath: `#amzn-captcha-lang-select`

### https://westdevon.gov.uk/

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Document should have one main landmark
- HTML: `<html lang="en">`
- XPath: `html`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div><h1 tabindex="-1" style="font-weight: normal; color: rgb(221, 107, 16); outline-color: rgba(0, 0, 0, 0);">Let's confirm you are human</h1></div>`
- XPath: `div:nth-child(3)`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div id="root-instructions" style="text-align: initial; align-self: center; line-height: 22px;"><p>Complete the security check before continuing. This step verifies that you are not a bot, which helps to protect your account and prevent spam.</p></div>`
- XPath: `#root-instructions`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<label for="amzn-captcha-lang-select" style="font-size: 0.875em; flex-basis: 100%;">Select language</label>`
- XPath: `label`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<select class="amzn-captcha-lang-selector" id="amzn-captcha-lang-select">`
- XPath: `#amzn-captcha-lang-select`

### https://www.northdevon.gov.uk

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="localgov-alert-banner__content">`
- XPath: `.padding-horizontal.lgd-container > .localgov-alert-banner__inner > .localgov-alert-banner__content`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="field field--name-localgov-image field--type-entity-reference field--label-hidden field__item">`
- XPath: `.field--name-localgov-image`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<input data-drupal-selector="edit-s" placeholder="Search" type="text" id="edit-s" name="s" value="" size="30" maxlength="128" class="form-text required" required="required">`
- XPath: `#edit-s`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="lgd-region lgd-region--pre-footer region region-pre-footer">`
- XPath: `.lgd-region--pre-footer`

**Failure 5:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="localgov-alert-banner__content">`
- XPath: `.padding-horizontal.lgd-container > .localgov-alert-banner__inner > .localgov-alert-banner__content`

*... and 2 more failures for this rule*

### https://www.southkesteven.gov.uk/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Heading levels should only increase by one
- HTML: `<h4 class="field--name-field-display-title">           <span>Council’s partnership delivers social value for new DIY-ers</span>          </h4>`
- XPath: `.views-row.lgd-row__one-third:nth-child(1) > .node--type-localgov-news-article.lgd-teaser.lgd-teaser--localgov-news-article > .card-link > .lgd-teaser__content.lgd-teaser__content--localgov-news-article > .text-wrapper > h4`

#### Rule: [image-redundant-alt](https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright)
**Impact**: minor

**Failure 1:**
- First identified: 2026-12-12
- Message: Alternative text of images should not be repeated as text
- HTML: `<img loading="lazy" src="/sites/default/files/styles/manual_crop_28_9/public/2026-12/HEP%20homepage2_1.png?itok=RtLlaP24" width="917" height="927" alt="Household Energy Payment 2027" data-once="allImages">`
- XPath: `img[width="917"]`

#### Rule: [link-name](https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Links must have discernible text
- HTML: `<a class="social-media-link-icon--facebook" href="https://www.facebook.com/southkdc">         <span class="fab fa-facebook fa-2x"></span>       </a>`
- XPath: `.social-media-link-icon--facebook`

**Failure 2:**
- First identified: 2026-12-12
- Message: Links must have discernible text
- HTML: `<a class="social-media-link-icon--twitter" href="https://x.com/southkesteven">         <span class="fab fa-x-twitter fa-2x"></span>       </a>`
- XPath: `.social-media-link-icon--twitter`

**Failure 3:**
- First identified: 2026-12-12
- Message: Links must have discernible text
- HTML: `<a class="social-media-link-icon--instagram" href="https://www.instagram.com/discoversouthk">         <span class="fab fa-instagram fa-2x"></span>       </a>`
- XPath: `.social-media-link-icon--instagram`

**Failure 4:**
- First identified: 2026-12-12
- Message: Links must have discernible text
- HTML: `<a class="social-media-link-icon--linkedin" href="https://www.linkedin.com/company/south-kesteven-council">         <span class="fab fa-linkedin fa-2x"></span>       </a>`
- XPath: `.social-media-link-icon--linkedin`

**Failure 5:**
- First identified: 2026-12-12
- Message: Links must have discernible text
- HTML: `<a class="social-media-link-icon--youtube" href="https://www.youtube.com/@SouthKestevenGovUK">         <span class="fab fa-youtube fa-2x"></span>       </a>`
- XPath: `.social-media-link-icon--youtube`

#### Rule: [page-has-heading-one](https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Page should contain a level-one heading
- HTML: `<html lang="en" dir="ltr" class="sticky-header-html js" style="--lgd-sticky-header-position: 0px; --lgd-sticky-header-height: 121px;">`
- XPath: `html`

### https://www.sstaffs.gov.uk/

#### Rule: [aria-dialog-name](https://dequeuniversity.com/rules/axe/4.14/aria-dialog-name?application=playwright)
**Impact**: serious

**Failure 1:**
- First identified: 2026-12-12
- Message: ARIA dialog and alertdialog nodes should have an accessible name
- HTML: `<div id="prefix-overlay-outer" tabindex="0" role="dialog" aria-modal="true" aria-describedby="prefix-overlay-step1">`
- XPath: `#prefix-overlay-outer`

#### Rule: [color-contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<input type="submit" value="Subscribe" id="prefix-submitButton">`
- XPath: `#prefix-submitButton`

#### Rule: [meta-viewport-large](https://dequeuniversity.com/rules/axe/4.14/meta-viewport-large?application=playwright)
**Impact**: minor

**Failure 1:**
- First identified: 2026-12-12
- Message: Users should be able to zoom and scale the text up to 500%
- HTML: `<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=2.0, user-scalable=yes">`
- XPath: `meta[name="viewport"]:nth-child(29)`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">       Skip to main content     </a>`
- XPath: `.focusable`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="localgov-alert-banner__content">`
- XPath: `.localgov-alert-banner__content`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="email-alerts--text"><h3 class="email-alerts--heading h5">Stay connected</h3> <p>Sign up to receive news and updates from South Staffordshire Council</p> </div>`
- XPath: `.email-alerts--text`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="js-form-item form-item js-form-type-email form-item-email js-form-item-email form-no-label">`
- XPath: `.js-form-type-email`

**Failure 5:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<h2>A-Z of services</h2>`
- XPath: `#block-atoz > h2`

*... and 1 more failures for this rule*

### https://www.knowsley.gov.uk/

#### Rule: [empty-heading](https://dequeuniversity.com/rules/axe/4.14/empty-heading?application=playwright)
**Impact**: minor

**Failure 1:**
- First identified: 2026-12-12
- Message: Headings should not be empty
- HTML: `<h2 class="call-to-action-links-listing__title"></h2>`
- XPath: `.call-to-action-links-listing__title`

#### Rule: [label-content-name-mismatch](https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a class="call-to-action__link ext" href="https://ats-knowsley.jgp.co.uk/vacancies?ga_client_id=9bc5e856-3dcd-488c-9f52-85aff59822ae" data-extlink="" aria-label="(link is external)" target="_blank" rel="noopener" title="(opens in a new window)">`
- XPath: `.call-to-action.paragraph--type--call-to-action.paragraph--view-mode--default > .ext[data-extlink=""][aria-label="(link is external)"]`

**Failure 2:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="https://knowsleyeps.co.uk/" class="ext" data-extlink="" aria-label="(link is external)" target="_blank" rel="noopener" title="(opens in a new window)">`
- XPath: `a[href$="knowsleyeps.co.uk/"]`

**Failure 3:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="https://yourlibrary.knowsley.gov.uk/" class="ext" data-extlink="" aria-label="(link is external)" target="_blank" rel="noopener" title="(opens in a new window)">`
- XPath: `.menu-item:nth-child(9) > .ext[data-extlink=""][aria-label="(link is external)"]`

**Failure 4:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="https://www.thelivewelldirectory.com/" class="ext" data-extlink="" aria-label="(link is external)" target="_blank" rel="noopener" title="(opens in a new window)">`
- XPath: `.menu-item:nth-child(12) > .ext[data-extlink=""][aria-label="(link is external)"]`

#### Rule: [landmark-no-duplicate-contentinfo](https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-contentinfo?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Document should not have more than one contentinfo landmark
- HTML: `<div class="eu-cookie-compliance-banner eu-cookie-compliance-banner-info eu-cookie-compliance-banner--categories cookies-notice" role="contentinfo" aria-label="cookienotice" aria-hidden="false">`
- XPath: `.eu-cookie-compliance-banner`

#### Rule: [link-name](https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Links must have discernible text
- HTML: `<a class="social-media-link-icon--facebook" href="https://www.facebook.com/knowsley.council">         <span class="fab fa-facebook fa-2x"></span>       </a>`
- XPath: `.social-media-link-icon--facebook`

**Failure 2:**
- First identified: 2026-12-12
- Message: Links must have discernible text
- HTML: `<a class="social-media-link-icon--youtube" href="https://www.youtube.com/knowsleycouncil">         <span class="fab fa-youtube fa-2x"></span>       </a>`
- XPath: `.social-media-link-icon--youtube`

**Failure 3:**
- First identified: 2026-12-12
- Message: Links must have discernible text
- HTML: `<a class="social-media-link-icon--instagram" href="https://www.instagram.com/knowsleycouncil">         <span class="fab fa-instagram fa-2x"></span>       </a>`
- XPath: `.social-media-link-icon--instagram`

**Failure 4:**
- First identified: 2026-12-12
- Message: Links must have discernible text
- HTML: `<a class="social-media-link-icon--pinterest" href="https://www.pinterest.com/knowsleycouncil">         <span class="fab fa-pinterest fa-2x"></span>       </a>`
- XPath: `.social-media-link-icon--pinterest`

**Failure 5:**
- First identified: 2026-12-12
- Message: Links must have discernible text
- HTML: `<a class="social-media-link-icon--flickr" href="https://www.flickr.com/photos/knowsleycouncil">         <span class="fab fa-flickr fa-2x"></span>       </a>`
- XPath: `.social-media-link-icon--flickr`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">       Skip to main content     </a>`
- XPath: `.focusable`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="banner__image">`
- XPath: `.banner__image`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<span class="heading-intro">Welcome,</span>`
- XPath: `.heading-intro`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<h1 class="page-title">How can we help?</h1>`
- XPath: `h1`

**Failure 5:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="js-form-item form-item js-form-type-search-api-autocomplete form-item-s js-form-item-s">`
- XPath: `.js-form-item`

#### Rule: [role-img-alt](https://dequeuniversity.com/rules/axe/4.14/role-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: [role="img"] and [role="image"] elements must have alternative text
- HTML: `<span class="fa-ext extlink" role="img" aria-hidden="false"><span class="fa fa-external-link" data-extlink-placement="append"></span></span>`
- XPath: `.call-to-action.paragraph--type--call-to-action.paragraph--view-mode--default > .ext[data-extlink=""][aria-label="(link is external)"] > .fa-ext.extlink[role="img"]`

**Failure 2:**
- First identified: 2026-12-12
- Message: [role="img"] and [role="image"] elements must have alternative text
- HTML: `<span class="fa-ext extlink" role="img" aria-hidden="false"><span class="fa fa-external-link" data-extlink-placement="append"></span></span>`
- XPath: `a[href$="knowsleyeps.co.uk/"] > .fa-ext.extlink[role="img"]`

**Failure 3:**
- First identified: 2026-12-12
- Message: [role="img"] and [role="image"] elements must have alternative text
- HTML: `<span class="fa-ext extlink" role="img" aria-hidden="false"><span class="fa fa-external-link" data-extlink-placement="append"></span></span>`
- XPath: `.menu-item:nth-child(9) > .ext[data-extlink=""][aria-label="(link is external)"] > .fa-ext.extlink[role="img"]`

**Failure 4:**
- First identified: 2026-12-12
- Message: [role="img"] and [role="image"] elements must have alternative text
- HTML: `<span class="fa-ext extlink" role="img" aria-hidden="false"><span class="fa fa-external-link" data-extlink-placement="append"></span></span>`
- XPath: `.menu-item:nth-child(12) > .ext[data-extlink=""][aria-label="(link is external)"] > .fa-ext.extlink[role="img"]`

### https://new.calderdale.gov.uk/

#### Rule: [aria-allowed-role](https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright)
**Impact**: minor

**Failure 1:**
- First identified: 2026-12-12
- Message: ARIA role should be appropriate for the element
- HTML: `<li class="splide__slide cmbc-carousel_item is-active is-visible" id="carousel-mxk0u15janql5-slide01" role="group" aria-roledescription="slide" aria-label="1 of 5" style="width: calc(100%);">`
- XPath: `#carousel-mxk0u15janql5-slide01`

#### Rule: [color-contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<span class="oit-inlay-header-title-text" data-bind="           text: strings.title,           visible: strings.title,         ">Web chat</span>`
- XPath: `#chatInlay`

#### Rule: [frame-title](https://dequeuniversity.com/rules/axe/4.14/frame-title?application=playwright)
**Impact**: serious
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Frames must have an accessible name
- HTML: `<iframe src="javascript:false" title="" role="presentation" style="position: absolute; width: 0px; height: 0px; border: 0px;"></iframe>`
- XPath: `#chatInlay`

#### Rule: [label-content-name-mismatch](https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a id="title-link" href="#" class="oit-inlay-header-title" data-bind="         attr: { 'aria-label': strings.maximizeAriaLabel }       " aria-label="Live chat is available. Press enter to maximize the live chat window">`
- XPath: `#chatInlay`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<p>We use cookies to improve your experience on our website.</p>`
- XPath: `#stcm-banner > p`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="localgov-alert-banner__content">`
- XPath: `.localgov-alert-banner__content`

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg data-fa-pseudo-element="::after" data-prefix="fas" data-icon="chevron-right" class="svg-inline--fa fa-chevron-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" data-fa-i2svg="" alt="">`
- XPath: `a[href="/node/44"] > .fa-chevron-right[data-fa-pseudo-element="::after"][data-icon="chevron-right"]`

**Failure 2:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg data-fa-pseudo-element="::after" data-prefix="fas" data-icon="chevron-right" class="svg-inline--fa fa-chevron-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" data-fa-i2svg="" alt="">`
- XPath: `a[href="/node/616"] > .fa-chevron-right[data-fa-pseudo-element="::after"][data-icon="chevron-right"]`

**Failure 3:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg data-fa-pseudo-element="::after" data-prefix="fas" data-icon="chevron-right" class="svg-inline--fa fa-chevron-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" data-fa-i2svg="" alt="">`
- XPath: `a[href="/node/722"] > .fa-chevron-right[data-fa-pseudo-element="::after"][data-icon="chevron-right"]`

**Failure 4:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg data-fa-pseudo-element="::after" data-prefix="fas" data-icon="chevron-right" class="svg-inline--fa fa-chevron-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" data-fa-i2svg="" alt="">`
- XPath: `a[href="/node/735"] > .fa-chevron-right[data-fa-pseudo-element="::after"][data-icon="chevron-right"]`

**Failure 5:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg data-fa-pseudo-element="::after" data-prefix="fas" data-icon="chevron-right" class="svg-inline--fa fa-chevron-right" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" data-fa-i2svg="" alt="">`
- XPath: `a[href="/node/1225"] > .fa-chevron-right[data-fa-pseudo-element="::after"][data-icon="chevron-right"]`

*... and 19 more failures for this rule*

### https://www.elmbridge.gov.uk

#### Rule: [landmark-banner-is-top-level](https://dequeuniversity.com/rules/axe/4.14/landmark-banner-is-top-level?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Banner landmark should not be contained in another landmark
- HTML: `<div class="lgd-region lgd-region--header region region-header" role="banner">`
- XPath: `.lgd-region--header`

**Failure 2:**
- First identified: 2026-12-12
- Message: Banner landmark should not be contained in another landmark
- HTML: `<div class="lgd-region lgd-region--content region region-content" role="banner">`
- XPath: `.lgd-region--content`

**Failure 3:**
- First identified: 2026-12-12
- Message: Banner landmark should not be contained in another landmark
- HTML: `<div class="lgd-region lgd-region--content-bottom region region-content-bottom" role="banner">`
- XPath: `.lgd-region--content-bottom`

**Failure 4:**
- First identified: 2026-12-12
- Message: Banner landmark should not be contained in another landmark
- HTML: `<div class="lgd-region lgd-region--footer-first region region-footer-first" role="banner">`
- XPath: `.lgd-region--footer-first`

**Failure 5:**
- First identified: 2026-12-12
- Message: Banner landmark should not be contained in another landmark
- HTML: `<div class="lgd-region lgd-region--footer-second region region-footer-second" role="banner">`
- XPath: `.lgd-region--footer-second`

*... and 1 more failures for this rule*

#### Rule: [landmark-no-duplicate-banner](https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-banner?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Document should not have more than one banner landmark
- HTML: `<header>         <h1 class="visually-hidden">Welcome to Elmbridge.gov.uk</h1>       </header>`
- XPath: `body > header`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<header>         <h1 class="visually-hidden">Welcome to Elmbridge.gov.uk</h1>       </header>`
- XPath: `body > header`

### https://www.bedford.gov.uk/

#### Rule: [aria-dialog-name](https://dequeuniversity.com/rules/axe/4.14/aria-dialog-name?application=playwright)
**Impact**: serious

**Failure 1:**
- First identified: 2026-12-12
- Message: ARIA dialog and alertdialog nodes should have an accessible name
- HTML: `<div id="prefix-overlay-outer" tabindex="0" role="dialog" aria-modal="true" aria-describedby="prefix-overlay-step1">`
- XPath: `#prefix-overlay-outer`

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Heading levels should only increase by one
- HTML: `<h3 class="services-menu-title">Services</h3>`
- XPath: `.services-menu-title`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">       Skip to main content     </a>`
- XPath: `.focusable`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="field field--name-field-landing-banner field--type-entity-reference field--label-hidden field__item">`
- XPath: `.field--name-field-landing-banner`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div id="block-bbc-theme-homepagebannercontent" class="block block-block-content block-block-contentf12e6c3d-df74-44c1-b0c3-99781afd32f8">`
- XPath: `#block-bbc-theme-homepagebannercontent`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<input placeholder="Search" autocomplete="off" data-drupal-selector="edit-s" type="text" id="edit-s" name="s" value="" size="30" maxlength="128" class="form-text required" required="required">`
- XPath: `#edit-s`

### https://www.lbbd.gov.uk/

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <html> element must have a lang attribute
- HTML: `<html><head><title>403 Forbidden</title></head> <body> <center><h1>403 Forbidden</h1></center>         </body></html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Document should have one main landmark
- HTML: `<html><head><title>403 Forbidden</title></head> <body> <center><h1>403 Forbidden</h1></center>         </body></html>`
- XPath: `html`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<center><h1>403 Forbidden</h1></center>`
- XPath: `center`

### https://www.rbkc.gov.uk/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-12
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://www.milton-keynes.gov.uk/

#### Rule: [aria-allowed-role](https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright)
**Impact**: minor

**Failure 1:**
- First identified: 2026-12-12
- Message: ARIA role should be appropriate for the element
- HTML: `<button role="listitem" class="qc-cmp2-list-item-header" aria-label="Opt-Outs" aria-live="polite">`
- XPath: `button[aria-label="Opt-Outs"]`

**Failure 2:**
- First identified: 2026-12-12
- Message: ARIA role should be appropriate for the element
- HTML: `<li id="Google Basic Consents" class="qc-cmp2-list-item qc-cmp2-expanded" role="list">`
- XPath: `#Google\ Basic\ Consents`

**Failure 3:**
- First identified: 2026-12-12
- Message: ARIA role should be appropriate for the element
- HTML: `<button class="qc-cmp2-list-item-header" role="listitem" aria-label="Google consents" aria-live="polite">`
- XPath: `button[aria-label="Google consents"]`

#### Rule: [aria-required-children](https://dequeuniversity.com/rules/axe/4.14/aria-required-children?application=playwright)
**Impact**: critical
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Certain ARIA roles must contain particular children
- HTML: `<li id="Google Basic Consents" class="qc-cmp2-list-item qc-cmp2-expanded" role="list">`
- XPath: `#Google\ Basic\ Consents`

#### Rule: [aria-required-parent](https://dequeuniversity.com/rules/axe/4.14/aria-required-parent?application=playwright)
**Impact**: critical
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Certain ARIA roles must be contained by particular parents
- HTML: `<button role="listitem" class="qc-cmp2-list-item-header" aria-label="Opt-Outs" aria-live="polite">`
- XPath: `button[aria-label="Opt-Outs"]`

**Failure 2:**
- First identified: 2026-12-12
- Message: Certain ARIA roles must be contained by particular parents
- HTML: `<p class="qc-cmp2-list-item-title" role="listitem"><p>Google consents</p></p>`
- XPath: `.qc-cmp2-list-item-title[role="listitem"]`

#### Rule: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Buttons must have discernible text
- HTML: `<button tabindex="0" role="switch" aria-checked="false" class="qc-cmp2-toggle css-w01txj"><div class="toggle"></div><p class="text off" aria-label="Toggle off">OFF</p><p class="text on" aria-label="Toggle on">ON</p></button>`
- XPath: `.qc-cmp2-expandable-info:nth-child(1) > .qc-cmp2-toggle-switch > .qc-cmp2-toggle.css-w01txj[role="switch"]`

**Failure 2:**
- First identified: 2026-12-12
- Message: Buttons must have discernible text
- HTML: `<button tabindex="0" role="switch" aria-checked="false" class="qc-cmp2-toggle css-w01txj"><div class="toggle"></div><p class="text off" aria-label="Toggle off">OFF</p><p class="text on" aria-label="Toggle on">ON</p></button>`
- XPath: `.qc-cmp2-expandable-info:nth-child(2) > .qc-cmp2-toggle-switch > .qc-cmp2-toggle.css-w01txj[role="switch"]`

**Failure 3:**
- First identified: 2026-12-12
- Message: Buttons must have discernible text
- HTML: `<button tabindex="0" role="switch" aria-checked="false" class="qc-cmp2-toggle css-w01txj"><div class="toggle"></div><p class="text off" aria-label="Toggle off">OFF</p><p class="text on" aria-label="Toggle on">ON</p></button>`
- XPath: `.qc-cmp2-expandable-info:nth-child(3) > .qc-cmp2-toggle-switch > .qc-cmp2-toggle.css-w01txj[role="switch"]`

**Failure 4:**
- First identified: 2026-12-12
- Message: Buttons must have discernible text
- HTML: `<button tabindex="0" role="switch" aria-checked="false" class="qc-cmp2-toggle css-w01txj"><div class="toggle"></div><p class="text off" aria-label="Toggle off">OFF</p><p class="text on" aria-label="Toggle on">ON</p></button>`
- XPath: `.qc-cmp2-expandable-info:nth-child(4) > .qc-cmp2-toggle-switch > .qc-cmp2-toggle.css-w01txj[role="switch"]`

**Failure 5:**
- First identified: 2026-12-12
- Message: Buttons must have discernible text
- HTML: `<button tabindex="0" role="switch" aria-checked="false" class="qc-cmp2-toggle css-w01txj"><div class="toggle"></div><p class="text off" aria-label="Toggle off">OFF</p><p class="text on" aria-label="Toggle on">ON</p></button>`
- XPath: `.qc-cmp2-expandable-info:nth-child(5) > .qc-cmp2-toggle-switch > .qc-cmp2-toggle.css-w01txj[role="switch"]`

*... and 2 more failures for this rule*

#### Rule: [color-contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<p class="css-jg567y">Opted In</p>`
- XPath: `div:nth-child(2) > .css-cf00qb > .css-jg567y`

**Failure 2:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<p class="css-jg567y">Opted In</p>`
- XPath: `div:nth-child(3) > .css-cf00qb > .css-jg567y`

**Failure 3:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<p class="css-jg567y">Opted In</p>`
- XPath: `div:nth-child(4) > .css-cf00qb > .css-jg567y`

#### Rule: [list](https://dequeuniversity.com/rules/axe/4.14/list?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <ul> and <ol> must only directly contain <li>, <script> or <template> elements
- HTML: `<ul class="qc-cmp2-consent-list css-12exy1k">`
- XPath: `.css-12exy1k`

**Failure 2:**
- First identified: 2026-12-12
- Message: <ul> and <ol> must only directly contain <li>, <script> or <template> elements
- HTML: `<ul class="qc-cmp2-consent-list css-def7e2">`
- XPath: `.css-def7e2`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">       Skip to main content     </a>`
- XPath: `.focusable`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="field field--name-field-landing-banner field--type-entity-reference field--label-hidden field__items">`
- XPath: `.field--name-field-landing-banner`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div id="block-homepagebannercontent" class="block block-block-content block-block-content065139dd-3323-4556-84e7-e4bce3b95d5f">`
- XPath: `#block-homepagebannercontent`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="js-form-item form-item js-form-type-textfield form-item-search js-form-item-search">`
- XPath: `.js-form-item`

### https://www.redcar-cleveland.gov.uk/

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <html> element must have a lang attribute
- HTML: `<html><head><title>403 Forbidden</title></head> <body> <center><h1>403 Forbidden</h1></center>         </body></html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Document should have one main landmark
- HTML: `<html><head><title>403 Forbidden</title></head> <body> <center><h1>403 Forbidden</h1></center>         </body></html>`
- XPath: `html`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<center><h1>403 Forbidden</h1></center>`
- XPath: `center`

### https://www.sheffield.gov.uk/

#### Rule: [label-content-name-mismatch](https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<button class="scc-feedback__button js-toggle-disclosure js-processed" aria-controls="scc-feedback__form" aria-expanded="false" aria-label="Show feedback form">                 Give feedback               </button>`
- XPath: `button[aria-label="Show feedback form"]`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">       Skip to main content     </a>`
- XPath: `.focusable`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<h1>For you and your city</h1>`
- XPath: `h1`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="js-form-item form-item js-form-type-search-api-autocomplete form-item-s js-form-item-s">`
- XPath: `#views-exposed-form-search-results-embed-1-6b1c6a3dbb218-block > .js-form-type-search-api-autocomplete.form-item-s.js-form-item-s`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="localgov-alert-banner__body">`
- XPath: `.localgov-alert-banner__body`

### https://www.bracknell-forest.gov.uk/

#### Rule: [tabindex](https://dequeuniversity.com/rules/axe/4.14/tabindex?application=playwright)
**Impact**: serious

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements should not have tabindex greater than zero
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link" tabindex="1">       Skip to main content     </a>`
- XPath: `.focusable`

**Failure 2:**
- First identified: 2026-12-12
- Message: Elements should not have tabindex greater than zero
- HTML: `<div class="site-logo" tabindex="2">         <img src="/themes/custom/bfc/logo.svg" alt="Bracknell Forest Council">       </div>`
- XPath: `.site-logo`

**Failure 3:**
- First identified: 2026-12-12
- Message: Elements should not have tabindex greater than zero
- HTML: `<button aria-controls="main-menu-wrapper" aria-expanded="false" type="button" class="menu__button" tabindex="3">`
- XPath: `.menu__button`

### https://www.croydon.gov.uk/

#### Rule: [label-content-name-mismatch](https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<button class="js-chatbot__open-button chatbot__open-button" aria-label="Open chatbot">`
- XPath: `.chatbot__open-button`

**Failure 2:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<button class="js-chatbot__min-button" aria-label="Minimise Chatbot">       <span class="label">Hide</span>       <i class="fas fa-times" aria-hidden="true"></i>     </button>`
- XPath: `.js-chatbot__min-button`

#### Rule: [landmark-no-duplicate-contentinfo](https://dequeuniversity.com/rules/axe/4.14/landmark-no-duplicate-contentinfo?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Document should not have more than one contentinfo landmark
- HTML: `<div class="eu-cookie-compliance-banner eu-cookie-compliance-banner-info eu-cookie-compliance-banner--categories cookies-notice" role="contentinfo" aria-label="cookienotice" aria-hidden="false">`
- XPath: `.eu-cookie-compliance-banner`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<div id="block-localgov-base-croydon-searchform" role="search" class="search-block-form google-cse block block-search block-search-form-block" data-drupal-selector="search-block-form" novalidate="novalidate">`
- XPath: `#block-localgov-base-croydon-searchform`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">       Skip to main content     </a>`
- XPath: `.focusable`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="localgov-alert-banner__content">`
- XPath: `.localgov-alert-banner__content`

### https://www.walthamforest.gov.uk/

#### Rule: [label-content-name-mismatch](https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<button class="lgd-header__toggle lgd-header__toggle--secondary nav-icon nav-icon--toggle" data-target="lgd-header__nav--secondary" aria-controls="lgd-header__nav--secondary" aria-expanded="false" aria-label="Services: jump to services" data-once="header-toggle header-toggle-override">`
- XPath: `.lgd-header__toggle`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="search-block__top">              <h1 class="search-block__heading">Welcome to Waltham Forest</h1>                 </div>`
- XPath: `.search-block__top`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="alert-banner__content">`
- XPath: `.alert-banner__content`

### https://www.westminster.gov.uk/

#### Rule: [label-content-name-mismatch](https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<button href="#" class="alert-banner__close js-alert-banner-close" aria-label="Hide alert">                 <svg class="icon" aria-hidden="true" role="presentation">        <use xlink:href="/themes/custom/wcc/dist/icons.svg#close"></use> </svg>         <span>Close</span>         </button>`
- XPath: `.alert-banner__close`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="col-md-12">`
- XPath: `.col-md-12`

### https://www.westnorthants.gov.uk

#### Rule: [label-content-name-mismatch](https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<button title="Alphabetical services" aria-label="Order services alphabetically" class="sc-chBrGU fOPVlT" name="alphabetical services">Alphabetical</button>`
- XPath: `button[title="Alphabetical services"]`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<p class="sc-hOPhIv bEPIdv">Tell us whether you accept cookies</p>`
- XPath: `.sc-hOPhIv`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="sc-dsXAfi edHTSM"><p>We use <a href="/your-council/cookies">cookies to collect information</a> about how you use this website. We use this information to make it work as well as possible and help make improvements.</p></div>`
- XPath: `.sc-dsXAfi`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="sc-dpropk cxbQRu">`
- XPath: `.sc-dpropk`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div id="promoted-services-tabpanel-0" aria-labelledby="promoted-services-tab-0" role="tabpanel" class="sc-hgRRWJ cSQKxp">`
- XPath: `#promoted-services-tabpanel-0`

### https://www.brighton-hove.gov.uk/

#### Rule: [color-contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<div class="date">2026-12-12 06:21:02 UTC</div>`
- XPath: `#main-iframe`

#### Rule: [document-title](https://dequeuniversity.com/rules/axe/4.14/document-title?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Documents must have <title> element to aid in navigation
- HTML: `<html style="height:100%">`
- XPath: `html`

#### Rule: [frame-title](https://dequeuniversity.com/rules/axe/4.14/frame-title?application=playwright)
**Impact**: serious
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Frames must have an accessible name
- HTML: `<iframe id="main-iframe" src="/_Incapsula_Resource..." frameborder="0" width="100%" height="100%" marginheight="0px" marginwidth="0px">`
- XPath: `#main-iframe`

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <html> element must have a lang attribute
- HTML: `<html style="height:100%">`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Document should have one main landmark
- HTML: `<html style="height:100%">`
- XPath: `html`

**Failure 2:**
- First identified: 2026-12-12
- Message: Document should have one main landmark
- HTML: `<html lang="en">`
- XPath: `#main-iframe`

#### Rule: [page-has-heading-one](https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Page should contain a level-one heading
- HTML: `<html style="height:100%">`
- XPath: `html`

**Failure 2:**
- First identified: 2026-12-12
- Message: Page should contain a level-one heading
- HTML: `<html lang="en">`
- XPath: `#main-iframe`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="container">`
- XPath: `#main-iframe`


## Accessibility assessment coverage

**Automated accessibility findings are evidence, not proof of conformance.** Automated rules evaluate specific conditions and do not establish that a WCAG success criterion is met.

- Catalogue: `wcag-spine-2.2-2026-11-26`
- Conformance target: WCAG 2.2, Level AA
- Criteria with a mapped automated rule: 48 of 86
- Criteria where a rule produced a result: 24 of 86
- Criteria with no mapped automated rule: 38 of 86
- Criteria with a manual procedure: 39 of 86
- Criteria with a recorded human assessment: 0 in this report

No human assessment records are stored in the scan artifacts. The downloadable HTML report contains guided manual procedures and an assessment workspace that stores records in your browser or in a JSON file you export. Manual testing may also have been performed elsewhere and is not recorded here.

Limitations of this scan's automation:

- axe failed on 3 page(s); its results are partial.
- Frame and shadow-root coverage is bounded by each engine's own traversal. Findings inside frames may be attributed to the frame element in the top document.
- Every accepted page was scanned.

See the HTML report for the per-criterion coverage table and the manual assessment workspace.

## 🔗 Multi-engine evidence

Raw observations are never merged by this section. A correlated issue needs the same resolved target and a compatible failure mechanism.

- Raw engine observations: 3226
- Correlated issues (2+ engines, same resolved target): 47
- Verified cross-engine equivalents: 0
- Equivalent but version-mismatched mappings: 47
- Inferred equivalents (no ACT mapping): 0
- Single-engine findings: 353
- Related but distinct findings: 1
- Target disagreements: 31
- Not comparable (different test conditions): 0
- Insufficient evidence (unresolved target or unmapped rule): 2770

### Observations per page and engine

| Page | axe | equalAccess |
|:---|---:---:|---:|
| https://www.kingston.gov.uk/ | 0 | 298 |
| https://haringey.gov.uk/ | 3 | 195 |
| https://new.calderdale.gov.uk/ | 30 | 109 |
| https://www.sstaffs.gov.uk/ | 9 | 100 |
| https://www.bedford.gov.uk/ | 6 | 89 |
| https://www.westnorthants.gov.uk/ | 5 | 84 |
| https://www.leeds.gov.uk/ | 0 | 88 |
| https://laois.ie/ | 10 | 75 |
| https://www.n-kesteven.gov.uk/ | 0 | 75 |
| https://www.havant.gov.uk/ | 9 | 65 |
| https://www.rbkc.gov.uk/ | 2 | 68 |
| https://www.west-lindsey.gov.uk/ | 0 | 69 |
| https://www.canterbury.gov.uk/ | 8 | 60 |
| https://www.northumberland.gov.uk/ | 10 | 55 |
| https://www.clarecoco.ie/ | 7 | 54 |
| https://www.knowsley.gov.uk/ | 20 | 37 |
| https://www.lbhf.gov.uk/ | 53 | 4 |
| https://www.rutland.gov.uk/ | 4 | 52 |
| https://www.solihull.gov.uk/ | 5 | 51 |
| https://www.elmbridge.gov.uk/ | 8 | 47 |
| https://www.gedling.gov.uk/ | 2 | 53 |
| https://www.milton-keynes.gov.uk/ | 22 | 31 |
| https://carlow.ie/ | 2 | 48 |
| https://www.erewash.gov.uk/ | 3 | 47 |
| https://www.luton.gov.uk/ | 4 | 46 |

### Correlated findings

#### Non-text content lacks a text alternative — https://www.wirral.gov.uk/

- Target: `dom:v1:6ec1cf6eb4c732722f229eccc4a240003ef16b7f210929749bd2b5fbf7044226:/html[1]/body[1]/div[2]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[2]/div[2]/span[1]/a[1]/span[1]/img[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: 23a2a8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `img_alt_valid` | `/html[1]/body[1]/div[2]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[2]/div[2]/span[1]/a[1]/span[1]/img[1]` | xpath-absolute | `report.json#/results/45/equalAccess/failures/26` |
| axe | `image-alt` | `img[data-clarity-loaded="rniqjv"]` | css | `report.json#/results/45/axe/failures/3` |

#### ACT afw4f7 — https://laois.ie/

- Target: `dom:v1:7d4842a7b7347882fda74785a0e10e280c5a3b4a9445d0981fb9491a7f27ce99:/html[1]/body[1]/div[4]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[5]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: ALFA.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `color-contrast` | `.lgd-page-section--bg-colour-6.lgd-page-section--padding-top-largest.lgd-page-section--padding-bottom-medium &gt; .padding-horizontal.lgd-container &gt; .layout--onecol.layout.lgd-row &gt; .layout__region--content.lgd-row__full.layout__region &gt; .text &gt; .field--name-localgov-text.field--type-text-long.field--label-hidden &gt; p` | css | `report.json#/results/22/axe/failures/0` |
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[4]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[5]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]` | xpath-absolute | `report.json#/results/22/equalAccess/failures/51` |

#### ACT afw4f7 — https://laois.ie/

- Target: `dom:v1:7d4842a7b7347882fda74785a0e10e280c5a3b4a9445d0981fb9491a7f27ce99:/html[1]/body[1]/div[4]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[7]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/p[1]/a[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: ALFA.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `color-contrast` | `a[href$="alerts"]` | css | `report.json#/results/22/axe/failures/5` |
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[4]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[7]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/p[1]/a[1]` | xpath-absolute | `report.json#/results/22/equalAccess/failures/67` |

#### ACT 2779a5 — https://www.brighton-hove.gov.uk/

- Target: `dom:v1:a8965a47cc77587c99b670c1ed6c37a930f613593350dbaed8b0ec3391babe12:/html[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: 2779a5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `document-title` | `html` | css | `report.json#/results/68/axe/failures/1` |
| Equal Access | `page_title_exists` | `/html[1]` | xpath-absolute | `report.json#/results/68/equalAccess/failures/2` |

#### ACT b5c3f8 — https://www.brighton-hove.gov.uk/

- Target: `dom:v1:a8965a47cc77587c99b670c1ed6c37a930f613593350dbaed8b0ec3391babe12:/html[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `html_lang_exists` | `/html[1]` | xpath-absolute | `report.json#/results/68/equalAccess/failures/0` |
| axe | `html-has-lang` | `html` | css | `report.json#/results/68/axe/failures/3` |

#### ACT afw4f7 — https://www.clarecoco.ie/

- Target: `dom:v1:53228b279d29b117e34ce1a0d05b678bd4e2dc24e5a2e8a6f74c9b115bdd20e9:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h2[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: ALFA.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h2[1]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/45` |
| axe | `color-contrast` | `#block-bbd-localgov-clarecountycouncil &gt; h2` | css | `report.json#/results/0/axe/failures/0` |

#### ACT afw4f7 — https://www.clarecoco.ie/

- Target: `dom:v1:53228b279d29b117e34ce1a0d05b678bd4e2dc24e5a2e8a6f74c9b115bdd20e9:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/h2[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: ALFA.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/h2[1]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/46` |
| axe | `color-contrast` | `#block-bbd-localgov-quicklinks-menu` | css | `report.json#/results/0/axe/failures/1` |

#### ACT afw4f7 — https://www.clarecoco.ie/

- Target: `dom:v1:53228b279d29b117e34ce1a0d05b678bd4e2dc24e5a2e8a6f74c9b115bdd20e9:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[2]/h2[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: ALFA.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[2]/h2[1]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/47` |
| axe | `color-contrast` | `#block-bbd-localgov-help-menu` | css | `report.json#/results/0/axe/failures/2` |

#### ACT afw4f7 — https://www.clarecoco.ie/

- Target: `dom:v1:53228b279d29b117e34ce1a0d05b678bd4e2dc24e5a2e8a6f74c9b115bdd20e9:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[3]/h2[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: ALFA.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `color-contrast` | `#block-bbd-localgov-terms-menu` | css | `report.json#/results/0/axe/failures/3` |
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[3]/h2[1]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/48` |

#### ACT afw4f7 — https://www.clarecoco.ie/

- Target: `dom:v1:53228b279d29b117e34ce1a0d05b678bd4e2dc24e5a2e8a6f74c9b115bdd20e9:/html[1]/body[1]/div[3]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h2[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: ALFA.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `color-contrast` | `#block-bbd-localgov-gtranslate-block &gt; h2` | css | `report.json#/results/0/axe/failures/4` |
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[3]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h2[1]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/49` |

#### ACT afw4f7 — https://www.clarecoco.ie/

- Target: `dom:v1:53228b279d29b117e34ce1a0d05b678bd4e2dc24e5a2e8a6f74c9b115bdd20e9:/html[1]/body[1]/div[3]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/h2[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: ALFA.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[3]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/h2[1]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/52` |
| axe | `color-contrast` | `#block-bbd-localgov-customer-services-block &gt; h2` | css | `report.json#/results/0/axe/failures/5` |

#### ACT afw4f7 — https://www.clarecoco.ie/

- Target: `dom:v1:53228b279d29b117e34ce1a0d05b678bd4e2dc24e5a2e8a6f74c9b115bdd20e9:/html[1]/body[1]/div[3]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/h2[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: ALFA.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `color-contrast` | `#block-bbd-localgov-socialmediaplatformlinks &gt; h2` | css | `report.json#/results/0/axe/failures/6` |
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[3]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/h2[1]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/53` |

#### ACT 2ee8b8 — https://www.croydon.gov.uk/

- Target: `dom:v1:8829c593bb2b3887b6f595b16a9c69c0248b22c6227d90ed62099255beb177d0:/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/button[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `label_name_visible` | `/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/button[1]` | xpath-absolute | `report.json#/results/64/equalAccess/failures/30` |
| axe | `label-content-name-mismatch` | `.chatbot__open-button` | css | `report.json#/results/64/axe/failures/0` |

#### ACT 2ee8b8 — https://www.croydon.gov.uk/

- Target: `dom:v1:8829c593bb2b3887b6f595b16a9c69c0248b22c6227d90ed62099255beb177d0:/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/button[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `label_name_visible` | `/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/button[1]` | xpath-absolute | `report.json#/results/64/equalAccess/failures/32` |
| axe | `label-content-name-mismatch` | `.js-chatbot__min-button` | css | `report.json#/results/64/axe/failures/1` |

#### ACT bc659a — https://www.dumfriesandgalloway.gov.uk/

- Target: `dom:v1:cbe1feca4a4bd826e946f1761f436f49b135b44bc0a9918d36db002f4fe588fa:/html[1]/head[1]/meta[6]` (resolved)
- Engines: axe, Equal Access
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `meta_refresh_delay` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/6` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/7/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/7/axe/failures/1` |

#### ACT b5c3f8 — https://www.eastcambs.gov.uk/

- Target: `dom:v1:82d3edd2b884067e419a2caab78b38d42a8785821b77aa10064a0044d23d3f0a:/html[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `html_lang_exists` | `/html[1]` | xpath-absolute | `report.json#/results/28/equalAccess/failures/0` |
| axe | `html-has-lang` | `html` | css | `report.json#/results/28/axe/failures/0` |

#### ACT 2ee8b8 — https://www.galway.ie/en

- Target: `dom:v1:65dbadb4eefb419fbaa7f9c81d8dd9e7fd195488e1668f27203922643455f255:/html[1]/body[1]/div[1]/header[1]/div[1]/div[2]/button[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `label-content-name-mismatch` | `.reciteme__trigger` | css | `report.json#/results/14/axe/failures/0` |
| Equal Access | `label_name_visible` | `/html[1]/body[1]/div[1]/header[1]/div[1]/div[2]/button[1]` | xpath-absolute | `report.json#/results/14/equalAccess/failures/6` |

#### ACT 2ee8b8 — https://www.gedling.gov.uk/

- Target: `dom:v1:95a6cb22ca0a6c47dd57dc900350fc6304a1c2c3d79ac5b1c740d17caf24982b:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/form[1]/div[1]/button[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `label-content-name-mismatch` | `.bbd-translation-go` | css | `report.json#/results/15/axe/failures/0` |
| Equal Access | `label_name_visible` | `/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/form[1]/div[1]/button[1]` | xpath-absolute | `report.json#/results/15/equalAccess/failures/35` |

#### ACT afw4f7 — https://www.havant.gov.uk/

- Target: `dom:v1:73308043e70f864eae446125d17ae37b37325732c742fc846859d517ad36a36c:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/a[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: ALFA.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `color-contrast` | `a[href$="news"]` | css | `report.json#/results/38/axe/failures/4` |
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/a[1]` | xpath-absolute | `report.json#/results/38/equalAccess/failures/47` |

#### ACT afw4f7 — https://www.havant.gov.uk/

- Target: `dom:v1:73308043e70f864eae446125d17ae37b37325732c742fc846859d517ad36a36c:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[10]/div[1]/button[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: ALFA.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[10]/div[1]/button[1]` | xpath-absolute | `report.json#/results/38/equalAccess/failures/48` |
| axe | `color-contrast` | `.more-services` | css | `report.json#/results/38/axe/failures/5` |

#### ACT 2ee8b8 — https://www.knowsley.gov.uk/

- Target: `dom:v1:4d690a5e6477eb7470a4dde6d8d528fc2c6f402bf7edd47d921cc9fdc7b27fcc:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[7]/a[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `label_name_visible` | `/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[7]/a[1]` | xpath-absolute | `report.json#/results/52/equalAccess/failures/17` |
| axe | `label-content-name-mismatch` | `a[href$="knowsleyeps.co.uk/"]` | css | `report.json#/results/52/axe/failures/2` |

#### ACT c487ae — https://www.knowsley.gov.uk/

- Target: `dom:v1:4d690a5e6477eb7470a4dde6d8d528fc2c6f402bf7edd47d921cc9fdc7b27fcc:/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `link-name` | `.social-media-link-icon--facebook` | css | `report.json#/results/52/axe/failures/6` |
| Equal Access | `a_text_purpose` | `/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]` | xpath-absolute | `report.json#/results/52/equalAccess/failures/26` |

#### ACT c487ae — https://www.knowsley.gov.uk/

- Target: `dom:v1:4d690a5e6477eb7470a4dde6d8d528fc2c6f402bf7edd47d921cc9fdc7b27fcc:/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `link-name` | `.social-media-link-icon--youtube` | css | `report.json#/results/52/axe/failures/7` |
| Equal Access | `a_text_purpose` | `/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]` | xpath-absolute | `report.json#/results/52/equalAccess/failures/27` |

#### ACT c487ae — https://www.knowsley.gov.uk/

- Target: `dom:v1:4d690a5e6477eb7470a4dde6d8d528fc2c6f402bf7edd47d921cc9fdc7b27fcc:/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `a_text_purpose` | `/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]` | xpath-absolute | `report.json#/results/52/equalAccess/failures/28` |
| axe | `link-name` | `.social-media-link-icon--instagram` | css | `report.json#/results/52/axe/failures/8` |

#### ACT c487ae — https://www.knowsley.gov.uk/

- Target: `dom:v1:4d690a5e6477eb7470a4dde6d8d528fc2c6f402bf7edd47d921cc9fdc7b27fcc:/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `a_text_purpose` | `/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]` | xpath-absolute | `report.json#/results/52/equalAccess/failures/29` |
| axe | `link-name` | `.social-media-link-icon--pinterest` | css | `report.json#/results/52/axe/failures/9` |

#### ACT c487ae — https://www.knowsley.gov.uk/

- Target: `dom:v1:4d690a5e6477eb7470a4dde6d8d528fc2c6f402bf7edd47d921cc9fdc7b27fcc:/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[5]/a[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `link-name` | `.social-media-link-icon--flickr` | css | `report.json#/results/52/axe/failures/10` |
| Equal Access | `a_text_purpose` | `/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[5]/a[1]` | xpath-absolute | `report.json#/results/52/equalAccess/failures/30` |

#### ACT b5c3f8 — https://www.lbbd.gov.uk/

- Target: `dom:v1:82d3edd2b884067e419a2caab78b38d42a8785821b77aa10064a0044d23d3f0a:/html[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `html_lang_exists` | `/html[1]` | xpath-absolute | `report.json#/results/56/equalAccess/failures/0` |
| axe | `html-has-lang` | `html` | css | `report.json#/results/56/axe/failures/0` |

#### ACT bc659a — https://www.newport.gov.uk/

- Target: `dom:v1:d19dda33f61877631c44d72a1c32a60322cae52283aa79274690bde4ae7ed640:/html[1]/head[1]/meta[6]` (resolved)
- Engines: axe, Equal Access
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/17/axe/failures/1` |
| Equal Access | `meta_refresh_delay` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/17/equalAccess/failures/6` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/17/axe/failures/0` |

#### ACT b5c3f8 — https://www.northtyneside.gov.uk/

- Target: `dom:v1:d8a48cd535b720bd99eabd900ceb9239313eab1ec444789e99405fecf8bf2a50:/html[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `html_lang_exists` | `/html[1]` | xpath-absolute | `report.json#/results/12/equalAccess/failures/0` |
| axe | `html-has-lang` | `html` | css | `report.json#/results/12/axe/failures/0` |

#### ACT afw4f7 — https://www.northumberland.gov.uk/

- Target: `dom:v1:fb1baa787d27b9393b6c2332304df5a3e981a595147c2ef5c42849dd88ecb471:/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/article[1]/a[1]/div[2]/span[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: ALFA.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `color-contrast` | `a[href$="consultations-and-events"] &gt; .content &gt; .date` | css | `report.json#/results/25/axe/failures/1` |
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/article[1]/a[1]/div[2]/span[1]` | xpath-absolute | `report.json#/results/25/equalAccess/failures/41` |

#### ACT afw4f7 — https://www.northumberland.gov.uk/

- Target: `dom:v1:fb1baa787d27b9393b6c2332304df5a3e981a595147c2ef5c42849dd88ecb471:/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[3]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/a[1]/div[2]/span[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: ALFA.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[3]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/a[1]/div[2]/span[1]` | xpath-absolute | `report.json#/results/25/equalAccess/failures/45` |
| axe | `color-contrast` | `a[href$="water-safety-winter"] &gt; .content &gt; .date` | css | `report.json#/results/25/axe/failures/3` |

#### ACT afw4f7 — https://www.northumberland.gov.uk/

- Target: `dom:v1:fb1baa787d27b9393b6c2332304df5a3e981a595147c2ef5c42849dd88ecb471:/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[3]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/article[1]/a[1]/div[2]/span[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: ALFA.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `color-contrast` | `a[href$="signage-revamp-village"] &gt; .content &gt; .date` | css | `report.json#/results/25/axe/failures/4` |
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[3]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/article[1]/a[1]/div[2]/span[1]` | xpath-absolute | `report.json#/results/25/equalAccess/failures/47` |

#### ACT b5c3f8 — https://www.redcar-cleveland.gov.uk/

- Target: `dom:v1:82d3edd2b884067e419a2caab78b38d42a8785821b77aa10064a0044d23d3f0a:/html[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `html-has-lang` | `html` | css | `report.json#/results/60/axe/failures/0` |
| Equal Access | `html_lang_exists` | `/html[1]` | xpath-absolute | `report.json#/results/60/equalAccess/failures/0` |

#### ACT b5c3f8 — https://www.royalgreenwich.gov.uk/

- Target: `dom:v1:63a0aa672ff11109376e11ee662b0b8f86e90a99982c2296bf5b050baf404851:/html[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `html-has-lang` | `html` | css | `report.json#/results/24/axe/failures/0` |
| Equal Access | `html_lang_exists` | `/html[1]` | xpath-absolute | `report.json#/results/24/equalAccess/failures/0` |

#### ACT c487ae — https://www.southkesteven.gov.uk/

- Target: `dom:v1:2fb10831955ccce8be9558c3f4c36a191c819617a49ae34a9beba22845836846:/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/ul[1]/li[1]/a[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `link-name` | `.social-media-link-icon--facebook` | css | `report.json#/results/50/axe/failures/2` |
| Equal Access | `a_text_purpose` | `/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/ul[1]/li[1]/a[1]` | xpath-absolute | `report.json#/results/50/equalAccess/failures/28` |

#### ACT c487ae — https://www.southkesteven.gov.uk/

- Target: `dom:v1:2fb10831955ccce8be9558c3f4c36a191c819617a49ae34a9beba22845836846:/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/ul[1]/li[2]/a[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `link-name` | `.social-media-link-icon--twitter` | css | `report.json#/results/50/axe/failures/3` |
| Equal Access | `a_text_purpose` | `/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/ul[1]/li[2]/a[1]` | xpath-absolute | `report.json#/results/50/equalAccess/failures/29` |

#### ACT c487ae — https://www.southkesteven.gov.uk/

- Target: `dom:v1:2fb10831955ccce8be9558c3f4c36a191c819617a49ae34a9beba22845836846:/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/ul[1]/li[3]/a[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `link-name` | `.social-media-link-icon--instagram` | css | `report.json#/results/50/axe/failures/4` |
| Equal Access | `a_text_purpose` | `/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/ul[1]/li[3]/a[1]` | xpath-absolute | `report.json#/results/50/equalAccess/failures/30` |

#### ACT c487ae — https://www.southkesteven.gov.uk/

- Target: `dom:v1:2fb10831955ccce8be9558c3f4c36a191c819617a49ae34a9beba22845836846:/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/ul[1]/li[4]/a[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `link-name` | `.social-media-link-icon--linkedin` | css | `report.json#/results/50/axe/failures/5` |
| Equal Access | `a_text_purpose` | `/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/ul[1]/li[4]/a[1]` | xpath-absolute | `report.json#/results/50/equalAccess/failures/31` |

#### ACT c487ae — https://www.southkesteven.gov.uk/

- Target: `dom:v1:2fb10831955ccce8be9558c3f4c36a191c819617a49ae34a9beba22845836846:/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/ul[1]/li[5]/a[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `a_text_purpose` | `/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/ul[1]/li[5]/a[1]` | xpath-absolute | `report.json#/results/50/equalAccess/failures/32` |
| axe | `link-name` | `.social-media-link-icon--youtube` | css | `report.json#/results/50/axe/failures/6` |

#### ACT bc659a — https://www.tipperarycoco.ie/

- Target: `dom:v1:a217ea445f4f0674b2f3d538225e3968fae55044276ccc2e06f609904c6b9949:/html[1]/head[1]/meta[6]` (resolved)
- Engines: axe, Equal Access
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/43/axe/failures/0` |
| Equal Access | `meta_refresh_delay` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/43/equalAccess/failures/6` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/43/axe/failures/1` |

#### ACT 2ee8b8 — https://www.walthamforest.gov.uk/

- Target: `dom:v1:9cd4e7e2abc8505885855a090948815de0e7c355b3b7bfbf35739540ddc25234:/html[1]/body[1]/div[2]/div[1]/header[1]/div[1]/div[1]/div[2]/div[2]/button[2]` (resolved)
- Engines: axe, Equal Access
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `label_name_visible` | `/html[1]/body[1]/div[2]/div[1]/header[1]/div[1]/div[1]/div[2]/div[2]/button[2]` | xpath-absolute | `report.json#/results/65/equalAccess/failures/14` |
| axe | `label-content-name-mismatch` | `.lgd-header__toggle` | css | `report.json#/results/65/axe/failures/0` |

#### ACT 2ee8b8 — https://www.westminster.gov.uk/

- Target: `dom:v1:b404409e08f90c09b947d7d6467d58f45543aad7cad6f1a5d66a98b4d1b3b0d0:/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/button[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `label_name_visible` | `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/button[1]` | xpath-absolute | `report.json#/results/66/equalAccess/failures/11` |
| axe | `label-content-name-mismatch` | `.alert-banner__close` | css | `report.json#/results/66/axe/failures/0` |

#### ACT afw4f7 — https://www.wirral.gov.uk/

- Target: `dom:v1:6ec1cf6eb4c732722f229eccc4a240003ef16b7f210929749bd2b5fbf7044226:/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/label[1]/span[3]` (resolved)
- Engines: axe, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: ALFA.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/label[1]/span[3]` | xpath-absolute | `report.json#/results/45/equalAccess/failures/9` |
| axe | `color-contrast` | `.checkbox-toggle-off` | css | `report.json#/results/45/axe/failures/0` |

#### ACT afw4f7 — https://www.wirral.gov.uk/

- Target: `dom:v1:6ec1cf6eb4c732722f229eccc4a240003ef16b7f210929749bd2b5fbf7044226:/html[1]/body[1]/div[2]/div[1]/footer[1]/div[2]/div[1]/div[1]/div[3]/div[1]/div[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: ALFA.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[2]/div[1]/footer[1]/div[2]/div[1]/div[1]/div[3]/div[1]/div[1]` | xpath-absolute | `report.json#/results/45/equalAccess/failures/27` |
| axe | `color-contrast` | `.goog-te-gadget` | css | `report.json#/results/45/axe/failures/1` |

#### ACT afw4f7 — https://www.wirral.gov.uk/

- Target: `dom:v1:6ec1cf6eb4c732722f229eccc4a240003ef16b7f210929749bd2b5fbf7044226:/html[1]/body[1]/div[2]/div[1]/footer[1]/div[2]/div[1]/div[1]/div[3]/div[1]/div[1]/span[1]/a[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: ALFA.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `color-contrast` | `.VIpgJd-ZVi9od-l4eHX-hSRGPd` | css | `report.json#/results/45/axe/failures/2` |
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[2]/div[1]/footer[1]/div[2]/div[1]/div[1]/div[3]/div[1]/div[1]/span[1]/a[1]` | xpath-absolute | `report.json#/results/45/equalAccess/failures/28` |

#### ACT b5c3f8 — https://www.woking.gov.uk/

- Target: `dom:v1:82d3edd2b884067e419a2caab78b38d42a8785821b77aa10064a0044d23d3f0a:/html[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `html_lang_exists` | `/html[1]` | xpath-absolute | `report.json#/results/9/equalAccess/failures/0` |
| axe | `html-has-lang` | `html` | css | `report.json#/results/9/axe/failures/0` |

#### ACT 2ee8b8 — https://www.wokingham.gov.uk/

- Target: `dom:v1:511749349634f0ec9cbccd94cfb68a961c45ec2f408b7b01b45c6649e746bc96:/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/button[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `label-content-name-mismatch` | `.find-more-button` | css | `report.json#/results/46/axe/failures/1` |
| Equal Access | `label_name_visible` | `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/button[1]` | xpath-absolute | `report.json#/results/46/equalAccess/failures/7` |

### Single-engine findings

One engine reported each of these on a target no other engine reported at the same time. Silence is not a pass; these are review candidates, not confirmed misses.

- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[15]/td[2]/div[1]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.sheffield.gov.uk/
  - Target: `dom:v1:18b4dff866bd5a1b23385b246c09d8d576932fc06edb4b9a4e56e851c7e8cecd:/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/h1[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[10]/td[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[5]/td[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 46ca7f — https://www.gedling.gov.uk/
  - Target: `dom:v1:95a6cb22ca0a6c47dd57dc900350fc6304a1c2c3d79ac5b1c740d17caf24982b:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/ul[1]/li[2]/a[1]/span[1]`
  - Only engine: Equal Access (aria_attribute_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[5]/td[4]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.sstaffs.gov.uk/
  - Target: `dom:v1:5647d1682c144b2c71691a7f431b251f3c0a333e172eac4422901a8bdcac6c9e:/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.argyll-bute.gov.uk/
  - Target: `dom:v1:9537b0e1a089bbf7ea8a6e2aa2394a5ca0e50120e2ab624aacf73207fd14830d:/html[1]/body[1]/div[2]/main[1]/div[4]/div[1]/div[1]/article[1]/div[2]/div[6]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 46ca7f — https://www.hart.gov.uk/
  - Target: `dom:v1:b66c94a5f97e63e18620bc186aaa287599725867cf51b41895ccd0575300bcf3:/html[1]/body[1]/div[2]/div[1]/div[1]`
  - Only engine: Equal Access (aria_attribute_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[7]/td[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[12]/td[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.northumberland.gov.uk/
  - Target: `dom:v1:fb1baa787d27b9393b6c2332304df5a3e981a595147c2ef5c42849dd88ecb471:/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/a[1]/div[2]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2ee8b8 — https://www.knowsley.gov.uk/
  - Target: `dom:v1:4d690a5e6477eb7470a4dde6d8d528fc2c6f402bf7edd47d921cc9fdc7b27fcc:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[12]/a[1]`
  - Only engine: Equal Access (label_name_visible)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[3]/div[2]/table[1]/thead[1]/tr[1]/th[2]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[13]/td[4]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[5]/div[2]/table[1]/thead[1]/tr[1]/th[2]/span[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[4]/td[4]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[5]/td[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.ipswich.gov.uk/
  - Target: `dom:v1:985068bd6815228e23e60e795f855996bfced073eb791da72508b1cb7ed9b8bb:/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[2]/div[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 46ca7f — https://www.merton.gov.uk/
  - Target: `dom:v1:ed8aeb0418c018a884af54299d8bdc034ff14b401dd81db67bf57522132e90da:/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[2]/ul[1]/li[3]/label[1]`
  - Only engine: Equal Access (aria_attribute_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT 46ca7f — https://www.londoncouncils.gov.uk/
  - Target: `dom:v1:75bde5ab8a42a073a7c5b2b00ba8b5a2ea05fe3dfbe6ac657062f84ffe29792d:/html[1]/body[1]/div[1]/div[1]`
  - Only engine: Equal Access (aria_attribute_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.ipswich.gov.uk/
  - Target: `dom:v1:985068bd6815228e23e60e795f855996bfced073eb791da72508b1cb7ed9b8bb:/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[4]/div[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[3]/td[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[9]/td[4]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[4]/div[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.galway.ie/en
  - Target: `dom:v1:65dbadb4eefb419fbaa7f9c81d8dd9e7fd195488e1668f27203922643455f255:/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/h1[1]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[5]/td[2]/div[1]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[3]/td[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[8]/td[4]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[11]/td[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2ee8b8 — https://www.bedford.gov.uk/
  - Target: `dom:v1:1dbc592bcfa73afb1821104fb9258d79b6ca6b48e2a95aa693e912e321d42b6c:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/form[1]/div[1]/div[1]/div[1]/input[1]`
  - Only engine: Equal Access (label_name_visible)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://laois.ie/
  - Target: `dom:v1:7d4842a7b7347882fda74785a0e10e280c5a3b4a9445d0981fb9491a7f27ce99:/html[1]/body[1]/div[4]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/p[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2ee8b8 — https://www.knowsley.gov.uk/
  - Target: `dom:v1:4d690a5e6477eb7470a4dde6d8d528fc2c6f402bf7edd47d921cc9fdc7b27fcc:/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[4]/div[1]/a[1]`
  - Only engine: Equal Access (label_name_visible)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.northyorks.gov.uk/
  - Target: `dom:v1:e81dff1050a394e45ab780ec74f2677956eee63b2209dc6eabdde860f82b8c89:/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://laois.ie/
  - Target: `dom:v1:7d4842a7b7347882fda74785a0e10e280c5a3b4a9445d0981fb9491a7f27ce99:/html[1]/body[1]/div[4]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[7]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/article[1]/div[2]/h3[1]/a[1]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.bracknell-forest.gov.uk/
  - Target: `dom:v1:2778f0a9328cf4f701fc140207bb3ec5c2307671e8b12f925eaf358099024fef:/html[1]/body[1]/div[2]/div[2]/div[1]/div[3]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[6]/td[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT ff89c9 — https://www.milton-keynes.gov.uk/
  - Target: `dom:v1:1a739d0c39a6d07cd916e98cd27b5cd1a226a8dd6ca144eab90d69ea02ad8d5f:/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/button[1]`
  - Only engine: axe (aria-required-parent)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/thead[1]/tr[1]/th[2]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2ee8b8 — https://www.hart.gov.uk/
  - Target: `dom:v1:b66c94a5f97e63e18620bc186aaa287599725867cf51b41895ccd0575300bcf3:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/a[1]`
  - Only engine: Equal Access (label_name_visible)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[1]/td[2]/div[1]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[3]/td[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2ee8b8 — https://www.westmorlandandfurness.gov.uk/
  - Target: `dom:v1:ae6d97d774abedc067fb3ebe4b4f76e97ad13ed698b2ded8a34fdc6d9183fe42:/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/button[1]`
  - Only engine: Equal Access (label_name_visible)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[4]/div[2]/table[1]/tbody[1]/tr[2]/td[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[10]/td[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[3]/div[2]/table[1]/tbody[1]/tr[1]/td[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[5]/div[2]/table[1]/tbody[1]/tr[4]/td[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[3]/td[4]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[9]/td[2]/div[1]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.northumberland.gov.uk/
  - Target: `dom:v1:fb1baa787d27b9393b6c2332304df5a3e981a595147c2ef5c42849dd88ecb471:/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/article[1]/a[1]/div[2]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[8]/td[4]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[9]/td[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/thead[1]/tr[1]/th[2]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[7]/td[4]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[13]/td[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[8]/td[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[14]/td[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 46ca7f — https://www.leicester.gov.uk/
  - Target: `dom:v1:74b50689a21cab0fd4f4eb6e97fc1f588bb165df68a68de637f7d98da6e61e1f:/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[3]/button[1]/span[3]`
  - Only engine: Equal Access (aria_attribute_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.sstaffs.gov.uk/
  - Target: `dom:v1:5647d1682c144b2c71691a7f431b251f3c0a333e172eac4422901a8bdcac6c9e:/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/div[1]/div[1]/div[1]/div[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT ff89c9 — https://www.staffordshire.gov.uk/
  - Target: `dom:v1:025b35efe267685a477ba178470f8d39480e406daad33afdef1f34e4ca786a9d:/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/button[1]`
  - Only engine: axe (aria-required-parent)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[5]/div[2]/table[1]/tbody[1]/tr[2]/td[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[2]/td[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[5]/div[2]/table[1]/tbody[1]/tr[3]/td[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[11]/td[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.bracknell-forest.gov.uk/
  - Target: `dom:v1:2778f0a9328cf4f701fc140207bb3ec5c2307671e8b12f925eaf358099024fef:/html[1]/body[1]/div[2]/div[2]/div[1]/div[3]/a[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/thead[1]/tr[1]/th[4]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 46ca7f — https://www.gedling.gov.uk/
  - Target: `dom:v1:95a6cb22ca0a6c47dd57dc900350fc6304a1c2c3d79ac5b1c740d17caf24982b:/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[3]/div[3]/div[2]/div[1]/div[2]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[2]/div[2]/time[1]`
  - Only engine: Equal Access (aria_attribute_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[10]/td[4]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[5]/div[2]/table[1]/tbody[1]/tr[4]/td[4]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.newark-sherwooddc.gov.uk/
  - Target: `dom:v1:ba5d6c62e0beef47022b52d4ac4ccb3932cdb4a4542441b11923e7bec6a14934:/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h1[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2ee8b8 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/form[1]/div[1]/button[1]`
  - Only engine: Equal Access (label_name_visible)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: AccessLint.
- ACT 97a4e1 — https://www.walthamforest.gov.uk/
  - Target: `dom:v1:9cd4e7e2abc8505885855a090948815de0e7c355b3b7bfbf35739540ddc25234:/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/form[1]/div[2]/button[1]`
  - Only engine: Equal Access (input_label_exists)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[1]/div[5]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[4]/div[2]/table[1]/tbody[1]/tr[3]/td[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[6]/td[4]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[1]/div[3]/label[1]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://laois.ie/
  - Target: `dom:v1:7d4842a7b7347882fda74785a0e10e280c5a3b4a9445d0981fb9491a7f27ce99:/html[1]/body[1]/div[4]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[7]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[2]/h3[1]/a[1]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[8]/td[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[4]/div[2]/table[1]/thead[1]/tr[1]/th[2]/span[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2ee8b8 — https://www.lambeth.gov.uk/
  - Target: `dom:v1:b2289928c7ce0f7f42f8331451d815dbf2f6295298913d564aae20706d0ff80a:/html[1]/body[1]/div[1]/div[1]/header[1]/div[1]/div[3]/div[2]/div[1]/form[1]/input[1]`
  - Only engine: Equal Access (label_name_visible)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[1]/div[2]/div[1]/form[1]/div[1]/div[2]/h2[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[6]/td[2]/div[1]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/thead[1]/tr[1]/th[2]/span[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[2]/td[4]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[15]/td[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[5]/td[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[8]/td[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[1]/div[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[5]/div[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.northumberland.gov.uk/
  - Target: `dom:v1:fb1baa787d27b9393b6c2332304df5a3e981a595147c2ef5c42849dd88ecb471:/html[1]/body[1]/div[1]/div[3]/div[1]/button[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[3]/td[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.rbkc.gov.uk/
  - Target: `dom:v1:73c96ab4f341a8dc82cda21db712b849fc39354fa1129ff36991920df5851a74:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT 46ca7f — https://www.gedling.gov.uk/
  - Target: `dom:v1:95a6cb22ca0a6c47dd57dc900350fc6304a1c2c3d79ac5b1c740d17caf24982b:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/ul[1]/li[3]/a[1]/span[1]`
  - Only engine: Equal Access (aria_attribute_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT 2ee8b8 — https://www.hart.gov.uk/
  - Target: `dom:v1:b66c94a5f97e63e18620bc186aaa287599725867cf51b41895ccd0575300bcf3:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[4]/div[1]/div[1]/div[1]/div[4]/p[1]/a[1]`
  - Only engine: Equal Access (label_name_visible)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[11]/td[4]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[7]/td[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[9]/td[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2ee8b8 — https://www.hart.gov.uk/
  - Target: `dom:v1:b66c94a5f97e63e18620bc186aaa287599725867cf51b41895ccd0575300bcf3:/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/ul[1]/li[4]/a[1]`
  - Only engine: Equal Access (label_name_visible)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: AccessLint.
- ACT 97a4e1 — https://www.croydon.gov.uk/
  - Target: `dom:v1:8829c593bb2b3887b6f595b16a9c69c0248b22c6227d90ed62099255beb177d0:/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/button[2]`
  - Only engine: Equal Access (input_label_exists)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT 2ee8b8 — https://www.cumberland.gov.uk/
  - Target: `dom:v1:0d485342f4a924ced09535afde564eb063b5ddf13b7922ec38607308c6b54b04:/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/button[1]`
  - Only engine: Equal Access (label_name_visible)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/thead[1]/tr[1]/th[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.northyorks.gov.uk/
  - Target: `dom:v1:e81dff1050a394e45ab780ec74f2677956eee63b2209dc6eabdde860f82b8c89:/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.northumberland.gov.uk/
  - Target: `dom:v1:fb1baa787d27b9393b6c2332304df5a3e981a595147c2ef5c42849dd88ecb471:/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[3]/div[2]/div[1]/div[1]/div[1]/div[1]/div[4]/article[1]/a[1]/div[2]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[15]/td[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[10]/td[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2ee8b8 — https://www.hart.gov.uk/
  - Target: `dom:v1:b66c94a5f97e63e18620bc186aaa287599725867cf51b41895ccd0575300bcf3:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[4]/div[1]/h3[1]/a[1]`
  - Only engine: Equal Access (label_name_visible)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[12]/td[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[14]/td[4]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[8]/td[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/thead[1]/tr[1]/th[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[3]/div[2]/table[1]/thead[1]/tr[1]/th[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.northyorks.gov.uk/
  - Target: `dom:v1:e81dff1050a394e45ab780ec74f2677956eee63b2209dc6eabdde860f82b8c89:/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[4]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[5]/div[2]/table[1]/tbody[1]/tr[4]/td[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[5]/div[2]/table[1]/tbody[1]/tr[2]/td[4]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[13]/td[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.northyorks.gov.uk/
  - Target: `dom:v1:e81dff1050a394e45ab780ec74f2677956eee63b2209dc6eabdde860f82b8c89:/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/h2[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[4]/td[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[3]/div[2]/table[1]/tbody[1]/tr[1]/td[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 46ca7f — https://www.gedling.gov.uk/
  - Target: `dom:v1:95a6cb22ca0a6c47dd57dc900350fc6304a1c2c3d79ac5b1c740d17caf24982b:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/ul[1]/li[1]/a[1]/span[1]`
  - Only engine: Equal Access (aria_attribute_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[1]/td[2]/div[1]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.newark-sherwooddc.gov.uk/
  - Target: `dom:v1:ba5d6c62e0beef47022b52d4ac4ccb3932cdb4a4542441b11923e7bec6a14934:/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h1[1]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/thead[1]/tr[1]/th[2]/span[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[4]/div[2]/table[1]/tbody[1]/tr[1]/td[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[4]/div[2]/table[1]/thead[1]/tr[1]/th[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[5]/td[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[13]/td[2]/div[1]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[1]/td[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2ee8b8 — https://www.leicester.gov.uk/
  - Target: `dom:v1:74b50689a21cab0fd4f4eb6e97fc1f588bb165df68a68de637f7d98da6e61e1f:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/div[1]/form[1]/div[1]/div[1]/select[2]`
  - Only engine: Equal Access (label_name_visible)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[12]/td[4]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[4]/div[2]/table[1]/thead[1]/tr[1]/th[2]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 307n5z — https://www.croydon.gov.uk/
  - Target: `dom:v1:8829c593bb2b3887b6f595b16a9c69c0248b22c6227d90ed62099255beb177d0:/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/button[1]`
  - Only engine: Equal Access (aria_descendant_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT 307n5z — https://www.leicester.gov.uk/
  - Target: `dom:v1:74b50689a21cab0fd4f4eb6e97fc1f588bb165df68a68de637f7d98da6e61e1f:/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[3]/button[1]`
  - Only engine: Equal Access (aria_descendant_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[1]/td[4]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[4]/div[2]/table[1]/tbody[1]/tr[2]/td[4]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[5]/div[2]/table[1]/tbody[1]/tr[2]/td[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.ipswich.gov.uk/
  - Target: `dom:v1:985068bd6815228e23e60e795f855996bfced073eb791da72508b1cb7ed9b8bb:/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[2]/div[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[3]/td[4]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.northyorks.gov.uk/
  - Target: `dom:v1:e81dff1050a394e45ab780ec74f2677956eee63b2209dc6eabdde860f82b8c89:/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[6]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[2]/div[1]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 09o5cg — https://new.calderdale.gov.uk/
  - Target: `dom:v1:1f9f84544a45e05c35ea6be78246fbd53138d6e78a8530710efb70c582185285:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[3]/iframe[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
  - Frame-scoped: reported inside a nested document (#chatInlay &gt; #title-link &gt; .oit-inlay-header-title-text). Other engines may not scan frames, so their silence is not a missed detection.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[12]/td[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[5]/div[2]/table[1]/tbody[1]/tr[3]/td[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[8]/td[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.argyll-bute.gov.uk/
  - Target: `dom:v1:9537b0e1a089bbf7ea8a6e2aa2394a5ca0e50120e2ab624aacf73207fd14830d:/html[1]/body[1]/div[2]/main[1]/div[4]/div[1]/div[1]/article[1]/div[2]/div[6]/div[1]/div[1]/div[1]/div[1]/div[1]/h2[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 307n5z — https://www.southwark.gov.uk/
  - Target: `dom:v1:279d0eaf97e6aae8ee68e38322f2c8ef23710541d1fa2a1f26ffe7ed32dcc4d3:/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[3]/button[1]`
  - Only engine: Equal Access (aria_descendant_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT 2ee8b8 — https://www.knowsley.gov.uk/
  - Target: `dom:v1:4d690a5e6477eb7470a4dde6d8d528fc2c6f402bf7edd47d921cc9fdc7b27fcc:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[9]/a[1]`
  - Only engine: Equal Access (label_name_visible)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: AccessLint.
- ACT 46ca7f — https://www.gedling.gov.uk/
  - Target: `dom:v1:95a6cb22ca0a6c47dd57dc900350fc6304a1c2c3d79ac5b1c740d17caf24982b:/html[1]/body[1]/div[3]/div[1]`
  - Only engine: Equal Access (aria_attribute_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[1]/td[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[4]/div[2]/table[1]/tbody[1]/tr[1]/td[4]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2ee8b8 — https://www.southwark.gov.uk/
  - Target: `dom:v1:279d0eaf97e6aae8ee68e38322f2c8ef23710541d1fa2a1f26ffe7ed32dcc4d3:/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/nav[1]/ul[1]/li[1]/a[1]`
  - Only engine: Equal Access (label_name_visible)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[1]/td[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[4]/div[2]/table[1]/tbody[1]/tr[1]/td[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[10]/td[2]/div[1]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 46ca7f — https://www.tamworth.gov.uk/
  - Target: `dom:v1:810172c4ae63878f022777a1ee52fc94e47c8ab1704a3df2d783090b68809967:/html[1]/body[1]/div[2]/div[1]`
  - Only engine: Equal Access (aria_attribute_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[7]/td[2]/div[1]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 46ca7f — https://www.gedling.gov.uk/
  - Target: `dom:v1:95a6cb22ca0a6c47dd57dc900350fc6304a1c2c3d79ac5b1c740d17caf24982b:/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[3]/div[3]/div[2]/div[1]/div[2]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/time[2]`
  - Only engine: Equal Access (aria_attribute_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[15]/td[4]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 46ca7f — https://www.southwark.gov.uk/
  - Target: `dom:v1:279d0eaf97e6aae8ee68e38322f2c8ef23710541d1fa2a1f26ffe7ed32dcc4d3:/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[3]/button[1]/span[1]`
  - Only engine: Equal Access (aria_attribute_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[11]/td[4]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[12]/td[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[3]/td[2]/div[1]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[4]/div[2]/table[1]/thead[1]/tr[1]/th[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[1]/div[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/thead[1]/tr[1]/th[4]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[3]/td[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2ee8b8 — https://www.hart.gov.uk/
  - Target: `dom:v1:b66c94a5f97e63e18620bc186aaa287599725867cf51b41895ccd0575300bcf3:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[4]/div[1]/div[1]/div[2]/div[3]/div[2]/a[1]`
  - Only engine: Equal Access (label_name_visible)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[5]/div[2]/table[1]/tbody[1]/tr[2]/td[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[6]/td[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2ee8b8 — https://www.hart.gov.uk/
  - Target: `dom:v1:b66c94a5f97e63e18620bc186aaa287599725867cf51b41895ccd0575300bcf3:/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/ul[1]/li[1]/a[1]`
  - Only engine: Equal Access (label_name_visible)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[7]/td[4]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[5]/div[2]/table[1]/tbody[1]/tr[5]/td[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[4]/div[2]/table[1]/tbody[1]/tr[2]/td[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[5]/div[2]/table[1]/tbody[1]/tr[5]/td[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[3]/div[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[11]/td[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[1]/td[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[2]/td[4]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://laois.ie/
  - Target: `dom:v1:7d4842a7b7347882fda74785a0e10e280c5a3b4a9445d0981fb9491a7f27ce99:/html[1]/body[1]/div[4]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/form[1]/div[1]/label[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[5]/div[2]/table[1]/thead[1]/tr[1]/th[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[2]/td[2]/div[1]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[5]/div[2]/table[1]/tbody[1]/tr[4]/td[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[10]/td[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT cae760 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:1f9f84544a45e05c35ea6be78246fbd53138d6e78a8530710efb70c582185285:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[3]/iframe[1]`
  - Only engine: axe (frame-title)
  - Mapped to the same ACT rule but silent here: ALFA — a candidate for review.
  - No comparable rule: Equal Access, AccessLint.
  - Frame-scoped: reported inside a nested document (#chatInlay &gt; iframe). Other engines may not scan frames, so their silence is not a missed detection.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[13]/td[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[4]/td[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[7]/td[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.northyorks.gov.uk/
  - Target: `dom:v1:e81dff1050a394e45ab780ec74f2677956eee63b2209dc6eabdde860f82b8c89:/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2779a5 — https://www.rbwm.gov.uk/
  - Target: `dom:v1:396c201b78055967a9ee4b3f885a23ab5307899946cc91397f5a9a74e8598636:/html[1]`
  - Only engine: Equal Access (page_title_exists)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.northyorks.gov.uk/
  - Target: `dom:v1:e81dff1050a394e45ab780ec74f2677956eee63b2209dc6eabdde860f82b8c89:/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[4]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.rutland.gov.uk/
  - Target: `dom:v1:2d550a7c1c264f34bad9cbc07234b95a32401d3ebd78b049d5a137edc714153c:/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/div[2]/div[1]/div[1]/h1[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[2]/td[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[10]/td[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.northumberland.gov.uk/
  - Target: `dom:v1:fb1baa787d27b9393b6c2332304df5a3e981a595147c2ef5c42849dd88ecb471:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/button[1]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2ee8b8 — https://www.rbwm.gov.uk/
  - Target: `dom:v1:396c201b78055967a9ee4b3f885a23ab5307899946cc91397f5a9a74e8598636:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/span[1]/a[1]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[3]/div[2]/table[1]/tbody[1]/tr[1]/td[4]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[14]/td[2]/div[1]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2ee8b8 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:1f9f84544a45e05c35ea6be78246fbd53138d6e78a8530710efb70c582185285:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[3]/iframe[1]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
  - Frame-scoped: reported inside a nested document (#chatInlay &gt; #title-link). Other engines may not scan frames, so their silence is not a missed detection.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[9]/td[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2ee8b8 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[3]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[5]/button[1]`
  - Only engine: Equal Access (label_name_visible)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/thead[1]/tr[1]/th[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2ee8b8 — https://www.lambeth.gov.uk/
  - Target: `dom:v1:b2289928c7ce0f7f42f8331451d815dbf2f6295298913d564aae20706d0ff80a:/html[1]/body[1]/div[1]/div[1]/header[1]/div[1]/div[3]/div[2]/div[1]/form[1]/button[1]`
  - Only engine: Equal Access (label_name_visible)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.northumberland.gov.uk/
  - Target: `dom:v1:fb1baa787d27b9393b6c2332304df5a3e981a595147c2ef5c42849dd88ecb471:/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[3]/div[2]/div[1]/div[1]/div[1]/div[1]/div[3]/article[1]/a[1]/div[2]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[3]/div[2]/table[1]/thead[1]/tr[1]/th[4]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[12]/td[4]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[2]/td[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.northyorks.gov.uk/
  - Target: `dom:v1:e81dff1050a394e45ab780ec74f2677956eee63b2209dc6eabdde860f82b8c89:/html[1]/body[1]/div[1]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/p[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[12]/td[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:1f9f84544a45e05c35ea6be78246fbd53138d6e78a8530710efb70c582185285:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/button[1]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[12]/td[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[1]/div[2]/div[1]/form[1]/div[1]/div[2]/div[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 09o5cg — https://www.brighton-hove.gov.uk/
  - Target: `dom:v1:a8965a47cc77587c99b670c1ed6c37a930f613593350dbaed8b0ec3391babe12:/html[1]/body[1]/iframe[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
  - Frame-scoped: reported inside a nested document (#main-iframe &gt; .date). Other engines may not scan frames, so their silence is not a missed detection.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[9]/td[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 46ca7f — https://www.merton.gov.uk/
  - Target: `dom:v1:ed8aeb0418c018a884af54299d8bdc034ff14b401dd81db67bf57522132e90da:/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[2]/ul[1]/li[2]/label[1]`
  - Only engine: Equal Access (aria_attribute_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[6]/td[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[10]/td[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 46ca7f — https://www.gedling.gov.uk/
  - Target: `dom:v1:95a6cb22ca0a6c47dd57dc900350fc6304a1c2c3d79ac5b1c740d17caf24982b:/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[3]/div[3]/div[2]/div[1]/div[2]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/article[1]/div[1]/div[2]/div[3]/time[1]`
  - Only engine: Equal Access (aria_attribute_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT m6b1q3 — https://www.clarecoco.ie/
  - Target: `dom:v1:53228b279d29b117e34ce1a0d05b678bd4e2dc24e5a2e8a6f74c9b115bdd20e9:/html[1]/body[1]/div[3]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[3]`
  - Only engine: Equal Access (aria_widget_labelled)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT 46ca7f — https://www.southkesteven.gov.uk/
  - Target: `dom:v1:2fb10831955ccce8be9558c3f4c36a191c819617a49ae34a9beba22845836846:/html[1]/body[1]/div[2]/div[1]`
  - Only engine: Equal Access (aria_attribute_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[6]/td[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.rbkc.gov.uk/
  - Target: `dom:v1:73c96ab4f341a8dc82cda21db712b849fc39354fa1129ff36991920df5851a74:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[4]/td[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.clarecoco.ie/
  - Target: `dom:v1:53228b279d29b117e34ce1a0d05b678bd4e2dc24e5a2e8a6f74c9b115bdd20e9:/html[1]/body[1]/div[3]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[4]/form[1]/div[1]/label[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 46ca7f — https://www.leicester.gov.uk/
  - Target: `dom:v1:74b50689a21cab0fd4f4eb6e97fc1f588bb165df68a68de637f7d98da6e61e1f:/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[3]/button[1]/span[1]`
  - Only engine: Equal Access (aria_attribute_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[3]/td[2]/div[1]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 307n5z — https://www.west-lindsey.gov.uk/
  - Target: `dom:v1:2ececed0f20c6529506dfa64a134f4b22a5ff40442c529f7120895101f77a067:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/button[1]`
  - Only engine: Equal Access (aria_descendant_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT 2ee8b8 — https://www.lambeth.gov.uk/
  - Target: `dom:v1:b2289928c7ce0f7f42f8331451d815dbf2f6295298913d564aae20706d0ff80a:/html[1]/body[1]/div[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[2]/nav[1]/div[1]/button[1]`
  - Only engine: Equal Access (label_name_visible)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: AccessLint.
- ACT 2ee8b8 — https://www.hart.gov.uk/
  - Target: `dom:v1:b66c94a5f97e63e18620bc186aaa287599725867cf51b41895ccd0575300bcf3:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[4]/div[1]/div[1]/div[1]/div[3]/p[1]/a[1]`
  - Only engine: Equal Access (label_name_visible)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[1]/div[4]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:1f9f84544a45e05c35ea6be78246fbd53138d6e78a8530710efb70c582185285:/html[1]/body[1]/div[1]/div[3]/div[1]/button[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[5]/div[2]/table[1]/thead[1]/tr[1]/th[4]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 46ca7f — https://www.southwark.gov.uk/
  - Target: `dom:v1:279d0eaf97e6aae8ee68e38322f2c8ef23710541d1fa2a1f26ffe7ed32dcc4d3:/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[3]/button[1]/span[3]`
  - Only engine: Equal Access (aria_attribute_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT afw4f7 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:1f9f84544a45e05c35ea6be78246fbd53138d6e78a8530710efb70c582185285:/html[1]/body[1]/div[1]/div[3]/div[1]/button[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT ffd0e9 — https://www.knowsley.gov.uk/
  - Target: `dom:v1:4d690a5e6477eb7470a4dde6d8d528fc2c6f402bf7edd47d921cc9fdc7b27fcc:/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/h2[1]`
  - Only engine: axe (empty-heading)
  - Mapped to the same ACT rule but silent here: ALFA — a candidate for review.
  - No comparable rule: Equal Access, AccessLint.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[7]/td[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.leeds.gov.uk/
  - Target: `dom:v1:d49f1b02847b498ab46f776d6da77d79d24dcb84febfd5a6b15de5ee2291a485:/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[1]/div[1]/div[1]/button[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2ee8b8 — https://www.lbhf.gov.uk/
  - Target: `dom:v1:3d7d0c0eda9334676f45624414e6828736ad6c629e353f62361eca33b0821c9a:/html[1]/body[1]/div[2]/div[1]/div[1]/header[1]/div[1]/div[3]/div[2]/button[2]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT 46ca7f — https://www.gedling.gov.uk/
  - Target: `dom:v1:95a6cb22ca0a6c47dd57dc900350fc6304a1c2c3d79ac5b1c740d17caf24982b:/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[3]/div[3]/div[2]/div[1]/div[2]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[2]/div[2]/time[2]`
  - Only engine: Equal Access (aria_attribute_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[9]/td[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[4]/td[2]/div[1]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[1]/div[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[4]/td[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 46ca7f — https://www.bedford.gov.uk/
  - Target: `dom:v1:1dbc592bcfa73afb1821104fb9258d79b6ca6b48e2a95aa693e912e321d42b6c:/html[1]/body[1]/div[3]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]`
  - Only engine: Equal Access (aria_attribute_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT afw4f7 — https://schools.essex.gov.uk/
  - Target: `dom:v1:f6aed85401742fdc70dba01dba8d1a8e7266de5d46848cd888507b0ffda478a5:/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[5]/div[2]/table[1]/tbody[1]/tr[4]/td[2]/div[1]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.northyorks.gov.uk/
  - Target: `dom:v1:e81dff1050a394e45ab780ec74f2677956eee63b2209dc6eabdde860f82b8c89:/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[11]/td[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2ee8b8 — https://www.hart.gov.uk/
  - Target: `dom:v1:b66c94a5f97e63e18620bc186aaa287599725867cf51b41895ccd0575300bcf3:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[4]/div[1]/div[1]/div[1]/div[1]/p[1]/a[1]`
  - Only engine: Equal Access (label_name_visible)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[5]/div[2]/table[1]/tbody[1]/tr[1]/td[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[8]/td[2]/div[1]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2ee8b8 — https://www.sheffield.gov.uk/
  - Target: `dom:v1:18b4dff866bd5a1b23385b246c09d8d576932fc06edb4b9a4e56e851c7e8cecd:/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/button[1]`
  - Only engine: Equal Access (label_name_visible)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[7]/td[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[3]/div[2]/table[1]/thead[1]/tr[1]/th[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[11]/td[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[5]/div[2]/table[1]/tbody[1]/tr[1]/td[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2779a5 — https://www.lbhf.gov.uk/
  - Target: `dom:v1:3d7d0c0eda9334676f45624414e6828736ad6c629e353f62361eca33b0821c9a:/html[1]`
  - Only engine: Equal Access (page_title_exists)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT 46ca7f — https://www.gedling.gov.uk/
  - Target: `dom:v1:95a6cb22ca0a6c47dd57dc900350fc6304a1c2c3d79ac5b1c740d17caf24982b:/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[3]/div[3]/div[2]/div[1]/div[2]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/time[1]`
  - Only engine: Equal Access (aria_attribute_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT 46ca7f — https://www.croydon.gov.uk/
  - Target: `dom:v1:8829c593bb2b3887b6f595b16a9c69c0248b22c6227d90ed62099255beb177d0:/html[1]/body[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/form[1]/button[1]/span[2]`
  - Only engine: Equal Access (aria_attribute_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT afw4f7 — https://laois.ie/
  - Target: `dom:v1:7d4842a7b7347882fda74785a0e10e280c5a3b4a9445d0981fb9491a7f27ce99:/html[1]/body[1]/div[4]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[7]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/article[1]/div[2]/h3[1]/a[1]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[10]/td[4]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[1]/div[2]/div[1]/form[1]/div[1]/button[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[8]/td[2]/div[1]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://laois.ie/
  - Target: `dom:v1:7d4842a7b7347882fda74785a0e10e280c5a3b4a9445d0981fb9491a7f27ce99:/html[1]/body[1]/div[4]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/h2[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[3]/td[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[5]/div[2]/table[1]/thead[1]/tr[1]/th[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[4]/div[2]/table[1]/tbody[1]/tr[3]/td[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[7]/td[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[6]/td[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[2]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 46ca7f — https://www.wokingham.gov.uk/
  - Target: `dom:v1:511749349634f0ec9cbccd94cfb68a961c45ec2f408b7b01b45c6649e746bc96:/html[1]/body[1]/div[1]/div[1]`
  - Only engine: Equal Access (aria_attribute_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[5]/div[2]/table[1]/thead[1]/tr[1]/th[2]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT b33eff — https://www.wokingham.gov.uk/
  - Target: `dom:v1:511749349634f0ec9cbccd94cfb68a961c45ec2f408b7b01b45c6649e746bc96:/html[1]/body[1]/div[2]/div[1]/header[1]/div[1]/div[1]/div[2]/nav[1]/ul[1]/li[2]/a[1]/svg[1]`
  - Only engine: Equal Access (element_orientation_unlocked)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[5]/td[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[5]/div[2]/table[1]/tbody[1]/tr[1]/td[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2ee8b8 — https://www.southwark.gov.uk/
  - Target: `dom:v1:279d0eaf97e6aae8ee68e38322f2c8ef23710541d1fa2a1f26ffe7ed32dcc4d3:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`
  - Only engine: Equal Access (label_name_visible)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: AccessLint.
- ACT 46ca7f — https://www.gedling.gov.uk/
  - Target: `dom:v1:95a6cb22ca0a6c47dd57dc900350fc6304a1c2c3d79ac5b1c740d17caf24982b:/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[3]/div[3]/div[2]/div[1]/div[2]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/article[1]/div[1]/div[2]/div[1]/time[1]`
  - Only engine: Equal Access (aria_attribute_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[2]/div[1]/span[1]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 46ca7f — https://www.merton.gov.uk/
  - Target: `dom:v1:ed8aeb0418c018a884af54299d8bdc034ff14b401dd81db67bf57522132e90da:/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[2]/ul[1]/li[1]/label[1]`
  - Only engine: Equal Access (aria_attribute_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT 46ca7f — https://www.gedling.gov.uk/
  - Target: `dom:v1:95a6cb22ca0a6c47dd57dc900350fc6304a1c2c3d79ac5b1c740d17caf24982b:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/ul[1]/li[4]/a[1]/span[1]`
  - Only engine: Equal Access (aria_attribute_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT 46ca7f — https://www.surreyheath.gov.uk/
  - Target: `dom:v1:375e122b57e9cc5cdbd0d3156d85c15e7be7248fac93892ff61d1485813fb590:/html[1]/body[1]/div[1]/div[1]`
  - Only engine: Equal Access (aria_attribute_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[12]/td[2]/div[1]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[9]/td[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[14]/td[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[2]/td[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 46ca7f — https://www.croydon.gov.uk/
  - Target: `dom:v1:8829c593bb2b3887b6f595b16a9c69c0248b22c6227d90ed62099255beb177d0:/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[8]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]/button[1]/span[1]`
  - Only engine: Equal Access (aria_attribute_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[2]/td[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2ee8b8 — https://www.bedford.gov.uk/
  - Target: `dom:v1:1dbc592bcfa73afb1821104fb9258d79b6ca6b48e2a95aa693e912e321d42b6c:/html[1]/body[1]/div[3]/div[1]/div[2]/div[1]/div[3]/form[1]/div[2]/input[1]`
  - Only engine: Equal Access (label_name_visible)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.northyorks.gov.uk/
  - Target: `dom:v1:e81dff1050a394e45ab780ec74f2677956eee63b2209dc6eabdde860f82b8c89:/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.northyorks.gov.uk/
  - Target: `dom:v1:e81dff1050a394e45ab780ec74f2677956eee63b2209dc6eabdde860f82b8c89:/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[1]/div[4]/label[1]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[4]/div[2]/table[1]/tbody[1]/tr[2]/td[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/thead[1]/tr[1]/th[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 46ca7f — https://www.croydon.gov.uk/
  - Target: `dom:v1:8829c593bb2b3887b6f595b16a9c69c0248b22c6227d90ed62099255beb177d0:/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[6]/div[1]/div[1]/div[1]/section[1]/div[1]/div[2]/div[1]/a[1]/span[1]`
  - Only engine: Equal Access (aria_attribute_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[14]/td[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 09o5cg — https://www.sstaffs.gov.uk/
  - Target: `dom:v1:5647d1682c144b2c71691a7f431b251f3c0a333e172eac4422901a8bdcac6c9e:/html[1]/body[1]/div[7]/div[2]/div[1]/div[2]/div[1]/form[1]/input[2]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT b33eff — https://www.wokingham.gov.uk/
  - Target: `dom:v1:511749349634f0ec9cbccd94cfb68a961c45ec2f408b7b01b45c6649e746bc96:/html[1]/body[1]/div[2]/div[1]/header[1]/div[1]/div[1]/div[2]/nav[1]/ul[1]/li[1]/a[1]/svg[1]`
  - Only engine: Equal Access (element_orientation_unlocked)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT 46ca7f — https://www.clarecoco.ie/
  - Target: `dom:v1:53228b279d29b117e34ce1a0d05b678bd4e2dc24e5a2e8a6f74c9b115bdd20e9:/html[1]/body[1]/div[1]/div[1]`
  - Only engine: Equal Access (aria_attribute_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[5]/td[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[4]/div[2]/table[1]/tbody[1]/tr[3]/td[4]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT m6b1q3 — https://www.clarecoco.ie/
  - Target: `dom:v1:53228b279d29b117e34ce1a0d05b678bd4e2dc24e5a2e8a6f74c9b115bdd20e9:/html[1]/body[1]/div[3]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[4]`
  - Only engine: Equal Access (aria_widget_labelled)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[1]/td[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[5]/td[4]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[3]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[1]/td[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[4]/div[2]/table[1]/tbody[1]/tr[3]/td[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[8]/td[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:1f9f84544a45e05c35ea6be78246fbd53138d6e78a8530710efb70c582185285:/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.northumberland.gov.uk/
  - Target: `dom:v1:fb1baa787d27b9393b6c2332304df5a3e981a595147c2ef5c42849dd88ecb471:/html[1]/body[1]/div[1]/div[3]/div[1]/button[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 46ca7f — https://new.calderdale.gov.uk/
  - Target: `dom:v1:1f9f84544a45e05c35ea6be78246fbd53138d6e78a8530710efb70c582185285:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[3]/div[1]`
  - Only engine: Equal Access (aria_attribute_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT 2779a5 — https://www.northdevon.gov.uk/
  - Target: `dom:v1:2947be3ae5077b60c9b27dfdc09ef0db0e7212a93f7a5ad44b8852b9528e4b83:/html[1]`
  - Only engine: Equal Access (page_title_exists)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[5]/div[2]/table[1]/tbody[1]/tr[5]/td[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[6]/td[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2ee8b8 — https://www.havant.gov.uk/
  - Target: `dom:v1:73308043e70f864eae446125d17ae37b37325732c742fc846859d517ad36a36c:/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/button[1]`
  - Only engine: Equal Access (label_name_visible)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[11]/td[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://laois.ie/
  - Target: `dom:v1:7d4842a7b7347882fda74785a0e10e280c5a3b4a9445d0981fb9491a7f27ce99:/html[1]/body[1]/div[4]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/h1[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://laois.ie/
  - Target: `dom:v1:7d4842a7b7347882fda74785a0e10e280c5a3b4a9445d0981fb9491a7f27ce99:/html[1]/body[1]/div[4]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[7]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/article[1]/div[2]/h3[1]/a[1]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[4]/div[2]/table[1]/tbody[1]/tr[1]/td[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[4]/div[2]/table[1]/thead[1]/tr[1]/th[4]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.northyorks.gov.uk/
  - Target: `dom:v1:e81dff1050a394e45ab780ec74f2677956eee63b2209dc6eabdde860f82b8c89:/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[1]/td[4]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.northyorks.gov.uk/
  - Target: `dom:v1:e81dff1050a394e45ab780ec74f2677956eee63b2209dc6eabdde860f82b8c89:/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.sstaffs.gov.uk/
  - Target: `dom:v1:5647d1682c144b2c71691a7f431b251f3c0a333e172eac4422901a8bdcac6c9e:/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[1]/div[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 23a2a8 — https://www.knowsley.gov.uk/
  - Target: `dom:v1:4d690a5e6477eb7470a4dde6d8d528fc2c6f402bf7edd47d921cc9fdc7b27fcc:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[7]/a[1]/span[1]`
  - Only engine: axe (role-img-alt)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[2]/td[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[4]/td[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[15]/td[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.northyorks.gov.uk/
  - Target: `dom:v1:e81dff1050a394e45ab780ec74f2677956eee63b2209dc6eabdde860f82b8c89:/html[1]/body[1]/div[1]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/p[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[4]/td[4]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[5]/div[2]/table[1]/tbody[1]/tr[2]/td[2]/div[1]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[4]/td[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 46ca7f — https://www.croydon.gov.uk/
  - Target: `dom:v1:8829c593bb2b3887b6f595b16a9c69c0248b22c6227d90ed62099255beb177d0:/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[5]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]/button[1]/span[1]`
  - Only engine: Equal Access (aria_attribute_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[9]/td[4]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:1f9f84544a45e05c35ea6be78246fbd53138d6e78a8530710efb70c582185285:/html[1]/body[1]/div[1]/div[3]/p[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT cae760 — https://www.brighton-hove.gov.uk/
  - Target: `dom:v1:a8965a47cc77587c99b670c1ed6c37a930f613593350dbaed8b0ec3391babe12:/html[1]/body[1]/iframe[1]`
  - Only engine: axe (frame-title)
  - Mapped to the same ACT rule but silent here: ALFA — a candidate for review.
  - No comparable rule: Equal Access, AccessLint.
- ACT afw4f7 — https://www.northyorks.gov.uk/
  - Target: `dom:v1:e81dff1050a394e45ab780ec74f2677956eee63b2209dc6eabdde860f82b8c89:/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/h2[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2ee8b8 — https://www.hart.gov.uk/
  - Target: `dom:v1:b66c94a5f97e63e18620bc186aaa287599725867cf51b41895ccd0575300bcf3:/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/ul[1]/li[3]/a[1]`
  - Only engine: Equal Access (label_name_visible)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[6]/td[4]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[1]/div[2]/label[1]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[11]/td[2]/div[1]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 46ca7f — https://www.sstaffs.gov.uk/
  - Target: `dom:v1:5647d1682c144b2c71691a7f431b251f3c0a333e172eac4422901a8bdcac6c9e:/html[1]/body[1]/div[1]/div[1]`
  - Only engine: Equal Access (aria_attribute_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[12]/td[2]/div[1]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[5]/div[2]/table[1]/tbody[1]/tr[3]/td[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[3]/div[2]/table[1]/thead[1]/tr[1]/th[2]/span[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT ff89c9 — https://www.milton-keynes.gov.uk/
  - Target: `dom:v1:1a739d0c39a6d07cd916e98cd27b5cd1a226a8dd6ca144eab90d69ea02ad8d5f:/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[2]/li[1]/button[1]/div[1]/p[1]`
  - Only engine: axe (aria-required-parent)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[3]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[1]/div[2]/table[1]/tbody[1]/tr[6]/td[2]/div[1]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.galway.ie/en
  - Target: `dom:v1:65dbadb4eefb419fbaa7f9c81d8dd9e7fd195488e1668f27203922643455f255:/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/h1[1]/a[1]/div[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[3]/div[2]/table[1]/tbody[1]/tr[1]/td[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[1]/div[5]/label[1]/span[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.kingston.gov.uk/
  - Target: `dom:v1:7776fc0a1d0156b35ea65b16ef8a59179f06873a2afacdce0b50896ed6239c05:/html[1]/body[1]/div[4]/div[1]/div[6]/div[3]/div[1]/div[2]/div[2]/div[2]/table[1]/tbody[1]/tr[11]/td[2]/div[1]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.

### Native rules without an ACT mapping

These rules cannot be compared across engines yet. An engine that stays silent on an unmapped rule is not evidence that it passed.

| Engine | Native rule | Observations |
|---|---|---:|
| Equal Access | `text_block_heading` | 441 |
| Equal Access | `element_tabbable_unobscured` | 431 |
| Equal Access | `style_focus_visible` | 366 |
| Equal Access | `element_attribute_deprecated` | 166 |
| Equal Access | `svg_graphics_labelled` | 149 |
| Equal Access | `aria_content_in_landmark` | 133 |
| Equal Access | `input_label_visible` | 131 |
| axe | `region` | 128 |
| Equal Access | `style_background_decorative` | 88 |
| Equal Access | `style_highcontrast_visible` | 63 |
| Equal Access | `style_color_misuse` | 59 |
| axe | `target-size` | 51 |
| Equal Access | `element_id_unique` | 45 |
| Equal Access | `text_sensory_misuse` | 36 |
| Equal Access | `element_tabbable_visible` | 35 |
| … | 55 more engine/rule pairs | |

### Target disagreements

- act:afw4f7 on https://www.kingston.gov.uk/: 213 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:c487ae on https://www.knowsley.gov.uk/: 5 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:46ca7f on https://www.gedling.gov.uk/: 11 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.northumberland.gov.uk/: 10 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.sstaffs.gov.uk/: 3 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.argyll-bute.gov.uk/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:c487ae on https://www.southkesteven.gov.uk/: 5 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:2ee8b8 on https://www.knowsley.gov.uk/: 4 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.ipswich.gov.uk/: 3 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:46ca7f on https://www.merton.gov.uk/: 3 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.galway.ie/en: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.clarecoco.ie/: 8 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:2ee8b8 on https://www.bedford.gov.uk/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://laois.ie/: 10 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.northyorks.gov.uk/: 15 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.bracknell-forest.gov.uk/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:ff89c9 on https://www.milton-keynes.gov.uk/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:2ee8b8 on https://www.hart.gov.uk/: 9 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:46ca7f on https://www.leicester.gov.uk/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.newark-sherwooddc.gov.uk/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:2ee8b8 on https://www.kingston.gov.uk/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:2ee8b8 on https://www.lambeth.gov.uk/: 3 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.wirral.gov.uk/: 3 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.havant.gov.uk/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:2ee8b8 on https://www.southwark.gov.uk/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:46ca7f on https://www.southwark.gov.uk/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:2ee8b8 on https://www.croydon.gov.uk/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://new.calderdale.gov.uk/: 5 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:m6b1q3 on https://www.clarecoco.ie/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:46ca7f on https://www.croydon.gov.uk/: 4 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:b33eff on https://www.wokingham.gov.uk/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.

### Related but distinct

- https://www.brighton-hove.gov.uk/ — act:2779a5 + act:b5c3f8 (Distinct failure mechanisms on one target. Shown as related, never merged.)

## 🧪 ACT rule coverage

Grouped by W3C ACT rule, so engines can be compared on the same test. An engine that reports nothing is silent, not passing; single-engine findings are candidates for either a false positive or a missed detection and need review. Findings include observations whose target could not be resolved; the target count includes only resolved targets.

### [afw4f7 — Text has minimum contrast](https://www.w3.org/WAI/standards-guidelines/act/rules/afw4f7/)

- W3C ACT rule: [afw4f7](https://www.w3.org/WAI/standards-guidelines/act/rules/afw4f7/) (proposed)
- WCAG: 1.4.3
- Engines mapped: axe, equalAccess, accesslint
- Engines reporting: axe, equalAccess
- Findings: 326 across 287 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `color-contrast` (verified) | 38 |
| equalAccess | `text_contrast_sufficient` (verified) | 288 |
| accesslint | `distinguishable/color-contrast` (verified) | 0 |

### [2ee8b8](https://www.w3.org/WAI/standards-guidelines/act/rules/2ee8b8/)

- W3C ACT rule: [2ee8b8](https://www.w3.org/WAI/standards-guidelines/act/rules/2ee8b8/)
- Engines mapped: axe, alfa, equalAccess
- Engines reporting: axe, equalAccess
- Findings: 74 across 37 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `label-content-name-mismatch` (verified) | 29 |
| alfa | `sia-r14` (verified) | 0 |
| equalAccess | `label_name_visible` (verified) | 45 |

### [09o5cg — Text has enhanced contrast](https://www.w3.org/WAI/standards-guidelines/act/rules/09o5cg/)

- W3C ACT rule: [09o5cg](https://www.w3.org/WAI/standards-guidelines/act/rules/09o5cg/) (proposed)
- WCAG: 1.4.6
- Engines mapped: axe, accesslint
- Engines reporting: axe
- Findings: 38 across 20 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `color-contrast` (verified), `color-contrast-enhanced` (verified) | 38 |
| accesslint | `distinguishable/color-contrast-enhanced` (verified) | 0 |

### [46ca7f — Element marked as decorative is not exposed](https://www.w3.org/WAI/standards-guidelines/act/rules/46ca7f/)

- W3C ACT rule: [46ca7f](https://www.w3.org/WAI/standards-guidelines/act/rules/46ca7f/) (proposed)
- WCAG: 1.1.1
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: equalAccess
- Findings: 32 across 32 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `presentation-role-conflict` (verified) | 0 |
| alfa | `sia-r86` (verified) | 0 |
| equalAccess | `aria_attribute_valid` (verified) | 32 |
| accesslint | `aria/presentation-role-conflict` (verified) | 0 |

### [5c01ea](https://www.w3.org/WAI/standards-guidelines/act/rules/5c01ea/)

- W3C ACT rule: [5c01ea](https://www.w3.org/WAI/standards-guidelines/act/rules/5c01ea/)
- Engines mapped: axe, alfa, equalAccess
- Engines reporting: equalAccess
- Findings: 32 across 32 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-allowed-attr` (verified), `aria-prohibited-attr` (verified) | 0 |
| alfa | `sia-r18` (verified) | 0 |
| equalAccess | `aria_attribute_valid` (verified) | 32 |

### [7d6734](https://www.w3.org/WAI/standards-guidelines/act/rules/7d6734/)

- W3C ACT rule: [7d6734](https://www.w3.org/WAI/standards-guidelines/act/rules/7d6734/)
- Engines mapped: axe, alfa, accesslint
- Engines reporting: axe
- Findings: 24 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `svg-img-alt` (verified) | 24 |
| alfa | `sia-r43` (verified) | 0 |
| accesslint | `text-alternatives/svg-img-alt` (verified) | 0 |

### [c487ae — Link has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/c487ae/)

- W3C ACT rule: [c487ae](https://www.w3.org/WAI/standards-guidelines/act/rules/c487ae/) (proposed)
- WCAG: 1.1.1, 2.4.4, 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, equalAccess
- Findings: 21 across 10 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `area-alt` (verified), `link-name` (verified) | 11 |
| alfa | `sia-r11` (verified) | 0 |
| equalAccess | `a_text_purpose` (verified) | 10 |
| accesslint | `navigable/link-name` (verified) | 0 |
| sa11y | `LINK_EMPTY` (verified), `LINK_EMPTY_LABELLEDBY` (verified), `LINK_EMPTY_NO_LABEL` (verified), `LINK_IMAGE_NO_ALT_TEXT` (verified), `LINK_UNPRONOUNCEABLE` (verified) | 0 |

### [b5c3f8](https://www.w3.org/WAI/standards-guidelines/act/rules/b5c3f8/)

- W3C ACT rule: [b5c3f8](https://www.w3.org/WAI/standards-guidelines/act/rules/b5c3f8/)
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, equalAccess
- Findings: 16 across 4 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `html-has-lang` (verified) | 7 |
| alfa | `sia-r4` (verified) | 0 |
| equalAccess | `html_lang_exists` (verified) | 9 |
| accesslint | `readable/html-has-lang` (verified) | 0 |
| sa11y | `META_LANG` (verified) | 0 |

### [bc659a](https://www.w3.org/WAI/standards-guidelines/act/rules/bc659a/)

- W3C ACT rule: [bc659a](https://www.w3.org/WAI/standards-guidelines/act/rules/bc659a/)
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, equalAccess
- Findings: 11 across 4 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `meta-refresh` (verified) | 8 |
| alfa | `sia-r9` (verified) | 0 |
| equalAccess | `meta_refresh_delay` (verified) | 3 |
| accesslint | `enough-time/meta-refresh` (verified) | 0 |
| sa11y | `META_REFRESH` (verified) | 0 |

### [97a4e1 — Button has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/97a4e1/)

- W3C ACT rule: [97a4e1](https://www.w3.org/WAI/standards-guidelines/act/rules/97a4e1/)
- WCAG: 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, equalAccess
- Findings: 10 across 2 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-command-name` (verified), `button-name` (verified) | 8 |
| alfa | `sia-r12` (verified) | 0 |
| equalAccess | `input_label_exists` (verified) | 2 |
| accesslint | `labels-and-names/button-name` (verified) | 0 |
| sa11y | `BTN_EMPTY` (verified), `BTN_EMPTY_LABELLEDBY` (verified) | 0 |

### [m6b1q3 — Menuitem has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/m6b1q3/)

- W3C ACT rule: [m6b1q3](https://www.w3.org/WAI/standards-guidelines/act/rules/m6b1q3/)
- WCAG: 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: axe, equalAccess
- Findings: 10 across 2 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `button-name` (verified) | 7 |
| alfa | `sia-r94` (verified) | 0 |
| equalAccess | `aria_widget_labelled` (verified) | 3 |
| accesslint | `labels-and-names/aria-command-name` (verified) | 0 |

### [bisz58](https://www.w3.org/WAI/standards-guidelines/act/rules/bisz58/)

- W3C ACT rule: [bisz58](https://www.w3.org/WAI/standards-guidelines/act/rules/bisz58/)
- Engines mapped: axe, alfa, accesslint, sa11y
- Engines reporting: axe
- Findings: 8 across 4 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `meta-refresh` (verified), `meta-refresh-no-exceptions` (verified) | 8 |
| alfa | `sia-r96` (verified) | 0 |
| accesslint | `enough-time/meta-refresh-no-exception` (verified) | 0 |
| sa11y | `META_REFRESH` (verified) | 0 |

### [307n5z](https://www.w3.org/WAI/standards-guidelines/act/rules/307n5z/)

- W3C ACT rule: [307n5z](https://www.w3.org/WAI/standards-guidelines/act/rules/307n5z/)
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: equalAccess
- Findings: 7 across 4 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `nested-interactive` (verified) | 0 |
| alfa | `sia-r90` (verified) | 0 |
| equalAccess | `aria_descendant_valid` (verified) | 7 |
| accesslint | `aria/presentational-children-focusable` (verified) | 0 |

### [23a2a8 — Image has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/23a2a8/)

- W3C ACT rule: [23a2a8](https://www.w3.org/WAI/standards-guidelines/act/rules/23a2a8/) (proposed)
- WCAG: 1.1.1
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, equalAccess
- Findings: 6 across 2 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `image-alt` (verified), `role-img-alt` (verified) | 5 |
| alfa | `sia-r2` (verified) | 0 |
| equalAccess | `img_alt_valid` (verified) | 1 |
| accesslint | `text-alternatives/img-alt` (verified) | 0 |
| sa11y | `ALT_UNPRONOUNCEABLE` (verified), `LINK_ALT_UNPRONOUNCEABLE` (verified), `MISSING_ALT` (verified), `MISSING_ALT_LINK` (verified), `MISSING_ALT_LINK_HAS_TEXT` (verified) | 0 |

### [2779a5 — HTML page has non-empty title](https://www.w3.org/WAI/standards-guidelines/act/rules/2779a5/)

- W3C ACT rule: [2779a5](https://www.w3.org/WAI/standards-guidelines/act/rules/2779a5/)
- WCAG: 2.4.2
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, equalAccess
- Findings: 5 across 4 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `document-title` (verified) | 1 |
| alfa | `sia-r1` (verified) | 0 |
| equalAccess | `page_title_exists` (verified) | 4 |
| accesslint | `navigable/document-title` (verified) | 0 |
| sa11y | `META_TITLE` (verified) | 0 |

### [ff89c9](https://www.w3.org/WAI/standards-guidelines/act/rules/ff89c9/)

- W3C ACT rule: [ff89c9](https://www.w3.org/WAI/standards-guidelines/act/rules/ff89c9/)
- Engines mapped: axe, alfa, equalAccess
- Engines reporting: axe
- Findings: 4 across 3 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-required-children` (verified), `aria-required-parent` (verified) | 4 |
| alfa | `sia-r42` (verified) | 0 |
| equalAccess | `aria_parent_required` (verified) | 0 |

### [b33eff](https://www.w3.org/WAI/standards-guidelines/act/rules/b33eff/)

- W3C ACT rule: [b33eff](https://www.w3.org/WAI/standards-guidelines/act/rules/b33eff/)
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: equalAccess
- Findings: 2 across 2 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `css-orientation-lock` (verified) | 0 |
| alfa | `sia-r44` (verified) | 0 |
| equalAccess | `element_orientation_unlocked` (verified) | 2 |
| accesslint | `adaptable/orientation-lock` (verified) | 0 |

### [cae760](https://www.w3.org/WAI/standards-guidelines/act/rules/cae760/)

- W3C ACT rule: [cae760](https://www.w3.org/WAI/standards-guidelines/act/rules/cae760/)
- Engines mapped: axe, alfa, sa11y
- Engines reporting: axe
- Findings: 2 across 2 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `frame-title` (verified) | 2 |
| alfa | `sia-r13` (verified) | 0 |
| sa11y | `EMBED_MISSING_TITLE` (verified) | 0 |

### [e086e5 — Form field has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/e086e5/)

- W3C ACT rule: [e086e5](https://www.w3.org/WAI/standards-guidelines/act/rules/e086e5/)
- WCAG: 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: equalAccess
- Findings: 2 across 2 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-input-field-name` (verified), `label` (verified), `select-name` (verified) | 0 |
| alfa | `sia-r8` (verified) | 0 |
| equalAccess | `input_label_exists` (verified) | 2 |
| accesslint | `labels-and-names/form-label` (verified) | 0 |

### [0ssw9k](https://www.w3.org/WAI/standards-guidelines/act/rules/0ssw9k/)

- W3C ACT rule: [0ssw9k](https://www.w3.org/WAI/standards-guidelines/act/rules/0ssw9k/)
- Engines mapped: axe, accesslint
- Engines reporting: axe
- Findings: 1 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `scrollable-region-focusable` (verified) | 1 |
| accesslint | `keyboard-accessible/scrollable-region` (verified) | 0 |

### [bc4a75](https://www.w3.org/WAI/standards-guidelines/act/rules/bc4a75/)

- W3C ACT rule: [bc4a75](https://www.w3.org/WAI/standards-guidelines/act/rules/bc4a75/)
- Engines mapped: axe, alfa
- Engines reporting: axe
- Findings: 1 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-required-children` (verified) | 1 |
| alfa | `sia-r68` (verified) | 0 |

### [ffd0e9](https://www.w3.org/WAI/standards-guidelines/act/rules/ffd0e9/)

- W3C ACT rule: [ffd0e9](https://www.w3.org/WAI/standards-guidelines/act/rules/ffd0e9/)
- Engines mapped: axe, alfa, sa11y
- Engines reporting: axe
- Findings: 1 across 1 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `empty-heading` (verified) | 1 |
| alfa | `sia-r64` (verified) | 0 |
| sa11y | `HEADING_EMPTY` (verified), `HEADING_EMPTY_WITH_IMAGE` (verified) | 0 |

## 🕓 Changes since the previous comparable run

- Comparability: comparable-with-unknown-conditions
- Condition uncertainty: one execution has no recorded scan context
- Condition uncertainty: engine versions are not recorded in both executions

- Previous correlated issues: 47
- Current correlated issues: 47
- Persisting: 39
- Changed evidence (same page element, document changed): 8
- Newly observed: 0
- Not observed in this run: 0 (this is not the same as fixed)

### Same element, changed evidence

- act:afw4f7 — https://www.clarecoco.ie/: source-page-change
- act:afw4f7 — https://www.clarecoco.ie/: source-page-change
- act:afw4f7 — https://www.clarecoco.ie/: source-page-change
- act:afw4f7 — https://www.clarecoco.ie/: source-page-change
- act:afw4f7 — https://www.clarecoco.ie/: source-page-change
- act:afw4f7 — https://www.clarecoco.ie/: source-page-change
- act:afw4f7 — https://www.clarecoco.ie/: source-page-change
- act:2ee8b8 — https://www.gedling.gov.uk/: source-page-change
