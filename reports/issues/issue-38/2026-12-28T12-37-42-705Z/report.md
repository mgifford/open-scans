# Scan Report: LocalGov Drupal

- Issue: https://github.com/mgifford/open-scans/issues/38
- Submitted by: scheduled-scan
- Scanned at: 2026-12-28T12:37:39.684Z
- Engines requested: axe, ALFA
- Engines executed: axe, ALFA
- ⚠️ axe failed on 3 page(s): Skipped because initial URL fetch failed
- ⚠️ ALFA failed on 3 page(s): Skipped because initial URL fetch failed
- Observed engine versions: axe 4.14.1, ALFA 0.84.5
## What these findings are

Automated findings are potential accessibility issues, not a complete assessment of WCAG conformance.
More reported findings do not necessarily indicate better testing. Some findings require human review,
and some may be advisories or incorrect results.

- Engine observations: 3410
- Unique reported occurrences: 3407
- Unique remediation opportunities: 48
- Reported potential failures: 3410
- Advisories: 0
- Findings needing review: 0
- Unresolved observations: 3267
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

- Scan duration: 6.6 minutes
- Total URLs submitted: 70
- Accepted public URLs: 70
- Rejected URLs: 0
- 🎨 **Accessibility personalization (CSS media queries):**
  - 🌙 **Dark mode:** 11 of 70 URLs (16%) support `prefers-color-scheme: dark`
  - ⚡ **Reduced motion:** 48 of 70 URLs (69%) support `prefers-reduced-motion: reduce`
  - 🔍 **High contrast:** 7 of 70 URLs (10%) support `prefers-contrast: more`
  - 🖥️ **Forced colors:** 8 of 70 URLs (11%) support `forced-colors: active`
  - 🪟 Reduced transparency: None of the scanned URLs support `prefers-reduced-transparency: reduce`
- ALFA outcomes: 51555 passed, 3004 failed, 864 cantTell, 3636 inapplicable
- axe outcomes: 60752 passed, 406 failed, 498 cantTell, 3846 inapplicable
- Equal Access outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- AccessLint outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- Sa11y outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 warnings, 0 cantTell, 0 inapplicable
- Reflow risk outcomes (WCAG 1.4.10, indicator only — not a conformance verdict): 16 failed, 0 potential, 51 passed, 0 cantTell, 3 not executed
- Semantica11y outcomes (semantic HTML/ARIA suggestions, kept separate from WCAG violation counts): 2239 errors, 587 warnings, 44 suggestions, 3 not executed
- Repeated observations within one engine: 3 (never merged across engines)
- Raw engine observations retained: 3410
- Observations with unresolved or ambiguous targets: 0
- Correlated issues (2+ engines, same resolved target): 35 (0 ACT-verified, 0 inferred)
- Single-engine findings: 67; target disagreements: 12
- Related but distinct: 0; not comparable: 0

## 🔄 Changes Since Last Scan

- 🆕 **53 new unique issue(s)** detected for the first time in this scan
- ✅ **18 previously-tracked issue(s)** not detected in this scan (not necessarily resolved — see below)

### 🆕 New Issues

- **A11Y-6461935e** `rule:reflow-risk|light` (reflowRisk) — https://www.luton.gov.uk/
- **A11Y-85414078** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.kingston.gov.uk/
- **A11Y-28fe666a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.kingston.gov.uk/
- **A11Y-11b9b20e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.kingston.gov.uk/
- **A11Y-06677611** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.kingston.gov.uk/
- **A11Y-0037a771** `rule:https://alfa.siteimprove.com/rules/sia-r56|light` (alfa) — https://www.kingston.gov.uk/
- **A11Y-edf36da9** `rule:reflow-risk|light` (reflowRisk) — https://www.kingston.gov.uk/
- **A11Y-8c2682af** `rule:reflow-risk|light` (reflowRisk) — https://www.erewash.gov.uk/
- **A11Y-255cb980** `rule:reflow-risk|light` (reflowRisk) — https://www.northtyneside.gov.uk/
- **A11Y-e9b55378** `rule:reflow-risk|light` (reflowRisk) — https://www.galway.ie/en
- **A11Y-7db1e071** `rule:reflow-risk|light` (reflowRisk) — https://www.londoncouncils.gov.uk/
- **A11Y-d7227d48** `rule:reflow-risk|light` (reflowRisk) — https://laois.ie/
- **A11Y-056d377a** `rule:reflow-risk|light` (reflowRisk) — https://www.royalgreenwich.gov.uk/
- **A11Y-33a8161a** `rule:reflow-risk|light` (reflowRisk) — https://www.northumberland.gov.uk/
- **A11Y-b5496143** `rule:reflow-risk|light` (reflowRisk) — https://www.argyll-bute.gov.uk/
- **A11Y-c1d4d6a6** `rule:reflow-risk|light` (reflowRisk) — https://www.cumberland.gov.uk/
- **A11Y-dfcf635b** `rule:reflow-risk|light` (reflowRisk) — https://www.hart.gov.uk/
- **A11Y-04fd6cc3** `rule:reflow-risk|light` (reflowRisk) — https://www.southkesteven.gov.uk/
- **A11Y-88a124ee** `rule:reflow-risk|light` (reflowRisk) — https://www.knowsley.gov.uk/
- **A11Y-3a9cf725** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.elmbridge.gov.uk/
- **A11Y-99b18027** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.elmbridge.gov.uk/
- **A11Y-ad0f01f9** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.elmbridge.gov.uk/
- **A11Y-00bafa19** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.elmbridge.gov.uk/
- **A11Y-7bf03b86** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.elmbridge.gov.uk/
- **A11Y-d7669f15** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.elmbridge.gov.uk/
- **A11Y-13d5e990** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.elmbridge.gov.uk/
- **A11Y-bc604cff** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.elmbridge.gov.uk/
- **A11Y-58bfaa2a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.elmbridge.gov.uk/
- **A11Y-9b271f92** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.elmbridge.gov.uk/
- **A11Y-805340af** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.elmbridge.gov.uk/
- **A11Y-b0780787** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.elmbridge.gov.uk/
- **A11Y-aed51bc7** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.elmbridge.gov.uk/
- **A11Y-3ccc95b5** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.elmbridge.gov.uk/
- **A11Y-56a3c593** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.elmbridge.gov.uk/
- **A11Y-f07746cd** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.elmbridge.gov.uk/
- **A11Y-2d932816** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.elmbridge.gov.uk/
- **A11Y-153ac3d1** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.elmbridge.gov.uk/
- **A11Y-02400856** `rule:https://alfa.siteimprove.com/rules/sia-r56|light` (alfa) — https://www.elmbridge.gov.uk/
- **A11Y-cd2cbd91** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://www.elmbridge.gov.uk/
- **A11Y-7ffcd7c8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://www.elmbridge.gov.uk/
- **A11Y-72ab261e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://www.elmbridge.gov.uk/
- **A11Y-65a85a45** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://www.elmbridge.gov.uk/
- **A11Y-1ade4c7d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://www.elmbridge.gov.uk/
- **A11Y-41190f26** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://www.elmbridge.gov.uk/
- **A11Y-532a3c05** `rule:https://alfa.siteimprove.com/rules/sia-r78|light` (alfa) — https://www.elmbridge.gov.uk/
- **A11Y-56523694** `rule:https://alfa.siteimprove.com/rules/sia-r78|light` (alfa) — https://www.elmbridge.gov.uk/
- **A11Y-bd6e72e1** `rule:https://alfa.siteimprove.com/rules/sia-r78|light` (alfa) — https://www.elmbridge.gov.uk/
- **A11Y-7a8cb99c** `rule:https://alfa.siteimprove.com/rules/sia-r78|light` (alfa) — https://www.elmbridge.gov.uk/
- **A11Y-04ba1b0c** `rule:https://alfa.siteimprove.com/rules/sia-r78|light` (alfa) — https://www.elmbridge.gov.uk/
- **A11Y-ea413b99** `rule:https://alfa.siteimprove.com/rules/sia-r78|light` (alfa) — https://www.elmbridge.gov.uk/
- **A11Y-03983de5** `rule:https://alfa.siteimprove.com/rules/sia-r78|light` (alfa) — https://www.elmbridge.gov.uk/
- **A11Y-4246adbb** `rule:reflow-risk|light` (reflowRisk) — https://www.bedford.gov.uk/
- **A11Y-c0586136** `rule:reflow-risk|light` (reflowRisk) — https://www.westnorthants.gov.uk/

### ✅ Not Observed in This Scan

_Absence from this scan is not proof of resolution — the page may not have loaded, the rule may not have run, or the element may have moved. Retest and verify before closing the tracked issue._

- **A11Y-5f153105** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.kingston.gov.uk/ — last seen 2026-12-28
- **A11Y-65e83c10** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.kingston.gov.uk/ — last seen 2026-12-28
- **A11Y-3332f44d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.kingston.gov.uk/ — last seen 2026-12-28
- **A11Y-df7edb16** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.kingston.gov.uk/ — last seen 2026-12-28
- **A11Y-d3dba155** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.kingston.gov.uk/ — last seen 2026-12-28
- **A11Y-82170dbe** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.kingston.gov.uk/ — last seen 2026-12-28
- **A11Y-e6fc0e6e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.kingston.gov.uk/ — last seen 2026-12-28
- **A11Y-c44b6b1e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.kingston.gov.uk/ — last seen 2026-12-28
- **A11Y-fd214cfb** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.kingston.gov.uk/ — last seen 2026-12-28
- **A11Y-0bae1002** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.kingston.gov.uk/ — last seen 2026-12-28
- **A11Y-5a543cc3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.kingston.gov.uk/ — last seen 2026-12-28
- **A11Y-724f8110** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.kingston.gov.uk/ — last seen 2026-12-28
- **A11Y-b95812f9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.kingston.gov.uk/ — last seen 2026-12-28
- **A11Y-eabe7d2d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.kingston.gov.uk/ — last seen 2026-12-28
- **A11Y-99b36b84** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.kingston.gov.uk/ — last seen 2026-12-28
- **A11Y-4ae48a3b** `https://alfa.siteimprove.com/rules/sia-r1` (alfa) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-90bc6bed** `https://alfa.siteimprove.com/rules/sia-r59` (alfa) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28
- **A11Y-fa00da68** `https://alfa.siteimprove.com/rules/sia-r87` (alfa) — https://www.elmbridge.gov.uk/ — last seen 2026-12-28

## 📝 Duplicate Page Titles

Pages should have a descriptive, unique `<title>` so users can tell them apart in browser tabs, history, and bookmarks ([WCAG 2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html)).

- **"ERROR: The request could not be satisfied"** — 6 pages:
  - https://www.erewash.gov.uk/
  - https://www.northtyneside.gov.uk/
  - https://www.londoncouncils.gov.uk/
  - https://www.royalgreenwich.gov.uk/
  - https://www.hart.gov.uk/
  - https://www.southkesteven.gov.uk/
- **"403 Forbidden"** — 4 pages:
  - https://www.woking.gov.uk/
  - https://www.eastcambs.gov.uk/
  - https://www.lbbd.gov.uk/
  - https://www.redcar-cleveland.gov.uk/
- **"Just a moment..."** — 3 pages:
  - https://www.dumfriesandgalloway.gov.uk/
  - https://www.newport.gov.uk/
  - https://www.tipperarycoco.ie/
- **"Human Verification"** — 2 pages:
  - https://southhams.gov.uk/
  - https://westdevon.gov.uk/

## 🎯 Pages with Most Errors

Focus your efforts on these pages to make the biggest impact. Scanner columns show raw failures; the Total column remains unique across the active scanners.

