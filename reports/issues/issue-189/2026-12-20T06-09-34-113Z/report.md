# Scan Report: CivicActions.com -

- Issue: https://github.com/mgifford/open-scans/issues/189
- Submitted by: scheduled-scan
- Scanned at: 2026-12-20T06:09:09.695Z
- Engines requested: axe, ALFA
- Engines executed: axe, ALFA
- Observed engine versions: axe 4.14.0, ALFA 0.84.2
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

- Scan duration: 26.9 minutes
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

- **A11Y-09d3d746** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/
- **A11Y-9386c46d** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/accessibility-statement/
- **A11Y-78ebe63b** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/press/2022-04-21-civicactions-announces-Ryerson-partnership-digital-accessibility/
- **A11Y-f7f1458a** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/services/
- **A11Y-eb57bf88** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/services2/
- **A11Y-9b0fdbf6** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/case-studies/cms-web-experience-services/
- **A11Y-a1884d8b** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/contact/
- **A11Y-f474dac3** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/press/2024-01-16-CivicActions-Announces-Impact-Report/
- **A11Y-2bc6dd79** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/services/ditap/
- **A11Y-8a24c185** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/services/ditap/register/
- **A11Y-c3f754b9** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/case-studies/globalnet-platform-support/
- **A11Y-a48502a0** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/careers/
- **A11Y-6870f375** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/case-studies/
- **A11Y-14f7263d** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/contracting/
- **A11Y-c358cb17** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/feedback/
- **A11Y-cbfacae5** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/licensing/
- **A11Y-121efcfb** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/press/
- **A11Y-95713d81** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/privacy/
- **A11Y-ba933153** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/styles/
- **A11Y-00553407** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/sustainability/
- **A11Y-6b9f4264** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/team/
- **A11Y-1dd10a31** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/case-studies/cms-design-challenge-mvp/
- **A11Y-e1ebd219** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/case-studies/cybergeek/
- **A11Y-ee33d2d3** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/case-studies/dept-of-education-system-lifecycle-development-management/
- **A11Y-640e7c81** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/case-studies/Drupal-10/
- **A11Y-b64593ed** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/case-studies/fcc-website-modernization/
- **A11Y-917db940** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/case-studies/georgia-workforce-open-data/
- **A11Y-a81da7d1** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/case-studies/nsf-website-redesign/
- **A11Y-0f3ace76** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/press/2/
- **A11Y-02ce49c9** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/press/2020-03-02-civicactions-wins-cms-contract/
- **A11Y-f60063c8** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/press/2020-08-14-civicactions-certified-to-deliver-ditap/
- **A11Y-3d0e9854** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/press/2020-11-09-civicactions-acquires-openconcept/
- **A11Y-fa4171a7** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/press/2021-05-03-civicactions-wins-nsf-recompete/
- **A11Y-c2e9be3d** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/press/2021-05-11-civicactions-wins-department-of-ed-recompete/
- **A11Y-5f521544** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/press/2021-07-08-gsa-engages-civicactions-to-modernize-vpat/
- **A11Y-ca46e0fc** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/case-studies/nyc-metro-transit-digital-clocks/
- **A11Y-5524f602** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/press/2022-01-05-civicactions-named-govtech-100-top-government-technology-companies-list/
- **A11Y-bb729e1e** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/press/2021-07-19-civicactions-announces-va-ditap-graduation/
- **A11Y-3035846c** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/press/2024-07-09-CivicActions-Appoints-Mike-Gifford/
- **A11Y-4a2f5079** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/case-studies/va-alt-text/
- **A11Y-8ca3d297** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/case-studies/va-cms-modernization/
- **A11Y-5c73f5a2** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/press/2021-09-08-civicactions-announces-ditap-grads-across-federal-agencies/
- **A11Y-d63251f6** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/press/3/
- **A11Y-b2cb2d15** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/case-studies/open-acr/
- **A11Y-faabf59f** `rule:aria-landmarks|light` (semantica11y) — https://civicactions.com/press/2024-01-05-CivicActions-Partners-with-aamdsif/

### ✅ Not Observed in This Scan

