# Scan Report: CivicActions.com -

- Issue: https://github.com/mgifford/open-scans/issues/189
- Submitted by: scheduled-scan
- Scanned at: 2026-12-27T07:04:08.039Z
- Engines requested: axe, ALFA
- Engines executed: axe, ALFA
- Observed engine versions: axe 4.14.1, ALFA 0.84.5
## What these findings are

Automated findings are potential accessibility issues, not a complete assessment of WCAG conformance.
More reported findings do not necessarily indicate better testing. Some findings require human review,
and some may be advisories or incorrect results.

- Engine observations: 180
- Unique reported occurrences: 180
- Unique remediation opportunities: 3
- Reported potential failures: 180
- Advisories: 0
- Findings needing review: 0
- Unresolved observations: 0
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

- Scan duration: 26.6 minutes
- Total URLs submitted: 45
- Accepted public URLs: 45
- Rejected URLs: 0
- 🎨 **Accessibility personalization (CSS media queries):**
  - 🌙 **Dark mode:** 45 of 45 URLs (100%) support `prefers-color-scheme: dark`
  - ⚡ **Reduced motion:** 45 of 45 URLs (100%) support `prefers-reduced-motion: reduce`
  - 🔍 High contrast: None of the scanned URLs support `prefers-contrast: more`
  - 🖥️ Forced colors: None of the scanned URLs support `forced-colors: active`
  - 🪟 Reduced transparency: None of the scanned URLs support `prefers-reduced-transparency: reduce`
- ALFA outcomes: 2925 passed, 90 failed, 45 cantTell, 2610 inapplicable
- axe outcomes: 6390 passed, 90 failed, 0 cantTell, 5400 inapplicable
- Equal Access outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- AccessLint outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- Sa11y outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 warnings, 0 cantTell, 0 inapplicable
- Reflow risk outcomes (WCAG 1.4.10, indicator only — not a conformance verdict): 0 failed, 0 potential, 45 passed, 0 cantTell, 0 not executed
- Semantica11y outcomes (semantic HTML/ARIA suggestions, kept separate from WCAG violation counts): 0 errors, 90 warnings, 45 suggestions, 0 not executed
- Repeated observations within one engine: 0 (never merged across engines)
- Raw engine observations retained: 180
- Observations with unresolved or ambiguous targets: 0
- Correlated issues (2+ engines, same resolved target): 45 (0 ACT-verified, 0 inferred)
- Single-engine findings: 45; target disagreements: 0
- Related but distinct: 0; not comparable: 0

## 🔄 Changes Since Last Scan

- 🆕 **45 new unique issue(s)** detected for the first time in this scan
- ✅ **45 previously-tracked issue(s)** not detected in this scan (not necessarily resolved — see below)

### 🆕 New Issues

- **A11Y-845094f5** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/
- **A11Y-e521fd0b** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/accessibility-statement/
- **A11Y-95e468a9** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/press/2022-04-21-civicactions-announces-Ryerson-partnership-digital-accessibility/
- **A11Y-61c480b2** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/services/
- **A11Y-b56d82b0** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/services2/
- **A11Y-4b2491e2** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/case-studies/cms-web-experience-services/
- **A11Y-54f7f46d** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/contact/
- **A11Y-b5cdd28e** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/press/2024-01-16-CivicActions-Announces-Impact-Report/
- **A11Y-09197eaa** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/services/ditap/
- **A11Y-6045482a** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/services/ditap/register/
- **A11Y-2d363f37** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/case-studies/globalnet-platform-support/
- **A11Y-3a80ee82** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/careers/
- **A11Y-ef3da081** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/case-studies/
- **A11Y-8e96fe23** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/contracting/
- **A11Y-00e6ec32** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/feedback/
- **A11Y-5082366a** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/licensing/
- **A11Y-63b4ef61** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/press/
- **A11Y-46468c78** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/privacy/
- **A11Y-653b03f2** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/styles/
- **A11Y-458dfe5f** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/sustainability/
- **A11Y-b1d97f67** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/team/
- **A11Y-a0d2ac48** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/case-studies/cms-design-challenge-mvp/
- **A11Y-01a55dba** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/case-studies/cybergeek/
- **A11Y-c884b862** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/case-studies/dept-of-education-system-lifecycle-development-management/
- **A11Y-f4e27c38** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/case-studies/Drupal-10/
- **A11Y-5aacbd40** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/case-studies/fcc-website-modernization/
- **A11Y-57e94b9a** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/case-studies/georgia-workforce-open-data/
- **A11Y-13f530bc** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/case-studies/nsf-website-redesign/
- **A11Y-632f8306** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/press/2/
- **A11Y-dea8f458** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/press/2020-03-02-civicactions-wins-cms-contract/
- **A11Y-9d17b471** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/press/2020-08-14-civicactions-certified-to-deliver-ditap/
- **A11Y-f8652550** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/press/2020-11-09-civicactions-acquires-openconcept/
- **A11Y-e630857f** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/press/2021-05-03-civicactions-wins-nsf-recompete/
- **A11Y-3e6670e0** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/press/2021-05-11-civicactions-wins-department-of-ed-recompete/
- **A11Y-e420e1ae** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/press/2021-07-08-gsa-engages-civicactions-to-modernize-vpat/
- **A11Y-1b03869a** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/case-studies/nyc-metro-transit-digital-clocks/
- **A11Y-fbfce972** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/press/2022-01-05-civicactions-named-govtech-100-top-government-technology-companies-list/
- **A11Y-6f679df4** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/press/2021-07-19-civicactions-announces-va-ditap-graduation/
- **A11Y-ea4776d0** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/press/2024-07-09-CivicActions-Appoints-Mike-Gifford/
- **A11Y-fd0bf695** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/case-studies/va-alt-text/
- **A11Y-73cefb9e** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/case-studies/va-cms-modernization/
- **A11Y-5a38f479** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/press/2021-09-08-civicactions-announces-ditap-grads-across-federal-agencies/
- **A11Y-f2336798** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/press/3/
- **A11Y-8408a408** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/case-studies/open-acr/
- **A11Y-17c8de36** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/press/2024-01-05-CivicActions-Partners-with-aamdsif/

### ✅ Not Observed in This Scan

_Absence from this scan is not proof of resolution — the page may not have loaded, the rule may not have run, or the element may have moved. Retest and verify before closing the tracked issue._