| Page | axe Errors | ALFA Errors | Total Unique | Page Title |
|---|---:|---:|---:|---|
| [View Page](https://www.wirral.gov.uk/) | 5 | 275 | **280** | Homepage \| wirral.gov.uk |
| [View Page](https://www.knowsley.gov.uk/) | 22 | 155 | **177** | Home \| Knowsley Council |
| [View Page](https://www.milton-keynes.gov.uk/) | 23 | 148 | **171** | Milton Keynes City Council |
| [View Page](https://www.leeds.gov.uk/) | 0 | 163 | **163** | Welcome to Leeds \| Leeds.gov.uk |
| [View Page](https://www.rutland.gov.uk/) | 10 | 132 | **142** | Homepage \| Rutland County Council |
| [View Page](https://new.calderdale.gov.uk/) | 30 | 95 | **125** | Welcome to Calderdale Council \| Calderdale Council |
| [View Page](https://www.gedling.gov.uk/) | 3 | 110 | **113** | Welcome to Gedling \| Gedling Borough Council |
| [View Page](https://www.southwark.gov.uk/) | 4 | 109 | **113** | Hello, welcome to Southwark \| Southwark Council |
| [View Page](https://www.clarecoco.ie/) | 7 | 105 | **112** | Homepage \| Clare County Council |
| [View Page](https://www.westminster.gov.uk/) | 2 | 99 | **101** | Homepage \| Westminster City Council |

## 🧭 Reflow Risk (WCAG 1.4.10)

Page-level indicator: resizes to 320 CSS pixels wide and checks for horizontal overflow. This is a risk indicator, not a conformance verdict — see [Behavioral Accessibility Automation](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md) for what it can and cannot detect.

| Page | Result | Details | Page Title |
|---|---|---|---|
| [View Page](https://www.luton.gov.uk/) | failed | Horizontal overflow detected: 12px of content overflowed the viewport at 320px width | Luton Borough Council \| Luton Borough Council |
| [View Page](https://www.kingston.gov.uk/) | failed | Horizontal overflow detected: 34px of content overflowed the viewport at 320px width | Homepage \| Royal Borough of Kingston upon Thames |
| [View Page](https://www.erewash.gov.uk/) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | ERROR: The request could not be satisfied |
| [View Page](https://www.northtyneside.gov.uk/) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | ERROR: The request could not be satisfied |
| [View Page](https://www.galway.ie/en) | failed | Horizontal overflow detected: 32px of content overflowed the viewport at 320px width | Galway County Council \| Galway County Council |
| [View Page](https://www.londoncouncils.gov.uk/) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | ERROR: The request could not be satisfied |
| [View Page](https://laois.ie/) | failed | Horizontal overflow detected: 26px of content overflowed the viewport at 320px width | Homepage \| Laois County Council |
| [View Page](https://www.royalgreenwich.gov.uk/) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | ERROR: The request could not be satisfied |
| [View Page](https://www.northumberland.gov.uk/) | failed | Horizontal overflow detected: 17px of content overflowed the viewport at 320px width | Northumberland County Council \| Northumberland County Council |
| [View Page](https://www.argyll-bute.gov.uk/) | failed | Horizontal overflow detected: 8px of content overflowed the viewport at 320px width | Welcome to Argyll &amp; Bute Council \| Argyll and Bute Council |
| [View Page](https://www.cumberland.gov.uk/) | failed | Horizontal overflow detected: 24px of content overflowed the viewport at 320px width | Welcome to Cumberland \| Cumberland Council |
| [View Page](https://www.hart.gov.uk/) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | ERROR: The request could not be satisfied |
| [View Page](https://www.southkesteven.gov.uk/) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | ERROR: The request could not be satisfied |
| [View Page](https://www.knowsley.gov.uk/) | failed | Horizontal overflow detected: 22px of content overflowed the viewport at 320px width | Home \| Knowsley Council |
| [View Page](https://www.bedford.gov.uk/) | failed | Horizontal overflow detected: 29px of content overflowed the viewport at 320px width | Homepage \| Bedford Borough Council |
| [View Page](https://www.westnorthants.gov.uk/) | failed | Horizontal overflow detected: 5px of content overflowed the viewport at 320px width | West Northamptonshire Council |

## 🏷️ Semantic HTML & ARIA (Semantica11y)

Checks for non-semantic HTML and ARIA usage with suggestions for semantic improvements. These are suggestions, not WCAG conformance failures — see [semantica11y](https://npm.im/semantica11y) for the rule set.

| Page | Errors | Warnings | Suggestions | Corroborated | Page Title |
|---|---|---|---|---|---|
| [View Page](https://www.clarecoco.ie/) | 4 | 5 | 0 | - | Homepage \| Clare County Council |
| [View Page](https://www.leicester.gov.uk/) | 10 | 2 | 0 | - | Homepage \| Leicester City Council |
| [View Page](https://www.luton.gov.uk/) | 6 | 72 | 0 | - | Luton Borough Council \| Luton Borough Council |
| [View Page](https://www.staffordshire.gov.uk/) | 12 | 9 | 0 | - | Home \| Staffordshire County Council |
| [View Page](https://www.newark-sherwooddc.gov.uk/) | 1 | 3 | 0 | - | Homepage \| Newark and Sherwood District Council |
| [View Page](https://www.leeds.gov.uk/) | 2 | 4 | 0 | - | Welcome to Leeds \| Leeds.gov.uk |
| [View Page](https://www.merton.gov.uk/) | 1 | 34 | 0 | - | Welcome to Merton \| Merton Council |
| [View Page](https://www.dumfriesandgalloway.gov.uk/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.solihull.gov.uk/) | 6 | 27 | 0 | - | Checking your browser |
| [View Page](https://www.kingston.gov.uk/) | 7 | 20 | 0 | - | Homepage \| Royal Borough of Kingston upon Thames |
| [View Page](https://www.galway.ie/en) | 1 | 1 | 0 | - | Galway County Council \| Galway County Council |
| [View Page](https://www.gedling.gov.uk/) | 2 | 1 | 0 | - | Welcome to Gedling \| Gedling Borough Council |
| [View Page](https://haringey.gov.uk/) | 20 | 56 | 0 | - | Welcome to Haringey Council \| Haringey Council |
| [View Page](https://www.newport.gov.uk/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://carlow.ie/) | 3 | 27 | 0 | - | Welcome to Carlow County Council |
| [View Page](https://www.rbwm.gov.uk/) | 8 | 1 | 0 | - | https://www.rbwm.gov.uk/ |
| [View Page](https://schools.essex.gov.uk/) | 3 | 2 | 0 | - | Essex Schools InfoLink \| Essex Schools Infolink |
| [View Page](https://laois.ie/) | 1 | 17 | 0 | - | Homepage \| Laois County Council |
| [View Page](https://www.southwark.gov.uk/) | 12 | 4 | 0 | - | Hello, welcome to Southwark \| Southwark Council |
| [View Page](https://www.northumberland.gov.uk/) | 3 | 3 | 0 | - | Northumberland County Council \| Northumberland County Council |
| [View Page](https://www.galwaycity.ie/) | 4 | 45 | 0 | - | Welcome to Galway City Council |
| [View Page](https://www.ipswich.gov.uk/) | 0 | 4 | 0 | - | Ipswich homepage \| ipswich.gov.uk |
| [View Page](https://www.tamworth.gov.uk/) | 1 | 1 | 0 | - | Home \| Tamworth Borough Council |
| [View Page](https://www.argyll-bute.gov.uk/) | 1 | 2 | 0 | - | Welcome to Argyll &amp; Bute Council \| Argyll and Bute Council |
| [View Page](https://www.canterbury.gov.uk/) | 7 | 2 | 0 | - | How can we help? \| Canterbury City Council |
| [View Page](https://www.cumberland.gov.uk/) | 3 | 4 | 0 | - | Welcome to Cumberland \| Cumberland Council |
| [View Page](https://www.easthants.gov.uk/) | 1 | 3 | 0 | - | Homepage \| East Hampshire District Council |
| [View Page](https://www.essex.gov.uk/) | 3 | 1 | 0 | - | Welcome to Essex \| Essex County Council |
| [View Page](https://www.lbhf.gov.uk/) | 2030 | 71 | 0 | - | https://www.lbhf.gov.uk/ |
| [View Page](https://www.havant.gov.uk/) | 4 | 2 | 0 | - | Homepage \| Havant Borough Council |
| [View Page](https://www.n-kesteven.gov.uk/) | 2 | 4 | 0 | - | Welcome to North Kesteven District Council |
| [View Page](https://www.northyorks.gov.uk/) | 2 | 4 | 0 | - | Home \| North Yorkshire Council |
| [View Page](https://www.rutland.gov.uk/) | 3 | 4 | 0 | - | Homepage \| Rutland County Council |
| [View Page](https://www.surreyheath.gov.uk/) | 3 | 1 | 0 | - | Welcome to surreyheath.gov.uk |
| [View Page](https://www.tipperarycoco.ie/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.westmorlandandfurness.gov.uk/) | 4 | 4 | 0 | - | Welcome to Westmorland and Furness \| Westmorland and Furness Council |
| [View Page](https://www.wirral.gov.uk/) | 5 | 2 | 0 | - | Homepage \| wirral.gov.uk |
| [View Page](https://www.wokingham.gov.uk/) | 1 | 1 | 0 | - | Wokingham Council |
| [View Page](https://www.northdevon.gov.uk/) | 0 | 3 | 0 | - | https://www.northdevon.gov.uk/ |
| [View Page](https://www.sstaffs.gov.uk/) | 18 | 9 | 0 | - | Welcome to South Staffordshire Council - Homepage \| South Staffordshire District Council |
| [View Page](https://www.knowsley.gov.uk/) | 8 | 2 | 0 | - | Home \| Knowsley Council |
| [View Page](https://new.calderdale.gov.uk/) | 1 | 1 | 0 | - | Welcome to Calderdale Council \| Calderdale Council |
| [View Page](https://www.elmbridge.gov.uk/) | 4 | 10 | 0 | - | Home \| Elmbridge Borough Council |
| [View Page](https://www.bedford.gov.uk/) | 8 | 59 | 0 | - | Homepage \| Bedford Borough Council |
| [View Page](https://www.rbkc.gov.uk/) | 0 | 2 | 1 | - | Homepage \| Royal Borough of Kensington and Chelsea |
| [View Page](https://www.milton-keynes.gov.uk/) | 3 | 9 | 0 | - | Milton Keynes City Council |
| [View Page](https://www.sheffield.gov.uk/) | 2 | 2 | 0 | - | Homepage \| Sheffield City Council |
| [View Page](https://www.west-lindsey.gov.uk/) | 2 | 4 | 0 | - | Welcome to West Lindsey District Council |
| [View Page](https://www.bracknell-forest.gov.uk/) | 1 | 26 | 0 | - | Bracknell Forest Council \| |
| [View Page](https://www.croydon.gov.uk/) | 5 | 2 | 0 | - | Welcome to croydon.gov.uk \| Croydon Council |
| [View Page](https://www.walthamforest.gov.uk/) | 1 | 0 | 0 | - | Home \| London Borough of Waltham Forest |
| [View Page](https://www.westminster.gov.uk/) | 1 | 2 | 0 | - | Homepage \| Westminster City Council |
| [View Page](https://www.westnorthants.gov.uk/) | 2 | 0 | 0 | - | West Northamptonshire Council |
| [View Page](https://www.brighton-hove.gov.uk/) | 0 | 1 | 4 | - | Brighton &amp; Hove City Council |
| [View Page](https://www.lambeth.gov.uk/) | 7 | 6 | 0 | - | Welcome to Lambeth \| Lambeth Council |

## 🔧 Most Common Issues (ALFA)

These ALFA accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| [SIA-R111](https://alfa.siteimprove.com/rules/sia-r111): Interactive elements have a sufficient target size | **47** of 70 | [View Rule](https://alfa.siteimprove.com/rules/sia-r111) |
| [SIA-R66](https://alfa.siteimprove.com/rules/sia-r66): Text has enhanced contrast with its background | **37** of 70 | [View Rule](https://alfa.siteimprove.com/rules/sia-r66) |
| [SIA-R57](https://alfa.siteimprove.com/rules/sia-r57): Visible text content on the page is contained within a landmark region | **36** of 70 | [View Rule](https://alfa.siteimprove.com/rules/sia-r57) |
| [SIA-R87](https://alfa.siteimprove.com/rules/sia-r87): The first focusable element on the page is a skip link to the main content | **36** of 70 | [View Rule](https://alfa.siteimprove.com/rules/sia-r87) |
| [SIA-R61](https://alfa.siteimprove.com/rules/sia-r61): The first heading in the document is a level 1 heading | **34** of 70 | [View Rule](https://alfa.siteimprove.com/rules/sia-r61) |
| [SIA-R73](https://alfa.siteimprove.com/rules/sia-r73): Paragraphs of text have a line height that is not too small | **28** of 70 | [View Rule](https://alfa.siteimprove.com/rules/sia-r73) |
| [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74) | **16** of 70 | [View Rule](https://alfa.siteimprove.com/rules/sia-r74) |
| [SIA-R78](https://alfa.siteimprove.com/rules/sia-r78): Headings of the same level are not immediately adjacent without intervening content | **16** of 70 | [View Rule](https://alfa.siteimprove.com/rules/sia-r78) |
| [SIA-R69](https://alfa.siteimprove.com/rules/sia-r69): Text has sufficient contrast with its background | **14** of 70 | [View Rule](https://alfa.siteimprove.com/rules/sia-r69) |
| [SIA-R4](https://alfa.siteimprove.com/rules/sia-r4): The html element has a non-empty lang attribute | **11** of 70 | [View Rule](https://alfa.siteimprove.com/rules/sia-r4) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue.


## 🔧 Most Common Issues (axe)

These axe accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| region | **52** of 70 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/region) |
| landmark-one-main | **13** of 70 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/landmark-one-main) |
| label-content-name-mismatch | **13** of 70 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/label-content-name-mismatch) |
| color-contrast | **11** of 70 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/color-contrast) |
| html-has-lang | **11** of 70 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/html-has-lang) |
| aria-allowed-role | **6** of 70 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/aria-allowed-role) |
| landmark-no-duplicate-contentinfo | **5** of 70 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/landmark-no-duplicate-contentinfo) |
| link-name | **4** of 70 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/link-name) |
| meta-refresh | **4** of 70 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/meta-refresh) |
| landmark-unique | **4** of 70 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/landmark-unique) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue. Consider fixing the most common issues first for maximum impact.

> 🤖 **Future Enhancement**: This report will soon include AI-powered fix suggestions for authenticated GitHub users (opt-in only, no auto-run AI).

## 🔍 Cross-Page Patterns: Common HTML Issues

These HTML patterns cause the same accessibility errors across multiple pages. **Fix the pattern once in your codebase to fix it everywhere!**

### 🎯 Top Patterns to Fix (Highest Impact)

#### Pattern 1: Affects 20 page(s) - 20 occurrence(s)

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
- *...and 15 more page(s)*

---

#### Pattern 2: Affects 12 page(s) - 16 occurrence(s)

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
- https://beta.luton.gov.uk/
- https://www.solihull.gov.uk/
- https://www.gedling.gov.uk
- https://www.rbwm.gov.uk/
- https://www.canterbury.gov.uk/
- *...and 7 more page(s)*

---

#### Pattern 3: Affects 8 page(s) - 8 occurrence(s)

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

#### Pattern 4: Affects 6 page(s) - 6 occurrence(s)

**Scanner**: axe
**Rule**: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**Issue**: <html> element must have a lang attribute

**HTML Pattern**:
```html
<html>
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
- https://www.erewash.gov.uk/
- https://www.northtyneside.gov.uk/
- https://www.londoncouncils.gov.uk/
- https://www.royalgreenwich.gov.uk/
- https://www.hart.gov.uk/
- *...and 1 more page(s)*

---

#### Pattern 5: Affects 6 page(s) - 6 occurrence(s)

**Scanner**: axe
**Rule**: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate
**Issue**: Document should have one main landmark

**HTML Pattern**:
```html
<html>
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
- https://www.erewash.gov.uk/
- https://www.northtyneside.gov.uk/
- https://www.londoncouncils.gov.uk/
- https://www.royalgreenwich.gov.uk/
- https://www.hart.gov.uk/
- *...and 1 more page(s)*

---

#### Pattern 6: Affects 6 page(s) - 6 occurrence(s)

**Scanner**: axe
**Rule**: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate
**Issue**: All page content should be contained by landmarks

**HTML Pattern**:
```html
<h1>403 ERROR</h1>
```

**XPath** (use in browser DevTools):
```
h1
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('h1')`
5. The element will be highlighted

**Affected Pages**:
- https://www.erewash.gov.uk/
- https://www.northtyneside.gov.uk/
- https://www.londoncouncils.gov.uk/
- https://www.royalgreenwich.gov.uk/
- https://www.hart.gov.uk/
- *...and 1 more page(s)*

---

#### Pattern 7: Affects 6 page(s) - 6 occurrence(s)

**Scanner**: axe
**Rule**: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate
**Issue**: All page content should be contained by landmarks

**HTML Pattern**:
```html
<h2>The request could not be satisfied.</h2>
```

**XPath** (use in browser DevTools):
```
h2
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('h2')`
5. The element will be highlighted

**Affected Pages**:
- https://www.erewash.gov.uk/
- https://www.northtyneside.gov.uk/
- https://www.londoncouncils.gov.uk/
- https://www.royalgreenwich.gov.uk/
- https://www.hart.gov.uk/
- *...and 1 more page(s)*

---

#### Pattern 8: Affects 5 page(s) - 5 occurrence(s)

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

#### Pattern 9: Affects 4 page(s) - 8 occurrence(s)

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

#### Pattern 10: Affects 4 page(s) - 4 occurrence(s)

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

#### Pattern 11: Affects 4 page(s) - 4 occurrence(s)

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

#### Pattern 12: Affects 4 page(s) - 4 occurrence(s)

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

#### Pattern 13: Affects 4 page(s) - 4 occurrence(s)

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
- https://www.wirral.gov.uk/

---

#### Pattern 14: Affects 3 page(s) - 4 occurrence(s)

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

#### Pattern 15: Affects 3 page(s) - 3 occurrence(s)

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

> 💡 **Pro Tip**: These patterns likely come from shared components or templates in your codebase. Fix them in the component/template source, and the fix will propagate to all affected pages.

## 🧭 Pattern and Container Inventory

**3904 unique patterns** across 67 page(s) and 6293 occurrence(s). Container categories are selector-derived candidates, not component ownership.

Locator coverage: 3638 pattern(s) with selectors, 0 mixed, 250 HTML-only, 16 with no locator.

| Category | Unique patterns | Occurrences | Pages |
|---|---:|---:|---:|
| Header/banner | 66 | 67 | 23 |
| Buttons | 229 | 315 | 50 |
| Complementary content | 3 | 3 | 3 |
| Footer | 626 | 626 | 37 |
| Dialogs | 42 | 42 | 25 |
| Document/page-level | 278 | 309 | 48 |
| Forms | 17 | 17 | 13 |
| Form controls | 228 | 241 | 44 |
| Frames and embeds | 6 | 7 | 4 |
| Headings | 94 | 94 | 42 |
| Images | 4 | 4 | 3 |
| Links | 287 | 2322 | 45 |
| Lists | 78 | 106 | 6 |
| Live regions | 3 | 4 | 3 |
| Main content | 1089 | 1089 | 48 |
| Navigation | 521 | 521 | 42 |
| Search | 2 | 2 | 2 |
| Unassigned | 331 | 524 | 63 |

### Patterns by container

| Container | Rule | Engine | Occurrences | Pages | Pattern ID |
|---|---|---|---:|---:|---|
| Links (link) | native-label | Semantica11y | 1093 | 1 | A11Y-PAT-81D98A6C8625 |
| Links (link) | native-label | Semantica11y | 930 | 1 | A11Y-PAT-F2C01F450F32 |
| Unassigned | aria-structure | Semantica11y | 46 | 1 | A11Y-PAT-E2CDD252538F |
| Unassigned | aria-structure | Semantica11y | 39 | 1 | A11Y-PAT-722FF335B0A2 |
| Unassigned | aria-structure | Semantica11y | 33 | 1 | A11Y-PAT-7269AD625A08 |
| Unassigned | aria-structure | Semantica11y | 28 | 1 | A11Y-PAT-16C080AFCDD5 |
| Unassigned | aria-structure | Semantica11y | 23 | 1 | A11Y-PAT-0E9729D531D5 |
| Buttons (button) | aria-actions | Semantica11y | 20 | 1 | A11Y-PAT-3D1980CE26B6 |
| Lists (list) | aria-structure | Semantica11y | 18 | 1 | A11Y-PAT-12E3FE698550 |
| Buttons (button) | aria-actions | Semantica11y | 14 | 1 | A11Y-PAT-0BEB0A4A926D |
| Buttons (button) | aria-actions | Semantica11y | 14 | 1 | A11Y-PAT-B236B773D91B |
| Unassigned | aria-structure | Semantica11y | 11 | 1 | A11Y-PAT-38FE3E38F279 |
| Buttons (button) | aria-actions | Semantica11y | 11 | 1 | A11Y-PAT-E148ED0BF116 |
| Form controls (form-control) | missing-form-labels | Semantica11y | 9 | 1 | A11Y-PAT-8D070C584B1E |
| Buttons (button) | aria-actions | Semantica11y | 9 | 1 | A11Y-PAT-AEC10775CF00 |
| Lists (list) | aria-structure | Semantica11y | 9 | 1 | A11Y-PAT-F51746F63CC9 |
| Buttons (button) | aria-actions | Semantica11y | 8 | 1 | A11Y-PAT-32F74E2E52A5 |
| Links (link) | native-label | Semantica11y | 8 | 1 | A11Y-PAT-770A9AF41F00 |
| Unassigned | aria-structure | Semantica11y | 7 | 1 | A11Y-PAT-D984D8385112 |
| Links (link) | native-label | Semantica11y | 5 | 1 | A11Y-PAT-5C6B5F9FD0FD |

_Showing the first 20 of 3904 patterns; see `patterns.csv` for all rows._

## 📊 Detailed Results

Complete scan results for all tested pages:

| Submitted URL | Final URL | Status | HTTP | Redirected | Time (ms) | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Duplicates | Notes |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| https://www.clarecoco.ie | https://www.clarecoco.ie/ | OK | 200 | no | 16859 | 7 | 105 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R18 (ARIA states and properties are allowed for the element on which they are specified), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R69 (Text has sufficient contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R74, SIA-R78 (Headings of the same level are not immediately adjacent without intervening content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: color-contrast |
| https://www.leicester.gov.uk | https://www.leicester.gov.uk/ | OK | 200 | no | 16509 | 0 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R74 |
| https://beta.luton.gov.uk/ | https://www.luton.gov.uk/ | OK | 200 | yes | 21945 | 5 | 50 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R69 (Text has sufficient contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R84, SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
| https://www.staffordshire.gov.uk/ | https://www.staffordshire.gov.uk/ | OK | 200 | no | 30600 | 13 | 43 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R42 (Elements with an explicit ARIA role have the required parent element), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R68 (Elements with an explicit ARIA role have the required owned/child elements), SIA-R69 (Text has sufficient contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R74, SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-allowed-role, aria-command-name, aria-required-parent, color-contrast, link-name, list, region |
| https://www.newark-sherwooddc.gov.uk/ | https://www.newark-sherwooddc.gov.uk/ | OK | 200 | no | 28971 | 0 | 15 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background) |
| https://leeds.gov.uk | https://www.leeds.gov.uk/ | OK | 200 | yes | 59376 | 0 | 163 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R113, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R69 (Text has sufficient contrast with its background), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
| https://www.merton.gov.uk | https://www.merton.gov.uk/ | OK | 200 | no | 22268 | 2 | 95 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R74, SIA-R78 (Headings of the same level are not immediately adjacent without intervening content), SIA-R80 (Line heights of paragraphs of text are not defined using absolute units) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
| https://www.dumfriesandgalloway.gov.uk/ | https://www.dumfriesandgalloway.gov.uk/ | FAIL | 403 | no | 37072 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://www.solihull.gov.uk/ | https://www.solihull.gov.uk/ | FAIL | 503 | no | 20629 | 5 | 50 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
| https://www.woking.gov.uk/ | https://www.woking.gov.uk/ | FAIL | 403 | no | 17550 | 3 | 4 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R4 (The html element has a non-empty lang attribute), SIA-R70, SIA-R78 (Headings of the same level are not immediately adjacent without intervening content), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, region |
| https://www.kingston.gov.uk | https://www.kingston.gov.uk/ | OK | 200 | no | 21985 | 0 | 43 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R14 (The visible label text of an element is included in its accessible name), SIA-R56 (Landmarks with the same role are distinguishable by their accessible name), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R74, SIA-R80 (Line heights of paragraphs of text are not defined using absolute units), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
| https://www.erewash.gov.uk/ | https://www.erewash.gov.uk/ | FAIL | 403 | no | 15980 | 5 | 3 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R4 (The html element has a non-empty lang attribute), SIA-R79, SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, region |
| https://www.northtyneside.gov.uk/ | https://www.northtyneside.gov.uk/ | FAIL | 403 | no | 16105 | 5 | 3 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R4 (The html element has a non-empty lang attribute), SIA-R79, SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, region |
| https://www.spelthorne.gov.uk/ | https://www.spelthorne.gov.uk/ | FAIL | - | no | 10495 | 0 | 0 | 0 | 0 | 0 | fetch failed |
| https://www.galway.ie/ | https://www.galway.ie/en | OK | 200 | yes | 22725 | 6 | 64 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R14 (The visible label text of an element is included in its accessible name), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R78 (Headings of the same level are not immediately adjacent without intervening content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch, region, scrollable-region-focusable |
| https://www.gedling.gov.uk | https://www.gedling.gov.uk/ | OK | 200 | no | 21215 | 3 | 110 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R14 (The visible label text of an element is included in its accessible name), SIA-R18 (ARIA states and properties are allowed for the element on which they are specified), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch, region, target-size |
| https://haringey.gov.uk/ | https://haringey.gov.uk/ | OK | 200 | no | 25940 | 3 | 42 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R56 (Landmarks with the same role are distinguishable by their accessible name), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R84, SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-no-duplicate-banner, landmark-unique, region |
| https://www.newport.gov.uk/ | https://www.newport.gov.uk/ | FAIL | 403 | no | 38256 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://carlow.ie/ | https://carlow.ie/ | OK | 200 | no | 25664 | 2 | 91 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R53 (Headings do not skip heading levels in the document outline), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R78 (Headings of the same level are not immediately adjacent without intervening content), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, region |
| https://www.londoncouncils.gov.uk/ | https://www.londoncouncils.gov.uk/ | FAIL | 403 | no | 15984 | 5 | 3 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R4 (The html element has a non-empty lang attribute), SIA-R79, SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, region |
| https://www.rbwm.gov.uk/ | https://www.rbwm.gov.uk/ | OK | 202 | no | 18567 | 7 | 3 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R1 (The document has a non-empty <title> element), SIA-R59 (Document has at least one heading to identify its main content), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch, region |
| https://schools.essex.gov.uk/ | https://schools.essex.gov.uk/ | OK | 200 | no | 22039 | 6 | 30 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R40, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R69 (Text has sufficient contrast with its background), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: color-contrast, landmark-no-duplicate-contentinfo, region |
| https://laois.ie/ | https://laois.ie/ | OK | 200 | no | 25218 | 10 | 46 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R78 (Headings of the same level are not immediately adjacent without intervening content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: color-contrast, region |
| https://southwark.gov.uk | https://www.southwark.gov.uk/ | OK | 200 | yes | 23373 | 4 | 109 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R14 (The visible label text of an element is included in its accessible name), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R74 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch, region, target-size |
| https://www.royalgreenwich.gov.uk/ | https://www.royalgreenwich.gov.uk/ | FAIL | 403 | no | 15933 | 5 | 3 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R4 (The html element has a non-empty lang attribute), SIA-R79, SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, region |
| https://northumberland.gov.uk/ | https://www.northumberland.gov.uk/ | OK | 200 | yes | 26511 | 10 | 53 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R69 (Text has sufficient contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: color-contrast, region |
| https://galwaycity.ie/ | https://www.galwaycity.ie/ | OK | 200 | yes | 27822 | 3 | 28 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: page-has-heading-one, region |
| https://www.ipswich.gov.uk/ | https://www.ipswich.gov.uk/ | OK | 200 | no | 30498 | 1 | 32 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R74, SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
| https://www.eastcambs.gov.uk | https://www.eastcambs.gov.uk/ | FAIL | 403 | no | 16863 | 3 | 4 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R4 (The html element has a non-empty lang attribute), SIA-R70, SIA-R78 (Headings of the same level are not immediately adjacent without intervening content), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, region |
| https://www.tamworth.gov.uk | https://www.tamworth.gov.uk/ | OK | 200 | no | 22221 | 3 | 29 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R18 (ARIA states and properties are allowed for the element on which they are specified), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: page-has-heading-one, region |
| https://argyll-bute.gov.uk/ | https://www.argyll-bute.gov.uk/ | OK | 200 | yes | 31286 | 3 | 47 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R11 (Link elements have an accessible name), SIA-R111 (Interactive elements have a sufficient target size), SIA-R2 (Images have an accessible name or are marked as decorative), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R68 (Elements with an explicit ARIA role have the required owned/child elements), SIA-R74 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: image-alt, link-name, region |
| https://www.canterbury.gov.uk/ | https://www.canterbury.gov.uk/ | OK | 200 | no | 24416 | 8 | 62 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-title-only, landmark-no-duplicate-contentinfo, region |
| https://cumberland.gov.uk/ | https://www.cumberland.gov.uk/ | OK | 200 | yes | 25950 | 2 | 58 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R69 (Text has sufficient contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
| https://www.easthants.gov.uk/ | https://www.easthants.gov.uk/ | OK | 200 | no | 28857 | 8 | 68 | 0 | 0 | 2 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-allowed-role, region |
| https://www.eaststaffsbc.gov.uk/ | https://www.eaststaffsbc.gov.uk/ | FAIL | - | no | 10493 | 0 | 0 | 0 | 0 | 0 | fetch failed |
| https://www.essex.gov.uk/ | https://www.essex.gov.uk/ | OK | 200 | no | 20373 | 6 | 37 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R40, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-title-only, landmark-no-duplicate-contentinfo, region |
| https://www.lbhf.gov.uk/ | https://www.lbhf.gov.uk/ | OK | 202 | no | 33417 | 52 | 3 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R1 (The document has a non-empty <title> element), SIA-R59 (Document has at least one heading to identify its main content), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch, landmark-unique, region, target-size |
| https://www.hart.gov.uk/ | https://www.hart.gov.uk/ | FAIL | 403 | no | 16156 | 5 | 3 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R4 (The html element has a non-empty lang attribute), SIA-R79, SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, region |
| https://www.havant.gov.uk/ | https://www.havant.gov.uk/ | OK | 200 | no | 26467 | 10 | 46 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R69 (Text has sufficient contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R74 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-allowed-role, aria-dialog-name, color-contrast, region |
| https://www.n-kesteven.gov.uk/ | https://www.n-kesteven.gov.uk/ | OK | 200 | no | 25721 | 0 | 21 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R74, SIA-R78 (Headings of the same level are not immediately adjacent without intervening content), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
| https://www.northyorks.gov.uk/ | https://www.northyorks.gov.uk/ | OK | 200 | no | 24311 | 4 | 33 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R74 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-title-only, region |
| https://www.rutland.gov.uk/ | https://www.rutland.gov.uk/ | OK | 200 | no | 25031 | 10 | 132 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R11 (Link elements have an accessible name), SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R74, SIA-R78 (Headings of the same level are not immediately adjacent without intervening content), SIA-R80 (Line heights of paragraphs of text are not defined using absolute units), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: image-redundant-alt, link-name, region |
| https://www.surreyheath.gov.uk/ | https://www.surreyheath.gov.uk/ | OK | 200 | no | 21563 | 0 | 29 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R18 (ARIA states and properties are allowed for the element on which they are specified), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R74, SIA-R87 (The first focusable element on the page is a skip link to the main content) |
| https://www.tipperarycoco.ie/ | https://www.tipperarycoco.ie/ | FAIL | 403 | no | 37560 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://westmorlandandfurness.gov.uk/ | https://www.westmorlandandfurness.gov.uk/ | OK | 200 | yes | 28997 | 4 | 65 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R86 (Elements marked as decorative (e.g. via alt="" or role="presentation") are not exposed in the accessibility tree) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-no-duplicate-banner, region |
| https://www.wirral.gov.uk/ | https://www.wirral.gov.uk/ | OK | 200 | no | 22614 | 5 | 275 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R69 (Text has sufficient contrast with its background), SIA-R78 (Headings of the same level are not immediately adjacent without intervening content), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: color-contrast, region |
| https://www.wokingham.gov.uk/ | https://www.wokingham.gov.uk/ | OK | 200 | no | 25807 | 3 | 66 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R18 (ARIA states and properties are allowed for the element on which they are specified), SIA-R53 (Headings do not skip heading levels in the document outline), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, label-content-name-mismatch, region |
| https://southhams.gov.uk/ | https://southhams.gov.uk/ | FAIL | 405 | no | 16944 | 5 | 4 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-one-main, region |
| https://westdevon.gov.uk/ | https://westdevon.gov.uk/ | FAIL | 405 | no | 16832 | 5 | 4 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-one-main, region |
| https://www.northdevon.gov.uk | https://www.northdevon.gov.uk/ | OK | 202 | no | 18882 | 10 | 3 | 0 | 0 | 1 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R1 (The document has a non-empty <title> element), SIA-R59 (Document has at least one heading to identify its main content), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
| https://www.southkesteven.gov.uk/ | https://www.southkesteven.gov.uk/ | FAIL | 403 | no | 16115 | 5 | 3 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R4 (The html element has a non-empty lang attribute), SIA-R79, SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, region |
| https://www.sstaffs.gov.uk/ | https://www.sstaffs.gov.uk/ | OK | 200 | no | 27896 | 9 | 48 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R18 (ARIA states and properties are allowed for the element on which they are specified), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R69 (Text has sufficient contrast with its background), SIA-R78 (Headings of the same level are not immediately adjacent without intervening content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-dialog-name, color-contrast, meta-viewport-large, region |
| https://www.knowsley.gov.uk/ | https://www.knowsley.gov.uk/ | OK | 200 | no | 27996 | 22 | 155 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R11 (Link elements have an accessible name), SIA-R111 (Interactive elements have a sufficient target size), SIA-R14 (The visible label text of an element is included in its accessible name), SIA-R2 (Images have an accessible name or are marked as decorative), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R64 (Heading elements have a non-empty accessible name), SIA-R66 (Text has enhanced contrast with its background), SIA-R69 (Text has sufficient contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R74, SIA-R78 (Headings of the same level are not immediately adjacent without intervening content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: empty-heading, label-content-name-mismatch, landmark-no-duplicate-contentinfo, link-name, region, role-img-alt |
| https://new.calderdale.gov.uk/ | https://new.calderdale.gov.uk/ | OK | 200 | no | 38064 | 30 | 95 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R18 (ARIA states and properties are allowed for the element on which they are specified), SIA-R40, SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-allowed-role, color-contrast, frame-title, label-content-name-mismatch, region, svg-img-alt |
| https://www.elmbridge.gov.uk | https://www.elmbridge.gov.uk/ | OK | 200 | no | 19799 | 8 | 32 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R56 (Landmarks with the same role are distinguishable by their accessible name), SIA-R66 (Text has enhanced contrast with its background), SIA-R78 (Headings of the same level are not immediately adjacent without intervening content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-banner-is-top-level, landmark-no-duplicate-banner, landmark-unique |
| https://www.bedford.gov.uk/ | https://www.bedford.gov.uk/ | OK | 200 | no | 23673 | 7 | 12 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R18 (ARIA states and properties are allowed for the element on which they are specified), SIA-R53 (Headings do not skip heading levels in the document outline), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-allowed-role, aria-dialog-name, heading-order, region |
| https://www.lbbd.gov.uk/ | https://www.lbbd.gov.uk/ | FAIL | 403 | no | 17500 | 3 | 4 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R4 (The html element has a non-empty lang attribute), SIA-R70, SIA-R78 (Headings of the same level are not immediately adjacent without intervening content), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, region |
| https://www.blackburn.gov.uk/ | https://www.blackburn.gov.uk/ | FAIL | - | no | 10493 | 0 | 0 | 0 | 0 | 0 | fetch failed |
| https://www.rbkc.gov.uk/ | https://www.rbkc.gov.uk/ | OK | 200 | no | 41383 | 2 | 43 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R56 (Landmarks with the same role are distinguishable by their accessible name), SIA-R66 (Text has enhanced contrast with its background), SIA-R69 (Text has sufficient contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://www.milton-keynes.gov.uk/ | https://www.milton-keynes.gov.uk/ | OK | 200 | no | 25996 | 23 | 148 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R74 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-allowed-role, aria-required-children, aria-required-parent, button-name, color-contrast, list, region |
| https://www.redcar-cleveland.gov.uk/ | https://www.redcar-cleveland.gov.uk/ | FAIL | 403 | no | 17687 | 3 | 4 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R4 (The html element has a non-empty lang attribute), SIA-R70, SIA-R78 (Headings of the same level are not immediately adjacent without intervening content), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, region |
| https://www.sheffield.gov.uk/ | https://www.sheffield.gov.uk/ | OK | 200 | no | 22228 | 5 | 25 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R14 (The visible label text of an element is included in its accessible name), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch, region |
| https://www.west-lindsey.gov.uk/ | https://www.west-lindsey.gov.uk/ | OK | 200 | no | 24719 | 0 | 20 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R74, SIA-R78 (Headings of the same level are not immediately adjacent without intervening content), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
| https://www.bracknell-forest.gov.uk/ | https://www.bracknell-forest.gov.uk/ | OK | 200 | no | 20715 | 3 | 14 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: tabindex |
| https://www.croydon.gov.uk/ | https://www.croydon.gov.uk/ | OK | 200 | no | 22584 | 6 | 30 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R14 (The visible label text of an element is included in its accessible name), SIA-R56 (Landmarks with the same role are distinguishable by their accessible name), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R69 (Text has sufficient contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch, landmark-no-duplicate-contentinfo, landmark-unique, region |
| https://www.walthamforest.gov.uk/ | https://www.walthamforest.gov.uk/ | OK | 200 | no | 22806 | 2 | 3 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R14 (The visible label text of an element is included in its accessible name), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch, region |
| https://www.westminster.gov.uk/ | https://www.westminster.gov.uk/ | OK | 200 | no | 30742 | 2 | 99 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R14 (The visible label text of an element is included in its accessible name), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch, region |
| https://www.westnorthants.gov.uk | https://www.westnorthants.gov.uk/ | OK | 200 | no | 21571 | 5 | 25 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch, region |
| https://www.brighton-hove.gov.uk/ | https://www.brighton-hove.gov.uk/ | OK | 200 | no | 16348 | 9 | 10 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R1 (The document has a non-empty <title> element), SIA-R13, SIA-R4 (The html element has a non-empty lang attribute), SIA-R59 (Document has at least one heading to identify its main content), SIA-R66 (Text has enhanced contrast with its background), SIA-R69 (Text has sufficient contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: color-contrast, document-title, frame-title, html-has-lang, landmark-one-main, page-has-heading-one, region |
| https://www.lambeth.gov.uk/ | https://www.lambeth.gov.uk/ | OK | 200 | no | 20024 | 0 | 27 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R73 (Paragraphs of text have a line height that is not too small) |

## Detailed Failure Information (ALFA)

### https://www.clarecoco.ie

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/p[4]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[5]/button[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[3]/button[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[3]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[3]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 24 more failures for this rule*

#### Rule: [SIA-R18: ARIA states and properties are allowed for the element on which they are specified](https://alfa.siteimprove.com/rules/sia-r18)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The attribute is prohibited for the element on which it is specified
- XPath: `/html[1]/body[1]/div[1]/div[1]/@aria-labelledby`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.92:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.92:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/p[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.92:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/p[3]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.92:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/p[4]/a[1]/span[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.92:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[2]/text()[1]`

*... and 35 more failures for this rule*

#### Rule: [SIA-R69: Text has sufficient contrast with its background](https://alfa.siteimprove.com/rules/sia-r69)
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum), [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 3.48:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h2[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 3.48:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/h2[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 3.48:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[2]/h2[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 3.48:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[3]/h2[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 3.48:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[3]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h2[1]/text()[1]`

*... and 2 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/p[2]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/p[3]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/p[4]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[3]/div[1]/div[1]/div[1]/a[1]/div[3]/p[1]`

*... and 8 more failures for this rule*

#### Rule: [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74)

**Failure 1:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/p[2]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/p[3]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/p[4]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[3]/div[1]/div[1]/div[1]/a[1]/div[3]/p[1]`

*... and 8 more failures for this rule*

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[3]/article[1]/div[1]/a[1]/div[2]/div[1]/h2[1]`

### https://www.leicester.gov.uk

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/ul[1]/li[2]/a[1]`

*... and 7 more failures for this rule*

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.85:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/a[1]/div[2]/div[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.85:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/a[1]/div[2]/div[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.85:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[2]/div[3]/div[1]/div[1]/a[1]/div[2]/div[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[5]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]/div[2]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/a[1]/div[2]/p[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/p[1]`

*... and 2 more failures for this rule*

#### Rule: [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74)

**Failure 1:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/div[1]/form[1]/div[2]/p[1]`

### https://beta.luton.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[2]/button[2]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/button[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h2[1]/a[1]`

*... and 30 more failures for this rule*

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/h2[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[2]`

*... and 3 more failures for this rule*

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 1.43:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[2]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.89:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/a[1]/text()[1]`

#### Rule: [SIA-R69: Text has sufficient contrast with its background](https://alfa.siteimprove.com/rules/sia-r69)
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum), [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 1.43:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[2]/a[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R84](https://alfa.siteimprove.com/rules/sia-r84)

**Failure 1:**
- First identified: 2026-12-28
- Message: The scrollable element is not reachable through keyboard navigation
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://www.staffordshire.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/button[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/div[1]/div[1]/div[1]/button[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/div[2]/div[1]/div[1]/button[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/div[3]/div[1]/div[1]/button[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/button[1]`

*... and 6 more failures for this rule*

#### Rule: [SIA-R42: Elements with an explicit ARIA role have the required parent element](https://alfa.siteimprove.com/rules/sia-r42)
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The element is not owned by an element of its required context role
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/button[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h1[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/form[1]/div[1]/label[1]/text()[1]`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 5.18:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.36:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/div[1]/div[2]/p[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.36:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/div[2]/div[2]/p[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 5.18:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/div[3]/div[2]/p[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 3.95:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/p[1]/text()[1]`

*... and 4 more failures for this rule*

#### Rule: [SIA-R68: Elements with an explicit ARIA role have the required owned/child elements](https://alfa.siteimprove.com/rules/sia-r68)
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The element owns no elements as required by its semantic role
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]`

#### Rule: [SIA-R69: Text has sufficient contrast with its background](https://alfa.siteimprove.com/rules/sia-r69)
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum), [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.36:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/div[1]/div[2]/p[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.36:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/div[2]/div[2]/p[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 3.95:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/p[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/button[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/div[1]/div[1]/label[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/div[2]/div[1]/label[1]/p[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/div[3]/div[1]/label[1]/p[1]`

*... and 3 more failures for this rule*

#### Rule: [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74)

**Failure 1:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/button[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/div[1]/div[2]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/div[2]/div[2]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/div[3]/div[2]/p[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://www.newark-sherwooddc.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/button[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/div[4]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/div[4]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/article[1]/div[1]/div[2]/a[1]`

*... and 2 more failures for this rule*

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/button[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/button[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.59:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/div[4]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.59:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/div[4]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/article[1]/div[1]/div[2]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.59:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/div[4]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/article[1]/div[1]/div[2]/a[1]/text()[1]`

*... and 2 more failures for this rule*

### https://leeds.gov.uk

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[1]/div[1]/div[1]/button[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/div[1]/nav[1]/ul[1]/li[1]/div[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/div[1]/nav[1]/ul[1]/li[1]/div[2]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/div[1]/nav[1]/ul[1]/li[1]/div[2]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/div[1]/nav[1]/ul[1]/li[1]/div[2]/ul[1]/li[3]/a[1]`

*... and 87 more failures for this rule*

#### Rule: [SIA-R113](https://alfa.siteimprove.com/rules/sia-r113)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size and spacing
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[1]/div[1]/div[1]/button[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.76:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/div[1]/nav[1]/ul[1]/li[1]/div[2]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.76:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/div[1]/nav[1]/ul[1]/li[1]/div[2]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.76:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/div[1]/nav[1]/ul[1]/li[1]/div[2]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.76:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/div[1]/nav[1]/ul[1]/li[1]/div[2]/ul[1]/li[4]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.76:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/div[1]/nav[1]/ul[1]/li[2]/div[2]/ul[1]/li[1]/a[1]/text()[1]`

*... and 60 more failures for this rule*

#### Rule: [SIA-R69: Text has sufficient contrast with its background](https://alfa.siteimprove.com/rules/sia-r69)
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum), [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.48:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[3]/div[1]/div[1]/div[1]/div[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.48:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://www.merton.gov.uk

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[3]/div[1]/button[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[3]/div[1]/button[2]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[3]/div[1]/button[3]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[3]/header[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]`

*... and 21 more failures for this rule*

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/h1[1]/strong[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 5.66:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[1]/span[1]/span[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.97:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[1]/span[1]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 5.66:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[2]/ul[1]/li[1]/label[1]/span[2]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 5.66:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[2]/ul[1]/li[1]/div[1]/p[1]/span[1]/span[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 5.66:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[2]/ul[1]/li[2]/div[1]/p[1]/span[1]/span[1]/text()[1]`

*... and 23 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[2]/ul[1]/li[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[2]/ul[1]/li[2]/div[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[2]/ul[1]/li[3]/div[1]/p[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

*... and 2 more failures for this rule*

#### Rule: [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74)

**Failure 1:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[2]/ul[1]/li[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[2]/ul[1]/li[2]/div[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[2]/ul[1]/li[3]/div[1]/p[1]`

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[3]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]/h2[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[3]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/a[1]/h2[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[3]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/a[1]/h2[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[3]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/div[1]/a[1]/h2[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[3]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[5]/div[1]/a[1]/h2[1]`

*... and 17 more failures for this rule*

#### Rule: [SIA-R80: Line heights of paragraphs of text are not defined using absolute units](https://alfa.siteimprove.com/rules/sia-r80)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[2]/ul[1]/li[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[2]/ul[1]/li[2]/div[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The line height is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[2]/ul[1]/li[3]/div[1]/p[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The line height is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

*... and 2 more failures for this rule*

### https://www.dumfriesandgalloway.gov.uk/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-28
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-28
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://www.solihull.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[3]/div[1]/div[3]/div[2]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/button[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/article[1]/h3[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/article[1]/h3[1]/a[1]`

*... and 20 more failures for this rule*

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/button[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/h2[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/span[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/a[1]/text()[1]`

*... and 5 more failures for this rule*

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.56:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/span[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.56:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.6:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[9]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[9]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[2]/div[2]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[9]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[2]/div[2]/p[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[9]/div[1]/div[1]/div[1]/div[1]/section[1]/div[1]/div[2]/div[1]/p[1]`

*... and 5 more failures for this rule*

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://www.woking.gov.uk/

#### Rule: [SIA-R4: The html element has a non-empty lang attribute](https://alfa.siteimprove.com/rules/sia-r4)
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The `lang` attribute is either missing, empty, or only whitespace
- XPath: `/html[1]`

#### Rule: [SIA-R70](https://alfa.siteimprove.com/rules/sia-r70)

**Failure 1:**
- First identified: 2026-12-28
- Message: The document contains deprecated elements
- XPath: `/`

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/center[1]/h1[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document has no tabbable descendants
- XPath: `/`

### https://www.kingston.gov.uk

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/div[1]/div[1]/div[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/div[4]/div[2]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/div[4]/div[3]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/div[5]`

#### Rule: [SIA-R14: The visible label text of an element is included in its accessible name](https://alfa.siteimprove.com/rules/sia-r14)
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The visible text content of the element is not included within its accessible name
- XPath: `/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/form[1]/div[1]/button[1]`

#### Rule: [SIA-R56: Landmarks with the same role are distinguishable by their accessible name](https://alfa.siteimprove.com/rules/sia-r56)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: Some `contentinfo` have the same name.
- XPath: `/html[1]/body[1]/div[3]/footer[1]`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.42:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[3]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.42:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[2]/div[2]/div[1]/div[2]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.42:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[3]/button[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.42:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[3]/div[2]/div[1]/div[3]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.42:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[6]/div[2]/div[1]/div[1]/div[3]/a[1]/text()[1]`

*... and 3 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[5]/div[2]/div[1]/div[2]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[5]/div[2]/div[1]/div[2]/div[1]/div[1]/p[2]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[5]/div[2]/div[1]/div[2]/div[1]/div[1]/p[3]`

#### Rule: [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74)

**Failure 1:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[3]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[3]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[4]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[3]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[4]/div[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[3]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/div[3]/div[4]/div[1]/p[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[4]/div[2]/div[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[3]/p[1]`

*... and 7 more failures for this rule*

#### Rule: [SIA-R80: Line heights of paragraphs of text are not defined using absolute units](https://alfa.siteimprove.com/rules/sia-r80)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[3]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[3]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[4]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[3]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[4]/div[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The line height is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[3]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/div[3]/div[4]/div[1]/p[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The line height is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[4]/div[2]/div[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[3]/p[1]`

*... and 7 more failures for this rule*

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://www.erewash.gov.uk/

#### Rule: [SIA-R4: The html element has a non-empty lang attribute](https://alfa.siteimprove.com/rules/sia-r4)
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The `lang` attribute is either missing, empty, or only whitespace
- XPath: `/html[1]`

#### Rule: [SIA-R79](https://alfa.siteimprove.com/rules/sia-r79)

**Failure 1:**
- First identified: 2026-12-28
- Message: The element has no <figure> ancestor and has text which not inside a <code>, <kbd> or <samp> element.
- XPath: `/html[1]/body[1]/pre[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document has no tabbable descendants
- XPath: `/`

### https://www.northtyneside.gov.uk/

#### Rule: [SIA-R4: The html element has a non-empty lang attribute](https://alfa.siteimprove.com/rules/sia-r4)
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The `lang` attribute is either missing, empty, or only whitespace
- XPath: `/html[1]`

#### Rule: [SIA-R79](https://alfa.siteimprove.com/rules/sia-r79)

**Failure 1:**
- First identified: 2026-12-28
- Message: The element has no <figure> ancestor and has text which not inside a <code>, <kbd> or <samp> element.
- XPath: `/html[1]/body[1]/pre[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document has no tabbable descendants
- XPath: `/`

### https://www.galway.ie/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[2]/div[1]/ul[1]/li[2]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[4]/a[1]`

*... and 44 more failures for this rule*

#### Rule: [SIA-R14: The visible label text of an element is included in its accessible name](https://alfa.siteimprove.com/rules/sia-r14)
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The visible text content of the element is not included within its accessible name
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[2]/button[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/h1[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/h1[1]/a[1]/div[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/form[1]/div[1]/label[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/form[1]/div[2]/button[1]/span[2]/text()[1]`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[5]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[6]/div[1]/div[1]/div[1]/div[1]/section[1]/div[1]/div[2]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[7]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[2]/div[2]/div[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[7]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[2]/div[2]/div[1]/p[2]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[7]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/article[1]/div[1]/div[2]/div[2]/div[1]/p[1]`

*... and 3 more failures for this rule*

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h2[1]`

### https://www.gedling.gov.uk

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/form[1]/div[2]/button[1]`

*... and 35 more failures for this rule*

#### Rule: [SIA-R14: The visible label text of an element is included in its accessible name](https://alfa.siteimprove.com/rules/sia-r14)
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The visible text content of the element is not included within its accessible name
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/form[1]/div[1]/button[1]`

#### Rule: [SIA-R18: ARIA states and properties are allowed for the element on which they are specified](https://alfa.siteimprove.com/rules/sia-r18)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The attribute is prohibited for the element on which it is specified
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/ul[1]/li[1]/a[1]/span[1]/@aria-label`

**Failure 2:**
- First identified: 2026-12-28
- Message: The attribute is prohibited for the element on which it is specified
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/ul[1]/li[2]/a[1]/span[1]/@aria-label`

**Failure 3:**
- First identified: 2026-12-28
- Message: The attribute is prohibited for the element on which it is specified
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/ul[1]/li[3]/a[1]/span[1]/@aria-label`

**Failure 4:**
- First identified: 2026-12-28
- Message: The attribute is prohibited for the element on which it is specified
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/ul[1]/li[4]/a[1]/span[1]/@aria-label`

**Failure 5:**
- First identified: 2026-12-28
- Message: The attribute is prohibited for the element on which it is specified
- XPath: `/html[1]/body[1]/div[3]/div[1]/@aria-labelledby`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h2[1]/div[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.84:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.84:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.84:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.84:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/form[1]/div[2]/button[1]/span[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.59:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

*... and 28 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/article[1]/div[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[2]/article[1]/div[1]/div[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[3]/article[1]/div[1]/div[1]/p[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[4]/article[1]/div[1]/div[1]/p[1]`

*... and 21 more failures for this rule*

### https://haringey.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[1]/button[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[4]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[2]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

*... and 30 more failures for this rule*

#### Rule: [SIA-R56: Landmarks with the same role are distinguishable by their accessible name](https://alfa.siteimprove.com/rules/sia-r56)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: Some `search` have the same name.
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/header[1]/div[1]/div[2]/div[1]/div[1]/div[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/section[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.91:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[5]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[1]/a[1]/text()[1]`

#### Rule: [SIA-R84](https://alfa.siteimprove.com/rules/sia-r84)

**Failure 1:**
- First identified: 2026-12-28
- Message: The scrollable element is not reachable through keyboard navigation
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://www.newport.gov.uk/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-28
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-28
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://carlow.ie/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[3]/div[1]/div[3]/div[2]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/article[1]/h3[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/article[1]/h3[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/article[1]/h3[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[3]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]`

*... and 46 more failures for this rule*

#### Rule: [SIA-R53: Headings do not skip heading levels in the document outline](https://alfa.siteimprove.com/rules/sia-r53)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The heading skips one or more levels
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/article[1]/h3[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/button[1]/span[1]/text()[1]`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[3]/div[4]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/article[1]/div[2]/div[2]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[3]/div[4]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/article[1]/div[2]/div[2]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[3]/div[4]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/article[1]/div[2]/div[2]/p[2]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[3]/div[4]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[3]/article[1]/div[2]/div[2]/p[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[3]/div[4]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[4]/article[1]/div[2]/div[2]/p[1]`

*... and 29 more failures for this rule*

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/h1[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://www.londoncouncils.gov.uk/

#### Rule: [SIA-R4: The html element has a non-empty lang attribute](https://alfa.siteimprove.com/rules/sia-r4)
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The `lang` attribute is either missing, empty, or only whitespace
- XPath: `/html[1]`

#### Rule: [SIA-R79](https://alfa.siteimprove.com/rules/sia-r79)

**Failure 1:**
- First identified: 2026-12-28
- Message: The element has no <figure> ancestor and has text which not inside a <code>, <kbd> or <samp> element.
- XPath: `/html[1]/body[1]/pre[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document has no tabbable descendants
- XPath: `/`

### https://www.rbwm.gov.uk/

#### Rule: [SIA-R1: The document has a non-empty <title> element](https://alfa.siteimprove.com/rules/sia-r1)
**WCAG**: [SC 2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The first `<title>` element has no text content
- XPath: `/`

#### Rule: [SIA-R59: Document has at least one heading to identify its main content](https://alfa.siteimprove.com/rules/sia-r59)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not have a heading element
- XPath: `/`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document has no tabbable descendants
- XPath: `/`

### https://schools.essex.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/button[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[3]/div[1]/div[1]/div[2]/div[1]/div[1]/h3[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[3]/div[1]/div[1]/div[3]/div[1]/div[1]/h3[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[4]/div[1]/div[1]/div[1]/div[1]/div[1]/h3[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/h3[1]/a[1]`

*... and 12 more failures for this rule*

#### Rule: [SIA-R40](https://alfa.siteimprove.com/rules/sia-r40)

**Failure 1:**
- First identified: 2026-12-28
- Message: The region does not have an accessible name
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/section[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/h1[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/section[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/form[1]/div[1]/label[1]/text()[1]`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 3.46:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/h2[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 3.46:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 3.46:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 3.46:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R69: Text has sufficient contrast with its background](https://alfa.siteimprove.com/rules/sia-r69)
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum), [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 3.46:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 3.46:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 3.46:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://laois.ie/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[5]/a[1]`

*... and 34 more failures for this rule*

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/h2[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/h1[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/form[1]/div[1]/label[1]/text()[1]`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/h2[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h2[1]`

### https://southwark.gov.uk

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[3]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[4]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[5]/a[1]`

*... and 37 more failures for this rule*

#### Rule: [SIA-R14: The visible label text of an element is included in its accessible name](https://alfa.siteimprove.com/rules/sia-r14)
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The visible text content of the element is not included within its accessible name
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The visible text content of the element is not included within its accessible name
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.58:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/nav[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.58:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[3]/button[1]/span[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 3.83:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h1[1]/span[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.58:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.58:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/a[1]/text()[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/article[1]/div[1]/a[1]/div[2]/div[3]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[2]/article[1]/div[1]/a[1]/div[2]/div[3]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/article[1]/div[1]/a[1]/div[2]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/article[1]/div[1]/a[1]/div[2]/p[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[3]/article[1]/div[1]/a[1]/div[2]/p[1]`

*... and 17 more failures for this rule*

#### Rule: [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74)

**Failure 1:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/article[1]/div[1]/a[1]/div[2]/div[3]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[2]/article[1]/div[1]/a[1]/div[2]/div[3]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/article[1]/div[1]/a[1]/div[2]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/article[1]/div[1]/a[1]/div[2]/p[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[3]/article[1]/div[1]/a[1]/div[2]/p[1]`

*... and 17 more failures for this rule*

### https://www.royalgreenwich.gov.uk/

#### Rule: [SIA-R4: The html element has a non-empty lang attribute](https://alfa.siteimprove.com/rules/sia-r4)
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The `lang` attribute is either missing, empty, or only whitespace
- XPath: `/html[1]`

#### Rule: [SIA-R79](https://alfa.siteimprove.com/rules/sia-r79)

**Failure 1:**
- First identified: 2026-12-28
- Message: The element has no <figure> ancestor and has text which not inside a <code>, <kbd> or <samp> element.
- XPath: `/html[1]/body[1]/pre[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document has no tabbable descendants
- XPath: `/`

### https://northumberland.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/form[1]/div[1]/button[2]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/footer[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/footer[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/footer[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/footer[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]`

*... and 18 more failures for this rule*

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[3]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/button[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/button[1]/span[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/h1[1]/span[1]/text()[1]`

*... and 5 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.73:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/a[1]/div[2]/span[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.73:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/article[1]/a[1]/div[2]/span[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.73:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/article[1]/a[1]/div[2]/span[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.73:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[3]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/a[1]/div[2]/span[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.73:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[3]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/article[1]/a[1]/div[2]/span[1]/text()[1]`

*... and 2 more failures for this rule*

#### Rule: [SIA-R69: Text has sufficient contrast with its background](https://alfa.siteimprove.com/rules/sia-r69)
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum), [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.73:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/a[1]/div[2]/span[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.73:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/article[1]/a[1]/div[2]/span[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.73:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/article[1]/a[1]/div[2]/span[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.73:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[3]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/a[1]/div[2]/span[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.73:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[3]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/article[1]/a[1]/div[2]/span[1]/text()[1]`

*... and 2 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/section[1]/div[1]/a[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/section[1]/div[1]/a[2]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/section[1]/div[1]/a[3]/div[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[4]/div[1]/div[1]/p[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[4]/div[2]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://galwaycity.ie/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[3]/div[1]/div[3]/div[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/article[1]/div[2]/h3[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/article[1]/div[2]/h3[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/article[1]/div[2]/h3[1]/a[1]`

*... and 21 more failures for this rule*

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

### https://www.ipswich.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/h3[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[2]/div[1]/ul[1]/li[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[2]/div[1]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[2]/div[1]/ul[1]/li[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/h3[1]/a[1]`

*... and 20 more failures for this rule*

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[2]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[2]`

#### Rule: [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74)

**Failure 1:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/p[3]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://www.eastcambs.gov.uk

#### Rule: [SIA-R4: The html element has a non-empty lang attribute](https://alfa.siteimprove.com/rules/sia-r4)
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The `lang` attribute is either missing, empty, or only whitespace
- XPath: `/html[1]`

#### Rule: [SIA-R70](https://alfa.siteimprove.com/rules/sia-r70)

**Failure 1:**
- First identified: 2026-12-28
- Message: The document contains deprecated elements
- XPath: `/`

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/center[1]/h1[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document has no tabbable descendants
- XPath: `/`

### https://www.tamworth.gov.uk

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/a[1]`

*... and 6 more failures for this rule*

#### Rule: [SIA-R18: ARIA states and properties are allowed for the element on which they are specified](https://alfa.siteimprove.com/rules/sia-r18)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The attribute is prohibited for the element on which it is specified
- XPath: `/html[1]/body[1]/div[2]/div[1]/@aria-labelledby`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 5.69:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/button[1]/span[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 5.69:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 5.69:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 5.69:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]/span[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 5.69:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]/span[1]/text()[1]`

*... and 11 more failures for this rule*

### https://argyll-bute.gov.uk/

#### Rule: [SIA-R11: Link elements have an accessible name](https://alfa.siteimprove.com/rules/sia-r11)
**WCAG**: [SC 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context), [SC 2.4.9](https://www.w3.org/TR/WCAG22/), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The link does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[4]/div[1]/div[1]/article[1]/div[2]/div[4]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/a[1]`

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[2]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[4]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/button[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[4]/div[1]/div[1]/article[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/h2[1]/div[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[4]/div[1]/div[1]/article[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/h2[1]/div[1]/a[1]`

*... and 28 more failures for this rule*

#### Rule: [SIA-R2: Images have an accessible name or are marked as decorative](https://alfa.siteimprove.com/rules/sia-r2)
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The image does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[4]/div[1]/div[1]/article[1]/div[2]/div[4]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/a[1]/img[1]`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R68: Elements with an explicit ARIA role have the required owned/child elements](https://alfa.siteimprove.com/rules/sia-r68)
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The element owns no elements as required by its semantic role
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[4]/div[1]/div[1]/article[1]/div[2]/div[3]/div[1]/div[1]/div[1]/div[1]/ul[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The element owns no elements as required by its semantic role
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[4]/div[1]/div[1]/article[1]/div[2]/div[3]/div[1]/div[1]/div[1]/div[2]/ul[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The element owns no elements as required by its semantic role
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[4]/div[1]/div[1]/article[1]/div[2]/div[3]/div[1]/div[1]/div[2]/div[1]/ul[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The element owns no elements as required by its semantic role
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[4]/div[1]/div[1]/article[1]/div[2]/div[3]/div[1]/div[1]/div[2]/div[2]/ul[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The element owns no elements as required by its semantic role
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[4]/div[1]/div[1]/article[1]/div[2]/div[3]/div[1]/div[1]/div[3]/div[1]/ul[1]`

*... and 1 more failures for this rule*

#### Rule: [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74)

**Failure 1:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[4]/div[1]/div[1]/article[1]/div[2]/div[4]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[4]/div[1]/div[1]/article[1]/div[2]/div[4]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[4]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[4]/div[1]/div[1]/article[1]/div[2]/div[4]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[3]/div[4]/div[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[4]/div[1]/div[1]/article[1]/div[2]/div[5]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/p[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[4]/div[1]/div[1]/article[1]/div[2]/div[6]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

### https://www.canterbury.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[2]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/button[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/li[3]/a[1]`

*... and 47 more failures for this rule*

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/h2[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/span[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/button[1]/text()[1]`

*... and 3 more failures for this rule*

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://cumberland.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[4]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/button[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[2]/div[1]/h2[1]/a[1]`

*... and 40 more failures for this rule*

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/h1[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/form[1]/div[1]/label[1]/text()[1]`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.74:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/button[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.74:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/button[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.75:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/button[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.74:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/p[1]/span[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.4:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[3]/div[1]/div[1]/div[1]/h3[1]/text()[1]`

*... and 2 more failures for this rule*

#### Rule: [SIA-R69: Text has sufficient contrast with its background](https://alfa.siteimprove.com/rules/sia-r69)
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum), [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.4:1 which is         below the required contrast of 3:1
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[3]/div[1]/div[1]/div[1]/h3[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.4:1 which is         below the required contrast of 3:1
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[3]/div[1]/div[1]/div[2]/h3[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.4:1 which is         below the required contrast of 3:1
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[3]/div[1]/div[1]/div[3]/h3[1]/text()[1]`

### https://www.easthants.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/p[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/p[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/p[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/article[1]/div[1]/div[1]/div[1]/p[1]/a[1]`

*... and 36 more failures for this rule*

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/h2[1]/div[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/strong[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/a[1]/text()[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[2]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[3]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[4]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[2]/div[1]/div[2]/div[1]/p[1]`

*... and 1 more failures for this rule*

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://www.essex.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[4]/div[2]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/button[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/h3[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[3]/div[1]/div[1]/div[3]/div[1]/div[1]/h3[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[4]/div[1]/div[1]/div[1]/div[1]/div[1]/h3[1]/a[1]`

*... and 16 more failures for this rule*

#### Rule: [SIA-R40](https://alfa.siteimprove.com/rules/sia-r40)

**Failure 1:**
- First identified: 2026-12-28
- Message: The region does not have an accessible name
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/section[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/h1[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/section[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/h2[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/button[1]/span[1]/text()[1]`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.82:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/button[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.82:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[3]/div[2]/button[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.06:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/section[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/h1[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.06:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/section[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/h2[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.82:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/section[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/form[1]/div[1]/div[1]/label[1]/text()[1]`

*... and 4 more failures for this rule*

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://www.lbhf.gov.uk/

#### Rule: [SIA-R1: The document has a non-empty <title> element](https://alfa.siteimprove.com/rules/sia-r1)
**WCAG**: [SC 2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The first `<title>` element has no text content
- XPath: `/`

#### Rule: [SIA-R59: Document has at least one heading to identify its main content](https://alfa.siteimprove.com/rules/sia-r59)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not have a heading element
- XPath: `/`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document has no tabbable descendants
- XPath: `/`

### https://www.hart.gov.uk/

#### Rule: [SIA-R4: The html element has a non-empty lang attribute](https://alfa.siteimprove.com/rules/sia-r4)
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The `lang` attribute is either missing, empty, or only whitespace
- XPath: `/html[1]`

#### Rule: [SIA-R79](https://alfa.siteimprove.com/rules/sia-r79)

**Failure 1:**
- First identified: 2026-12-28
- Message: The element has no <figure> ancestor and has text which not inside a <code>, <kbd> or <samp> element.
- XPath: `/html[1]/body[1]/pre[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document has no tabbable descendants
- XPath: `/`

### https://www.havant.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[5]/div[2]/div[1]/div[1]/button[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[5]/div[2]/div[1]/div[2]/div[3]/button[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[5]/div[2]/div[1]/div[2]/div[3]/button[2]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/h2[1]/div[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[2]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[2]/text()[1]`

*... and 5 more failures for this rule*

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.73:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.73:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.73:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.68:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[4]/button[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.42:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/text()[1]`

*... and 16 more failures for this rule*

#### Rule: [SIA-R69: Text has sufficient contrast with its background](https://alfa.siteimprove.com/rules/sia-r69)
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum), [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.42:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/a[1]/div[1]/article[1]/div[2]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.42:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[2]/a[1]/div[1]/article[1]/div[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.42:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[3]/a[1]/div[1]/article[1]/div[2]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.42:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.42:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[10]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[2]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/div[1]/div[2]/div[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[5]/div[2]/div[1]/div[2]/p[1]`

#### Rule: [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74)

**Failure 1:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/div[1]/div[2]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[5]/div[2]/div[1]/div[2]/p[1]`

### https://www.n-kesteven.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[5]/div[1]/div[1]/div[1]/div[2]/div[1]/button[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[4]/a[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.5:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[5]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/span[1]/div[1]/div[1]/time[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.5:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[5]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/span[1]/div[1]/div[1]/time[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.5:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[5]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/div[3]/div[1]/span[1]/div[1]/div[1]/time[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.5:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[5]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/div[4]/div[1]/span[1]/div[1]/div[1]/time[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[5]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[5]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/p[2]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[5]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/span[1]/div[1]/div[2]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74)

**Failure 1:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[5]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[5]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/p[2]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[5]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/span[1]/div[1]/div[2]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/a[1]/div[2]/h2[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[2]/div[1]/a[1]/div[2]/h2[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://www.northyorks.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[1]/div[2]/div[1]/div[1]/div[2]/div[1]/h2[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[1]/div[2]/div[1]/div[1]/div[3]/div[1]/h2[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[1]/div[2]/div[1]/div[1]/div[4]/div[1]/h2[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[1]/div[3]/div[1]/div[1]/div[2]/div[1]/h2[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[1]/div[3]/div[1]/div[1]/div[3]/div[1]/h2[1]/a[1]`

*... and 12 more failures for this rule*

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[2]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[3]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[4]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[5]/a[1]/text()[1]`

*... and 6 more failures for this rule*

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74)

**Failure 1:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[3]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[3]/div[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[3]/div[3]/div[1]/p[1]`

### https://www.rutland.gov.uk/

#### Rule: [SIA-R11: Link elements have an accessible name](https://alfa.siteimprove.com/rules/sia-r11)
**WCAG**: [SC 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context), [SC 2.4.9](https://www.w3.org/TR/WCAG22/), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The link does not have an accessible name
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The link does not have an accessible name
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The link does not have an accessible name
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The link does not have an accessible name
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The link does not have an accessible name
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[5]/a[1]`

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/nav[2]/ul[1]/li[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h2[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/span[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/span[1]/a[1]`

*... and 5 more failures for this rule*

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/select[1]/option[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/select[1]/option[2]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/select[1]/option[3]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/select[1]/option[4]/text()[1]`

*... and 102 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.89:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[4]/button[1]/span[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[5]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/span[1]/a[1]/div[2]/div[2]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74)

**Failure 1:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[5]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/span[1]/a[1]/div[2]/div[2]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/a[1]/div[1]/h2[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[2]/div[1]/a[1]/div[1]/h2[1]`

#### Rule: [SIA-R80: Line heights of paragraphs of text are not defined using absolute units](https://alfa.siteimprove.com/rules/sia-r80)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[5]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/span[1]/a[1]/div[2]/div[2]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://www.surreyheath.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[1]/div[1]/div[1]/ul[1]/li[2]/article[1]/div[2]/h3[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[1]/div[1]/div[1]/ul[1]/li[3]/article[1]/div[2]/h3[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[1]/div[1]/div[1]/ul[1]/li[4]/article[1]/div[2]/h3[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[1]/div[1]/div[1]/ul[1]/li[5]/article[1]/div[2]/h3[1]/a[1]`

*... and 9 more failures for this rule*

#### Rule: [SIA-R18: ARIA states and properties are allowed for the element on which they are specified](https://alfa.siteimprove.com/rules/sia-r18)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The attribute is prohibited for the element on which it is specified
- XPath: `/html[1]/body[1]/div[1]/div[1]/@aria-labelledby`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.67:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/h2[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.67:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.67:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/button[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.67:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/label[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.67:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[2]/text()[1]`

*... and 4 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74)

**Failure 1:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://www.tipperarycoco.ie/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-28
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-28
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://westmorlandandfurness.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[1]/button[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[4]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/section[1]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[2]/button[1]`

*... and 32 more failures for this rule*

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.95:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[2]/div[1]/div[1]/h3[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.95:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[3]/div[1]/div[1]/h3[1]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.95:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[4]/div[1]/div[1]/h3[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.95:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/h3[1]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.95:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/div[1]/div[1]/div[3]/div[1]/div[1]/h3[1]/a[1]/text()[1]`

*... and 21 more failures for this rule*

#### Rule: [SIA-R86: Elements marked as decorative (e.g. via alt="" or role="presentation") are not exposed in the accessibility tree](https://alfa.siteimprove.com/rules/sia-r86)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The element is marked as decorative but is exposed
- XPath: `/html[1]/body[1]/div[4]/div[1]/div[1]/iframe[1]`

### https://www.wirral.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/div[3]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/footer[1]/div[2]/div[1]/div[1]/div[2]/ul[1]/li[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/footer[1]/div[2]/div[1]/div[1]/div[2]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/footer[1]/div[2]/div[1]/div[1]/div[2]/ul[1]/li[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/footer[1]/div[2]/div[1]/div[1]/div[2]/ul[1]/li[4]/a[1]`

*... and 5 more failures for this rule*

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.25:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/label[1]/span[3]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.21:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/form[1]/button[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.21:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.21:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[3]/div[1]/div[1]/p[1]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.21:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/p[1]/a[1]/text()[1]`

*... and 252 more failures for this rule*

#### Rule: [SIA-R69: Text has sufficient contrast with its background](https://alfa.siteimprove.com/rules/sia-r69)
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum), [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.25:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/label[1]/span[3]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 3.66:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/footer[1]/div[2]/div[1]/div[1]/div[3]/div[1]/div[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.16:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/footer[1]/div[2]/div[1]/div[1]/div[3]/div[1]/div[1]/span[1]/a[1]/text()[1]`

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[2]/div[1]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[2]/h2[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://www.wokingham.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/header[1]/div[1]/div[1]/div[2]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/header[1]/div[1]/div[1]/div[2]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[3]/main[1]/div[1]/div[1]/article[1]/div[1]/div[3]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/h3[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[3]/main[1]/div[1]/div[1]/article[1]/div[1]/div[3]/div[1]/div[1]/div[2]/div[4]/div[1]/div[1]/div[1]/h3[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[3]/main[1]/div[1]/div[1]/article[1]/div[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/h3[1]/a[1]`

*... and 25 more failures for this rule*

#### Rule: [SIA-R18: ARIA states and properties are allowed for the element on which they are specified](https://alfa.siteimprove.com/rules/sia-r18)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The attribute is prohibited for the element on which it is specified
- XPath: `/html[1]/body[1]/div[1]/div[1]/@aria-labelledby`

#### Rule: [SIA-R53: Headings do not skip heading levels in the document outline](https://alfa.siteimprove.com/rules/sia-r53)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The heading skips one or more levels
- XPath: `/html[1]/body[1]/div[2]/div[1]/footer[1]/div[1]/div[1]/div[4]/h4[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[4]/div[1]/div[1]/div[1]/h2[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[4]/div[1]/div[1]/div[1]/p[1]/text()[1]`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.84:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[3]/main[1]/div[1]/div[1]/article[1]/div[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/h3[1]/a[1]/span[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.84:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[3]/main[1]/div[1]/div[1]/article[1]/div[1]/div[4]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[1]/h3[1]/a[1]/span[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.84:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[3]/main[1]/div[1]/div[1]/article[1]/div[1]/div[4]/div[1]/div[1]/div[2]/div[3]/div[1]/div[1]/div[1]/h3[1]/a[1]/span[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.84:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[3]/main[1]/div[1]/div[1]/article[1]/div[1]/div[4]/div[1]/div[1]/div[2]/div[4]/div[1]/div[1]/div[1]/h3[1]/a[1]/span[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.84:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[3]/main[1]/div[1]/div[1]/article[1]/div[1]/div[4]/div[1]/div[1]/div[2]/div[5]/div[1]/div[1]/div[1]/h3[1]/a[1]/span[1]/text()[1]`

*... and 24 more failures for this rule*

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://southhams.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[4]/div[2]/div[1]/button[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 3.4:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[3]/h1[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[4]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://westdevon.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[4]/div[2]/div[1]/button[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 3.4:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[3]/h1[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[4]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://www.northdevon.gov.uk

#### Rule: [SIA-R1: The document has a non-empty <title> element](https://alfa.siteimprove.com/rules/sia-r1)
**WCAG**: [SC 2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The first `<title>` element has no text content
- XPath: `/`

#### Rule: [SIA-R59: Document has at least one heading to identify its main content](https://alfa.siteimprove.com/rules/sia-r59)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not have a heading element
- XPath: `/`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document has no tabbable descendants
- XPath: `/`

### https://www.southkesteven.gov.uk/

#### Rule: [SIA-R4: The html element has a non-empty lang attribute](https://alfa.siteimprove.com/rules/sia-r4)
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The `lang` attribute is either missing, empty, or only whitespace
- XPath: `/html[1]`

#### Rule: [SIA-R79](https://alfa.siteimprove.com/rules/sia-r79)

**Failure 1:**
- First identified: 2026-12-28
- Message: The element has no <figure> ancestor and has text which not inside a <code>, <kbd> or <samp> element.
- XPath: `/html[1]/body[1]/pre[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document has no tabbable descendants
- XPath: `/`

### https://www.sstaffs.gov.uk/

#### Rule: [SIA-R18: ARIA states and properties are allowed for the element on which they are specified](https://alfa.siteimprove.com/rules/sia-r18)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The attribute is prohibited for the element on which it is specified
- XPath: `/html[1]/body[1]/div[1]/div[1]/@aria-labelledby`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/h2[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[3]/text()[1]`

*... and 30 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.5:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/button[2]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 1.54:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[4]/div[1]/div[1]/div[1]/div[1]/div[2]/span[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 1.54:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[4]/div[1]/div[1]/div[1]/div[1]/div[2]/span[2]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 1.54:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[4]/div[1]/div[1]/div[1]/div[1]/div[2]/span[3]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 1.54:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[4]/div[1]/div[1]/div[1]/div[1]/div[2]/span[4]/text()[1]`

*... and 1 more failures for this rule*

#### Rule: [SIA-R69: Text has sufficient contrast with its background](https://alfa.siteimprove.com/rules/sia-r69)
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum), [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 1.54:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/div[4]/div[1]/div[1]/div[1]/div[1]/div[2]/span[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 1.54:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/div[4]/div[1]/div[1]/div[1]/div[1]/div[2]/span[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 1.54:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/div[4]/div[1]/div[1]/div[1]/div[1]/div[2]/span[3]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 1.54:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/div[4]/div[1]/div[1]/div[1]/div[1]/div[2]/span[4]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 1.54:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/div[4]/div[1]/div[1]/div[1]/div[1]/div[2]/span[5]/text()[1]`

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[4]/div[1]/div[1]/h3[1]`

### https://www.knowsley.gov.uk/

#### Rule: [SIA-R11: Link elements have an accessible name](https://alfa.siteimprove.com/rules/sia-r11)
**WCAG**: [SC 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context), [SC 2.4.9](https://www.w3.org/TR/WCAG22/), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The link does not have an accessible name
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The link does not have an accessible name
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The link does not have an accessible name
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The link does not have an accessible name
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The link does not have an accessible name
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[5]/a[1]`

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[4]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[4]/div[1]/div[1]/div[1]/div[1]/div[1]/h2[1]/a[1]`

*... and 69 more failures for this rule*

#### Rule: [SIA-R14: The visible label text of an element is included in its accessible name](https://alfa.siteimprove.com/rules/sia-r14)
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The visible text content of the element is not included within its accessible name
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[4]/div[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The visible text content of the element is not included within its accessible name
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[7]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The visible text content of the element is not included within its accessible name
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[9]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The visible text content of the element is not included within its accessible name
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[12]/a[1]`

#### Rule: [SIA-R2: Images have an accessible name or are marked as decorative](https://alfa.siteimprove.com/rules/sia-r2)
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The image does not have an accessible name
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[4]/div[1]/a[1]/span[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The image does not have an accessible name
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[7]/a[1]/span[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The image does not have an accessible name
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[9]/a[1]/span[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The image does not have an accessible name
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[12]/a[1]/span[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/button[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/h2[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[2]/text()[1]`

*... and 21 more failures for this rule*

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R64: Heading elements have a non-empty accessible name](https://alfa.siteimprove.com/rules/sia-r64)
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The heading does not have an accessible name
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/h2[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 1.55:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/button[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.56:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[1]/div[1]/article[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.56:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[1]/div[1]/article[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/strong[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.56:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[1]/div[1]/article[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[2]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.56:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[1]/div[1]/article[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/strong[2]/text()[1]`

*... and 12 more failures for this rule*

#### Rule: [SIA-R69: Text has sufficient contrast with its background](https://alfa.siteimprove.com/rules/sia-r69)
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum), [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 1.55:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/button[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 1.57:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[10]/div[1]/div[1]/div[1]/section[1]/div[1]/div[2]/a[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[2]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[3]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[1]/div[1]/article[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74)

**Failure 1:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h2[1]`

### https://new.calderdale.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[2]/div[1]/div[1]/h3[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[2]/div[2]/div[1]/h3[1]/a[1]`

*... and 17 more failures for this rule*

#### Rule: [SIA-R18: ARIA states and properties are allowed for the element on which they are specified](https://alfa.siteimprove.com/rules/sia-r18)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The attribute is prohibited for the element on which it is specified
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[3]/div[1]/@aria-labelledby`

#### Rule: [SIA-R40](https://alfa.siteimprove.com/rules/sia-r40)

**Failure 1:**
- First identified: 2026-12-28
- Message: The region does not have an accessible name
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/div[1]/div[1]/div[1]/div[1]`

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-28
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/svg[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/svg[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]/svg[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]/svg[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[5]/a[1]/svg[1]`

*... and 19 more failures for this rule*

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[3]/p[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/button[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/button[1]/span[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/h2[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

*... and 3 more failures for this rule*

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.6:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.6:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.6:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[2]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.6:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/button[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.73:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[1]/a[1]/text()[1]`

*... and 32 more failures for this rule*

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://www.elmbridge.gov.uk

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/button[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/button[2]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`

*... and 13 more failures for this rule*

#### Rule: [SIA-R56: Landmarks with the same role are distinguishable by their accessible name](https://alfa.siteimprove.com/rules/sia-r56)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: Some `banner` have the same name.
- XPath: `/html[1]/body[1]/header[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.75:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.75:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.75:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.75:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[4]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.75:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]/text()[1]`

*... and 1 more failures for this rule*

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/a[1]/h2[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[2]/a[1]/h2[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[3]/a[1]/h2[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[4]/a[1]/h2[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[5]/a[1]/h2[1]`

*... and 2 more failures for this rule*

### https://www.bedford.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[5]/div[2]/div[1]/div[1]/button[1]`

#### Rule: [SIA-R18: ARIA states and properties are allowed for the element on which they are specified](https://alfa.siteimprove.com/rules/sia-r18)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The attribute is prohibited for the element on which it is specified
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/@aria-label`

#### Rule: [SIA-R53: Headings do not skip heading levels in the document outline](https://alfa.siteimprove.com/rules/sia-r53)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The heading skips one or more levels
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h3[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/h2[1]/div[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/button[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[1]/div[1]/div[1]/div[1]/text()[1]`

*... and 2 more failures for this rule*

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[5]/div[2]/div[1]/div[2]/p[1]`

### https://www.lbbd.gov.uk/

#### Rule: [SIA-R4: The html element has a non-empty lang attribute](https://alfa.siteimprove.com/rules/sia-r4)
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The `lang` attribute is either missing, empty, or only whitespace
- XPath: `/html[1]`

#### Rule: [SIA-R70](https://alfa.siteimprove.com/rules/sia-r70)

**Failure 1:**
- First identified: 2026-12-28
- Message: The document contains deprecated elements
- XPath: `/`

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/center[1]/h1[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document has no tabbable descendants
- XPath: `/`

### https://www.rbkc.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[2]/div[1]/div[1]/div[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/div[1]/ul[1]/li[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/div[1]/ul[1]/li[4]/a[1]`

*... and 11 more failures for this rule*

#### Rule: [SIA-R56: Landmarks with the same role are distinguishable by their accessible name](https://alfa.siteimprove.com/rules/sia-r56)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: Some `banner` have the same name.
- XPath: `/html[1]/body[1]/div[1]/header[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.78:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/button[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.78:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[2]/div[1]/button[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.78:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/footer[1]/button[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 1.05:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[3]/div[1]/h2[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 5.54:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[2]/h3[1]/a[1]/span[1]/text()[1]`

*... and 10 more failures for this rule*

#### Rule: [SIA-R69: Text has sufficient contrast with its background](https://alfa.siteimprove.com/rules/sia-r69)
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum), [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 1.05:1 which is         below the required contrast of 3:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[3]/div[1]/h2[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/div[1]/div[2]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/div[1]/div[3]/div[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/div[1]/div[4]/div[1]/p[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/div[1]/div[5]/div[1]/p[1]`

*... and 5 more failures for this rule*

### https://www.milton-keynes.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[3]/div[1]/button[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/article[1]/div[1]/h3[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/p[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/p[2]/a[1]`

*... and 31 more failures for this rule*

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/div[1]/h2[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/p[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/p[2]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/p[3]/strong[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/p[3]/text()[1]`

*... and 23 more failures for this rule*

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.9:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.9:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.9:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.9:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/nav[1]/ul[1]/li[4]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.9:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

*... and 34 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/p[2]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/p[3]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/p[4]`

*... and 20 more failures for this rule*

#### Rule: [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74)

**Failure 1:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/p[2]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[2]/article[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[2]/article[1]/div[1]/div[1]/div[1]/p[2]`

*... and 14 more failures for this rule*

### https://www.redcar-cleveland.gov.uk/

#### Rule: [SIA-R4: The html element has a non-empty lang attribute](https://alfa.siteimprove.com/rules/sia-r4)
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The `lang` attribute is either missing, empty, or only whitespace
- XPath: `/html[1]`

#### Rule: [SIA-R70](https://alfa.siteimprove.com/rules/sia-r70)

**Failure 1:**
- First identified: 2026-12-28
- Message: The document contains deprecated elements
- XPath: `/`

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/center[1]/h1[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document has no tabbable descendants
- XPath: `/`

### https://www.sheffield.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/button[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/button[2]`

*... and 10 more failures for this rule*

#### Rule: [SIA-R14: The visible label text of an element is included in its accessible name](https://alfa.siteimprove.com/rules/sia-r14)
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The visible text content of the element is not included within its accessible name
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/button[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h1[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/form[1]/div[1]/label[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 5.45:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 5.45:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.96:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[5]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.96:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[5]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[2]/a[1]/span[1]/text()[1]`

### https://www.west-lindsey.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[3]/div[2]/div[1]/div[1]/div[3]/div[1]/div[2]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[4]/a[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.71:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[3]/button[1]/span[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.71:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[5]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/p[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.71:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[5]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/p[1]/a[1]/span[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.71:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[5]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/p[1]/text()[2]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[5]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[8]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/span[1]/div[1]/div[2]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74)

**Failure 1:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[5]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[8]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/span[1]/div[1]/div[2]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/a[1]/div[2]/h2[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[2]/div[1]/a[1]/div[2]/h2[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://www.bracknell-forest.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[4]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`

*... and 9 more failures for this rule*

### https://www.croydon.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[2]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[4]/div[1]/div[1]/nav[1]/ul[1]/li[4]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[2]/div[1]/button[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`

*... and 10 more failures for this rule*

#### Rule: [SIA-R14: The visible label text of an element is included in its accessible name](https://alfa.siteimprove.com/rules/sia-r14)
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The visible text content of the element is not included within its accessible name
- XPath: `/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/button[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The visible text content of the element is not included within its accessible name
- XPath: `/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/button[1]`

#### Rule: [SIA-R56: Landmarks with the same role are distinguishable by their accessible name](https://alfa.siteimprove.com/rules/sia-r56)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: Some `search` have the same name.
- XPath: `/html[1]/body[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/h2[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/span[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/a[1]/span[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

*... and 4 more failures for this rule*

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.14:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/button[1]/h3[1]/text()[1]`

#### Rule: [SIA-R69: Text has sufficient contrast with its background](https://alfa.siteimprove.com/rules/sia-r69)
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum), [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 2.14:1 which is         below the required contrast of 3:1
- XPath: `/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/button[1]/h3[1]/text()[1]`

### https://www.walthamforest.gov.uk/

#### Rule: [SIA-R14: The visible label text of an element is included in its accessible name](https://alfa.siteimprove.com/rules/sia-r14)
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The visible text content of the element is not included within its accessible name
- XPath: `/html[1]/body[1]/div[2]/div[1]/header[1]/div[1]/div[1]/div[2]/div[2]/button[2]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/h1[1]/text()[1]`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

### https://www.westminster.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/button[2]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/button[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/header[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/header[1]/div[1]/div[1]/div[2]/div[1]/div[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[3]/div[1]/main[1]/section[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[3]/div[3]/div[3]/div[2]/h2[1]/a[1]`

*... and 50 more failures for this rule*

#### Rule: [SIA-R14: The visible label text of an element is included in its accessible name](https://alfa.siteimprove.com/rules/sia-r14)
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The visible text content of the element is not included within its accessible name
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/button[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/strong[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]/text()[1]`

*... and 2 more failures for this rule*

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.33:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.89:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[3]/div[1]/main[1]/section[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[2]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.36:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[3]/div[1]/main[1]/section[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[4]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.36:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[3]/div[1]/main[1]/section[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[4]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 6.36:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[3]/div[1]/main[1]/section[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[4]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[3]/a[1]/text()[1]`

*... and 28 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[3]/div[1]/main[1]/section[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://www.westnorthants.gov.uk

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h1[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/span[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/span[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]/span[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/button[1]/text()[1]`

*... and 9 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/main[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/main[1]/div[2]/ul[1]/li[1]/a[1]/div[2]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/main[1]/div[2]/ul[1]/li[1]/a[1]/div[2]/p[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/main[1]/div[2]/ul[1]/li[2]/a[1]/div[2]/div[1]/p[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/main[1]/div[2]/ul[1]/li[2]/a[1]/div[2]/p[1]`

*... and 6 more failures for this rule*

### https://www.brighton-hove.gov.uk/

#### Rule: [SIA-R1: The document has a non-empty <title> element](https://alfa.siteimprove.com/rules/sia-r1)
**WCAG**: [SC 2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not have a `<title>` element The first `<title>` element has no text content
- XPath: `/`

#### Rule: [SIA-R13](https://alfa.siteimprove.com/rules/sia-r13)

**Failure 1:**
- First identified: 2026-12-28
- Message: The `<iframe>` does not have an accessible name
- XPath: `/html[1]/body[1]/iframe[1]`

#### Rule: [SIA-R4: The html element has a non-empty lang attribute](https://alfa.siteimprove.com/rules/sia-r4)
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: The `lang` attribute is either missing, empty, or only whitespace
- XPath: `/html[1]`

#### Rule: [SIA-R59: Document has at least one heading to identify its main content](https://alfa.siteimprove.com/rules/sia-r59)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-28
- Message: The document does not have a heading element
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.34:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[4]/text()[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 5.68:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[3]/div[1]/span[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 5.68:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[3]/div[2]/span[2]/text()[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.81:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[3]/div[2]/span[3]/text()[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 5.68:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[3]/div[3]/span[2]/text()[1]`

#### Rule: [SIA-R69: Text has sufficient contrast with its background](https://alfa.siteimprove.com/rules/sia-r69)
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum), [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The highest possible contrast of the text is 4.34:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[4]/text()[1]`

### https://www.lambeth.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[2]/nav[1]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[2]/nav[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[2]/nav[1]/div[1]/div[1]/ul[1]/li[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/header[1]/div[1]/div[1]/div[1]/div[2]/nav[1]/div[1]/div[1]/ul[1]/li[4]/a[1]`

*... and 20 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/header[1]/div[3]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-28
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/main[1]/div[3]/article[1]/div[1]/div[1]/div[1]/div[5]/article[1]/div[2]/div[2]/p[1]`

## Detailed Failure Information (axe)

### https://www.clarecoco.ie

#### Rule: [color-contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-28
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<h2>Clare County Council</h2>`
- XPath: `#block-bbd-localgov-clarecountycouncil > h2`

**Failure 2:**
- First identified: 2026-12-28
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<h2 id="block-bbd-localgov-quicklinks-menu">Quicklinks</h2>`
- XPath: `#block-bbd-localgov-quicklinks-menu`

**Failure 3:**
- First identified: 2026-12-28
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<h2 id="block-bbd-localgov-help-menu">Help</h2>`
- XPath: `#block-bbd-localgov-help-menu`

**Failure 4:**
- First identified: 2026-12-28
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<h2 id="block-bbd-localgov-terms-menu">Terms</h2>`
- XPath: `#block-bbd-localgov-terms-menu`

**Failure 5:**
- First identified: 2026-12-28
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
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<div class="localgov-alert-banner__content">`
- XPath: `.localgov-alert-banner__content`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="banner__image">`
- XPath: `.banner--primary > .banner__image`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="field field--name-localgov-title field--type-string field--label-hidden field__item">How can we help?</div>`
- XPath: `.field--name-localgov-title`

**Failure 5:**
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
- First identified: 2026-12-28
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<p class="css-zg2wiq">We received a Global Privacy Control (GPC) signal from your browser and have applied your opt-out preferences.</p>`
- XPath: `.css-zg2wiq`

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
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<div class="lgd-region lgd-region--content-title region region-content-title">`
- XPath: `.lgd-region--content-title`

**Failure 2:**
- First identified: 2026-12-28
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
- First identified: 2026-12-21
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

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: <html> element must have a lang attribute
- HTML: `<html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-28
- Message: Document should have one main landmark
- HTML: `<html>`
- XPath: `html`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<h1>403 ERROR</h1>`
- XPath: `h1`

**Failure 2:**
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<h2>The request could not be satisfied.</h2>`
- XPath: `h2`

**Failure 3:**
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<pre>Generated by cloudfront (CloudFront) Request ID: tRfKZKKmaCwAvzzEzUb7iwrUqZ4-f_D2TlDL-vkGwTst2FJk_3jhLg== </pre>`
- XPath: `pre`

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
- HTML: `<pre>Generated by cloudfront (CloudFront) Request ID: P159fjTqQIfgQHLpL8yGuyQdl_sgi3OdSZmG9Pko5R7v23toey41Qg== </pre>`
- XPath: `pre`

### https://www.galway.ie/

#### Rule: [label-content-name-mismatch](https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<button aria-label="Open accessibility overlay" class="reciteme__trigger">   Accessibility tools </button>`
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
- HTML: `<div data-drupal-wrapper-selector="edit-s" class="js-form-item form-item js-form-type-textfield form-item-s js-form-item-s">`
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
- First identified: 2026-12-28
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<button type="submit" class="bbd-translation-go notranslate" aria-label="Submit translation request">Go</button>`
- XPath: `.bbd-translation-go`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<div class="localgov-alert-banner__content">`
- XPath: `.localgov-alert-banner__content`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-28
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

### https://www.londoncouncils.gov.uk/

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: <html> element must have a lang attribute
- HTML: `<html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-28
- Message: Document should have one main landmark
- HTML: `<html>`
- XPath: `html`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<h1>403 ERROR</h1>`
- XPath: `h1`

**Failure 2:**
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<h2>The request could not be satisfied.</h2>`
- XPath: `h2`

**Failure 3:**
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<pre>Generated by cloudfront (CloudFront) Request ID: JoV2MHklc_IDbTue96eCDEOQpsGsvennBs4UZx3ZVsSivK2hxUXNxg== </pre>`
- XPath: `pre`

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

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<div class="localgov-alert-banner__content">`
- XPath: `.localgov-alert-banner__content`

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
- HTML: `<span>Notification of Temporary Traffic Management at the following location R433 Ballacolla Road, Co. Laois</span>`
- XPath: `.views-row:nth-child(1) > .lgd-teaser.lgd-teaser--localgov-news-article.node--type-localgov-news-article > .lgd-teaser__content.lgd-teaser__content--localgov-news-article > h3 > a[rel="bookmark"] > span`

**Failure 3:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<span>Notification of Temporary Traffic Management at the following location The Hermitage, Portlaoise, Co. Laois.</span>`
- XPath: `.views-row:nth-child(2) > .lgd-teaser.lgd-teaser--localgov-news-article.node--type-localgov-news-article > .lgd-teaser__content.lgd-teaser__content--localgov-news-article > h3 > a[rel="bookmark"] > span`

**Failure 4:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<span>Notification for Temporary Traffic Management Arrangements on the N80 at Tonduff, Abbeyleix, Co. Laois.</span>`
- XPath: `.views-row:nth-child(3) > .lgd-teaser.lgd-teaser--localgov-news-article.node--type-localgov-news-article > .lgd-teaser__content.lgd-teaser__content--localgov-news-article > h3 > a[rel="bookmark"] > span`

**Failure 5:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<span>Fógra go mbeidh Bainistíocht Tráchta Sealadach ar an L-71764 Béal Locha,&nbsp;Cúil an tSúdaire, Co. Laoise</span>`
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
- First identified: 2026-12-28
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="https://services.southwark.gov.uk/mysouthwark/" class="ext" data-extlink="" target="_blank" rel="noopener noreferrer" title="(opens in a new window)" aria-label="(opens in a new window)">`
- XPath: `.menu--main > .menu-item > a[aria-label="(opens in a new window)"][title="(opens in a new window)"][data-extlink=""]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="https://moderngov.southwark.gov.uk/mgMemberIndex.aspx?bcr=1" class="ext" data-extlink="" target="_blank" rel="noopener noreferrer" title="(opens in a new window)" aria-label="(opens in a new window)">`
- XPath: `.menu-item:nth-child(3) > a[aria-label="(opens in a new window)"][title="(opens in a new window)"][data-extlink=""]`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">       Skip to main content     </a>`
- XPath: `.focusable`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-28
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
- HTML: `<pre>Generated by cloudfront (CloudFront) Request ID: 7Aq9bTMmT9l2C043_7KVv1ZvNVLiwK2tqMtCjvVPC3lJov1Jl8Sgng== </pre>`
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
- First identified: 2026-12-28
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<span class="date">21 December 2026</span>`
- XPath: `a[href$="beware-cons-christmas-1"] > .content > .date`

**Failure 4:**
- First identified: 2026-12-21
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<span class="date">23 December 2026</span>`
- XPath: `.view-ncc-homepage-news-items-with-image > .view-content > .views-row:nth-child(1) > article > .card-item-link > .content > .date`

**Failure 5:**
- First identified: 2026-12-21
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<span class="date">22 December 2026</span>`
- XPath: `.view-ncc-homepage-news-items-with-image > .view-content > .views-row:nth-child(2) > article > .card-item-link > .content > .date`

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
- First identified: 2026-12-21
- Message: <html> element must have a lang attribute
- HTML: `<html><head><title>403 Forbidden</title></head> <body> <center><h1>403 Forbidden</h1></center>         </body></html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-21
- Message: Document should have one main landmark
- HTML: `<html><head><title>403 Forbidden</title></head> <body> <center><h1>403 Forbidden</h1></center>         </body></html>`
- XPath: `html`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-21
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
- First identified: 2026-12-15
- Message: Page should contain a level-one heading
- HTML: `<html lang="en" class="overflow-hidden h-full w-full">`
- XPath: `#connect-frame`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-15
- Message: All page content should be contained by landmarks
- HTML: `<div class="lgd-region lgd-region--banner region region-banner">`
- XPath: `.lgd-region--banner`

### https://argyll-bute.gov.uk/

#### Rule: [image-alt](https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright)
**Impact**: critical
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: Images must have alternative text
- HTML: `<img loading="lazy" src="/sites/default/files/styles/localgov_newsroom_teaser/public/migrated_files/hands-g151312231_1920_0.jpg?itok=trMDB2K-" width="360" height="200" data-once="allImages">`
- XPath: `.views-row:nth-child(3) > .views-field-field-media-image.views-field > .field-content > a[hreflang="en"] > img[width="360"][loading="lazy"][height="200"]`

#### Rule: [link-name](https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: Links must have discernible text
- HTML: `<a href="/news/2026/dec/financial-help-and-energy-advice-households-argyll-and-bute" hreflang="en"><img loading="lazy" src="/sites/default/files/styles/localgov_newsroom_teaser/public/migrated_files/hands-g151312231_1920_0.jpg?itok=trMDB2K-" width="360" height="200" data-once="allImages">  </a>`
- XPath: `.views-row:nth-child(3) > .views-field-field-media-image.views-field > .field-content > a[hreflang="en"]`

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
- First identified: 2026-12-28
- Message: Form elements should have a visible label
- HTML: `<input title="Search" autocomplete="off" data-drupal-selector="edit-search-query" type="text" id="edit-search-query--5" name="search_query" value="" size="60" maxlength="128" placeholder="Search" class="form-text required" required="required" aria-required="true">`
- XPath: `#edit-search-query--5`

**Failure 2:**
- First identified: 2026-12-28
- Message: Form elements should have a visible label
- HTML: `<input title="Search" autocomplete="off" data-drupal-selector="edit-search-query" type="text" id="edit-search-query--6" name="search_query" value="" size="60" maxlength="128" placeholder="Search" class="form-text required" required="required" aria-required="true">`
- XPath: `#edit-search-query--6`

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
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<div class="js-form-item form-item js-form-type-textfield form-item-search-query js-form-item-search-query form-no-label">`
- XPath: `#batch-job-form--6 > .js-form-item.form-item.js-form-type-textfield`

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
- HTML: `<div data-drupal-wrapper-selector="edit-s" class="js-form-item form-item js-form-type-textfield form-item-s js-form-item-s">`
- XPath: `.js-form-type-textfield`

### https://www.easthants.gov.uk/

#### Rule: [aria-allowed-role](https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright)
**Impact**: minor

**Failure 1:**
- First identified: 2026-12-21
- Message: ARIA role should be appropriate for the element
- HTML: `<article class="js-localgov-alert-banner localgov-alert-banner localgov-alert-banner--announcement localgov-alert-banner--homepage localgov-alert-banner--has-link" data-dismiss-alert-token="alert-116--2ea30a700ce9bbabeacab8c5fa82f7cd5ab069e6" role="alert" data-once="allAlertBanners">`
- XPath: `.js-localgov-alert-banner`

**Failure 2:**
- First identified: 2026-12-21
- Message: ARIA role should be appropriate for the element
- HTML: `<article class="js-localgov-alert-banner localgov-alert-banner localgov-alert-banner--announcement localgov-alert-banner--homepage localgov-alert-banner--has-link" data-dismiss-alert-token="alert-116--2ea30a700ce9bbabeacab8c5fa82f7cd5ab069e6" role="alert" data-once="allAlertBanners">`
- XPath: `.js-localgov-alert-banner`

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

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-21
- Message: <html> element must have a lang attribute
- HTML: `<html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-21
- Message: Document should have one main landmark
- HTML: `<html>`
- XPath: `html`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-21
- Message: All page content should be contained by landmarks
- HTML: `<h1>403 ERROR</h1>`
- XPath: `h1`

**Failure 2:**
- First identified: 2026-12-21
- Message: All page content should be contained by landmarks
- HTML: `<h2>The request could not be satisfied.</h2>`
- XPath: `h2`

**Failure 3:**
- First identified: 2026-12-21
- Message: All page content should be contained by landmarks
- HTML: `<pre>Generated by cloudfront (CloudFront) Request ID: qSNBW2CsaX96TX9XObLYCeElMWOoZQtfmjDqFEX4VmX1CFU0rWDnlw== </pre>`
- XPath: `pre`

### https://www.havant.gov.uk/

#### Rule: [aria-allowed-role](https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright)
**Impact**: minor

**Failure 1:**
- First identified: 2026-12-28
- Message: ARIA role should be appropriate for the element
- HTML: `<article class="js-localgov-alert-banner localgov-alert-banner localgov-alert-banner--announcement localgov-alert-banner--homepage localgov-alert-banner--no-link" data-dismiss-alert-token="alert-54--90978e288b56cdd6c986856a9ffdb218abdb5a96" role="alert" data-once="allAlertBanners">`
- XPath: `.js-localgov-alert-banner`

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
- First identified: 2026-12-28
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<div class="field field--name-localgov-news-date field--type-datetime field--label-hidden field__item">23 December 2026</div>`
- XPath: `.views-row:nth-child(1) > a[rel="bookmark"] > .wlgd-news-card > .node--type-localgov-news-article.node--view-mode-news-list.node > .field--name-localgov-news-date.field--type-datetime.field--label-hidden`

**Failure 2:**
- First identified: 2026-12-28
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<div class="field field--name-localgov-news-date field--type-datetime field--label-hidden field__item">17 December 2026</div>`
- XPath: `.views-row:nth-child(2) > a[rel="bookmark"] > .wlgd-news-card > .node--type-localgov-news-article.node--view-mode-news-list.node > .field--name-localgov-news-date.field--type-datetime.field--label-hidden`

**Failure 3:**
- First identified: 2026-12-28
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<div class="field field--name-localgov-news-date field--type-datetime field--label-hidden field__item">11 December 2026</div>`
- XPath: `.views-row:nth-child(3) > a[rel="bookmark"] > .wlgd-news-card > .node--type-localgov-news-article.node--view-mode-news-list.node > .field--name-localgov-news-date.field--type-datetime.field--label-hidden`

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
- First identified: 2026-12-28
- Message: Form elements should have a visible label
- HTML: `<input title="Search" data-drupal-selector="edit-keys" placeholder="Search our website" id="edit-keys--l33ac62A9X0" type="search" name="keys" value="" size="15" maxlength="128" class="form-search" style="background: rgb(255, 255, 255);">`
- XPath: `#edit-keys--l33ac62A9X0`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-21
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">       Skip to main content     </a>`
- XPath: `.visually-hidden`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div id="block-nyccfrontpagequickactions" class="frontpage-quickactions block block-block-content block-block-contentc440986d-db47-4f2c-9348-b3ac6b93a7d7">`
- XPath: `#block-nyccfrontpagequickactions`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="localgov-alert-banner__content">`
- XPath: `.localgov-alert-banner__content`

### https://www.rutland.gov.uk/

#### Rule: [image-redundant-alt](https://dequeuniversity.com/rules/axe/4.14/image-redundant-alt?application=playwright)
**Impact**: minor

**Failure 1:**
- First identified: 2026-12-28
- Message: Alternative text of images should not be repeated as text
- HTML: `<img loading="lazy" src="/sites/default/files/styles/footer_icons/public/2022-09/group_21.png?itok=2sAiHH2g" width="66" height="66" alt="Email" data-once="allImages">`
- XPath: `img[alt="Email"]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Alternative text of images should not be repeated as text
- HTML: `<img loading="lazy" src="/sites/default/files/styles/footer_icons/public/2022-09/group_19.png?itok=caeYrV6F" width="66" height="66" alt="Customer feedback" data-once="allImages">`
- XPath: `img[alt="Customer feedback"]`

#### Rule: [link-name](https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: Links must have discernible text
- HTML: `<a class="social-media-link--image social-media-link-icon--twitter ext" href="https://x.com/rutlandcouncil" data-extlink="" target="_blank" rel="noopener nofollow noreferrer">`
- XPath: `.social-media-link-icon--twitter`

**Failure 2:**
- First identified: 2026-12-28
- Message: Links must have discernible text
- HTML: `<a class="social-media-link--image social-media-link-icon--facebook ext" href="https://www.facebook.com/RutlandCountyCouncil" data-extlink="" target="_blank" rel="noopener nofollow noreferrer">`
- XPath: `.social-media-link-icon--facebook`

**Failure 3:**
- First identified: 2026-12-28
- Message: Links must have discernible text
- HTML: `<a class="social-media-link--image social-media-link-icon--linkedin ext" href="https://www.linkedin.com/company/rutland-county-council/" data-extlink="" target="_blank" rel="noopener nofollow noreferrer">`
- XPath: `.social-media-link-icon--linkedin`

**Failure 4:**
- First identified: 2026-12-28
- Message: Links must have discernible text
- HTML: `<a class="social-media-link--image social-media-link-icon--youtube ext" href="https://www.youtube.com/channel/UCytpUiHVJ7jJlGgJVpEfVgA/featured" data-extlink="" target="_blank" rel="noopener nofollow noreferrer">`
- XPath: `.social-media-link-icon--youtube`

**Failure 5:**
- First identified: 2026-12-28
- Message: Links must have discernible text
- HTML: `<a class="social-media-link--image social-media-link-icon--instagram ext" href="https://www.instagram.com/rutlandcouncil" data-extlink="" target="_blank" rel="noopener nofollow noreferrer">`
- XPath: `.social-media-link-icon--instagram`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<div class="gtranslate_wrapper gt_container--wz96ug">`
- XPath: `.gtranslate_wrapper`

**Failure 2:**
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<div class="title-wrapper">                        <div class="field field--name-field-title field--type-string field--label-hidden field__item"><h1>Welcome to Rutland County Council</h1> </div>                </div>`
- XPath: `.title-wrapper`

**Failure 3:**
- First identified: 2026-12-28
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

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#main-content" class="visually-hidden focusable skip-link">       Skip to main content     </a>`
- XPath: `.visually-hidden`

**Failure 2:**
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<div class="lgd-region lgd-region--banner region region-banner">`
- XPath: `.lgd-region--banner`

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
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<div class="localgov-alert-banner__content">`
- XPath: `.localgov-alert-banner.localgov-alert-banner--announcement.localgov-alert-banner--homepage:nth-child(1) > .padding-horizontal.lgd-container > .localgov-alert-banner__inner > .localgov-alert-banner__content`

**Failure 2:**
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<div class="localgov-alert-banner__content">`
- XPath: `.localgov-alert-banner.localgov-alert-banner--announcement.localgov-alert-banner--homepage:nth-child(2) > .padding-horizontal.lgd-container > .localgov-alert-banner__inner > .localgov-alert-banner__content`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="field field--name-localgov-image field--type-entity-reference field--label-hidden field__item">`
- XPath: `.field--name-localgov-image`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<input data-drupal-selector="edit-s" placeholder="Search" type="text" id="edit-s" name="s" value="" size="30" maxlength="128" class="form-text required" required="required">`
- XPath: `#edit-s`

**Failure 5:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="lgd-region lgd-region--pre-footer region region-pre-footer">`
- XPath: `.lgd-region--pre-footer`

*... and 4 more failures for this rule*

### https://www.southkesteven.gov.uk/

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-28
- Message: <html> element must have a lang attribute
- HTML: `<html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-28
- Message: Document should have one main landmark
- HTML: `<html>`
- XPath: `html`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<h1>403 ERROR</h1>`
- XPath: `h1`

**Failure 2:**
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<h2>The request could not be satisfied.</h2>`
- XPath: `h2`

**Failure 3:**
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<pre>Generated by cloudfront (CloudFront) Request ID: RsKZJ2teisr5drwDeXfDMaBDcNHalc0bb5mJhidiyuT1kvHhz4BMfQ== </pre>`
- XPath: `pre`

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
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<div class="localgov-alert-banner__content">`
- XPath: `.localgov-alert-banner--minor > .padding-horizontal.lgd-container > .localgov-alert-banner__inner > .localgov-alert-banner__content`

**Failure 3:**
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<div class="localgov-alert-banner__content">`
- XPath: `.localgov-alert-banner--announcement > .padding-horizontal.lgd-container > .localgov-alert-banner__inner > .localgov-alert-banner__content`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="banner__image">`
- XPath: `.banner__image`

**Failure 5:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<span class="heading-intro">Welcome,</span>`
- XPath: `.heading-intro`

*... and 2 more failures for this rule*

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
- First identified: 2026-12-28
- Message: ARIA role should be appropriate for the element
- HTML: `<li class="splide__slide cmbc-carousel_item is-active is-visible" id="carousel-my711ddw6e50a-slide01" role="group" aria-roledescription="slide" aria-label="1 of 5" style="width: calc(100%);">`
- XPath: `#carousel-my711ddw6e50a-slide01`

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

#### Rule: [aria-allowed-role](https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright)
**Impact**: minor

**Failure 1:**
- First identified: 2026-12-21
- Message: ARIA role should be appropriate for the element
- HTML: `<article class="js-localgov-alert-banner localgov-alert-banner localgov-alert-banner--minor localgov-alert-banner--homepage localgov-alert-banner--no-link" data-dismiss-alert-token="alert-155--a13911132d673584ca7e9f0f111b85a5e7dcbbba" role="alert" data-once="allAlertBanners">`
- XPath: `.js-localgov-alert-banner`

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
- First identified: 2026-12-28
- Message: Buttons must have discernible text
- HTML: `<button tabindex="0" role="switch" aria-checked="false" class="qc-cmp2-toggle css-w01txj"><div class="toggle"></div><p class="text off" aria-label="Toggle off">OFF</p><p class="text on" aria-label="Toggle on">ON</p></button>`
- XPath: `.qc-cmp2-expandable-info:nth-child(1) > .qc-cmp2-toggle-switch > .css-w01txj.qc-cmp2-toggle[role="switch"]`

**Failure 2:**
- First identified: 2026-12-28
- Message: Buttons must have discernible text
- HTML: `<button tabindex="0" role="switch" aria-checked="false" class="qc-cmp2-toggle css-w01txj"><div class="toggle"></div><p class="text off" aria-label="Toggle off">OFF</p><p class="text on" aria-label="Toggle on">ON</p></button>`
- XPath: `.qc-cmp2-expandable-info:nth-child(2) > .qc-cmp2-toggle-switch > .css-w01txj.qc-cmp2-toggle[role="switch"]`

**Failure 3:**
- First identified: 2026-12-28
- Message: Buttons must have discernible text
- HTML: `<button tabindex="0" role="switch" aria-checked="false" class="qc-cmp2-toggle css-w01txj"><div class="toggle"></div><p class="text off" aria-label="Toggle off">OFF</p><p class="text on" aria-label="Toggle on">ON</p></button>`
- XPath: `.qc-cmp2-expandable-info:nth-child(3) > .qc-cmp2-toggle-switch > .css-w01txj.qc-cmp2-toggle[role="switch"]`

**Failure 4:**
- First identified: 2026-12-28
- Message: Buttons must have discernible text
- HTML: `<button tabindex="0" role="switch" aria-checked="false" class="qc-cmp2-toggle css-w01txj"><div class="toggle"></div><p class="text off" aria-label="Toggle off">OFF</p><p class="text on" aria-label="Toggle on">ON</p></button>`
- XPath: `.qc-cmp2-expandable-info:nth-child(4) > .qc-cmp2-toggle-switch > .css-w01txj.qc-cmp2-toggle[role="switch"]`

**Failure 5:**
- First identified: 2026-12-28
- Message: Buttons must have discernible text
- HTML: `<button tabindex="0" role="switch" aria-checked="false" class="qc-cmp2-toggle css-w01txj"><div class="toggle"></div><p class="text off" aria-label="Toggle off">OFF</p><p class="text on" aria-label="Toggle on">ON</p></button>`
- XPath: `.qc-cmp2-expandable-info:nth-child(5) > .qc-cmp2-toggle-switch > .css-w01txj.qc-cmp2-toggle[role="switch"]`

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
- First identified: 2026-12-28
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<p class="css-zg2wiq">We received a Global Privacy Control (GPC) signal from your browser and have applied your opt-out preferences.</p>`
- XPath: `.css-zg2wiq`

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
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<div class="localgov-alert-banner__content">`
- XPath: `.localgov-alert-banner__content`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="field field--name-field-landing-banner field--type-entity-reference field--label-hidden field__items">`
- XPath: `.field--name-field-landing-banner`

**Failure 4:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div id="block-homepagebannercontent" class="block block-block-content block-block-content065139dd-3323-4556-84e7-e4bce3b95d5f">`
- XPath: `#block-homepagebannercontent`

**Failure 5:**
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
- First identified: 2026-12-28
- Message: All page content should be contained by landmarks
- HTML: `<div class="js-form-item form-item js-form-type-search-api-autocomplete form-item-s js-form-item-s">`
- XPath: `#views-exposed-form-search-results-embed-1-6b3203414daba-block > .js-form-type-search-api-autocomplete.form-item-s.js-form-item-s`

**Failure 4:**
- First identified: 2026-12-28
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

### https://www.westminster.gov.uk/

#### Rule: [label-content-name-mismatch](https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-28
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
- HTML: `<div class="date">2026-12-28 08:46:24 UTC</div>`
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
- Criteria where a rule produced a result: 28 of 86
- Criteria with no mapped automated rule: 38 of 86
- Criteria with a manual procedure: 39 of 86
- Criteria with a recorded human assessment: 0 in this report

No human assessment records are stored in the scan artifacts. The downloadable HTML report contains guided manual procedures and an assessment workspace that stores records in your browser or in a JSON file you export. Manual testing may also have been performed elsewhere and is not recorded here.

Limitations of this scan's automation:

- axe failed on 3 page(s); its results are partial.
- ALFA failed on 3 page(s); its results are partial.
- Frame and shadow-root coverage is bounded by each engine's own traversal. Findings inside frames may be attributed to the frame element in the top document.
- Every accepted page was scanned.

See the HTML report for the per-criterion coverage table and the manual assessment workspace.

## 🔗 Multi-engine evidence

Raw observations are never merged by this section. A correlated issue needs the same resolved target and a compatible failure mechanism.

- Raw engine observations: 3410
- Correlated issues (2+ engines, same resolved target): 35
- Verified cross-engine equivalents: 0
- Equivalent but version-mismatched mappings: 35
- Inferred equivalents (no ACT mapping): 0
- Single-engine findings: 67
- Related but distinct findings: 0
- Target disagreements: 12
- Not comparable (different test conditions): 0
- Insufficient evidence (unresolved target or unmapped rule): 3267

### Observations per page and engine

| Page | alfa | axe |
|:---|---:---:|---:|
| https://www.wirral.gov.uk/ | 275 | 5 |
| https://www.knowsley.gov.uk/ | 155 | 22 |
| https://www.milton-keynes.gov.uk/ | 148 | 23 |
| https://www.leeds.gov.uk/ | 163 | 0 |
| https://www.rutland.gov.uk/ | 132 | 10 |
| https://new.calderdale.gov.uk/ | 95 | 30 |
| https://www.gedling.gov.uk/ | 110 | 3 |
| https://www.southwark.gov.uk/ | 109 | 4 |
| https://www.clarecoco.ie/ | 105 | 7 |
| https://www.westminster.gov.uk/ | 99 | 2 |
| https://www.merton.gov.uk/ | 95 | 2 |
| https://carlow.ie/ | 91 | 2 |
| https://www.easthants.gov.uk/ | 68 | 8 |
| https://www.canterbury.gov.uk/ | 62 | 8 |
| https://www.galway.ie/en | 64 | 6 |
| https://www.westmorlandandfurness.gov.uk/ | 65 | 4 |
| https://www.wokingham.gov.uk/ | 66 | 3 |
| https://www.northumberland.gov.uk/ | 53 | 10 |
| https://www.cumberland.gov.uk/ | 58 | 2 |
| https://www.sstaffs.gov.uk/ | 48 | 9 |
| https://laois.ie/ | 46 | 10 |
| https://www.havant.gov.uk/ | 46 | 10 |
| https://www.staffordshire.gov.uk/ | 43 | 13 |
| https://www.lbhf.gov.uk/ | 3 | 52 |
| https://www.luton.gov.uk/ | 50 | 5 |

### Correlated findings

#### ACT b5c3f8 — https://www.brighton-hove.gov.uk/

- Target: `dom:v1:e41cf9548fb9c69d89065fabde58890c2d80b7e9f2fc6271c65e884b7f8594d9:/html[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `html-has-lang` | `html` | css | `report.json#/results/68/axe/failures/3` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r4` | `/html[1]` | xpath-absolute | `report.json#/results/68/alfa/failures/2` |

#### ACT cae760 — https://www.brighton-hove.gov.uk/

- Target: `dom:v1:e41cf9548fb9c69d89065fabde58890c2d80b7e9f2fc6271c65e884b7f8594d9:/html[1]/body[1]/iframe[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: cae760
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Equal Access, AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r13` | `/html[1]/body[1]/iframe[1]` | xpath-absolute | `report.json#/results/68/alfa/failures/1` |
| axe | `frame-title` | `#main-iframe` | css | `report.json#/results/68/axe/failures/2` |

#### ACT 2ee8b8 — https://www.croydon.gov.uk/

- Target: `dom:v1:03cf0bffb111fde387a459f85025a091edd295c57da979af4634b7619112ce98:/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/button[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r14` | `/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/button[1]` | xpath-absolute | `report.json#/results/64/alfa/failures/15` |
| axe | `label-content-name-mismatch` | `.chatbot__open-button` | css | `report.json#/results/64/axe/failures/0` |

#### ACT 2ee8b8 — https://www.croydon.gov.uk/

- Target: `dom:v1:03cf0bffb111fde387a459f85025a091edd295c57da979af4634b7619112ce98:/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/button[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r14` | `/html[1]/body[1]/div[2]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/button[1]` | xpath-absolute | `report.json#/results/64/alfa/failures/16` |
| axe | `label-content-name-mismatch` | `.js-chatbot__min-button` | css | `report.json#/results/64/axe/failures/1` |

#### ACT bc659a — https://www.dumfriesandgalloway.gov.uk/

- Target: `dom:v1:420576eb169d8a134678b2b7e49c25831b73ca9d1246499b742b402ca771f2b2:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/7/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/7/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/7/alfa/failures/0` |

#### ACT b5c3f8 — https://www.eastcambs.gov.uk/

- Target: `dom:v1:82d3edd2b884067e419a2caab78b38d42a8785821b77aa10064a0044d23d3f0a:/html[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r4` | `/html[1]` | xpath-absolute | `report.json#/results/28/alfa/failures/0` |
| axe | `html-has-lang` | `html` | css | `report.json#/results/28/axe/failures/0` |

#### ACT b5c3f8 — https://www.erewash.gov.uk/

- Target: `dom:v1:b3bb11f0cc83888b7e865617eaa7e5322c0fa8ca7cc641c0c7c458660d0ef662:/html[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r4` | `/html[1]` | xpath-absolute | `report.json#/results/11/alfa/failures/0` |
| axe | `html-has-lang` | `html` | css | `report.json#/results/11/axe/failures/0` |

#### ACT 2ee8b8 — https://www.galway.ie/en

- Target: `dom:v1:6efd0d906c46a28c6cf9726c2d66dc635fe32c4bdb1c697502a556c17d1737ee:/html[1]/body[1]/div[1]/header[1]/div[1]/div[2]/button[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `label-content-name-mismatch` | `.reciteme__trigger` | css | `report.json#/results/14/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r14` | `/html[1]/body[1]/div[1]/header[1]/div[1]/div[2]/button[1]` | xpath-absolute | `report.json#/results/14/alfa/failures/49` |

#### ACT 2ee8b8 — https://www.gedling.gov.uk/

- Target: `dom:v1:be7d62585d13ac811e9d240b885211078960b618b3d257d3e3dee7a71d782ee5:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/form[1]/div[1]/button[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r14` | `/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/form[1]/div[1]/button[1]` | xpath-absolute | `report.json#/results/15/alfa/failures/40` |
| axe | `label-content-name-mismatch` | `.bbd-translation-go` | css | `report.json#/results/15/axe/failures/0` |

#### ACT b5c3f8 — https://www.hart.gov.uk/

- Target: `dom:v1:6ff49b602cc49f2a758d53186e05debe9d8267f278532b77d4d986bbf88585fa:/html[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r4` | `/html[1]` | xpath-absolute | `report.json#/results/37/alfa/failures/0` |
| axe | `html-has-lang` | `html` | css | `report.json#/results/37/axe/failures/0` |

#### ACT 23a2a8 — https://www.knowsley.gov.uk/

- Target: `dom:v1:97257dc361390d6e149dedcfcb73ab81bf7105ccd77b34db087c340c5af20976:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[7]/a[1]/span[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 23a2a8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r2` | `/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[7]/a[1]/span[1]` | xpath-absolute | `report.json#/results/52/alfa/failures/84` |
| axe | `role-img-alt` | `a[href$="knowsleyeps.co.uk/"] &gt; .fa-ext.extlink[role="img"]` | css | `report.json#/results/52/axe/failures/19` |

#### ACT 2ee8b8 — https://www.knowsley.gov.uk/

- Target: `dom:v1:97257dc361390d6e149dedcfcb73ab81bf7105ccd77b34db087c340c5af20976:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[7]/a[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r14` | `/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[7]/a[1]` | xpath-absolute | `report.json#/results/52/alfa/failures/80` |
| axe | `label-content-name-mismatch` | `a[href$="knowsleyeps.co.uk/"]` | css | `report.json#/results/52/axe/failures/2` |

#### ACT c487ae — https://www.knowsley.gov.uk/

- Target: `dom:v1:97257dc361390d6e149dedcfcb73ab81bf7105ccd77b34db087c340c5af20976:/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `link-name` | `.social-media-link-icon--facebook` | css | `report.json#/results/52/axe/failures/6` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r11` | `/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]` | xpath-absolute | `report.json#/results/52/alfa/failures/0` |

#### ACT c487ae — https://www.knowsley.gov.uk/

- Target: `dom:v1:97257dc361390d6e149dedcfcb73ab81bf7105ccd77b34db087c340c5af20976:/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `link-name` | `.social-media-link-icon--youtube` | css | `report.json#/results/52/axe/failures/7` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r11` | `/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]` | xpath-absolute | `report.json#/results/52/alfa/failures/1` |

#### ACT c487ae — https://www.knowsley.gov.uk/

- Target: `dom:v1:97257dc361390d6e149dedcfcb73ab81bf7105ccd77b34db087c340c5af20976:/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r11` | `/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]` | xpath-absolute | `report.json#/results/52/alfa/failures/2` |
| axe | `link-name` | `.social-media-link-icon--instagram` | css | `report.json#/results/52/axe/failures/8` |

#### ACT c487ae — https://www.knowsley.gov.uk/

- Target: `dom:v1:97257dc361390d6e149dedcfcb73ab81bf7105ccd77b34db087c340c5af20976:/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `link-name` | `.social-media-link-icon--pinterest` | css | `report.json#/results/52/axe/failures/9` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r11` | `/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]` | xpath-absolute | `report.json#/results/52/alfa/failures/3` |

#### ACT c487ae — https://www.knowsley.gov.uk/

- Target: `dom:v1:97257dc361390d6e149dedcfcb73ab81bf7105ccd77b34db087c340c5af20976:/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[5]/a[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `link-name` | `.social-media-link-icon--flickr` | css | `report.json#/results/52/axe/failures/10` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r11` | `/html[1]/body[1]/div[2]/footer[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[5]/a[1]` | xpath-absolute | `report.json#/results/52/alfa/failures/4` |

#### ACT ffd0e9 — https://www.knowsley.gov.uk/

- Target: `dom:v1:97257dc361390d6e149dedcfcb73ab81bf7105ccd77b34db087c340c5af20976:/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/h2[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: ffd0e9
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Equal Access, AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r64` | `/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/h2[1]` | xpath-absolute | `report.json#/results/52/alfa/failures/114` |
| axe | `empty-heading` | `.call-to-action-links-listing__title` | css | `report.json#/results/52/axe/failures/0` |

#### ACT b5c3f8 — https://www.lbbd.gov.uk/

- Target: `dom:v1:82d3edd2b884067e419a2caab78b38d42a8785821b77aa10064a0044d23d3f0a:/html[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r4` | `/html[1]` | xpath-absolute | `report.json#/results/56/alfa/failures/0` |
| axe | `html-has-lang` | `html` | css | `report.json#/results/56/axe/failures/0` |

#### ACT b5c3f8 — https://www.londoncouncils.gov.uk/

- Target: `dom:v1:4d16412aa3c2c19af82320b9ac767a878012d0804dbd7d0e45b0bb274877dcde:/html[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r4` | `/html[1]` | xpath-absolute | `report.json#/results/19/alfa/failures/0` |
| axe | `html-has-lang` | `html` | css | `report.json#/results/19/axe/failures/0` |

#### ACT bc659a — https://www.newport.gov.uk/

- Target: `dom:v1:967e7a0015041abbfe8b9aadf06612e4ae65b5620fcfebb82b543120ecf9c07e:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/17/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/17/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/17/axe/failures/0` |

#### ACT b5c3f8 — https://www.northtyneside.gov.uk/

- Target: `dom:v1:86b4394f241124e79bcdfa95725d3c963510ff1a758bc8ef635b901d1b89ae6e:/html[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `html-has-lang` | `html` | css | `report.json#/results/12/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r4` | `/html[1]` | xpath-absolute | `report.json#/results/12/alfa/failures/0` |

#### ACT b5c3f8 — https://www.redcar-cleveland.gov.uk/

- Target: `dom:v1:82d3edd2b884067e419a2caab78b38d42a8785821b77aa10064a0044d23d3f0a:/html[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `html-has-lang` | `html` | css | `report.json#/results/60/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r4` | `/html[1]` | xpath-absolute | `report.json#/results/60/alfa/failures/0` |

#### ACT b5c3f8 — https://www.royalgreenwich.gov.uk/

- Target: `dom:v1:bd44ce8fd7be503ecdced20ede4f70a91c858df0aa48ef23d1b4da2aa640f6a8:/html[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `html-has-lang` | `html` | css | `report.json#/results/24/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r4` | `/html[1]` | xpath-absolute | `report.json#/results/24/alfa/failures/0` |

#### ACT c487ae — https://www.rutland.gov.uk/

- Target: `dom:v1:886988b7a8e616216042905d47a34e4eb6a0f959fce26ac4dbde5b896c9cf002:/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `link-name` | `.social-media-link-icon--twitter` | css | `report.json#/results/41/axe/failures/2` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r11` | `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]` | xpath-absolute | `report.json#/results/41/alfa/failures/0` |

#### ACT c487ae — https://www.rutland.gov.uk/

- Target: `dom:v1:886988b7a8e616216042905d47a34e4eb6a0f959fce26ac4dbde5b896c9cf002:/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `link-name` | `.social-media-link-icon--facebook` | css | `report.json#/results/41/axe/failures/3` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r11` | `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]` | xpath-absolute | `report.json#/results/41/alfa/failures/1` |

#### ACT c487ae — https://www.rutland.gov.uk/

- Target: `dom:v1:886988b7a8e616216042905d47a34e4eb6a0f959fce26ac4dbde5b896c9cf002:/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `link-name` | `.social-media-link-icon--linkedin` | css | `report.json#/results/41/axe/failures/4` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r11` | `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]` | xpath-absolute | `report.json#/results/41/alfa/failures/2` |

#### ACT c487ae — https://www.rutland.gov.uk/

- Target: `dom:v1:886988b7a8e616216042905d47a34e4eb6a0f959fce26ac4dbde5b896c9cf002:/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r11` | `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]` | xpath-absolute | `report.json#/results/41/alfa/failures/3` |
| axe | `link-name` | `.social-media-link-icon--youtube` | css | `report.json#/results/41/axe/failures/5` |

#### ACT c487ae — https://www.rutland.gov.uk/

- Target: `dom:v1:886988b7a8e616216042905d47a34e4eb6a0f959fce26ac4dbde5b896c9cf002:/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[5]/a[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r11` | `/html[1]/body[1]/div[2]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[5]/a[1]` | xpath-absolute | `report.json#/results/41/alfa/failures/4` |
| axe | `link-name` | `.social-media-link-icon--instagram` | css | `report.json#/results/41/axe/failures/6` |

#### ACT b5c3f8 — https://www.southkesteven.gov.uk/

- Target: `dom:v1:0d6ffcfcc555e5bef7561c3324ac4ffd60f420f45d74becde0a035d238b5cea3:/html[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r4` | `/html[1]` | xpath-absolute | `report.json#/results/50/alfa/failures/0` |
| axe | `html-has-lang` | `html` | css | `report.json#/results/50/axe/failures/0` |

#### ACT ff89c9 — https://www.staffordshire.gov.uk/

- Target: `dom:v1:5dd777a9e1d939d31184e3a50bbeee141d752c17b4220327179fc03e4521ba7e:/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/button[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: ff89c9
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `aria-required-parent` | `.qc-cmp2-list-item-header` | css | `report.json#/results/3/axe/failures/2` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r42` | `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/button[1]` | xpath-absolute | `report.json#/results/3/alfa/failures/11` |

#### ACT bc659a — https://www.tipperarycoco.ie/

- Target: `dom:v1:65767473656f589d254feb676be556414e5fb4ba1b969436fb8f30dc3959f2dc:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/43/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/43/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/43/alfa/failures/0` |

#### ACT 2ee8b8 — https://www.walthamforest.gov.uk/

- Target: `dom:v1:9130d5f7368f6af6546a81767ce0020f7b4eaf2d11faba2a24959d80f0ec7086:/html[1]/body[1]/div[2]/div[1]/header[1]/div[1]/div[1]/div[2]/div[2]/button[2]` (resolved)
- Engines: ALFA, axe
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r14` | `/html[1]/body[1]/div[2]/div[1]/header[1]/div[1]/div[1]/div[2]/div[2]/button[2]` | xpath-absolute | `report.json#/results/65/alfa/failures/0` |
| axe | `label-content-name-mismatch` | `.lgd-header__toggle` | css | `report.json#/results/65/axe/failures/0` |

#### ACT 2ee8b8 — https://www.westminster.gov.uk/

- Target: `dom:v1:4f3df39c3bcc6c1310e74fd0c344248a2aaaaee0e69b36531d5baa25daeeef65:/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/button[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r14` | `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/button[1]` | xpath-absolute | `report.json#/results/66/alfa/failures/55` |
| axe | `label-content-name-mismatch` | `.alert-banner__close` | css | `report.json#/results/66/axe/failures/0` |

#### ACT b5c3f8 — https://www.woking.gov.uk/

- Target: `dom:v1:82d3edd2b884067e419a2caab78b38d42a8785821b77aa10064a0044d23d3f0a:/html[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r4` | `/html[1]` | xpath-absolute | `report.json#/results/9/alfa/failures/0` |
| axe | `html-has-lang` | `html` | css | `report.json#/results/9/axe/failures/0` |

### Single-engine findings

One engine reported each of these on a target no other engine reported at the same time. Silence is not a pass; these are review candidates, not confirmed misses.

- Non-text content lacks a text alternative — https://www.knowsley.gov.uk/
  - Target: `dom:v1:97257dc361390d6e149dedcfcb73ab81bf7105ccd77b34db087c340c5af20976:/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[4]/div[1]/a[1]/span[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r2)
  - Mapped to the same ACT rule but silent here: axe, Equal Access, AccessLint — a candidate for review.
- ACT 09o5cg — https://www.clarecoco.ie/
  - Target: `dom:v1:9e243d0de59185ce1d1c812d2bd35bc77a9b86f03bd8816e2cf1e1ae4d2683dc:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h2[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 09o5cg — https://www.clarecoco.ie/
  - Target: `dom:v1:9e243d0de59185ce1d1c812d2bd35bc77a9b86f03bd8816e2cf1e1ae4d2683dc:/html[1]/body[1]/div[3]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h2[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT ff89c9 — https://www.milton-keynes.gov.uk/
  - Target: `dom:v1:7fde5e2d54a99011782f3f6120b281834b212bd0936189bfd7c972a03c9d63a8:/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/div[1]/ul[1]/li[1]/button[1]`
  - Only engine: axe (aria-required-parent)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:1020f368fa9742dd3823963023e0cd30e47f07c10486d7f8769c28f7895c6ccb:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[5]/a[1]/svg[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r43)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 09o5cg — https://www.staffordshire.gov.uk/
  - Target: `dom:v1:5dd777a9e1d939d31184e3a50bbeee141d752c17b4220327179fc03e4521ba7e:/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/p[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 09o5cg — https://www.northumberland.gov.uk/
  - Target: `dom:v1:343a612bd4edb9c5a46bc5a8287fcc479ecc83ef26b36ef15d6de67d0c447f8d:/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/article[1]/a[1]/div[2]/span[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- Non-text content lacks a text alternative — https://www.knowsley.gov.uk/
  - Target: `dom:v1:97257dc361390d6e149dedcfcb73ab81bf7105ccd77b34db087c340c5af20976:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[12]/a[1]/span[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r2)
  - Mapped to the same ACT rule but silent here: axe, Equal Access, AccessLint — a candidate for review.
- ACT 09o5cg — https://www.milton-keynes.gov.uk/
  - Target: `dom:v1:7fde5e2d54a99011782f3f6120b281834b212bd0936189bfd7c972a03c9d63a8:/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/p[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 09o5cg — https://www.clarecoco.ie/
  - Target: `dom:v1:9e243d0de59185ce1d1c812d2bd35bc77a9b86f03bd8816e2cf1e1ae4d2683dc:/html[1]/body[1]/div[3]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/h2[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 09o5cg — https://laois.ie/
  - Target: `dom:v1:527b670058b5ab7d2bae3a0fe418918dccadd63a45bd24440f55493f281ab719:/html[1]/body[1]/div[4]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[7]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/p[1]/a[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:1020f368fa9742dd3823963023e0cd30e47f07c10486d7f8769c28f7895c6ccb:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/svg[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r43)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 2ee8b8 — https://www.wokingham.gov.uk/
  - Target: `dom:v1:170a70456a249ac304c8d8513e7f554ee0ba54912a22ec348eee189b86cc60a6:/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/button[1]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:1020f368fa9742dd3823963023e0cd30e47f07c10486d7f8769c28f7895c6ccb:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[4]/div[1]/div[1]/div[1]/ul[1]/li[6]/a[1]/svg[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r43)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bc659a — https://www.rbkc.gov.uk/
  - Target: `dom:v1:ecdc60171fc5c044c76aa3838405b36b231070d6b7e9375c66de577ff178f226:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT 09o5cg — https://www.northumberland.gov.uk/
  - Target: `dom:v1:343a612bd4edb9c5a46bc5a8287fcc479ecc83ef26b36ef15d6de67d0c447f8d:/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/main[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/article[1]/a[1]/div[2]/span[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:1020f368fa9742dd3823963023e0cd30e47f07c10486d7f8769c28f7895c6ccb:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/svg[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r43)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 09o5cg — https://www.wirral.gov.uk/
  - Target: `dom:v1:ce15835f6294667624384ce7e9851ece7accf0321fa88e9a96a6ff7ca30519b9:/html[1]/body[1]/div[2]/div[1]/footer[1]/div[2]/div[1]/div[1]/div[3]/div[1]/div[1]/span[1]/a[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:1020f368fa9742dd3823963023e0cd30e47f07c10486d7f8769c28f7895c6ccb:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]/svg[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r43)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 09o5cg — https://www.clarecoco.ie/
  - Target: `dom:v1:9e243d0de59185ce1d1c812d2bd35bc77a9b86f03bd8816e2cf1e1ae4d2683dc:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[3]/h2[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:1020f368fa9742dd3823963023e0cd30e47f07c10486d7f8769c28f7895c6ccb:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]/svg[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r43)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:1020f368fa9742dd3823963023e0cd30e47f07c10486d7f8769c28f7895c6ccb:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/svg[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r43)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 09o5cg — https://www.wirral.gov.uk/
  - Target: `dom:v1:ce15835f6294667624384ce7e9851ece7accf0321fa88e9a96a6ff7ca30519b9:/html[1]/body[1]/div[2]/div[1]/footer[1]/div[2]/div[1]/div[1]/div[3]/div[1]/div[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 09o5cg — https://new.calderdale.gov.uk/
  - Target: `dom:v1:1020f368fa9742dd3823963023e0cd30e47f07c10486d7f8769c28f7895c6ccb:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[3]/iframe[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
  - Frame-scoped: reported inside a nested document (#chatInlay &gt; #title-link &gt; .oit-inlay-header-title-text). Other engines may not scan frames, so their silence is not a missed detection.
- ACT 09o5cg — https://www.clarecoco.ie/
  - Target: `dom:v1:9e243d0de59185ce1d1c812d2bd35bc77a9b86f03bd8816e2cf1e1ae4d2683dc:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/h2[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:1020f368fa9742dd3823963023e0cd30e47f07c10486d7f8769c28f7895c6ccb:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[4]/div[1]/div[1]/div[1]/ul[1]/li[5]/a[1]/svg[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r43)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:1020f368fa9742dd3823963023e0cd30e47f07c10486d7f8769c28f7895c6ccb:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/svg[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r43)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 2ee8b8 — https://www.knowsley.gov.uk/
  - Target: `dom:v1:97257dc361390d6e149dedcfcb73ab81bf7105ccd77b34db087c340c5af20976:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[9]/a[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r14)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:1020f368fa9742dd3823963023e0cd30e47f07c10486d7f8769c28f7895c6ccb:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]/svg[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r43)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 2ee8b8 — https://www.knowsley.gov.uk/
  - Target: `dom:v1:97257dc361390d6e149dedcfcb73ab81bf7105ccd77b34db087c340c5af20976:/html[1]/body[1]/div[2]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[4]/div[1]/a[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r14)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT 2ee8b8 — https://www.kingston.gov.uk/
  - Target: `dom:v1:ca14569294bb5a144f18f24fb7c812e6ec259925c041c13f643cab0ca6c63458:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/form[1]/div[1]/button[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r14)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:1020f368fa9742dd3823963023e0cd30e47f07c10486d7f8769c28f7895c6ccb:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[6]/a[1]/svg[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r43)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT cae760 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:1020f368fa9742dd3823963023e0cd30e47f07c10486d7f8769c28f7895c6ccb:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[3]/iframe[1]`
  - Only engine: axe (frame-title)
  - Mapped to the same ACT rule but silent here: ALFA — a candidate for review.
  - No comparable rule: Equal Access, AccessLint.
  - Frame-scoped: reported inside a nested document (#chatInlay &gt; iframe). Other engines may not scan frames, so their silence is not a missed detection.
- ACT 09o5cg — https://www.havant.gov.uk/
  - Target: `dom:v1:233f3561ffb2f78715392838a6ac54495012285e0c7f1bc739bf1b9c1d161e9c:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/a[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT bisz58 — https://www.tipperarycoco.ie/
  - Target: `dom:v1:65767473656f589d254feb676be556414e5fb4ba1b969436fb8f30dc3959f2dc:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 2ee8b8 — https://www.rbwm.gov.uk/
  - Target: `dom:v1:769cf6888df8e3ea66171a9a0f661c5c0d25896c40e8445a149df9433cb14b60:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/span[1]/a[1]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT 2ee8b8 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:1020f368fa9742dd3823963023e0cd30e47f07c10486d7f8769c28f7895c6ccb:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[3]/iframe[1]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
  - Frame-scoped: reported inside a nested document (#chatInlay &gt; #title-link). Other engines may not scan frames, so their silence is not a missed detection.
- ACT bisz58 — https://www.newport.gov.uk/
  - Target: `dom:v1:967e7a0015041abbfe8b9aadf06612e4ae65b5620fcfebb82b543120ecf9c07e:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:1020f368fa9742dd3823963023e0cd30e47f07c10486d7f8769c28f7895c6ccb:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[1]/ul[1]/li[6]/a[1]/svg[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r43)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bc659a — https://www.rbkc.gov.uk/
  - Target: `dom:v1:ecdc60171fc5c044c76aa3838405b36b231070d6b7e9375c66de577ff178f226:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT 2779a5 — https://www.brighton-hove.gov.uk/
  - Target: `dom:v1:e41cf9548fb9c69d89065fabde58890c2d80b7e9f2fc6271c65e884b7f8594d9:/html[1]`
  - Only engine: axe (document-title)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:1020f368fa9742dd3823963023e0cd30e47f07c10486d7f8769c28f7895c6ccb:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[4]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/svg[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r43)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bc4a75 — https://www.staffordshire.gov.uk/
  - Target: `dom:v1:5dd777a9e1d939d31184e3a50bbeee141d752c17b4220327179fc03e4521ba7e:/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r68)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access, AccessLint.
- ACT 09o5cg — https://www.havant.gov.uk/
  - Target: `dom:v1:233f3561ffb2f78715392838a6ac54495012285e0c7f1bc739bf1b9c1d161e9c:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/section[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/article[1]/div[1]/div[1]/div[10]/div[1]/button[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:1020f368fa9742dd3823963023e0cd30e47f07c10486d7f8769c28f7895c6ccb:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]/svg[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r43)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 2ee8b8 — https://www.lbhf.gov.uk/
  - Target: `dom:v1:b687e8eb2ae16fe002c59382ccb2ccb5cae64441893042e4a2ee8f4c9b0bbc1e:/html[1]/body[1]/div[2]/div[1]/div[1]/header[1]/div[1]/div[3]/div[2]/button[2]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:1020f368fa9742dd3823963023e0cd30e47f07c10486d7f8769c28f7895c6ccb:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/ul[1]/li[6]/a[1]/svg[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r43)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:1020f368fa9742dd3823963023e0cd30e47f07c10486d7f8769c28f7895c6ccb:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[4]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/svg[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r43)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 09o5cg — https://laois.ie/
  - Target: `dom:v1:527b670058b5ab7d2bae3a0fe418918dccadd63a45bd24440f55493f281ab719:/html[1]/body[1]/div[4]/main[1]/div[1]/div[1]/div[1]/article[1]/div[2]/div[5]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 46ca7f — https://www.westmorlandandfurness.gov.uk/
  - Target: `dom:v1:fb4036edd8115e3c1198f5d179ae8e01d3c930862bf9e21ec3c015e9dd012c50:/html[1]/body[1]/div[4]/div[1]/div[1]/iframe[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r86)
  - Mapped to the same ACT rule but silent here: axe, Equal Access, AccessLint — a candidate for review.
- ACT 09o5cg — https://www.sstaffs.gov.uk/
  - Target: `dom:v1:b638d68929ad6fbc0cb758f01a6c6ccdae781da4f7a538d7d1743a89aeaf4745:/html[1]/body[1]/div[7]/div[2]/div[1]/div[2]/div[1]/form[1]/input[2]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:1020f368fa9742dd3823963023e0cd30e47f07c10486d7f8769c28f7895c6ccb:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[1]/ul[1]/li[5]/a[1]/svg[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r43)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:1020f368fa9742dd3823963023e0cd30e47f07c10486d7f8769c28f7895c6ccb:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]/svg[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r43)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:1020f368fa9742dd3823963023e0cd30e47f07c10486d7f8769c28f7895c6ccb:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/svg[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r43)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- Non-text content lacks a text alternative — https://www.knowsley.gov.uk/
  - Target: `dom:v1:97257dc361390d6e149dedcfcb73ab81bf7105ccd77b34db087c340c5af20976:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[9]/a[1]/span[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r2)
  - Mapped to the same ACT rule but silent here: axe, Equal Access, AccessLint — a candidate for review.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:1020f368fa9742dd3823963023e0cd30e47f07c10486d7f8769c28f7895c6ccb:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]/svg[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r43)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.dumfriesandgalloway.gov.uk/
  - Target: `dom:v1:420576eb169d8a134678b2b7e49c25831b73ca9d1246499b742b402ca771f2b2:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:1020f368fa9742dd3823963023e0cd30e47f07c10486d7f8769c28f7895c6ccb:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/ul[1]/li[5]/a[1]/svg[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r43)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 09o5cg — https://www.brighton-hove.gov.uk/
  - Target: `dom:v1:e41cf9548fb9c69d89065fabde58890c2d80b7e9f2fc6271c65e884b7f8594d9:/html[1]/body[1]/iframe[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
  - Frame-scoped: reported inside a nested document (#main-iframe &gt; .date). Other engines may not scan frames, so their silence is not a missed detection.
- ACT 2ee8b8 — https://www.knowsley.gov.uk/
  - Target: `dom:v1:97257dc361390d6e149dedcfcb73ab81bf7105ccd77b34db087c340c5af20976:/html[1]/body[1]/div[2]/footer[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[12]/a[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r14)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:1020f368fa9742dd3823963023e0cd30e47f07c10486d7f8769c28f7895c6ccb:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[4]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]/svg[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r43)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 09o5cg — https://www.clarecoco.ie/
  - Target: `dom:v1:9e243d0de59185ce1d1c812d2bd35bc77a9b86f03bd8816e2cf1e1ae4d2683dc:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[2]/h2[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 09o5cg — https://www.wirral.gov.uk/
  - Target: `dom:v1:ce15835f6294667624384ce7e9851ece7accf0321fa88e9a96a6ff7ca30519b9:/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/label[1]/span[3]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:1020f368fa9742dd3823963023e0cd30e47f07c10486d7f8769c28f7895c6ccb:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[4]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]/svg[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r43)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 7d6734 — https://new.calderdale.gov.uk/
  - Target: `dom:v1:1020f368fa9742dd3823963023e0cd30e47f07c10486d7f8769c28f7895c6ccb:/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/article[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/svg[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r43)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT ff89c9 — https://www.milton-keynes.gov.uk/
  - Target: `dom:v1:7fde5e2d54a99011782f3f6120b281834b212bd0936189bfd7c972a03c9d63a8:/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[2]/li[1]/button[1]/div[1]/p[1]`
  - Only engine: axe (aria-required-parent)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT 09o5cg — https://www.clarecoco.ie/
  - Target: `dom:v1:9e243d0de59185ce1d1c812d2bd35bc77a9b86f03bd8816e2cf1e1ae4d2683dc:/html[1]/body[1]/div[3]/footer[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/h2[1]`
  - Only engine: axe (color-contrast)
  - Mapped to the same ACT rule but silent here: AccessLint — a candidate for review.
  - No comparable rule: ALFA, Equal Access.

### Native rules without an ACT mapping

These rules cannot be compared across engines yet. An engine that stays silent on an unmapped rule is not evidence that it passed.

| Engine | Native rule | Observations |
|---|---|---:|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r111` | 1215 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r66` | 779 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r57` | 365 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r73` | 238 |
| axe | `region` | 148 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r74` | 99 |
| axe | `target-size` | 51 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r78` | 47 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r69` | 44 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r87` | 36 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r61` | 34 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r80` | 21 |
| axe | `landmark-one-main` | 14 |
| axe | `aria-allowed-role` | 9 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r79` | 6 |
| … | 19 more engine/rule pairs | |

### Target disagreements

- act:c487ae on https://www.knowsley.gov.uk/: 5 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:2ee8b8 on https://www.croydon.gov.uk/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- text-alternative on https://www.knowsley.gov.uk/: 3 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:09o5cg on https://www.clarecoco.ie/: 7 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:ff89c9 on https://www.milton-keynes.gov.uk/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:7d6734 on https://new.calderdale.gov.uk/: 24 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:c487ae on https://www.rutland.gov.uk/: 5 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:09o5cg on https://www.northumberland.gov.uk/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:09o5cg on https://laois.ie/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:09o5cg on https://www.wirral.gov.uk/: 3 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:2ee8b8 on https://www.knowsley.gov.uk/: 4 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:09o5cg on https://www.havant.gov.uk/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.

### Related but distinct

No target had two different failure mechanisms reported.

## 🧪 ACT rule coverage

Grouped by W3C ACT rule, so engines can be compared on the same test. An engine that reports nothing is silent, not passing; single-engine findings are candidates for either a false positive or a missed detection and need review. Findings include observations whose target could not be resolved; the target count includes only resolved targets.

### [7d6734](https://www.w3.org/WAI/standards-guidelines/act/rules/7d6734/)

- W3C ACT rule: [7d6734](https://www.w3.org/WAI/standards-guidelines/act/rules/7d6734/)
- Engines mapped: axe, alfa, accesslint
- Engines reporting: axe, alfa
- Findings: 48 across 24 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `svg-img-alt` (verified) | 24 |
| alfa | `sia-r43` (verified) | 24 |
| accesslint | `text-alternatives/svg-img-alt` (verified) | 0 |

### [09o5cg — Text has enhanced contrast](https://www.w3.org/WAI/standards-guidelines/act/rules/09o5cg/)

- W3C ACT rule: [09o5cg](https://www.w3.org/WAI/standards-guidelines/act/rules/09o5cg/) (proposed)
- WCAG: 1.4.6
- Engines mapped: axe, accesslint
- Engines reporting: axe
- Findings: 38 across 21 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `color-contrast` (verified), `color-contrast-enhanced` (verified) | 38 |
| accesslint | `distinguishable/color-contrast-enhanced` (verified) | 0 |

### [afw4f7 — Text has minimum contrast](https://www.w3.org/WAI/standards-guidelines/act/rules/afw4f7/)

- W3C ACT rule: [afw4f7](https://www.w3.org/WAI/standards-guidelines/act/rules/afw4f7/) (proposed)
- WCAG: 1.4.3
- Engines mapped: axe, equalAccess, accesslint
- Engines reporting: axe
- Findings: 38 across 21 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `color-contrast` (verified) | 38 |
| equalAccess | `text_contrast_sufficient` (verified) | 0 |
| accesslint | `distinguishable/color-contrast` (verified) | 0 |

### [2ee8b8](https://www.w3.org/WAI/standards-guidelines/act/rules/2ee8b8/)

- W3C ACT rule: [2ee8b8](https://www.w3.org/WAI/standards-guidelines/act/rules/2ee8b8/)
- Engines mapped: axe, alfa, equalAccess
- Engines reporting: axe, alfa
- Findings: 37 across 15 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `label-content-name-mismatch` (verified) | 23 |
| alfa | `sia-r14` (verified) | 14 |
| equalAccess | `label_name_visible` (verified) | 0 |

### [c487ae — Link has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/c487ae/)

- W3C ACT rule: [c487ae](https://www.w3.org/WAI/standards-guidelines/act/rules/c487ae/) (proposed)
- WCAG: 1.1.1, 2.4.4, 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, alfa
- Findings: 23 across 10 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `area-alt` (verified), `link-name` (verified) | 12 |
| alfa | `sia-r11` (verified) | 11 |
| equalAccess | `a_text_purpose` (verified) | 0 |
| accesslint | `navigable/link-name` (verified) | 0 |
| sa11y | `LINK_EMPTY` (verified), `LINK_EMPTY_LABELLEDBY` (verified), `LINK_EMPTY_NO_LABEL` (verified), `LINK_IMAGE_NO_ALT_TEXT` (verified), `LINK_UNPRONOUNCEABLE` (verified) | 0 |

### [b5c3f8](https://www.w3.org/WAI/standards-guidelines/act/rules/b5c3f8/)

- W3C ACT rule: [b5c3f8](https://www.w3.org/WAI/standards-guidelines/act/rules/b5c3f8/)
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, alfa
- Findings: 22 across 8 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `html-has-lang` (verified) | 11 |
| alfa | `sia-r4` (verified) | 11 |
| equalAccess | `html_lang_exists` (verified) | 0 |
| accesslint | `readable/html-has-lang` (verified) | 0 |
| sa11y | `META_LANG` (verified) | 0 |

### [5c01ea](https://www.w3.org/WAI/standards-guidelines/act/rules/5c01ea/)

- W3C ACT rule: [5c01ea](https://www.w3.org/WAI/standards-guidelines/act/rules/5c01ea/)
- Engines mapped: axe, alfa, equalAccess
- Engines reporting: alfa
- Findings: 12 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-allowed-attr` (verified), `aria-prohibited-attr` (verified) | 0 |
| alfa | `sia-r18` (verified) | 12 |
| equalAccess | `aria_attribute_valid` (verified) | 0 |

### [kb1m8s](https://www.w3.org/WAI/standards-guidelines/act/rules/kb1m8s/)

- W3C ACT rule: [kb1m8s](https://www.w3.org/WAI/standards-guidelines/act/rules/kb1m8s/)
- Engines mapped: alfa
- Engines reporting: alfa
- Findings: 12 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| alfa | `sia-r18` (verified) | 12 |

### [bc659a](https://www.w3.org/WAI/standards-guidelines/act/rules/bc659a/)

- W3C ACT rule: [bc659a](https://www.w3.org/WAI/standards-guidelines/act/rules/bc659a/)
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, alfa
- Findings: 11 across 4 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `meta-refresh` (verified) | 8 |
| alfa | `sia-r9` (verified) | 3 |
| equalAccess | `meta_refresh_delay` (verified) | 0 |
| accesslint | `enough-time/meta-refresh` (verified) | 0 |
| sa11y | `META_REFRESH` (verified) | 0 |

### [bisz58](https://www.w3.org/WAI/standards-guidelines/act/rules/bisz58/)

- W3C ACT rule: [bisz58](https://www.w3.org/WAI/standards-guidelines/act/rules/bisz58/)
- Engines mapped: axe, alfa, accesslint, sa11y
- Engines reporting: axe, alfa
- Findings: 11 across 4 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `meta-refresh` (verified), `meta-refresh-no-exceptions` (verified) | 8 |
| alfa | `sia-r96` (verified) | 3 |
| accesslint | `enough-time/meta-refresh-no-exception` (verified) | 0 |
| sa11y | `META_REFRESH` (verified) | 0 |

### [23a2a8 — Image has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/23a2a8/)

- W3C ACT rule: [23a2a8](https://www.w3.org/WAI/standards-guidelines/act/rules/23a2a8/) (proposed)
- WCAG: 1.1.1
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, alfa
- Findings: 10 across 4 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `image-alt` (verified), `role-img-alt` (verified) | 5 |
| alfa | `sia-r2` (verified) | 5 |
| equalAccess | `img_alt_valid` (verified) | 0 |
| accesslint | `text-alternatives/img-alt` (verified) | 0 |
| sa11y | `ALT_UNPRONOUNCEABLE` (verified), `LINK_ALT_UNPRONOUNCEABLE` (verified), `MISSING_ALT` (verified), `MISSING_ALT_LINK` (verified), `MISSING_ALT_LINK_HAS_TEXT` (verified) | 0 |

### [97a4e1 — Button has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/97a4e1/)

- W3C ACT rule: [97a4e1](https://www.w3.org/WAI/standards-guidelines/act/rules/97a4e1/)
- WCAG: 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe
- Findings: 8 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-command-name` (verified), `button-name` (verified) | 8 |
| alfa | `sia-r12` (verified) | 0 |
| equalAccess | `input_label_exists` (verified) | 0 |
| accesslint | `labels-and-names/button-name` (verified) | 0 |
| sa11y | `BTN_EMPTY` (verified), `BTN_EMPTY_LABELLEDBY` (verified) | 0 |

### [bc4a75](https://www.w3.org/WAI/standards-guidelines/act/rules/bc4a75/)

- W3C ACT rule: [bc4a75](https://www.w3.org/WAI/standards-guidelines/act/rules/bc4a75/)
- Engines mapped: axe, alfa
- Engines reporting: axe, alfa
- Findings: 8 across 1 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-required-children` (verified) | 1 |
| alfa | `sia-r68` (verified) | 7 |

### [m6b1q3 — Menuitem has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/m6b1q3/)

- W3C ACT rule: [m6b1q3](https://www.w3.org/WAI/standards-guidelines/act/rules/m6b1q3/)
- WCAG: 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: axe
- Findings: 7 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `button-name` (verified) | 7 |
| alfa | `sia-r94` (verified) | 0 |
| equalAccess | `aria_widget_labelled` (verified) | 0 |
| accesslint | `labels-and-names/aria-command-name` (verified) | 0 |

### [2779a5 — HTML page has non-empty title](https://www.w3.org/WAI/standards-guidelines/act/rules/2779a5/)

- W3C ACT rule: [2779a5](https://www.w3.org/WAI/standards-guidelines/act/rules/2779a5/)
- WCAG: 2.4.2
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, alfa
- Findings: 5 across 1 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `document-title` (verified) | 1 |
| alfa | `sia-r1` (verified) | 4 |
| equalAccess | `page_title_exists` (verified) | 0 |
| accesslint | `navigable/document-title` (verified) | 0 |
| sa11y | `META_TITLE` (verified) | 0 |

### [ff89c9](https://www.w3.org/WAI/standards-guidelines/act/rules/ff89c9/)

- W3C ACT rule: [ff89c9](https://www.w3.org/WAI/standards-guidelines/act/rules/ff89c9/)
- Engines mapped: axe, alfa, equalAccess
- Engines reporting: axe, alfa
- Findings: 5 across 3 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-required-children` (verified), `aria-required-parent` (verified) | 4 |
| alfa | `sia-r42` (verified) | 1 |
| equalAccess | `aria_parent_required` (verified) | 0 |

### [cae760](https://www.w3.org/WAI/standards-guidelines/act/rules/cae760/)

- W3C ACT rule: [cae760](https://www.w3.org/WAI/standards-guidelines/act/rules/cae760/)
- Engines mapped: axe, alfa, sa11y
- Engines reporting: axe, alfa
- Findings: 3 across 2 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `frame-title` (verified) | 2 |
| alfa | `sia-r13` (verified) | 1 |
| sa11y | `EMBED_MISSING_TITLE` (verified) | 0 |

### [ffd0e9](https://www.w3.org/WAI/standards-guidelines/act/rules/ffd0e9/)

- W3C ACT rule: [ffd0e9](https://www.w3.org/WAI/standards-guidelines/act/rules/ffd0e9/)
- Engines mapped: axe, alfa, sa11y
- Engines reporting: axe, alfa
- Findings: 2 across 1 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `empty-heading` (verified) | 1 |
| alfa | `sia-r64` (verified) | 1 |
| sa11y | `HEADING_EMPTY` (verified), `HEADING_EMPTY_WITH_IMAGE` (verified) | 0 |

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

### [46ca7f — Element marked as decorative is not exposed](https://www.w3.org/WAI/standards-guidelines/act/rules/46ca7f/)

- W3C ACT rule: [46ca7f](https://www.w3.org/WAI/standards-guidelines/act/rules/46ca7f/) (proposed)
- WCAG: 1.1.1
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: alfa
- Findings: 1 across 1 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `presentation-role-conflict` (verified) | 0 |
| alfa | `sia-r86` (verified) | 1 |
| equalAccess | `aria_attribute_valid` (verified) | 0 |
| accesslint | `aria/presentation-role-conflict` (verified) | 0 |

## 🕓 Changes since the previous comparable run

- Comparability: comparable-with-unknown-conditions
- Condition uncertainty: one execution has no recorded scan context
- Condition uncertainty: engine versions are not recorded in both executions

- Previous correlated issues: 35
- Current correlated issues: 35
- Persisting: 34
- Changed evidence (same page element, document changed): 1
- Newly observed: 0
- Not observed in this run: 0 (this is not the same as fixed)

### Same element, changed evidence

- act:2ee8b8 — https://www.gedling.gov.uk/: source-page-change