_Absence from this scan is not proof of resolution — the page may not have loaded, the rule may not have run, or the element may have moved. Retest and verify before closing the tracked issue._

- **A11Y-d663baf2** `aria-landmarks` (semantica11y) — https://civicactions.com/ — last seen 2026-12-13
- **A11Y-45e3cdf0** `aria-landmarks` (semantica11y) — https://civicactions.com/accessibility-statement/ — last seen 2026-12-13
- **A11Y-c1ed937f** `aria-landmarks` (semantica11y) — https://civicactions.com/press/2022-04-21-civicactions-announces-Ryerson-partnership-digital-accessibility/ — last seen 2026-12-13
- **A11Y-d6d28a63** `aria-landmarks` (semantica11y) — https://civicactions.com/services/ — last seen 2026-12-13
- **A11Y-a7a52715** `aria-landmarks` (semantica11y) — https://civicactions.com/services2/ — last seen 2026-12-13
- **A11Y-49dc745a** `aria-landmarks` (semantica11y) — https://civicactions.com/case-studies/cms-web-experience-services/ — last seen 2026-12-13
- **A11Y-3271c1c3** `aria-landmarks` (semantica11y) — https://civicactions.com/contact/ — last seen 2026-12-13
- **A11Y-21a8e442** `aria-landmarks` (semantica11y) — https://civicactions.com/press/2024-01-16-CivicActions-Announces-Impact-Report/ — last seen 2026-12-13
- **A11Y-339d9542** `aria-landmarks` (semantica11y) — https://civicactions.com/services/ditap/ — last seen 2026-12-13
- **A11Y-3da41335** `aria-landmarks` (semantica11y) — https://civicactions.com/services/ditap/register/ — last seen 2026-12-13
- **A11Y-4a5aa1b9** `aria-landmarks` (semantica11y) — https://civicactions.com/case-studies/globalnet-platform-support/ — last seen 2026-12-13
- **A11Y-1b201861** `aria-landmarks` (semantica11y) — https://civicactions.com/careers/ — last seen 2026-12-13
- **A11Y-04c356c3** `aria-landmarks` (semantica11y) — https://civicactions.com/case-studies/ — last seen 2026-12-13
- **A11Y-51ddaf5d** `aria-landmarks` (semantica11y) — https://civicactions.com/contracting/ — last seen 2026-12-13
- **A11Y-38b0e820** `aria-landmarks` (semantica11y) — https://civicactions.com/feedback/ — last seen 2026-12-13
- **A11Y-e05ca20d** `aria-landmarks` (semantica11y) — https://civicactions.com/licensing/ — last seen 2026-12-13
- **A11Y-588b5d33** `aria-landmarks` (semantica11y) — https://civicactions.com/press/ — last seen 2026-12-13
- **A11Y-d2ad0b9e** `aria-landmarks` (semantica11y) — https://civicactions.com/privacy/ — last seen 2026-12-13
- **A11Y-4667c21a** `aria-landmarks` (semantica11y) — https://civicactions.com/styles/ — last seen 2026-12-13
- **A11Y-6506927d** `aria-landmarks` (semantica11y) — https://civicactions.com/sustainability/ — last seen 2026-12-13
- **A11Y-f736b9de** `aria-landmarks` (semantica11y) — https://civicactions.com/team/ — last seen 2026-12-13
- **A11Y-503d696c** `aria-landmarks` (semantica11y) — https://civicactions.com/case-studies/cms-design-challenge-mvp/ — last seen 2026-12-13
- **A11Y-e18ad65c** `aria-landmarks` (semantica11y) — https://civicactions.com/case-studies/cybergeek/ — last seen 2026-12-13
- **A11Y-68ab14b5** `aria-landmarks` (semantica11y) — https://civicactions.com/case-studies/dept-of-education-system-lifecycle-development-management/ — last seen 2026-12-13
- **A11Y-623aaedf** `aria-landmarks` (semantica11y) — https://civicactions.com/case-studies/Drupal-10/ — last seen 2026-12-13
- **A11Y-16291aba** `aria-landmarks` (semantica11y) — https://civicactions.com/case-studies/fcc-website-modernization/ — last seen 2026-12-13
- **A11Y-a6dd7e68** `aria-landmarks` (semantica11y) — https://civicactions.com/case-studies/georgia-workforce-open-data/ — last seen 2026-12-13
- **A11Y-f61118c8** `aria-landmarks` (semantica11y) — https://civicactions.com/case-studies/nsf-website-redesign/ — last seen 2026-12-13
- **A11Y-9fe64483** `aria-landmarks` (semantica11y) — https://civicactions.com/press/2/ — last seen 2026-12-13
- **A11Y-8db93c8e** `aria-landmarks` (semantica11y) — https://civicactions.com/press/2020-03-02-civicactions-wins-cms-contract/ — last seen 2026-12-13
- **A11Y-d17c6f0f** `aria-landmarks` (semantica11y) — https://civicactions.com/press/2020-08-14-civicactions-certified-to-deliver-ditap/ — last seen 2026-12-13
- **A11Y-1ad571e3** `aria-landmarks` (semantica11y) — https://civicactions.com/press/2020-11-09-civicactions-acquires-openconcept/ — last seen 2026-12-13
- **A11Y-ee89c92a** `aria-landmarks` (semantica11y) — https://civicactions.com/press/2021-05-03-civicactions-wins-nsf-recompete/ — last seen 2026-12-13
- **A11Y-f04c7dee** `aria-landmarks` (semantica11y) — https://civicactions.com/press/2021-05-11-civicactions-wins-department-of-ed-recompete/ — last seen 2026-12-13
- **A11Y-1eb28caf** `aria-landmarks` (semantica11y) — https://civicactions.com/press/2021-07-08-gsa-engages-civicactions-to-modernize-vpat/ — last seen 2026-12-13
- **A11Y-22779731** `aria-landmarks` (semantica11y) — https://civicactions.com/case-studies/nyc-metro-transit-digital-clocks/ — last seen 2026-12-13
- **A11Y-1c356e26** `aria-landmarks` (semantica11y) — https://civicactions.com/press/2022-01-05-civicactions-named-govtech-100-top-government-technology-companies-list/ — last seen 2026-12-13
- **A11Y-2055b3c6** `aria-landmarks` (semantica11y) — https://civicactions.com/press/2021-07-19-civicactions-announces-va-ditap-graduation/ — last seen 2026-12-13
- **A11Y-c97e8ad2** `aria-landmarks` (semantica11y) — https://civicactions.com/press/2024-07-09-CivicActions-Appoints-Mike-Gifford/ — last seen 2026-12-13
- **A11Y-a0db7b4a** `aria-landmarks` (semantica11y) — https://civicactions.com/case-studies/va-alt-text/ — last seen 2026-12-13
- **A11Y-25b0fec3** `aria-landmarks` (semantica11y) — https://civicactions.com/case-studies/va-cms-modernization/ — last seen 2026-12-13
- **A11Y-2df6cb93** `aria-landmarks` (semantica11y) — https://civicactions.com/press/2021-09-08-civicactions-announces-ditap-grads-across-federal-agencies/ — last seen 2026-12-13
- **A11Y-8a19df4d** `aria-landmarks` (semantica11y) — https://civicactions.com/press/3/ — last seen 2026-12-13
- **A11Y-6afa1bc5** `aria-landmarks` (semantica11y) — https://civicactions.com/case-studies/open-acr/ — last seen 2026-12-13
- **A11Y-3a03035e** `aria-landmarks` (semantica11y) — https://civicactions.com/press/2024-01-05-CivicActions-Partners-with-aamdsif/ — last seen 2026-12-13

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
| meta-refresh | **45** of 45 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/meta-refresh) |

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
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-020180B00086 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-097E7F868E63 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-139A2150E6D7 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-1528D0206B5F |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-1BDAA2EE0C19 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-205C2CB73D28 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-2DAC7E2DB7D1 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-37D8E6A90160 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-3980F2A88026 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-3B98B0D3F2CB |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-40B8A92D7158 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-49C1597D2E46 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-648419B92811 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-6C0AFA36FA91 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-75E289CA7E6E |