- **A11Y-09d3d746** `aria-landmarks` (semantica11y) — https://civicactions.com/ — last seen 2026-12-20
- **A11Y-9386c46d** `aria-landmarks` (semantica11y) — https://civicactions.com/accessibility-statement/ — last seen 2026-12-20
- **A11Y-78ebe63b** `aria-landmarks` (semantica11y) — https://civicactions.com/press/2022-04-21-civicactions-announces-Ryerson-partnership-digital-accessibility/ — last seen 2026-12-20
- **A11Y-f7f1458a** `aria-landmarks` (semantica11y) — https://civicactions.com/services/ — last seen 2026-12-20
- **A11Y-eb57bf88** `aria-landmarks` (semantica11y) — https://civicactions.com/services2/ — last seen 2026-12-20
- **A11Y-9b0fdbf6** `aria-landmarks` (semantica11y) — https://civicactions.com/case-studies/cms-web-experience-services/ — last seen 2026-12-20
- **A11Y-a1884d8b** `aria-landmarks` (semantica11y) — https://civicactions.com/contact/ — last seen 2026-12-20
- **A11Y-f474dac3** `aria-landmarks` (semantica11y) — https://civicactions.com/press/2024-01-16-CivicActions-Announces-Impact-Report/ — last seen 2026-12-20
- **A11Y-2bc6dd79** `aria-landmarks` (semantica11y) — https://civicactions.com/services/ditap/ — last seen 2026-12-20
- **A11Y-8a24c185** `aria-landmarks` (semantica11y) — https://civicactions.com/services/ditap/register/ — last seen 2026-12-20
- **A11Y-c3f754b9** `aria-landmarks` (semantica11y) — https://civicactions.com/case-studies/globalnet-platform-support/ — last seen 2026-12-20
- **A11Y-a48502a0** `aria-landmarks` (semantica11y) — https://civicactions.com/careers/ — last seen 2026-12-20
- **A11Y-6870f375** `aria-landmarks` (semantica11y) — https://civicactions.com/case-studies/ — last seen 2026-12-20
- **A11Y-14f7263d** `aria-landmarks` (semantica11y) — https://civicactions.com/contracting/ — last seen 2026-12-20
- **A11Y-c358cb17** `aria-landmarks` (semantica11y) — https://civicactions.com/feedback/ — last seen 2026-12-20
- **A11Y-cbfacae5** `aria-landmarks` (semantica11y) — https://civicactions.com/licensing/ — last seen 2026-12-20
- **A11Y-121efcfb** `aria-landmarks` (semantica11y) — https://civicactions.com/press/ — last seen 2026-12-20
- **A11Y-95713d81** `aria-landmarks` (semantica11y) — https://civicactions.com/privacy/ — last seen 2026-12-20
- **A11Y-ba933153** `aria-landmarks` (semantica11y) — https://civicactions.com/styles/ — last seen 2026-12-20
- **A11Y-00553407** `aria-landmarks` (semantica11y) — https://civicactions.com/sustainability/ — last seen 2026-12-20
- **A11Y-6b9f4264** `aria-landmarks` (semantica11y) — https://civicactions.com/team/ — last seen 2026-12-20
- **A11Y-1dd10a31** `aria-landmarks` (semantica11y) — https://civicactions.com/case-studies/cms-design-challenge-mvp/ — last seen 2026-12-20
- **A11Y-e1ebd219** `aria-landmarks` (semantica11y) — https://civicactions.com/case-studies/cybergeek/ — last seen 2026-12-20
- **A11Y-ee33d2d3** `aria-landmarks` (semantica11y) — https://civicactions.com/case-studies/dept-of-education-system-lifecycle-development-management/ — last seen 2026-12-20
- **A11Y-640e7c81** `aria-landmarks` (semantica11y) — https://civicactions.com/case-studies/Drupal-10/ — last seen 2026-12-20
- **A11Y-b64593ed** `aria-landmarks` (semantica11y) — https://civicactions.com/case-studies/fcc-website-modernization/ — last seen 2026-12-20
- **A11Y-917db940** `aria-landmarks` (semantica11y) — https://civicactions.com/case-studies/georgia-workforce-open-data/ — last seen 2026-12-20
- **A11Y-a81da7d1** `aria-landmarks` (semantica11y) — https://civicactions.com/case-studies/nsf-website-redesign/ — last seen 2026-12-20
- **A11Y-0f3ace76** `aria-landmarks` (semantica11y) — https://civicactions.com/press/2/ — last seen 2026-12-20
- **A11Y-02ce49c9** `aria-landmarks` (semantica11y) — https://civicactions.com/press/2020-03-02-civicactions-wins-cms-contract/ — last seen 2026-12-20
- **A11Y-f60063c8** `aria-landmarks` (semantica11y) — https://civicactions.com/press/2020-08-14-civicactions-certified-to-deliver-ditap/ — last seen 2026-12-20
- **A11Y-3d0e9854** `aria-landmarks` (semantica11y) — https://civicactions.com/press/2020-11-09-civicactions-acquires-openconcept/ — last seen 2026-12-20
- **A11Y-fa4171a7** `aria-landmarks` (semantica11y) — https://civicactions.com/press/2021-05-03-civicactions-wins-nsf-recompete/ — last seen 2026-12-20
- **A11Y-c2e9be3d** `aria-landmarks` (semantica11y) — https://civicactions.com/press/2021-05-11-civicactions-wins-department-of-ed-recompete/ — last seen 2026-12-20
- **A11Y-5f521544** `aria-landmarks` (semantica11y) — https://civicactions.com/press/2021-07-08-gsa-engages-civicactions-to-modernize-vpat/ — last seen 2026-12-20
- **A11Y-ca46e0fc** `aria-landmarks` (semantica11y) — https://civicactions.com/case-studies/nyc-metro-transit-digital-clocks/ — last seen 2026-12-20
- **A11Y-5524f602** `aria-landmarks` (semantica11y) — https://civicactions.com/press/2022-01-05-civicactions-named-govtech-100-top-government-technology-companies-list/ — last seen 2026-12-20
- **A11Y-bb729e1e** `aria-landmarks` (semantica11y) — https://civicactions.com/press/2021-07-19-civicactions-announces-va-ditap-graduation/ — last seen 2026-12-20
- **A11Y-3035846c** `aria-landmarks` (semantica11y) — https://civicactions.com/press/2024-07-09-CivicActions-Appoints-Mike-Gifford/ — last seen 2026-12-20
- **A11Y-4a2f5079** `aria-landmarks` (semantica11y) — https://civicactions.com/case-studies/va-alt-text/ — last seen 2026-12-20
- **A11Y-8ca3d297** `aria-landmarks` (semantica11y) — https://civicactions.com/case-studies/va-cms-modernization/ — last seen 2026-12-20
- **A11Y-5c73f5a2** `aria-landmarks` (semantica11y) — https://civicactions.com/press/2021-09-08-civicactions-announces-ditap-grads-across-federal-agencies/ — last seen 2026-12-20
- **A11Y-d63251f6** `aria-landmarks` (semantica11y) — https://civicactions.com/press/3/ — last seen 2026-12-20
- **A11Y-b2cb2d15** `aria-landmarks` (semantica11y) — https://civicactions.com/case-studies/open-acr/ — last seen 2026-12-20
- **A11Y-faabf59f** `aria-landmarks` (semantica11y) — https://civicactions.com/press/2024-01-05-CivicActions-Partners-with-aamdsif/ — last seen 2026-12-20

## 📝 Duplicate Page Titles

Pages should have a descriptive, unique `<title>` so users can tell them apart in browser tabs, history, and bookmarks ([WCAG 2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html)).

- **"Just a moment..."** — 45 pages:
  - https://civicactions.com/
  - https://civicactions.com/accessibility-statement/
  - https://civicactions.com/press/2022-04-21-civicactions-announces-Ryerson-partnership-digital-accessibility/
  - https://civicactions.com/services/
  - https://civicactions.com/services2/
  - https://civicactions.com/case-studies/cms-web-experience-services/
  - https://civicactions.com/contact/
  - https://civicactions.com/press/2024-01-16-CivicActions-Announces-Impact-Report/
  - https://civicactions.com/services/ditap/
  - https://civicactions.com/services/ditap/register/
  - https://civicactions.com/case-studies/globalnet-platform-support/
  - https://civicactions.com/careers/
  - https://civicactions.com/case-studies/
  - https://civicactions.com/contracting/
  - https://civicactions.com/feedback/
  - https://civicactions.com/licensing/
  - https://civicactions.com/press/
  - https://civicactions.com/privacy/
  - https://civicactions.com/styles/
  - https://civicactions.com/sustainability/
  - https://civicactions.com/team/
  - https://civicactions.com/case-studies/cms-design-challenge-mvp/
  - https://civicactions.com/case-studies/cybergeek/
  - https://civicactions.com/case-studies/dept-of-education-system-lifecycle-development-management/
  - https://civicactions.com/case-studies/Drupal-10/
  - https://civicactions.com/case-studies/fcc-website-modernization/
  - https://civicactions.com/case-studies/georgia-workforce-open-data/
  - https://civicactions.com/case-studies/nsf-website-redesign/
  - https://civicactions.com/press/2/
  - https://civicactions.com/press/2020-03-02-civicactions-wins-cms-contract/
  - https://civicactions.com/press/2020-08-14-civicactions-certified-to-deliver-ditap/
  - https://civicactions.com/press/2020-11-09-civicactions-acquires-openconcept/
  - https://civicactions.com/press/2021-05-03-civicactions-wins-nsf-recompete/
  - https://civicactions.com/press/2021-05-11-civicactions-wins-department-of-ed-recompete/
  - https://civicactions.com/press/2021-07-08-gsa-engages-civicactions-to-modernize-vpat/
  - https://civicactions.com/case-studies/nyc-metro-transit-digital-clocks/
  - https://civicactions.com/press/2022-01-05-civicactions-named-govtech-100-top-government-technology-companies-list/
  - https://civicactions.com/press/2021-07-19-civicactions-announces-va-ditap-graduation/
  - https://civicactions.com/press/2024-07-09-CivicActions-Appoints-Mike-Gifford/
  - https://civicactions.com/case-studies/va-alt-text/
  - https://civicactions.com/case-studies/va-cms-modernization/
  - https://civicactions.com/press/2021-09-08-civicactions-announces-ditap-grads-across-federal-agencies/
  - https://civicactions.com/press/3/
  - https://civicactions.com/case-studies/open-acr/
  - https://civicactions.com/press/2024-01-05-CivicActions-Partners-with-aamdsif/