_Showing the first 20 of 50 patterns; see `patterns.csv` for all rows._

## 📊 Detailed Results

Complete scan results for all tested pages:

| Submitted URL | Final URL | Status | HTTP | Redirected | Time (ms) | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Duplicates | Notes |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| https://civicactions.com/ | https://civicactions.com/ | FAIL | 403 | no | 30229 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/accessibility-statement/ | https://civicactions.com/accessibility-statement/ | FAIL | 403 | no | 37403 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/press/2022-04-21-civicactions-announces-Ryerson-partnership-digital-accessibility/ | https://civicactions.com/press/2022-04-21-civicactions-announces-Ryerson-partnership-digital-accessibility/ | FAIL | 403 | no | 36093 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/services/ | https://civicactions.com/services/ | FAIL | 403 | no | 36013 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/services2/ | https://civicactions.com/services2/ | FAIL | 403 | no | 36040 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/case-studies/cms-web-experience-services/ | https://civicactions.com/case-studies/cms-web-experience-services/ | FAIL | 403 | no | 36043 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/contact/ | https://civicactions.com/contact/ | FAIL | 403 | no | 35978 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/press/2024-01-16-CivicActions-Announces-Impact-Report/ | https://civicactions.com/press/2024-01-16-CivicActions-Announces-Impact-Report/ | FAIL | 403 | no | 35959 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/services/ditap/ | https://civicactions.com/services/ditap/ | FAIL | 403 | no | 35938 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/services/ditap/register/ | https://civicactions.com/services/ditap/register/ | FAIL | 403 | no | 36005 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/case-studies/globalnet-platform-support/ | https://civicactions.com/case-studies/globalnet-platform-support/ | FAIL | 403 | no | 35979 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/careers/ | https://civicactions.com/careers/ | FAIL | 403 | no | 36032 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/case-studies/ | https://civicactions.com/case-studies/ | FAIL | 403 | no | 36033 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/contracting/ | https://civicactions.com/contracting/ | FAIL | 403 | no | 36088 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/feedback/ | https://civicactions.com/feedback/ | FAIL | 403 | no | 35956 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/licensing/ | https://civicactions.com/licensing/ | FAIL | 403 | no | 36013 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/press/ | https://civicactions.com/press/ | FAIL | 403 | no | 36056 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/privacy/ | https://civicactions.com/privacy/ | FAIL | 403 | no | 36075 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/styles/ | https://civicactions.com/styles/ | FAIL | 403 | no | 35970 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/sustainability/ | https://civicactions.com/sustainability/ | FAIL | 403 | no | 35975 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/team/ | https://civicactions.com/team/ | FAIL | 403 | no | 36032 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/case-studies/cms-design-challenge-mvp/ | https://civicactions.com/case-studies/cms-design-challenge-mvp/ | FAIL | 403 | no | 36019 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/case-studies/cybergeek/ | https://civicactions.com/case-studies/cybergeek/ | FAIL | 403 | no | 36045 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/case-studies/dept-of-education-system-lifecycle-development-management/ | https://civicactions.com/case-studies/dept-of-education-system-lifecycle-development-management/ | FAIL | 403 | no | 36074 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/case-studies/Drupal-10/ | https://civicactions.com/case-studies/Drupal-10/ | FAIL | 403 | no | 36012 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/case-studies/fcc-website-modernization/ | https://civicactions.com/case-studies/fcc-website-modernization/ | FAIL | 403 | no | 35987 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/case-studies/georgia-workforce-open-data/ | https://civicactions.com/case-studies/georgia-workforce-open-data/ | FAIL | 403 | no | 36076 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/case-studies/nsf-website-redesign/ | https://civicactions.com/case-studies/nsf-website-redesign/ | FAIL | 403 | no | 36007 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/press/2/ | https://civicactions.com/press/2/ | FAIL | 403 | no | 36047 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/press/2020-03-02-civicactions-wins-cms-contract/ | https://civicactions.com/press/2020-03-02-civicactions-wins-cms-contract/ | FAIL | 403 | no | 36093 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/press/2020-08-14-civicactions-certified-to-deliver-ditap/ | https://civicactions.com/press/2020-08-14-civicactions-certified-to-deliver-ditap/ | FAIL | 403 | no | 36034 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/press/2020-11-09-civicactions-acquires-openconcept/ | https://civicactions.com/press/2020-11-09-civicactions-acquires-openconcept/ | FAIL | 403 | no | 36013 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/press/2021-05-03-civicactions-wins-nsf-recompete/ | https://civicactions.com/press/2021-05-03-civicactions-wins-nsf-recompete/ | FAIL | 403 | no | 36055 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/press/2021-05-11-civicactions-wins-department-of-ed-recompete/ | https://civicactions.com/press/2021-05-11-civicactions-wins-department-of-ed-recompete/ | FAIL | 403 | no | 36062 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/press/2021-07-08-gsa-engages-civicactions-to-modernize-vpat/ | https://civicactions.com/press/2021-07-08-gsa-engages-civicactions-to-modernize-vpat/ | FAIL | 403 | no | 35997 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/case-studies/nyc-metro-transit-digital-clocks/ | https://civicactions.com/case-studies/nyc-metro-transit-digital-clocks/ | FAIL | 403 | no | 36077 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/press/2022-01-05-civicactions-named-govtech-100-top-government-technology-companies-list/ | https://civicactions.com/press/2022-01-05-civicactions-named-govtech-100-top-government-technology-companies-list/ | FAIL | 403 | no | 36053 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/press/2021-07-19-civicactions-announces-va-ditap-graduation/ | https://civicactions.com/press/2021-07-19-civicactions-announces-va-ditap-graduation/ | FAIL | 403 | no | 36039 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/press/2024-07-09-CivicActions-Appoints-Mike-Gifford/ | https://civicactions.com/press/2024-07-09-CivicActions-Appoints-Mike-Gifford/ | FAIL | 403 | no | 35938 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/case-studies/va-alt-text/ | https://civicactions.com/case-studies/va-alt-text/ | FAIL | 403 | no | 36128 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/case-studies/va-cms-modernization/ | https://civicactions.com/case-studies/va-cms-modernization/ | FAIL | 403 | no | 35974 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/press/2021-09-08-civicactions-announces-ditap-grads-across-federal-agencies/ | https://civicactions.com/press/2021-09-08-civicactions-announces-ditap-grads-across-federal-agencies/ | FAIL | 403 | no | 35953 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/press/3/ | https://civicactions.com/press/3/ | FAIL | 403 | no | 36020 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/case-studies/open-acr/ | https://civicactions.com/case-studies/open-acr/ | FAIL | 403 | no | 35886 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://civicactions.com/press/2024-01-05-CivicActions-Partners-with-aamdsif/ | https://civicactions.com/press/2024-01-05-CivicActions-Partners-with-aamdsif/ | FAIL | 403 | no | 35994 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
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

- Target: `dom:v1:89c581768b85543c469fce37d4593a7401efa3b077c0b8c9f011f889d5fd897a:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:fba3b33fa16c5a9da2d2a04f29b609d99ffa65e58100362c3518165eb3f23246:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:ad8c1752cc068d292126dac36197b2d7e07f01ff92ee2fa47ebf211aaace0dd3:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:b501401e99584cb367631283479bceca66185b0b9f00a9962129953df05620d7:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:e6f0e4433b45e5f8102453bbc2ca145b72732bb399218061d7623548c6cb0c5f:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:331353b34a1c14ed9d8f5e201bb2d82550c6252cc4ef0e0342d7ce930ebf2924:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:7eabccf19a77c0c8886619a891cc122e50c8b0d8e9a1c466351e9b0ae0c798dc:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:51f889b06d7b31ee391951ed87fd07a17df5c6aa46828d587dc53bbc78b13d28:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:9422064ecb56e8ac6598a5fda673818aa028b32fe476a11abd4afd0c65df5fe7:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:8deda7449d824f399112883c30f1fe59bdee8ea6d37ce7cb708207591e5c2da7:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:4660e18b3f7fe3e782f210025bdb5c95e6b14673eb81025ed9a7150068e38994:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:750680cde175111181242386366f6935e49e385c05e4d93b44e0eefb8330a73b:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:69cca9068c9bb30f64947ec1e17dd41f0eaac7f1979f21c7777eb252376e0bea:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:60cebb0a79751e04e7c2419ee1cecd0632109ad475f269acbf49f785f3f62424:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:71b7bfe22de4f6129ea8340ab03a64647d752feaaa50f99d2ad718f40a3ca39e:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:255fbf571a295f4e77731a7a391d78fc6e1660fa532f5a484ab989ffa407ba5d:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:9cda2f6a02f9f63614d11f6c4e419aa2a7b5877285654b1742e50b3961a948fd:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:bf81bd054d9f5ff571f3f9a29ba9b6a319e8da7b348686d2b0e52650d117f328:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:2b6d9af04d06de2cf7547c847eef1774c9f97dec7103cf4b7d59b51414d2eca9:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:0bd346b6e65c2f94849fcf3378e699746094f1da9dfc112eb4ee4724ed3d9c51:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:ffdf84812c66e7d6c83ef937867acb50c284fba5fd5e1ddb9a505dc7cc25be20:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:4fb1ef3f193029198cef43890ebd7e78a9a14c6b45b3726a1226d5d32619d9af:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:e3e8bc7287a328726b9436d831368cc009a98889ff8462de137599df7f27b9b4:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:1d79c08e36bd44300c349071667dd00f9dbb39a5fb8b760f0685573ccc5411ee:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:1781dd481ec98524e9a1f8c75519da16a5e66977374330c5ac21c52c96baf30e:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:8e7d00e998de42d5f385f708f3d4931bcf23f98dd3352a1f7f5bc15870e390d6:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:49cfbca0394bc33663e20251e445af7e3bc7e55bb145ec89c97c2bbb52405333:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:b11129a6befabd1d1375341e34a7fc65ce2c9d9b8858bd7629a0cf0341d05186:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:470c42c3d33c849b3b63d981b9c0faa1c321bb9254c91d7568d726e326417f70:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:dfa5b661bcbebcf297fd8334ea90ca0b68da90f4a9f12d82ea83f106455b2c5c:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:feaf6c828e8648687550b0ae5c06436e53220e7b713efb65f14dad56a9d8b595:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:29fb1e8fdaddb91e1688df7a7cdc1713052a75a79f86149629f9a1de2c189a39:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:7cf3efc362068caadf80e1d78425e72b9f472da676b167b1349baff6809a3615:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:de4c028b1b9e0cee8421c17858e8bbffdf24eb0911b8556f3070af249bff0fec:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:1d89d49711c41e9db8115a86502b6be0a7e1dba25bcf7bd1125d4d41b9b7422c:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:e7ff980719d69adf2a0a361b5353aa90bdaa0857ed49caaf49c34d672ab19d56:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:494b0b4e0e2ccc953e001ac2436cd5a2aeefdb58083a4152717af93b28f077e6:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:b380785e5af8a44788ddf5d650aba867c1930a996618abd2a8af1b6cfedbf442:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:d51bfd19b13aa81ff505ed3c3e81bd8c5a20e31cd04c3dede2fffc5faa1ecc40:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:1acf67c6de6890983193b7c96252e5b9d01155991c3c41239e13cf1d25ac84ab:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:d61226562eab5adfb5f7c93a6c4d78fcb09d63955288e6f8f3ab7cb4e50fd6fd:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:235bb2986a91e57278f3af1ff0b2de76dbdc4e71891346e4e4babcc55b2f2c96:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:55905aefd810d65cc0c13494bd1b3d9f24e4b12da04f93bb8f3902e846cd47fe:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:dbac509067c4a02bc4b36e438fc5fb5b87140ce27433bc7f2b501a62c0088d9e:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:0a3fd2c54fb7b40d2a5ea83c9d10cbb2870b493ca8551505b5d2031d466f3603:/html[1]/head[1]/meta[6]` (resolved)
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
  - Target: `dom:v1:1acf67c6de6890983193b7c96252e5b9d01155991c3c41239e13cf1d25ac84ab:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/case-studies/cms-design-challenge-mvp/
  - Target: `dom:v1:e6f0e4433b45e5f8102453bbc2ca145b72732bb399218061d7623548c6cb0c5f:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/case-studies/Drupal-10/
  - Target: `dom:v1:9422064ecb56e8ac6598a5fda673818aa028b32fe476a11abd4afd0c65df5fe7:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/press/2020-03-02-civicactions-wins-cms-contract/
  - Target: `dom:v1:1d79c08e36bd44300c349071667dd00f9dbb39a5fb8b760f0685573ccc5411ee:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/contact/
  - Target: `dom:v1:bf81bd054d9f5ff571f3f9a29ba9b6a319e8da7b348686d2b0e52650d117f328:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/press/
  - Target: `dom:v1:4fb1ef3f193029198cef43890ebd7e78a9a14c6b45b3726a1226d5d32619d9af:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/press/2022-01-05-civicactions-named-govtech-100-top-government-technology-companies-list/
  - Target: `dom:v1:29fb1e8fdaddb91e1688df7a7cdc1713052a75a79f86149629f9a1de2c189a39:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/team/
  - Target: `dom:v1:0a3fd2c54fb7b40d2a5ea83c9d10cbb2870b493ca8551505b5d2031d466f3603:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/
  - Target: `dom:v1:89c581768b85543c469fce37d4593a7401efa3b077c0b8c9f011f889d5fd897a:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/press/2021-07-19-civicactions-announces-va-ditap-graduation/
  - Target: `dom:v1:dfa5b661bcbebcf297fd8334ea90ca0b68da90f4a9f12d82ea83f106455b2c5c:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/services2/
  - Target: `dom:v1:235bb2986a91e57278f3af1ff0b2de76dbdc4e71891346e4e4babcc55b2f2c96:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/press/2021-09-08-civicactions-announces-ditap-grads-across-federal-agencies/
  - Target: `dom:v1:feaf6c828e8648687550b0ae5c06436e53220e7b713efb65f14dad56a9d8b595:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/press/2021-05-03-civicactions-wins-nsf-recompete/
  - Target: `dom:v1:49cfbca0394bc33663e20251e445af7e3bc7e55bb145ec89c97c2bbb52405333:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/licensing/
  - Target: `dom:v1:ffdf84812c66e7d6c83ef937867acb50c284fba5fd5e1ddb9a505dc7cc25be20:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/press/2024-07-09-CivicActions-Appoints-Mike-Gifford/
  - Target: `dom:v1:e7ff980719d69adf2a0a361b5353aa90bdaa0857ed49caaf49c34d672ab19d56:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/privacy/
  - Target: `dom:v1:b380785e5af8a44788ddf5d650aba867c1930a996618abd2a8af1b6cfedbf442:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/services/ditap/register/
  - Target: `dom:v1:d61226562eab5adfb5f7c93a6c4d78fcb09d63955288e6f8f3ab7cb4e50fd6fd:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/case-studies/nyc-metro-transit-digital-clocks/
  - Target: `dom:v1:60cebb0a79751e04e7c2419ee1cecd0632109ad475f269acbf49f785f3f62424:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/press/3/
  - Target: `dom:v1:494b0b4e0e2ccc953e001ac2436cd5a2aeefdb58083a4152717af93b28f077e6:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/case-studies/cms-web-experience-services/
  - Target: `dom:v1:331353b34a1c14ed9d8f5e201bb2d82550c6252cc4ef0e0342d7ce930ebf2924:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/accessibility-statement/
  - Target: `dom:v1:fba3b33fa16c5a9da2d2a04f29b609d99ffa65e58100362c3518165eb3f23246:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/case-studies/nsf-website-redesign/
  - Target: `dom:v1:69cca9068c9bb30f64947ec1e17dd41f0eaac7f1979f21c7777eb252376e0bea:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/sustainability/
  - Target: `dom:v1:dbac509067c4a02bc4b36e438fc5fb5b87140ce27433bc7f2b501a62c0088d9e:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/press/2020-11-09-civicactions-acquires-openconcept/
  - Target: `dom:v1:8e7d00e998de42d5f385f708f3d4931bcf23f98dd3352a1f7f5bc15870e390d6:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/case-studies/fcc-website-modernization/
  - Target: `dom:v1:8deda7449d824f399112883c30f1fe59bdee8ea6d37ce7cb708207591e5c2da7:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/case-studies/va-cms-modernization/
  - Target: `dom:v1:9cda2f6a02f9f63614d11f6c4e419aa2a7b5877285654b1742e50b3961a948fd:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/contracting/
  - Target: `dom:v1:2b6d9af04d06de2cf7547c847eef1774c9f97dec7103cf4b7d59b51414d2eca9:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/case-studies/cybergeek/
  - Target: `dom:v1:7eabccf19a77c0c8886619a891cc122e50c8b0d8e9a1c466351e9b0ae0c798dc:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/styles/
  - Target: `dom:v1:55905aefd810d65cc0c13494bd1b3d9f24e4b12da04f93bb8f3902e846cd47fe:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/case-studies/dept-of-education-system-lifecycle-development-management/
  - Target: `dom:v1:51f889b06d7b31ee391951ed87fd07a17df5c6aa46828d587dc53bbc78b13d28:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/press/2024-01-05-CivicActions-Partners-with-aamdsif/
  - Target: `dom:v1:de4c028b1b9e0cee8421c17858e8bbffdf24eb0911b8556f3070af249bff0fec:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/press/2020-08-14-civicactions-certified-to-deliver-ditap/
  - Target: `dom:v1:1781dd481ec98524e9a1f8c75519da16a5e66977374330c5ac21c52c96baf30e:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/case-studies/va-alt-text/
  - Target: `dom:v1:255fbf571a295f4e77731a7a391d78fc6e1660fa532f5a484ab989ffa407ba5d:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/case-studies/open-acr/
  - Target: `dom:v1:71b7bfe22de4f6129ea8340ab03a64647d752feaaa50f99d2ad718f40a3ca39e:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/press/2021-07-08-gsa-engages-civicactions-to-modernize-vpat/
  - Target: `dom:v1:470c42c3d33c849b3b63d981b9c0faa1c321bb9254c91d7568d726e326417f70:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/case-studies/
  - Target: `dom:v1:b501401e99584cb367631283479bceca66185b0b9f00a9962129953df05620d7:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/services/
  - Target: `dom:v1:d51bfd19b13aa81ff505ed3c3e81bd8c5a20e31cd04c3dede2fffc5faa1ecc40:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/press/2024-01-16-CivicActions-Announces-Impact-Report/
  - Target: `dom:v1:1d89d49711c41e9db8115a86502b6be0a7e1dba25bcf7bd1125d4d41b9b7422c:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/careers/
  - Target: `dom:v1:ad8c1752cc068d292126dac36197b2d7e07f01ff92ee2fa47ebf211aaace0dd3:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/press/2/
  - Target: `dom:v1:e3e8bc7287a328726b9436d831368cc009a98889ff8462de137599df7f27b9b4:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/case-studies/georgia-workforce-open-data/
  - Target: `dom:v1:4660e18b3f7fe3e782f210025bdb5c95e6b14673eb81025ed9a7150068e38994:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/press/2021-05-11-civicactions-wins-department-of-ed-recompete/
  - Target: `dom:v1:b11129a6befabd1d1375341e34a7fc65ce2c9d9b8858bd7629a0cf0341d05186:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/press/2022-04-21-civicactions-announces-Ryerson-partnership-digital-accessibility/
  - Target: `dom:v1:7cf3efc362068caadf80e1d78425e72b9f472da676b167b1349baff6809a3615:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/case-studies/globalnet-platform-support/
  - Target: `dom:v1:750680cde175111181242386366f6935e49e385c05e4d93b44e0eefb8330a73b:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bisz58 — https://civicactions.com/feedback/
  - Target: `dom:v1:0bd346b6e65c2f94849fcf3378e699746094f1da9dfc112eb4ee4724ed3d9c51:/html[1]/head[1]/meta[6]`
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