## 🎯 Pages with Most Errors

Focus your efforts on these pages to make the biggest impact. Scanner columns show raw failures; the Total column remains unique across the active scanners.

| Page | axe Errors | ALFA Errors | Total Unique | Page Title |
|---|---:|---:|---:|---|
| [View Page](https://civicactions.com/) | 2 | 2 | **4** | Just a moment... |
| [View Page](https://civicactions.com/accessibility-statement/) | 2 | 2 | **4** | Just a moment... |
| [View Page](https://civicactions.com/press/2022-04-21-civicactions-announces-Ryerson-partnership-digital-accessibility/) | 2 | 2 | **4** | Just a moment... |
| [View Page](https://civicactions.com/services/) | 2 | 2 | **4** | Just a moment... |
| [View Page](https://civicactions.com/services2/) | 2 | 2 | **4** | Just a moment... |
| [View Page](https://civicactions.com/case-studies/cms-web-experience-services/) | 2 | 2 | **4** | Just a moment... |
| [View Page](https://civicactions.com/contact/) | 2 | 2 | **4** | Just a moment... |
| [View Page](https://civicactions.com/press/2024-01-16-CivicActions-Announces-Impact-Report/) | 2 | 2 | **4** | Just a moment... |
| [View Page](https://civicactions.com/services/ditap/) | 2 | 2 | **4** | Just a moment... |
| [View Page](https://civicactions.com/services/ditap/register/) | 2 | 2 | **4** | Just a moment... |

## 🧭 Reflow Risk (WCAG 1.4.10)

Page-level indicator: resizes to 320 CSS pixels wide and checks for horizontal overflow. This is a risk indicator, not a conformance verdict — see [Behavioral Accessibility Automation](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md) for what it can and cannot detect.

✅ No horizontal overflow detected at 320px width on any scanned page!

## 🏷️ Semantic HTML & ARIA (Semantica11y)

Checks for non-semantic HTML and ARIA usage with suggestions for semantic improvements. These are suggestions, not WCAG conformance failures — see [semantica11y](https://npm.im/semantica11y) for the rule set.

| Page | Errors | Warnings | Suggestions | Corroborated | Page Title |
|---|---|---|---|---|---|
| [View Page](https://civicactions.com/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/accessibility-statement/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/press/2022-04-21-civicactions-announces-Ryerson-partnership-digital-accessibility/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/services/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/services2/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/case-studies/cms-web-experience-services/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/contact/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/press/2024-01-16-CivicActions-Announces-Impact-Report/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/services/ditap/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/services/ditap/register/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/case-studies/globalnet-platform-support/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/careers/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/case-studies/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/contracting/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/feedback/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/licensing/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/press/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/privacy/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/styles/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/sustainability/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/team/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/case-studies/cms-design-challenge-mvp/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/case-studies/cybergeek/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/case-studies/dept-of-education-system-lifecycle-development-management/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/case-studies/Drupal-10/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/case-studies/fcc-website-modernization/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/case-studies/georgia-workforce-open-data/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/case-studies/nsf-website-redesign/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/press/2/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/press/2020-03-02-civicactions-wins-cms-contract/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/press/2020-08-14-civicactions-certified-to-deliver-ditap/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/press/2020-11-09-civicactions-acquires-openconcept/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/press/2021-05-03-civicactions-wins-nsf-recompete/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/press/2021-05-11-civicactions-wins-department-of-ed-recompete/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/press/2021-07-08-gsa-engages-civicactions-to-modernize-vpat/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/case-studies/nyc-metro-transit-digital-clocks/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/press/2022-01-05-civicactions-named-govtech-100-top-government-technology-companies-list/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/press/2021-07-19-civicactions-announces-va-ditap-graduation/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/press/2024-07-09-CivicActions-Appoints-Mike-Gifford/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/case-studies/va-alt-text/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/case-studies/va-cms-modernization/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/press/2021-09-08-civicactions-announces-ditap-grads-across-federal-agencies/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/press/3/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/case-studies/open-acr/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://civicactions.com/press/2024-01-05-CivicActions-Partners-with-aamdsif/) | 0 | 2 | 1 | - | Just a moment... |

## 🔧 Most Common Issues (ALFA)

These ALFA accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9) | **45** of 45 | [View Rule](https://alfa.siteimprove.com/rules/sia-r9) |
| [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96) | **45** of 45 | [View Rule](https://alfa.siteimprove.com/rules/sia-r96) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue.


## 🔧 Most Common Issues (axe)

These axe accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| meta-refresh | **45** of 45 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/meta-refresh) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue. Consider fixing the most common issues first for maximum impact.

> 🤖 **Future Enhancement**: This report will soon include AI-powered fix suggestions for authenticated GitHub users (opt-in only, no auto-run AI).

## 🔍 Cross-Page Patterns: Common HTML Issues

These HTML patterns cause the same accessibility errors across multiple pages. **Fix the pattern once in your codebase to fix it everywhere!**

### 🎯 Top Patterns to Fix (Highest Impact)

#### Pattern 1: Affects 45 page(s) - 90 occurrence(s)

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
- https://civicactions.com/
- https://civicactions.com/accessibility-statement/
- https://civicactions.com/press/2022-04-21-civicactions-announces-Ryerson-partnership-digital-accessibility/
- https://civicactions.com/services/
- https://civicactions.com/services2/
- *...and 40 more page(s)*

---

> 💡 **Pro Tip**: These patterns likely come from shared components or templates in your codebase. Fix them in the component/template source, and the fix will propagate to all affected pages.

## 🧭 Pattern and Container Inventory

**50 unique patterns** across 45 page(s) and 315 occurrence(s). Container categories are selector-derived candidates, not component ownership.

Locator coverage: 3 pattern(s) with selectors, 0 mixed, 47 HTML-only, 0 with no locator.

| Category | Unique patterns | Occurrences | Pages |
|---|---:|---:|---:|
| Footer | 1 | 45 | 45 |
| Document/page-level | 4 | 225 | 45 |
| Main content | 45 | 45 | 45 |

### Patterns by container

| Container | Rule | Engine | Occurrences | Pages | Pattern ID |
|---|---|---|---:|---:|---|
| Document/page-level (document) | meta-refresh | axe-core | 90 | 45 | A11Y-PAT-C27BE68B1FBD |
| Document/page-level (document) | https://alfa.siteimprove.com/rules/sia-r9 | Siteimprove ALFA | 45 | 45 | A11Y-PAT-003912EB5799 |
| Document/page-level (document) | https://alfa.siteimprove.com/rules/sia-r96 | Siteimprove ALFA | 45 | 45 | A11Y-PAT-4C926B61445B |
| Document/page-level (document) | missing-key-landmark | Semantica11y | 45 | 45 | A11Y-PAT-5D3C26D7A45E |
| Footer (contentinfo) | aria-landmarks | Semantica11y | 45 | 45 | A11Y-PAT-67D4534E523D |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-016DB08FC3B1 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-0C29FB5DF816 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-0EC9700B238B |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-1224EADDA07C |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-15288395623E |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-16468046B46A |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-1FEAEF37986B |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-2074D838C7F8 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-2294E91034B8 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-3ADD60E9610E |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-3D7A22A7DC01 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-4310F7C1BAD4 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-45B0C970EE64 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-468EF7F8B687 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-5CA9401D7908 |

_Showing the first 20 of 50 patterns; see `patterns.csv` for all rows._

## 📊 Detailed Results

Complete scan results for all tested pages:

| Submitted URL | Final URL | Status | HTTP | Redirected | Time (ms) | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Duplicates | Notes |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| https://civicactions.com/ | https://civicactions.com/ | FAIL | 403 | no | 29622 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/accessibility-statement/ | https://civicactions.com/accessibility-statement/ | FAIL | 403 | no | 43860 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/press/2022-04-21-civicactions-announces-Ryerson-partnership-digital-accessibility/ | https://civicactions.com/press/2022-04-21-civicactions-announces-Ryerson-partnership-digital-accessibility/ | FAIL | 403 | no | 36259 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/services/ | https://civicactions.com/services/ | FAIL | 403 | no | 35337 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/services2/ | https://civicactions.com/services2/ | FAIL | 403 | no | 35338 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/case-studies/cms-web-experience-services/ | https://civicactions.com/case-studies/cms-web-experience-services/ | FAIL | 403 | no | 35441 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/contact/ | https://civicactions.com/contact/ | FAIL | 403 | no | 35493 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/press/2024-01-16-CivicActions-Announces-Impact-Report/ | https://civicactions.com/press/2024-01-16-CivicActions-Announces-Impact-Report/ | FAIL | 403 | no | 35354 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/services/ditap/ | https://civicactions.com/services/ditap/ | FAIL | 403 | no | 35402 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/services/ditap/register/ | https://civicactions.com/services/ditap/register/ | FAIL | 403 | no | 35615 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/case-studies/globalnet-platform-support/ | https://civicactions.com/case-studies/globalnet-platform-support/ | FAIL | 403 | no | 35514 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/careers/ | https://civicactions.com/careers/ | FAIL | 403 | no | 35438 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/case-studies/ | https://civicactions.com/case-studies/ | FAIL | 403 | no | 35317 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/contracting/ | https://civicactions.com/contracting/ | FAIL | 403 | no | 35405 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/feedback/ | https://civicactions.com/feedback/ | FAIL | 403 | no | 35424 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/licensing/ | https://civicactions.com/licensing/ | FAIL | 403 | no | 35547 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/press/ | https://civicactions.com/press/ | FAIL | 403 | no | 35483 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/privacy/ | https://civicactions.com/privacy/ | FAIL | 403 | no | 35433 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/styles/ | https://civicactions.com/styles/ | FAIL | 403 | no | 35281 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/sustainability/ | https://civicactions.com/sustainability/ | FAIL | 403 | no | 35364 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/team/ | https://civicactions.com/team/ | FAIL | 403 | no | 35428 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/case-studies/cms-design-challenge-mvp/ | https://civicactions.com/case-studies/cms-design-challenge-mvp/ | FAIL | 403 | no | 35519 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/case-studies/cybergeek/ | https://civicactions.com/case-studies/cybergeek/ | FAIL | 403 | no | 35434 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/case-studies/dept-of-education-system-lifecycle-development-management/ | https://civicactions.com/case-studies/dept-of-education-system-lifecycle-development-management/ | FAIL | 403 | no | 35290 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/case-studies/Drupal-10/ | https://civicactions.com/case-studies/Drupal-10/ | FAIL | 403 | no | 35581 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/case-studies/fcc-website-modernization/ | https://civicactions.com/case-studies/fcc-website-modernization/ | FAIL | 403 | no | 35322 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/case-studies/georgia-workforce-open-data/ | https://civicactions.com/case-studies/georgia-workforce-open-data/ | FAIL | 403 | no | 35329 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/case-studies/nsf-website-redesign/ | https://civicactions.com/case-studies/nsf-website-redesign/ | FAIL | 403 | no | 35367 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/press/2/ | https://civicactions.com/press/2/ | FAIL | 403 | no | 35240 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/press/2020-03-02-civicactions-wins-cms-contract/ | https://civicactions.com/press/2020-03-02-civicactions-wins-cms-contract/ | FAIL | 403 | no | 35435 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/press/2020-08-14-civicactions-certified-to-deliver-ditap/ | https://civicactions.com/press/2020-08-14-civicactions-certified-to-deliver-ditap/ | FAIL | 403 | no | 35289 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/press/2020-11-09-civicactions-acquires-openconcept/ | https://civicactions.com/press/2020-11-09-civicactions-acquires-openconcept/ | FAIL | 403 | no | 35429 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/press/2021-05-03-civicactions-wins-nsf-recompete/ | https://civicactions.com/press/2021-05-03-civicactions-wins-nsf-recompete/ | FAIL | 403 | no | 35368 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/press/2021-05-11-civicactions-wins-department-of-ed-recompete/ | https://civicactions.com/press/2021-05-11-civicactions-wins-department-of-ed-recompete/ | FAIL | 403 | no | 35243 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/press/2021-07-08-gsa-engages-civicactions-to-modernize-vpat/ | https://civicactions.com/press/2021-07-08-gsa-engages-civicactions-to-modernize-vpat/ | FAIL | 403 | no | 35237 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/case-studies/nyc-metro-transit-digital-clocks/ | https://civicactions.com/case-studies/nyc-metro-transit-digital-clocks/ | FAIL | 403 | no | 35305 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/press/2022-01-05-civicactions-named-govtech-100-top-government-technology-companies-list/ | https://civicactions.com/press/2022-01-05-civicactions-named-govtech-100-top-government-technology-companies-list/ | FAIL | 403 | no | 35321 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/press/2021-07-19-civicactions-announces-va-ditap-graduation/ | https://civicactions.com/press/2021-07-19-civicactions-announces-va-ditap-graduation/ | FAIL | 403 | no | 35454 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/press/2024-07-09-CivicActions-Appoints-Mike-Gifford/ | https://civicactions.com/press/2024-07-09-CivicActions-Appoints-Mike-Gifford/ | FAIL | 403 | no | 35605 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/case-studies/va-alt-text/ | https://civicactions.com/case-studies/va-alt-text/ | FAIL | 403 | no | 35274 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/case-studies/va-cms-modernization/ | https://civicactions.com/case-studies/va-cms-modernization/ | FAIL | 403 | no | 35364 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/press/2021-09-08-civicactions-announces-ditap-grads-across-federal-agencies/ | https://civicactions.com/press/2021-09-08-civicactions-announces-ditap-grads-across-federal-agencies/ | FAIL | 403 | no | 35376 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/press/3/ | https://civicactions.com/press/3/ | FAIL | 403 | no | 35214 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/case-studies/open-acr/ | https://civicactions.com/case-studies/open-acr/ | FAIL | 403 | no | 35275 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/press/2024-01-05-CivicActions-Partners-with-aamdsif/ | https://civicactions.com/press/2024-01-05-CivicActions-Partners-with-aamdsif/ | FAIL | 403 | no | 35466 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |

## Detailed Failure Information (ALFA)

### https://civicactions.com/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/accessibility-statement/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/press/2022-04-21-civicactions-announces-Ryerson-partnership-digital-accessibility/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/services/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/services2/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/case-studies/cms-web-experience-services/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/contact/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/press/2024-01-16-CivicActions-Announces-Impact-Report/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/services/ditap/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/services/ditap/register/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/case-studies/globalnet-platform-support/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/careers/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/case-studies/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/contracting/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/feedback/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/licensing/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/press/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/privacy/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/styles/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/sustainability/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/team/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/case-studies/cms-design-challenge-mvp/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/case-studies/cybergeek/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/case-studies/dept-of-education-system-lifecycle-development-management/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/case-studies/Drupal-10/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/case-studies/fcc-website-modernization/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/case-studies/georgia-workforce-open-data/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/case-studies/nsf-website-redesign/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/press/2/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/press/2020-03-02-civicactions-wins-cms-contract/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/press/2020-08-14-civicactions-certified-to-deliver-ditap/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/press/2020-11-09-civicactions-acquires-openconcept/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/press/2021-05-03-civicactions-wins-nsf-recompete/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/press/2021-05-11-civicactions-wins-department-of-ed-recompete/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/press/2021-07-08-gsa-engages-civicactions-to-modernize-vpat/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/case-studies/nyc-metro-transit-digital-clocks/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/press/2022-01-05-civicactions-named-govtech-100-top-government-technology-companies-list/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/press/2021-07-19-civicactions-announces-va-ditap-graduation/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/press/2024-07-09-CivicActions-Appoints-Mike-Gifford/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/case-studies/va-alt-text/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/case-studies/va-cms-modernization/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/press/2021-09-08-civicactions-announces-ditap-grads-across-federal-agencies/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/press/3/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/case-studies/open-acr/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://civicactions.com/press/2024-01-05-CivicActions-Partners-with-aamdsif/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-13
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

## Detailed Failure Information (axe)

### https://civicactions.com/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/accessibility-statement/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/press/2022-04-21-civicactions-announces-Ryerson-partnership-digital-accessibility/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/services/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/services2/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/case-studies/cms-web-experience-services/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/contact/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/press/2024-01-16-CivicActions-Announces-Impact-Report/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/services/ditap/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/services/ditap/register/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/case-studies/globalnet-platform-support/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/careers/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/case-studies/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/contracting/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/feedback/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/licensing/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/press/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/privacy/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/styles/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/sustainability/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/team/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/case-studies/cms-design-challenge-mvp/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/case-studies/cybergeek/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/case-studies/dept-of-education-system-lifecycle-development-management/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/case-studies/Drupal-10/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/case-studies/fcc-website-modernization/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/case-studies/georgia-workforce-open-data/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/case-studies/nsf-website-redesign/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/press/2/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/press/2020-03-02-civicactions-wins-cms-contract/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/press/2020-08-14-civicactions-certified-to-deliver-ditap/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/press/2020-11-09-civicactions-acquires-openconcept/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/press/2021-05-03-civicactions-wins-nsf-recompete/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/press/2021-05-11-civicactions-wins-department-of-ed-recompete/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/press/2021-07-08-gsa-engages-civicactions-to-modernize-vpat/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/case-studies/nyc-metro-transit-digital-clocks/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/press/2022-01-05-civicactions-named-govtech-100-top-government-technology-companies-list/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/press/2021-07-19-civicactions-announces-va-ditap-graduation/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/press/2024-07-09-CivicActions-Appoints-Mike-Gifford/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/case-studies/va-alt-text/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/case-studies/va-cms-modernization/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/press/2021-09-08-civicactions-announces-ditap-grads-across-federal-agencies/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/press/3/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/case-studies/open-acr/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://civicactions.com/press/2024-01-05-CivicActions-Partners-with-aamdsif/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`


## Accessibility assessment coverage

**Automated accessibility findings are evidence, not proof of conformance.** Automated rules evaluate specific conditions and do not establish that a WCAG success criterion is met.

- Catalogue: `wcag-spine-2.2-2026-11-26`
- Conformance target: WCAG 2.2, Level AA
- Criteria with a mapped automated rule: 48 of 86
- Criteria where a rule produced a result: 18 of 86
- Criteria with no mapped automated rule: 38 of 86
- Criteria with a manual procedure: 39 of 86
- Criteria with a recorded human assessment: 0 in this report

No human assessment records are stored in the scan artifacts. The downloadable HTML report contains guided manual procedures and an assessment workspace that stores records in your browser or in a JSON file you export. Manual testing may also have been performed elsewhere and is not recorded here.

Limitations of this scan's automation:

- Frame and shadow-root coverage is bounded by each engine's own traversal. Findings inside frames may be attributed to the frame element in the top document.
- Every accepted page was scanned.

See the HTML report for the per-criterion coverage table and the manual assessment workspace.

## 🔗 Multi-engine evidence

Raw observations are never merged by this section. A correlated issue needs the same resolved target and a compatible failure mechanism.

- Raw engine observations: 180
- Correlated issues (2+ engines, same resolved target): 45
- Verified cross-engine equivalents: 0
- Equivalent but version-mismatched mappings: 45
- Inferred equivalents (no ACT mapping): 0
- Single-engine findings: 45
- Related but distinct findings: 0
- Target disagreements: 0
- Not comparable (different test conditions): 0
- Insufficient evidence (unresolved target or unmapped rule): 0

### Observations per page and engine

| Page | alfa | axe |
|:---|---:---:|---:|
| https://civicactions.com/ | 2 | 2 |
| https://civicactions.com/accessibility-statement/ | 2 | 2 |
| https://civicactions.com/careers/ | 2 | 2 |
| https://civicactions.com/case-studies/ | 2 | 2 |
| https://civicactions.com/case-studies/cms-design-challenge-mvp/ | 2 | 2 |
| https://civicactions.com/case-studies/cms-web-experience-services/ | 2 | 2 |
| https://civicactions.com/case-studies/cybergeek/ | 2 | 2 |
| https://civicactions.com/case-studies/dept-of-education-system-lifecycle-development-management/ | 2 | 2 |
| https://civicactions.com/case-studies/Drupal-10/ | 2 | 2 |
| https://civicactions.com/case-studies/fcc-website-modernization/ | 2 | 2 |
| https://civicactions.com/case-studies/georgia-workforce-open-data/ | 2 | 2 |
| https://civicactions.com/case-studies/globalnet-platform-support/ | 2 | 2 |
| https://civicactions.com/case-studies/nsf-website-redesign/ | 2 | 2 |
| https://civicactions.com/case-studies/nyc-metro-transit-digital-clocks/ | 2 | 2 |
| https://civicactions.com/case-studies/open-acr/ | 2 | 2 |
| https://civicactions.com/case-studies/va-alt-text/ | 2 | 2 |
| https://civicactions.com/case-studies/va-cms-modernization/ | 2 | 2 |
| https://civicactions.com/contact/ | 2 | 2 |
| https://civicactions.com/contracting/ | 2 | 2 |
| https://civicactions.com/feedback/ | 2 | 2 |
| https://civicactions.com/licensing/ | 2 | 2 |
| https://civicactions.com/press/ | 2 | 2 |
| https://civicactions.com/press/2/ | 2 | 2 |
| https://civicactions.com/press/2020-03-02-civicactions-wins-cms-contract/ | 2 | 2 |
| https://civicactions.com/press/2020-08-14-civicactions-certified-to-deliver-ditap/ | 2 | 2 |

### Correlated findings

#### ACT bc659a — https://civicactions.com/

- Target: `dom:v1:43f72a8069faed617d21f2dcadef2f61bed4a8cddaabdf6b48da1fd5c9ffd6c7:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/0/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/0/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/0/axe/failures/1` |

#### ACT bc659a — https://civicactions.com/accessibility-statement/

- Target: `dom:v1:d46a22209224a26991ad8f566973459c0d4c5ecd4de1628f237c705d26cb5a88:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/1/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/1/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/1/alfa/failures/0` |

#### ACT bc659a — https://civicactions.com/careers/

- Target: `dom:v1:975beab35c57229515efb8a9ee68070d3f9add12b80ba9bbbea29f5bbc6137ce:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/11/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/11/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/11/axe/failures/1` |

#### ACT bc659a — https://civicactions.com/case-studies/

- Target: `dom:v1:24db5d88ea5a573a8d7b4c16d7517f3f2478b9fc3a775abd694d6eb08d8e3e30:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/12/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/12/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/12/axe/failures/0` |

#### ACT bc659a — https://civicactions.com/case-studies/cms-design-challenge-mvp/

- Target: `dom:v1:7c58bd80e2d6194bbeb0a111893c2755e9b8ca4ea7e51882bf0602fe5ae354e9:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/21/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/21/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/21/axe/failures/0` |

#### ACT bc659a — https://civicactions.com/case-studies/cms-web-experience-services/

- Target: `dom:v1:269fcc09d1535277a0c78025f8fc01b27ff6b241e7ce31b619ef76320a21aeb7:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/5/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/5/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/5/alfa/failures/0` |

#### ACT bc659a — https://civicactions.com/case-studies/cybergeek/

- Target: `dom:v1:7dd79955d2280a16da8a70b0d2dda0390c3defd975ed675a86dd06af19ab10d4:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/22/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/22/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/22/axe/failures/1` |

#### ACT bc659a — https://civicactions.com/case-studies/dept-of-education-system-lifecycle-development-management/

- Target: `dom:v1:d3b53192c68013caf96bafa3632d5df61d97e4026e6b350ec41c7cf6dff1d8df:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/23/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/23/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/23/axe/failures/0` |

#### ACT bc659a — https://civicactions.com/case-studies/Drupal-10/

- Target: `dom:v1:bd5eb8a932c13e7907d88963e4876a504d5a90b8c72fe3646957c6c77cacbd88:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/24/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/24/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/24/axe/failures/1` |

#### ACT bc659a — https://civicactions.com/case-studies/fcc-website-modernization/

- Target: `dom:v1:61b58dc0bda2d949b4c1300a0cfe44c9c710efe7ccf8be31ad86d29fc0b0deb7:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/25/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/25/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/25/axe/failures/0` |

#### ACT bc659a — https://civicactions.com/case-studies/georgia-workforce-open-data/

- Target: `dom:v1:609d957d8b2ef585716ec72e81d84569bc161ef92a8ad6b58e0f5cae2cdc4e43:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/26/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/26/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/26/axe/failures/0` |

#### ACT bc659a — https://civicactions.com/case-studies/globalnet-platform-support/

- Target: `dom:v1:a014048bee912c6c108b6a4561cd0b4a1207f3afac781ad4046700d721bd3bc3:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/10/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/10/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/10/axe/failures/1` |

#### ACT bc659a — https://civicactions.com/case-studies/nsf-website-redesign/

- Target: `dom:v1:8b9520eec8ba41ae44ef8b320bae6ef50c7e4b4a48e5dcb53b3429da780f68eb:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/27/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/27/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/27/alfa/failures/0` |

#### ACT bc659a — https://civicactions.com/case-studies/nyc-metro-transit-digital-clocks/

- Target: `dom:v1:e175d14d727603b18dd189a3871b12d4f4b5fbf661d349e6edd1af22f3824708:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/35/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/35/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/35/axe/failures/0` |

#### ACT bc659a — https://civicactions.com/case-studies/open-acr/

- Target: `dom:v1:7520f6d22cfa052edbb9e37e98bc3134e917854a9c62000be0bce23bce41457c:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/43/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/43/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/43/axe/failures/1` |

#### ACT bc659a — https://civicactions.com/case-studies/va-alt-text/

- Target: `dom:v1:d06d8e6c0a29f3659bd766b8ce53bb60073955279d11657682c8fe8b835c9acb:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/39/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/39/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/39/axe/failures/1` |

#### ACT bc659a — https://civicactions.com/case-studies/va-cms-modernization/

- Target: `dom:v1:66f7213900b52cf8acc854bb2c8f9ac8a36f4d37544583ce6b4898ecf1848c20:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/40/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/40/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/40/axe/failures/0` |

#### ACT bc659a — https://civicactions.com/contact/

- Target: `dom:v1:3b23f460d6bf207eb305f9e6cafb7a56896378f8a4cd9353a77944d44b561090:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/6/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/6/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/6/axe/failures/0` |

#### ACT bc659a — https://civicactions.com/contracting/

- Target: `dom:v1:66f4c1af0ddb319c03d50d13b442c1530a2d4e337c0d1bf4162f4bac03d6bf1b:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/13/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/13/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/13/alfa/failures/0` |

#### ACT bc659a — https://civicactions.com/feedback/

- Target: `dom:v1:03683819c09ce762027aba901eb7042c1d234d9425265504c656118d66fb2d50:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/14/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/14/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/14/alfa/failures/0` |

#### ACT bc659a — https://civicactions.com/licensing/

- Target: `dom:v1:3ff5dc5cd75e7089323704128073c6eb02e93168c2cc8db9dee17a223adc6dd6:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/15/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/15/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/15/axe/failures/1` |

#### ACT bc659a — https://civicactions.com/press/

- Target: `dom:v1:f60f6fae26d581869e45079aa8f6580442e9e2dc5aa3f7aee43b585ede821446:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/16/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/16/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/16/axe/failures/0` |

#### ACT bc659a — https://civicactions.com/press/2/

- Target: `dom:v1:09d34cb48d02d40b921dd1b1bb11c8c1d97297a5be85290e486ac8ef79f2609a:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/28/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/28/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/28/axe/failures/1` |

#### ACT bc659a — https://civicactions.com/press/2020-03-02-civicactions-wins-cms-contract/

- Target: `dom:v1:a58a4f0a89cb90bbb6910f50960ff8ddd432cbec1bcba9bd09f767b2016e4d13:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/29/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/29/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/29/axe/failures/1` |

#### ACT bc659a — https://civicactions.com/press/2020-08-14-civicactions-certified-to-deliver-ditap/

- Target: `dom:v1:3e6b61055c45b85ec958718844dd5c42c80f871bcafee0b1a838cb860bf48948:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/30/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/30/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/30/axe/failures/1` |

#### ACT bc659a — https://civicactions.com/press/2020-11-09-civicactions-acquires-openconcept/

- Target: `dom:v1:7a46c26970ce022b48d9c24e932d96113f3c5e19e9fba06ba51bfdc20dc3a585:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/31/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/31/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/31/axe/failures/1` |

#### ACT bc659a — https://civicactions.com/press/2021-05-03-civicactions-wins-nsf-recompete/

- Target: `dom:v1:9931858590605fb3ec5e5602690bfeb32da17079fdeabd8ce5f53fc7bd2848ca:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/32/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/32/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/32/axe/failures/0` |

#### ACT bc659a — https://civicactions.com/press/2021-05-11-civicactions-wins-department-of-ed-recompete/

- Target: `dom:v1:31cc430b6223fab2452e2ec59bd55e25db6afea0b97f65b19390a5d39acb85e2:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/33/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/33/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/33/alfa/failures/0` |

#### ACT bc659a — https://civicactions.com/press/2021-07-08-gsa-engages-civicactions-to-modernize-vpat/

- Target: `dom:v1:85b9e00cf0205ee87f24b762cdae3ac37d718405da0648e75521838371888589:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/34/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/34/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/34/axe/failures/1` |

#### ACT bc659a — https://civicactions.com/press/2021-07-19-civicactions-announces-va-ditap-graduation/

- Target: `dom:v1:a3e98661b49b3a8e125d0362bee9511c37baa1f3fba4aca9d31791c9a737972c:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/37/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/37/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/37/alfa/failures/0` |

#### ACT bc659a — https://civicactions.com/press/2021-09-08-civicactions-announces-ditap-grads-across-federal-agencies/

- Target: `dom:v1:7ce3d3daa9f48a9e5a404feb3af3af61144f81376b063f53a59f017b56ed1c85:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/41/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/41/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/41/axe/failures/1` |

#### ACT bc659a — https://civicactions.com/press/2022-01-05-civicactions-named-govtech-100-top-government-technology-companies-list/

- Target: `dom:v1:d23ec8dd2efe8ab948f6c4f797194d1d458f466d794dbd0f718acda0e2b1c1d1:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/36/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/36/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/36/alfa/failures/0` |

#### ACT bc659a — https://civicactions.com/press/2022-04-21-civicactions-announces-Ryerson-partnership-digital-accessibility/

- Target: `dom:v1:fca4c85e8a1dd35441cab2c2a07a0720b8ce42bc49d2316016f65b3397b00cc3:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/2/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/2/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/2/axe/failures/0` |

#### ACT bc659a — https://civicactions.com/press/2024-01-05-CivicActions-Partners-with-aamdsif/

- Target: `dom:v1:e965c35154b78939a9485e9c39cd84c6b47e72f7d22bdcaa2ce544aa01427b2e:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/44/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/44/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/44/alfa/failures/0` |

#### ACT bc659a — https://civicactions.com/press/2024-01-16-CivicActions-Announces-Impact-Report/

- Target: `dom:v1:f737225865ee7b6429515ef9da16d197751a66e54158f33a23a8fa69c5fe9f36:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/7/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/7/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/7/axe/failures/1` |

#### ACT bc659a — https://civicactions.com/press/2024-07-09-CivicActions-Appoints-Mike-Gifford/

- Target: `dom:v1:182b7a0cd5b84634ff787c632170c0feeb6ba5462e7d527329187dcf96aeccb4:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/38/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/38/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/38/axe/failures/1` |

#### ACT bc659a — https://civicactions.com/press/3/

- Target: `dom:v1:b40e6c8ab89c5e4038542050fc9c15eff9249d02d5f275dd20469d1686831bc1:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/42/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/42/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/42/axe/failures/0` |

#### ACT bc659a — https://civicactions.com/privacy/

- Target: `dom:v1:a2e1c3c43e478dd72d0d217f6a190fd5a7a8b36e8a72eda716a51dab9e6eafa2:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/17/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/17/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/17/axe/failures/1` |

#### ACT bc659a — https://civicactions.com/services/

- Target: `dom:v1:299a63333c1bb5d842fcd75e6ad0543a5a21a0719c4cb32d3ef4b8d0db974bbd:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/3/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/3/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/3/alfa/failures/0` |

#### ACT bc659a — https://civicactions.com/services/ditap/

- Target: `dom:v1:ed8a8f7795ae9162cfcc7caff8ac44b1a77553eb864fd1cd93ff03a4258f4e7d:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/8/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/8/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/8/alfa/failures/0` |

#### ACT bc659a — https://civicactions.com/services/ditap/register/

- Target: `dom:v1:df5d18bcec782486e06b17fc684676c3751bab7a2914bb599708f13fb1d73df5:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/9/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/9/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/9/axe/failures/1` |

#### ACT bc659a — https://civicactions.com/services2/

- Target: `dom:v1:ba51f0212bbec06b12249278a086a60b6dec7a53b9c086c0938ff93d85887a9e:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/4/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/4/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/4/axe/failures/0` |

#### ACT bc659a — https://civicactions.com/styles/

- Target: `dom:v1:94cd3d93a97777ca74b8ce2d9624c4aac043ca5b664b32b59b392360cbd551b7:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/18/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/18/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/18/axe/failures/1` |

#### ACT bc659a — https://civicactions.com/sustainability/

- Target: `dom:v1:4945b184c31bb8e6842b5fac6495eef873a07af5afe8bdb118d34522bf1f9a40:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/19/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/19/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/19/axe/failures/1` |

#### ACT bc659a — https://civicactions.com/team/

- Target: `dom:v1:5acf1d6d6b856219063f60f921619de1c717c5028defea7660b4cf4dad18f6bb:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/20/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/20/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/20/axe/failures/1` |

### Single-engine findings

One engine reported each of these on a target no other engine reported at the same time. Silence is not a pass; these are review candidates, not confirmed misses.

- ACT bisz58 — https://civicactions.com/services/ditap/
  - Target: `dom:v1:ed8a8f7795ae9162cfcc7caff8ac44b1a77553eb864fd1cd93ff03a4258f4e7d:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/case-studies/cms-design-challenge-mvp/
  - Target: `dom:v1:7c58bd80e2d6194bbeb0a111893c2755e9b8ca4ea7e51882bf0602fe5ae354e9:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/case-studies/Drupal-10/
  - Target: `dom:v1:bd5eb8a932c13e7907d88963e4876a504d5a90b8c72fe3646957c6c77cacbd88:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/press/2020-03-02-civicactions-wins-cms-contract/
  - Target: `dom:v1:a58a4f0a89cb90bbb6910f50960ff8ddd432cbec1bcba9bd09f767b2016e4d13:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/contact/
  - Target: `dom:v1:3b23f460d6bf207eb305f9e6cafb7a56896378f8a4cd9353a77944d44b561090:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/press/
  - Target: `dom:v1:f60f6fae26d581869e45079aa8f6580442e9e2dc5aa3f7aee43b585ede821446:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/press/2022-01-05-civicactions-named-govtech-100-top-government-technology-companies-list/
  - Target: `dom:v1:d23ec8dd2efe8ab948f6c4f797194d1d458f466d794dbd0f718acda0e2b1c1d1:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/team/
  - Target: `dom:v1:5acf1d6d6b856219063f60f921619de1c717c5028defea7660b4cf4dad18f6bb:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/
  - Target: `dom:v1:43f72a8069faed617d21f2dcadef2f61bed4a8cddaabdf6b48da1fd5c9ffd6c7:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/press/2021-07-19-civicactions-announces-va-ditap-graduation/
  - Target: `dom:v1:a3e98661b49b3a8e125d0362bee9511c37baa1f3fba4aca9d31791c9a737972c:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/services2/
  - Target: `dom:v1:ba51f0212bbec06b12249278a086a60b6dec7a53b9c086c0938ff93d85887a9e:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/press/2021-09-08-civicactions-announces-ditap-grads-across-federal-agencies/
  - Target: `dom:v1:7ce3d3daa9f48a9e5a404feb3af3af61144f81376b063f53a59f017b56ed1c85:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/press/2021-05-03-civicactions-wins-nsf-recompete/
  - Target: `dom:v1:9931858590605fb3ec5e5602690bfeb32da17079fdeabd8ce5f53fc7bd2848ca:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/licensing/
  - Target: `dom:v1:3ff5dc5cd75e7089323704128073c6eb02e93168c2cc8db9dee17a223adc6dd6:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/press/2024-07-09-CivicActions-Appoints-Mike-Gifford/
  - Target: `dom:v1:182b7a0cd5b84634ff787c632170c0feeb6ba5462e7d527329187dcf96aeccb4:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/privacy/
  - Target: `dom:v1:a2e1c3c43e478dd72d0d217f6a190fd5a7a8b36e8a72eda716a51dab9e6eafa2:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/services/ditap/register/
  - Target: `dom:v1:df5d18bcec782486e06b17fc684676c3751bab7a2914bb599708f13fb1d73df5:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/case-studies/nyc-metro-transit-digital-clocks/
  - Target: `dom:v1:e175d14d727603b18dd189a3871b12d4f4b5fbf661d349e6edd1af22f3824708:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/press/3/
  - Target: `dom:v1:b40e6c8ab89c5e4038542050fc9c15eff9249d02d5f275dd20469d1686831bc1:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/case-studies/cms-web-experience-services/
  - Target: `dom:v1:269fcc09d1535277a0c78025f8fc01b27ff6b241e7ce31b619ef76320a21aeb7:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/accessibility-statement/
  - Target: `dom:v1:d46a22209224a26991ad8f566973459c0d4c5ecd4de1628f237c705d26cb5a88:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/case-studies/nsf-website-redesign/
  - Target: `dom:v1:8b9520eec8ba41ae44ef8b320bae6ef50c7e4b4a48e5dcb53b3429da780f68eb:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/sustainability/
  - Target: `dom:v1:4945b184c31bb8e6842b5fac6495eef873a07af5afe8bdb118d34522bf1f9a40:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/press/2020-11-09-civicactions-acquires-openconcept/
  - Target: `dom:v1:7a46c26970ce022b48d9c24e932d96113f3c5e19e9fba06ba51bfdc20dc3a585:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/case-studies/fcc-website-modernization/
  - Target: `dom:v1:61b58dc0bda2d949b4c1300a0cfe44c9c710efe7ccf8be31ad86d29fc0b0deb7:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/case-studies/va-cms-modernization/
  - Target: `dom:v1:66f7213900b52cf8acc854bb2c8f9ac8a36f4d37544583ce6b4898ecf1848c20:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/contracting/
  - Target: `dom:v1:66f4c1af0ddb319c03d50d13b442c1530a2d4e337c0d1bf4162f4bac03d6bf1b:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/case-studies/cybergeek/
  - Target: `dom:v1:7dd79955d2280a16da8a70b0d2dda0390c3defd975ed675a86dd06af19ab10d4:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/styles/
  - Target: `dom:v1:94cd3d93a97777ca74b8ce2d9624c4aac043ca5b664b32b59b392360cbd551b7:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/case-studies/dept-of-education-system-lifecycle-development-management/
  - Target: `dom:v1:d3b53192c68013caf96bafa3632d5df61d97e4026e6b350ec41c7cf6dff1d8df:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/press/2024-01-05-CivicActions-Partners-with-aamdsif/
  - Target: `dom:v1:e965c35154b78939a9485e9c39cd84c6b47e72f7d22bdcaa2ce544aa01427b2e:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/press/2020-08-14-civicactions-certified-to-deliver-ditap/
  - Target: `dom:v1:3e6b61055c45b85ec958718844dd5c42c80f871bcafee0b1a838cb860bf48948:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/case-studies/va-alt-text/
  - Target: `dom:v1:d06d8e6c0a29f3659bd766b8ce53bb60073955279d11657682c8fe8b835c9acb:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/case-studies/open-acr/
  - Target: `dom:v1:7520f6d22cfa052edbb9e37e98bc3134e917854a9c62000be0bce23bce41457c:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/press/2021-07-08-gsa-engages-civicactions-to-modernize-vpat/
  - Target: `dom:v1:85b9e00cf0205ee87f24b762cdae3ac37d718405da0648e75521838371888589:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/case-studies/
  - Target: `dom:v1:24db5d88ea5a573a8d7b4c16d7517f3f2478b9fc3a775abd694d6eb08d8e3e30:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/services/
  - Target: `dom:v1:299a63333c1bb5d842fcd75e6ad0543a5a21a0719c4cb32d3ef4b8d0db974bbd:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/press/2024-01-16-CivicActions-Announces-Impact-Report/
  - Target: `dom:v1:f737225865ee7b6429515ef9da16d197751a66e54158f33a23a8fa69c5fe9f36:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/careers/
  - Target: `dom:v1:975beab35c57229515efb8a9ee68070d3f9add12b80ba9bbbea29f5bbc6137ce:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/press/2/
  - Target: `dom:v1:09d34cb48d02d40b921dd1b1bb11c8c1d97297a5be85290e486ac8ef79f2609a:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/case-studies/georgia-workforce-open-data/
  - Target: `dom:v1:609d957d8b2ef585716ec72e81d84569bc161ef92a8ad6b58e0f5cae2cdc4e43:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/press/2021-05-11-civicactions-wins-department-of-ed-recompete/
  - Target: `dom:v1:31cc430b6223fab2452e2ec59bd55e25db6afea0b97f65b19390a5d39acb85e2:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/press/2022-04-21-civicactions-announces-Ryerson-partnership-digital-accessibility/
  - Target: `dom:v1:fca4c85e8a1dd35441cab2c2a07a0720b8ce42bc49d2316016f65b3397b00cc3:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/case-studies/globalnet-platform-support/
  - Target: `dom:v1:a014048bee912c6c108b6a4561cd0b4a1207f3afac781ad4046700d721bd3bc3:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/feedback/
  - Target: `dom:v1:03683819c09ce762027aba901eb7042c1d234d9425265504c656118d66fb2d50:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.

### Target disagreements

No engine reported the same failure mechanism on different targets.

### Related but distinct

No target had two different failure mechanisms reported.

## 🧪 ACT rule coverage

Grouped by W3C ACT rule, so engines can be compared on the same test. An engine that reports nothing is silent, not passing; single-engine findings are candidates for either a false positive or a missed detection and need review. Findings include observations whose target could not be resolved; the target count includes only resolved targets.

### [bc659a](https://www.w3.org/WAI/standards-guidelines/act/rules/bc659a/)

- W3C ACT rule: [bc659a](https://www.w3.org/WAI/standards-guidelines/act/rules/bc659a/)
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, alfa
- Findings: 135 across 45 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `meta-refresh` (verified) | 90 |
| alfa | `sia-r9` (verified) | 45 |
| equalAccess | `meta_refresh_delay` (verified) | 0 |
| accesslint | `enough-time/meta-refresh` (verified) | 0 |
| sa11y | `META_REFRESH` (verified) | 0 |

### [bisz58](https://www.w3.org/WAI/standards-guidelines/act/rules/bisz58/)

- W3C ACT rule: [bisz58](https://www.w3.org/WAI/standards-guidelines/act/rules/bisz58/)
- Engines mapped: axe, alfa, accesslint, sa11y
- Engines reporting: axe, alfa
- Findings: 135 across 45 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `meta-refresh` (verified), `meta-refresh-no-exceptions` (verified) | 90 |
| alfa | `sia-r96` (verified) | 45 |
| accesslint | `enough-time/meta-refresh-no-exception` (verified) | 0 |
| sa11y | `META_REFRESH` (verified) | 0 |

## 🕓 Changes since the previous comparable run

- Comparability: comparable-with-unknown-conditions
- Condition uncertainty: one execution has no recorded scan context
- Condition uncertainty: engine versions are not recorded in both executions

- Previous correlated issues: 45
- Current correlated issues: 45
- Persisting: 0
- Changed evidence (same page element, document changed): 45
- Newly observed: 0
- Not observed in this run: 0 (this is not the same as fixed)

### Same element, changed evidence

- act:bc659a — https://civicactions.com/: source-page-change
- act:bc659a — https://civicactions.com/accessibility-statement/: source-page-change
- act:bc659a — https://civicactions.com/careers/: source-page-change
- act:bc659a — https://civicactions.com/case-studies/: source-page-change
- act:bc659a — https://civicactions.com/case-studies/cms-design-challenge-mvp/: source-page-change
- act:bc659a — https://civicactions.com/case-studies/cms-web-experience-services/: source-page-change
- act:bc659a — https://civicactions.com/case-studies/cybergeek/: source-page-change
- act:bc659a — https://civicactions.com/case-studies/dept-of-education-system-lifecycle-development-management/: source-page-change
- act:bc659a — https://civicactions.com/case-studies/Drupal-10/: source-page-change
- act:bc659a — https://civicactions.com/case-studies/fcc-website-modernization/: source-page-change
- act:bc659a — https://civicactions.com/case-studies/georgia-workforce-open-data/: source-page-change
- act:bc659a — https://civicactions.com/case-studies/globalnet-platform-support/: source-page-change
- act:bc659a — https://civicactions.com/case-studies/nsf-website-redesign/: source-page-change
- act:bc659a — https://civicactions.com/case-studies/nyc-metro-transit-digital-clocks/: source-page-change
- act:bc659a — https://civicactions.com/case-studies/open-acr/: source-page-change
- act:bc659a — https://civicactions.com/case-studies/va-alt-text/: source-page-change
- act:bc659a — https://civicactions.com/case-studies/va-cms-modernization/: source-page-change
- act:bc659a — https://civicactions.com/contact/: source-page-change
- act:bc659a — https://civicactions.com/contracting/: source-page-change
- act:bc659a — https://civicactions.com/feedback/: source-page-change
- act:bc659a — https://civicactions.com/licensing/: source-page-change
- act:bc659a — https://civicactions.com/press/: source-page-change
- act:bc659a — https://civicactions.com/press/2/: source-page-change
- act:bc659a — https://civicactions.com/press/2020-03-02-civicactions-wins-cms-contract/: source-page-change
- act:bc659a — https://civicactions.com/press/2020-08-14-civicactions-certified-to-deliver-ditap/: source-page-change
- act:bc659a — https://civicactions.com/press/2020-11-09-civicactions-acquires-openconcept/: source-page-change
- act:bc659a — https://civicactions.com/press/2021-05-03-civicactions-wins-nsf-recompete/: source-page-change
- act:bc659a — https://civicactions.com/press/2021-05-11-civicactions-wins-department-of-ed-recompete/: source-page-change
- act:bc659a — https://civicactions.com/press/2021-07-08-gsa-engages-civicactions-to-modernize-vpat/: source-page-change
- act:bc659a — https://civicactions.com/press/2021-07-19-civicactions-announces-va-ditap-graduation/: source-page-change
- act:bc659a — https://civicactions.com/press/2021-09-08-civicactions-announces-ditap-grads-across-federal-agencies/: source-page-change
- act:bc659a — https://civicactions.com/press/2022-01-05-civicactions-named-govtech-100-top-government-technology-companies-list/: source-page-change
- act:bc659a — https://civicactions.com/press/2022-04-21-civicactions-announces-Ryerson-partnership-digital-accessibility/: source-page-change
- act:bc659a — https://civicactions.com/press/2024-01-05-CivicActions-Partners-with-aamdsif/: source-page-change
- act:bc659a — https://civicactions.com/press/2024-01-16-CivicActions-Announces-Impact-Report/: source-page-change
- act:bc659a — https://civicactions.com/press/2024-07-09-CivicActions-Appoints-Mike-Gifford/: source-page-change
- act:bc659a — https://civicactions.com/press/3/: source-page-change
- act:bc659a — https://civicactions.com/privacy/: source-page-change
- act:bc659a — https://civicactions.com/services/: source-page-change
- act:bc659a — https://civicactions.com/services/ditap/: source-page-change
- act:bc659a — https://civicactions.com/services/ditap/register/: source-page-change
- act:bc659a — https://civicactions.com/services2/: source-page-change
- act:bc659a — https://civicactions.com/styles/: source-page-change
- act:bc659a — https://civicactions.com/sustainability/: source-page-change
- act:bc659a — https://civicactions.com/team/: source-page-change

## 🤖 AI-Powered Remediation Suggestions

> ⚠️ **AI Disclaimer**: These suggestions are generated by an AI model (GitHub Models / gpt-4o-mini) and may contain errors or omissions. Always review and test suggested fixes in your own codebase before applying them. Suggestions are based on the example HTML snippets captured during scanning and may not account for your full page context.

*No suggestions could be generated. The GitHub Models API may be unavailable or no violations were detected.*
