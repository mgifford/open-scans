# Scan Report: https://www.toronto.ca/

- Issue: https://github.com/mgifford/open-scans/issues/473
- Submitted by: mgifford
- Scanned at: 2026-12-25T19:11:54.631Z
- Engines requested: axe, AccessLint
- Engines executed: axe, AccessLint
- Observed engine versions: axe 4.14.0, AccessLint 0.17.0
## What these findings are

Automated findings are potential accessibility issues, not a complete assessment of WCAG conformance.
More reported findings do not necessarily indicate better testing. Some findings require human review,
and some may be advisories or incorrect results.

- Engine observations: 291
- Unique reported occurrences: 291
- Unique remediation opportunities: 26
- Reported potential failures: 291
- Advisories: 0
- Findings needing review: 0
- Unresolved observations: 284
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

- Scan duration: 24.6 minutes
- Total URLs submitted: 50
- Accepted public URLs: 50
- Rejected URLs: 0
- 🎨 **Accessibility personalization (CSS media queries):**
  - 🌙 Dark mode: None of the scanned URLs support `prefers-color-scheme: dark`
  - ⚡ **Reduced motion:** 48 of 50 URLs (96%) support `prefers-reduced-motion: reduce`
  - 🔍 High contrast: None of the scanned URLs support `prefers-contrast: more`
  - 🖥️ Forced colors: None of the scanned URLs support `forced-colors: active`
  - 🪟 Reduced transparency: None of the scanned URLs support `prefers-reduced-transparency: reduce`
- ALFA outcomes: 0 passed, 0 failed, 0 cantTell, 0 inapplicable
- axe outcomes: 26847 passed, 115 failed, 326 cantTell, 2460 inapplicable
- Equal Access outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- AccessLint outcomes: 4524 passed, 176 failed (176 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- Sa11y outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 warnings, 0 cantTell, 0 inapplicable
- Reflow risk outcomes (WCAG 1.4.10, indicator only — not a conformance verdict): 1 failed, 0 potential, 49 passed, 0 cantTell, 0 not executed
- Semantica11y outcomes (semantic HTML/ARIA suggestions, kept separate from WCAG violation counts): 337 errors, 275 warnings, 3 suggestions, 0 not executed
- Repeated observations within one engine: 0 (never merged across engines)
- Raw engine observations retained: 291
- Observations with unresolved or ambiguous targets: 3
- Correlated issues (2+ engines, same resolved target): 2 (0 ACT-verified, 0 inferred)
- Single-engine findings: 3; target disagreements: 1
- Related but distinct: 0; not comparable: 0

## 🔄 Changes Since Last Scan

- 🆕 **184 new unique issue(s)** detected for the first time in this scan
- ✅ **1767 previously-tracked issue(s)** not detected in this scan (not necessarily resolved — see below)

### 🆕 New Issues

- **A11Y-8aefc7c1** `rule:navigable/page-has-heading-one|light` (accesslint) — https://www.toronto.ca/
- **A11Y-1c499ba0** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/
- **A11Y-be47e980** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/
- **A11Y-382ccd7d** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.toronto.ca/sitemap.html
- **A11Y-387eb116** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.toronto.ca/sitemap.html
- **A11Y-009fc545** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.toronto.ca/sitemap.html
- **A11Y-a4dc1593** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.toronto.ca/sitemap.html
- **A11Y-9b5c51cc** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.toronto.ca/sitemap.html
- **A11Y-7b45470a** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.toronto.ca/sitemap.html
- **A11Y-fa3e4139** `rule:landmarks/landmark-main|light` (accesslint) — https://www.toronto.ca/sitemap.html
- **A11Y-1345b8a9** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/sitemap.html
- **A11Y-a2757a11** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/sitemap.html
- **A11Y-2adb28a0** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/sitemap.html
- **A11Y-3453fe6c** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/sitemap.html
- **A11Y-d5cab6a7** `rule:readable/html-has-lang|light` (accesslint) — https://www.toronto.ca/sitemap.html
- **A11Y-e1e0b9cc** `rule:distinguishable/color-contrast|light` (accesslint) — https://jobs.toronto.ca/jobsatcity/
- **A11Y-eab1d1a9** `rule:distinguishable/color-contrast|light` (accesslint) — https://jobs.toronto.ca/jobsatcity/
- **A11Y-cd144991** `rule:keyboard-accessible/tabindex|light` (accesslint) — https://jobs.toronto.ca/jobsatcity/
- **A11Y-cf0cf834** `rule:keyboard-accessible/tabindex|light` (accesslint) — https://jobs.toronto.ca/jobsatcity/
- **A11Y-f89a4446** `rule:landmarks/region|light` (accesslint) — https://jobs.toronto.ca/jobsatcity/
- **A11Y-a1013a8e** `rule:labels-and-names/label-content-mismatch|light` (accesslint) — https://jobs.toronto.ca/jobsatcity/
- **A11Y-25755b04** `rule:labels-and-names/label-content-mismatch|light` (accesslint) — https://jobs.toronto.ca/jobsatcity/
- **A11Y-51af88cb** `rule:labels-and-names/label-content-mismatch|light` (accesslint) — https://jobs.toronto.ca/jobsatcity/
- **A11Y-07083176** `rule:labels-and-names/duplicate-id-aria|light` (accesslint) — https://jobs.toronto.ca/jobsatcity/
- **A11Y-7caddddb** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/home/privacy/
- **A11Y-17be7482** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/home/privacy/
- **A11Y-5a19523a** `rule:navigable/heading-order|light` (accesslint) — https://www.toronto.ca/home/contact-us/
- **A11Y-781d1698** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/home/contact-us/
- **A11Y-d61ac2c4** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/home/contact-us/
- **A11Y-555c576f** `rule:landmarks/landmark-main|light` (accesslint) — https://www.toronto.ca/home/311-toronto-at-your-service/
- **A11Y-ee11f464** `rule:landmarks/no-duplicate-main|light` (accesslint) — https://www.toronto.ca/home/311-toronto-at-your-service/
- **A11Y-b5b08bea** `rule:landmarks/main-is-top-level|light` (accesslint) — https://www.toronto.ca/home/311-toronto-at-your-service/
- **A11Y-07cf891d** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/home/311-toronto-at-your-service/
- **A11Y-7d0794e4** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/home/311-toronto-at-your-service/
- **A11Y-12b435bf** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/home/311-toronto-at-your-service/
- **A11Y-3b54971a** `rule:labels-and-names/frame-title-unique|light` (accesslint) — https://www.toronto.ca/home/311-toronto-at-your-service/
- **A11Y-3b46a903** `rule:labels-and-names/label-content-mismatch|light` (accesslint) — https://www.toronto.ca/home/311-toronto-at-your-service/
- **A11Y-03c996b2** `rule:labels-and-names/duplicate-id-aria|light` (accesslint) — https://www.toronto.ca/home/311-toronto-at-your-service/
- **A11Y-5852a8c3** `rule:labels-and-names/duplicate-id-aria|light` (accesslint) — https://www.toronto.ca/home/311-toronto-at-your-service/
- **A11Y-752d1125** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/services-payments/
- **A11Y-9dc299bb** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/services-payments/
- **A11Y-181e65e7** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/community-people/
- **A11Y-06eb3b67** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/community-people/
- **A11Y-97a06c95** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/explore-enjoy/
- **A11Y-27f92df5** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/explore-enjoy/
- **A11Y-5f0150cd** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/business-economy/
- **A11Y-3ef72423** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/business-economy/
- **A11Y-56b31e97** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/city-government/
- **A11Y-641d8e06** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/city-government/
- **A11Y-9d149e56** `rule:navigable/heading-order|light` (accesslint) — https://www.toronto.ca/services-payments/building-construction/
- **A11Y-0a88bfbd** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/services-payments/building-construction/
- **A11Y-b3c3abd8** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/services-payments/building-construction/
- **A11Y-e765c735** `rule:navigable/heading-order|light` (accesslint) — https://www.toronto.ca/services-payments/venues-facilities-bookings/
- **A11Y-4d986bf8** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/services-payments/venues-facilities-bookings/
- **A11Y-3142bab0** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/services-payments/venues-facilities-bookings/
- **A11Y-fb052983** `rule:navigable/heading-order|light` (accesslint) — https://www.toronto.ca/services-payments/grants-incentives-rebates/
- **A11Y-c05e7ac3** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/services-payments/grants-incentives-rebates/
- **A11Y-7e5b8bf1** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/services-payments/grants-incentives-rebates/
- **A11Y-54faf5ad** `rule:text-alternatives/image-alt-words|light` (accesslint) — https://www.toronto.ca/services-payments/permits-licences-bylaws/
- **A11Y-1e525308** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/services-payments/permits-licences-bylaws/
- **A11Y-8b71650d** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/services-payments/permits-licences-bylaws/
- **A11Y-a3b263ec** `rule:heading-order|light` (axe) — https://www.toronto.ca/services-payments/property-taxes-utilities/
- **A11Y-f72376bb** `rule:text-alternatives/image-alt-words|light` (accesslint) — https://www.toronto.ca/services-payments/property-taxes-utilities/
- **A11Y-e9d26387** `rule:navigable/heading-order|light` (accesslint) — https://www.toronto.ca/services-payments/property-taxes-utilities/
- **A11Y-eb78c4e3** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/services-payments/property-taxes-utilities/
- **A11Y-fd0bd874** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/services-payments/property-taxes-utilities/
- **A11Y-160dbc39** `rule:navigable/heading-order|light` (accesslint) — https://www.toronto.ca/services-payments/recycling-organics-garbage/
- **A11Y-3edaf8c5** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/services-payments/recycling-organics-garbage/
- **A11Y-3c5a7baf** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/services-payments/recycling-organics-garbage/
- **A11Y-650a1c7e** `rule:text-alternatives/image-alt-words|light` (accesslint) — https://www.toronto.ca/services-payments/streets-parking-transportation/
- **A11Y-bb43848f** `rule:navigable/heading-order|light` (accesslint) — https://www.toronto.ca/services-payments/streets-parking-transportation/
- **A11Y-50a295a6** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/services-payments/streets-parking-transportation/
- **A11Y-7cfee97a** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/services-payments/streets-parking-transportation/
- **A11Y-ea2563c1** `rule:navigable/heading-order|light` (accesslint) — https://www.toronto.ca/services-payments/tickets-fines-penalties/
- **A11Y-c61d57b8** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/services-payments/tickets-fines-penalties/
- **A11Y-617c578b** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/services-payments/tickets-fines-penalties/
- **A11Y-648719f4** `rule:navigable/heading-order|light` (accesslint) — https://www.toronto.ca/services-payments/water-environment/
- **A11Y-5ae4a54f** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/services-payments/water-environment/
- **A11Y-8925aa8f** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/services-payments/water-environment/
- **A11Y-ff9194d2** `rule:navigable/heading-order|light` (accesslint) — https://www.toronto.ca/community-people/animals-pets/
- **A11Y-ad1ab866** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/community-people/animals-pets/
- **A11Y-e92b2e5b** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/community-people/animals-pets/
- **A11Y-d2ba0af3** `rule:navigable/heading-order|light` (accesslint) — https://www.toronto.ca/community-people/children-parenting/
- **A11Y-05f0129b** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/community-people/children-parenting/
- **A11Y-5797359c** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/community-people/children-parenting/
- **A11Y-3563f52a** `rule:navigable/heading-order|light` (accesslint) — https://www.toronto.ca/community-people/employment-social-support/
- **A11Y-709e2e47** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/community-people/employment-social-support/
- **A11Y-363cacb9** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/community-people/employment-social-support/
- **A11Y-a3b84d07** `rule:navigable/heading-order|light` (accesslint) — https://www.toronto.ca/community-people/get-involved/
- **A11Y-7dc3c6e0** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/community-people/get-involved/
- **A11Y-7f2cb93f** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/community-people/get-involved/
- **A11Y-4dd39360** `rule:navigable/heading-order|light` (accesslint) — https://www.toronto.ca/community-people/health-wellness-care/
- **A11Y-1456e117** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/community-people/health-wellness-care/
- **A11Y-ab29d2ee** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/community-people/health-wellness-care/
- **A11Y-2f04f7ab** `rule:reflow-risk|light` (reflowRisk) — https://www.toronto.ca/community-people/health-wellness-care/
- **A11Y-07b071ba** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/community-people/housing-shelter/
- **A11Y-4469b5ee** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/community-people/housing-shelter/
- **A11Y-24bd2a02** `rule:navigable/heading-order|light` (accesslint) — https://www.toronto.ca/community-people/public-safety-alerts/
- **A11Y-f3059d19** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/community-people/public-safety-alerts/
- **A11Y-59a0a40f** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/community-people/public-safety-alerts/
- **A11Y-6af4b7cc** `rule:navigable/heading-order|light` (accesslint) — https://www.toronto.ca/business-economy/small-businesses-startups/
- **A11Y-eb2d4c96** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/business-economy/small-businesses-startups/
- **A11Y-b09376c0** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/business-economy/small-businesses-startups/
- **A11Y-e0ac5539** `rule:navigable/heading-order|light` (accesslint) — https://www.toronto.ca/business-economy/doing-business-with-the-city/
- **A11Y-703c204a** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/business-economy/doing-business-with-the-city/
- **A11Y-2f772195** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/business-economy/doing-business-with-the-city/
- **A11Y-d66da842** `rule:navigable/heading-order|light` (accesslint) — https://www.toronto.ca/business-economy/industry-sector-support/
- **A11Y-86df7ee5** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/business-economy/industry-sector-support/
- **A11Y-f4c7ec0b** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/business-economy/industry-sector-support/
- **A11Y-6c054d6a** `rule:navigable/heading-order|light` (accesslint) — https://www.toronto.ca/business-economy/partnerships-sponsorships-donations/
- **A11Y-6c0d2cfe** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/business-economy/partnerships-sponsorships-donations/
- **A11Y-e49510fa** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/business-economy/partnerships-sponsorships-donations/
- **A11Y-9961a0c3** `rule:navigable/heading-order|light` (accesslint) — https://www.toronto.ca/explore-enjoy/festivals-events/
- **A11Y-2e47d3ce** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/explore-enjoy/festivals-events/
- **A11Y-0fcb3897** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/explore-enjoy/festivals-events/
- **A11Y-8baea871** `rule:navigable/heading-order|light` (accesslint) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/
- **A11Y-1e5e52ef** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/
- **A11Y-de893321** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/
- **A11Y-1323a656** `rule:navigable/heading-order|light` (accesslint) — https://www.toronto.ca/explore-enjoy/history-art-culture/
- **A11Y-4f8a048d** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/explore-enjoy/history-art-culture/
- **A11Y-fc07eb6f** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/explore-enjoy/history-art-culture/
- **A11Y-071a02f8** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/explore-enjoy/parks-recreation/
- **A11Y-dbdcd36b** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/explore-enjoy/parks-recreation/
- **A11Y-c82809d1** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/explore-enjoy/visitor-toronto/
- **A11Y-5fd804a9** `rule:navigable/heading-order|light` (accesslint) — https://www.toronto.ca/city-government/accessibility-human-rights/
- **A11Y-0ce395d9** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/city-government/accessibility-human-rights/
- **A11Y-6024b564** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/city-government/accessibility-human-rights/
- **A11Y-5b003391** `rule:navigable/heading-order|light` (accesslint) — https://www.toronto.ca/city-government/accountability-operations-customer-service/
- **A11Y-c9f4a6db** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/city-government/accountability-operations-customer-service/
- **A11Y-0ffa2b2f** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/city-government/accountability-operations-customer-service/
- **A11Y-504e6991** `rule:navigable/heading-order|light` (accesslint) — https://www.toronto.ca/city-government/awards-tributes/
- **A11Y-a578f554** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/city-government/awards-tributes/
- **A11Y-fa0a0380** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/city-government/awards-tributes/
- **A11Y-536119f9** `rule:navigable/heading-order|light` (accesslint) — https://www.toronto.ca/city-government/budget-finances/
- **A11Y-ba5adcaf** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/city-government/budget-finances/
- **A11Y-e2c70763** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/city-government/budget-finances/
- **A11Y-d05a0d38** `rule:navigable/heading-order|light` (accesslint) — https://www.toronto.ca/city-government/council/
- **A11Y-0cff9eba** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/city-government/council/
- **A11Y-906d9843** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/city-government/council/
- **A11Y-6760eb78** `rule:navigable/heading-order|light` (accesslint) — https://www.toronto.ca/city-government/data-research-maps/
- **A11Y-529dfc1a** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/city-government/data-research-maps/
- **A11Y-98f86247** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/city-government/data-research-maps/
- **A11Y-d7776430** `rule:heading-order|light` (axe) — https://www.toronto.ca/city-government/elections/
- **A11Y-dc013aec** `rule:navigable/heading-order|light` (accesslint) — https://www.toronto.ca/city-government/elections/
- **A11Y-0fb52938** `rule:navigable/heading-order|light` (accesslint) — https://www.toronto.ca/city-government/elections/
- **A11Y-7d4ac338** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/city-government/elections/
- **A11Y-36a2676b** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/city-government/elections/
- **A11Y-e69e986f** `rule:heading-hierarchy|light` (semantica11y) — https://www.toronto.ca/city-government/elections/
- **A11Y-f65c9bf2** `rule:navigable/heading-order|light` (accesslint) — https://www.toronto.ca/city-government/planning-development/
- **A11Y-f7392f4d** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/city-government/planning-development/
- **A11Y-a896bc0b** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/city-government/planning-development/
- **A11Y-fb0fe697** `rule:navigable/heading-order|light` (accesslint) — https://www.toronto.ca/home/translate/
- **A11Y-017599d8** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/home/translate/
- **A11Y-c3a53fc1** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/home/translate/
- **A11Y-2fc4cf26** `rule:labels-and-names/form-label|light` (accesslint) — https://www.toronto.ca/home/translate/
- **A11Y-227643e0** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/home/copyright-information/
- **A11Y-39fa00db** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/home/copyright-information/
- **A11Y-e3dbcb3f** `rule:navigable/heading-order|light` (accesslint) — https://www.toronto.ca/business-economy/grow-invest-trade/
- **A11Y-561be3bf** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/business-economy/grow-invest-trade/
- **A11Y-1d3de9ab** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/business-economy/grow-invest-trade/
- **A11Y-2625b80d** `rule:adaptable/list-children|light` (accesslint) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/
- **A11Y-779f8117** `rule:navigable/heading-order|light` (accesslint) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/
- **A11Y-361d0c5d** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/
- **A11Y-86e4540d** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/
- **A11Y-6d92c9ec** `rule:aria-expanded|light` (semantica11y) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/
- **A11Y-a641529d** `rule:aria-expanded|light` (semantica11y) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/
- **A11Y-40da7414** `rule:aria-expanded|light` (semantica11y) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/
- **A11Y-e993a79a** `rule:aria-expanded|light` (semantica11y) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/
- **A11Y-16f991b1** `rule:keyboard-accessible/focus-order|light` (accesslint) — https://www.toronto.ca/business-economy/business-improvement-areas/
- **A11Y-32f343bb** `rule:keyboard-accessible/focus-order|light` (accesslint) — https://www.toronto.ca/business-economy/business-improvement-areas/
- **A11Y-29cb7e84** `rule:keyboard-accessible/focus-order|light` (accesslint) — https://www.toronto.ca/business-economy/business-improvement-areas/
- **A11Y-9695600b** `rule:keyboard-accessible/focus-order|light` (accesslint) — https://www.toronto.ca/business-economy/business-improvement-areas/
- **A11Y-3e75b5f2** `rule:keyboard-accessible/focus-order|light` (accesslint) — https://www.toronto.ca/business-economy/business-improvement-areas/
- **A11Y-68b4fdd3** `rule:keyboard-accessible/focus-order|light` (accesslint) — https://www.toronto.ca/business-economy/business-improvement-areas/
- **A11Y-5a0aea87** `rule:keyboard-accessible/focus-order|light` (accesslint) — https://www.toronto.ca/business-economy/business-improvement-areas/
- **A11Y-034487e4** `rule:keyboard-accessible/focus-order|light` (accesslint) — https://www.toronto.ca/business-economy/business-improvement-areas/
- **A11Y-edb12d6b** `rule:keyboard-accessible/focus-order|light` (accesslint) — https://www.toronto.ca/business-economy/business-improvement-areas/
- **A11Y-51489df2** `rule:keyboard-accessible/focus-order|light` (accesslint) — https://www.toronto.ca/business-economy/business-improvement-areas/
- **A11Y-a3c953c3** `rule:navigable/heading-order|light` (accesslint) — https://www.toronto.ca/business-economy/business-improvement-areas/
- **A11Y-4c62f4e5** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/business-economy/business-improvement-areas/
- **A11Y-e54242cf** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/business-economy/business-improvement-areas/
- **A11Y-e1321da7** `rule:navigable/heading-order|light` (accesslint) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/
- **A11Y-feaedf93** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/
- **A11Y-12076a8f** `rule:landmarks/region|light` (accesslint) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/

### ✅ Not Observed in This Scan

_Absence from this scan is not proof of resolution — the page may not have loaded, the rule may not have run, or the element may have moved. Retest and verify before closing the tracked issue._

- **A11Y-ff0eeb68** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/ — last seen 2026-12-13
- **A11Y-c83270d0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/ — last seen 2026-12-13
- **A11Y-90c5cfe8** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/ — last seen 2026-12-13
- **A11Y-32d9ff90** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/ — last seen 2026-12-13
- **A11Y-b39b9212** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/ — last seen 2026-12-13
- **A11Y-9cc87515** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/ — last seen 2026-12-13
- **A11Y-e0f20b29** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/ — last seen 2026-12-13
- **A11Y-44873840** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/ — last seen 2026-12-13
- **A11Y-651ec5f7** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/ — last seen 2026-12-13
- **A11Y-7d19485f** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/ — last seen 2026-12-13
- **A11Y-11a78de7** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/ — last seen 2026-12-13
- **A11Y-b3084bbb** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/ — last seen 2026-12-13
- **A11Y-faa2c5f6** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/ — last seen 2026-12-13
- **A11Y-a00f9358** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/ — last seen 2026-12-13
- **A11Y-4d01e570** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/ — last seen 2026-12-13
- **A11Y-d45f1fe2** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/ — last seen 2026-12-13
- **A11Y-e746256e** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/ — last seen 2026-12-13
- **A11Y-6c33f98e** `https://alfa.siteimprove.com/rules/sia-r74` (alfa) — https://www.toronto.ca/ — last seen 2026-12-13
- **A11Y-714df22c** `https://alfa.siteimprove.com/rules/sia-r78` (alfa) — https://www.toronto.ca/ — last seen 2026-12-13
- **A11Y-0e1bd13e** `https://alfa.siteimprove.com/rules/sia-r78` (alfa) — https://www.toronto.ca/ — last seen 2026-12-13
- **A11Y-337091fb** `https://alfa.siteimprove.com/rules/sia-r78` (alfa) — https://www.toronto.ca/ — last seen 2026-12-13
- **A11Y-6cf77d6b** `https://alfa.siteimprove.com/rules/sia-r78` (alfa) — https://www.toronto.ca/ — last seen 2026-12-13
- **A11Y-7dc17de2** `https://alfa.siteimprove.com/rules/sia-r78` (alfa) — https://www.toronto.ca/ — last seen 2026-12-13
- **A11Y-0a3fd1c1** `https://alfa.siteimprove.com/rules/sia-r78` (alfa) — https://www.toronto.ca/ — last seen 2026-12-13
- **A11Y-ac509dfa** `https://alfa.siteimprove.com/rules/sia-r78` (alfa) — https://www.toronto.ca/ — last seen 2026-12-13
- **A11Y-01efe252** `https://alfa.siteimprove.com/rules/sia-r78` (alfa) — https://www.toronto.ca/ — last seen 2026-12-13
- **A11Y-6aacb9ad** `https://alfa.siteimprove.com/rules/sia-r78` (alfa) — https://www.toronto.ca/ — last seen 2026-12-13
- **A11Y-5edcc5ee** `https://alfa.siteimprove.com/rules/sia-r80` (alfa) — https://www.toronto.ca/ — last seen 2026-12-13
- **A11Y-875bc76d** `https://alfa.siteimprove.com/rules/sia-r4` (alfa) — https://www.toronto.ca/sitemap.html — last seen 2026-12-13
- **A11Y-b77c5005** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/sitemap.html — last seen 2026-12-13
- **A11Y-af3923d5** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/sitemap.html — last seen 2026-12-13
- **A11Y-6b9f5888** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/sitemap.html — last seen 2026-12-13
- **A11Y-eb76764d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/sitemap.html — last seen 2026-12-13
- **A11Y-2b86de56** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/sitemap.html — last seen 2026-12-13
- **A11Y-f95575f6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/sitemap.html — last seen 2026-12-13
- **A11Y-15cca97f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/sitemap.html — last seen 2026-12-13
- **A11Y-5a5cba14** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/sitemap.html — last seen 2026-12-13
- **A11Y-0c821930** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/sitemap.html — last seen 2026-12-13
- **A11Y-93eba379** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/sitemap.html — last seen 2026-12-13
- **A11Y-5a971273** `https://alfa.siteimprove.com/rules/sia-r69` (alfa) — https://www.toronto.ca/sitemap.html — last seen 2026-12-13
- **A11Y-66c265bb** `https://alfa.siteimprove.com/rules/sia-r69` (alfa) — https://www.toronto.ca/sitemap.html — last seen 2026-12-13
- **A11Y-6aed0a89** `https://alfa.siteimprove.com/rules/sia-r69` (alfa) — https://www.toronto.ca/sitemap.html — last seen 2026-12-13
- **A11Y-38100fcc** `https://alfa.siteimprove.com/rules/sia-r69` (alfa) — https://www.toronto.ca/sitemap.html — last seen 2026-12-13
- **A11Y-18f8bbf8** `https://alfa.siteimprove.com/rules/sia-r69` (alfa) — https://www.toronto.ca/sitemap.html — last seen 2026-12-13
- **A11Y-5052ac3d** `https://alfa.siteimprove.com/rules/sia-r69` (alfa) — https://www.toronto.ca/sitemap.html — last seen 2026-12-13
- **A11Y-f131414c** `https://alfa.siteimprove.com/rules/sia-r69` (alfa) — https://www.toronto.ca/sitemap.html — last seen 2026-12-13
- **A11Y-de434351** `https://alfa.siteimprove.com/rules/sia-r69` (alfa) — https://www.toronto.ca/sitemap.html — last seen 2026-12-13
- **A11Y-5a098c32** `https://alfa.siteimprove.com/rules/sia-r69` (alfa) — https://www.toronto.ca/sitemap.html — last seen 2026-12-13
- **A11Y-0a01ac9f** `https://alfa.siteimprove.com/rules/sia-r69` (alfa) — https://www.toronto.ca/sitemap.html — last seen 2026-12-13
- **A11Y-5e9db5fc** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/sitemap.html — last seen 2026-12-13
- **A11Y-773c8f90** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/sitemap.html — last seen 2026-12-13
- **A11Y-c7d4f556** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/sitemap.html — last seen 2026-12-13
- **A11Y-b62c014a** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/sitemap.html — last seen 2026-12-13
- **A11Y-e1a78e3b** `https://alfa.siteimprove.com/rules/sia-r80` (alfa) — https://www.toronto.ca/sitemap.html — last seen 2026-12-13
- **A11Y-222f6fe8** `https://alfa.siteimprove.com/rules/sia-r80` (alfa) — https://www.toronto.ca/sitemap.html — last seen 2026-12-13
- **A11Y-6d0c4a80** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://jobs.toronto.ca/jobsatcity/ — last seen 2026-12-13
- **A11Y-10b8212d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://jobs.toronto.ca/jobsatcity/ — last seen 2026-12-13
- **A11Y-b16aba1b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://jobs.toronto.ca/jobsatcity/ — last seen 2026-12-13
- **A11Y-218dc268** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://jobs.toronto.ca/jobsatcity/ — last seen 2026-12-13
- **A11Y-7892f2cb** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://jobs.toronto.ca/jobsatcity/ — last seen 2026-12-13
- **A11Y-8851a4a0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://jobs.toronto.ca/jobsatcity/ — last seen 2026-12-13
- **A11Y-843df332** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://jobs.toronto.ca/jobsatcity/ — last seen 2026-12-13
- **A11Y-63350a97** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://jobs.toronto.ca/jobsatcity/ — last seen 2026-12-13
- **A11Y-a1655e6d** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://jobs.toronto.ca/jobsatcity/ — last seen 2026-12-13
- **A11Y-f39c6825** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://jobs.toronto.ca/jobsatcity/ — last seen 2026-12-13
- **A11Y-4354b70a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://jobs.toronto.ca/jobsatcity/ — last seen 2026-12-13
- **A11Y-8e9195b9** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://jobs.toronto.ca/jobsatcity/ — last seen 2026-12-13
- **A11Y-20d47e1e** `https://alfa.siteimprove.com/rules/sia-r69` (alfa) — https://jobs.toronto.ca/jobsatcity/ — last seen 2026-12-13
- **A11Y-2c258294** `https://alfa.siteimprove.com/rules/sia-r69` (alfa) — https://jobs.toronto.ca/jobsatcity/ — last seen 2026-12-13
- **A11Y-781d4c61** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://jobs.toronto.ca/jobsatcity/ — last seen 2026-12-13
- **A11Y-cb04adf7** `https://alfa.siteimprove.com/rules/sia-r87` (alfa) — https://jobs.toronto.ca/jobsatcity/ — last seen 2026-12-13
- **A11Y-7be10342** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/home/privacy/ — last seen 2026-12-13
- **A11Y-2a1affe4** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/home/privacy/ — last seen 2026-12-13
- **A11Y-995b9a23** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/home/privacy/ — last seen 2026-12-13
- **A11Y-3d95bbb5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/home/privacy/ — last seen 2026-12-13
- **A11Y-91ccc689** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/home/privacy/ — last seen 2026-12-13
- **A11Y-51206f5b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/home/privacy/ — last seen 2026-12-13
- **A11Y-2f414777** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/home/privacy/ — last seen 2026-12-13
- **A11Y-a61918f3** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/home/privacy/ — last seen 2026-12-13
- **A11Y-154aff2f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/home/privacy/ — last seen 2026-12-13
- **A11Y-83dd628f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/home/privacy/ — last seen 2026-12-13
- **A11Y-0d4ab25a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/home/privacy/ — last seen 2026-12-13
- **A11Y-13d52479** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/privacy/ — last seen 2026-12-13
- **A11Y-63c8bba1** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/privacy/ — last seen 2026-12-13
- **A11Y-cc221b33** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/privacy/ — last seen 2026-12-13
- **A11Y-c62c36e4** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/privacy/ — last seen 2026-12-13
- **A11Y-830833eb** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/privacy/ — last seen 2026-12-13
- **A11Y-e724ae51** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/privacy/ — last seen 2026-12-13
- **A11Y-d7b21223** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/privacy/ — last seen 2026-12-13
- **A11Y-6d45ec81** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/privacy/ — last seen 2026-12-13
- **A11Y-b0aabf6b** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/privacy/ — last seen 2026-12-13
- **A11Y-026f5b08** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/privacy/ — last seen 2026-12-13
- **A11Y-a40adf3b** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/privacy/ — last seen 2026-12-13
- **A11Y-db8e2b56** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/privacy/ — last seen 2026-12-13
- **A11Y-f3ba17cf** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/privacy/ — last seen 2026-12-13
- **A11Y-f56e304b** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/privacy/ — last seen 2026-12-13
- **A11Y-442a1c24** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/privacy/ — last seen 2026-12-13
- **A11Y-983d45dc** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/home/contact-us/ — last seen 2026-12-13
- **A11Y-b76db42f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/home/contact-us/ — last seen 2026-12-13
- **A11Y-99aadcc5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/home/contact-us/ — last seen 2026-12-13
- **A11Y-3245ee2d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/home/contact-us/ — last seen 2026-12-13
- **A11Y-32662c4b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/home/contact-us/ — last seen 2026-12-13
- **A11Y-0fd4aafd** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/home/contact-us/ — last seen 2026-12-13
- **A11Y-6d924cbe** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/home/contact-us/ — last seen 2026-12-13
- **A11Y-65d2f6c3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/home/contact-us/ — last seen 2026-12-13
- **A11Y-3e3a3371** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/home/contact-us/ — last seen 2026-12-13
- **A11Y-137f4706** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/home/contact-us/ — last seen 2026-12-13
- **A11Y-3e72f960** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/home/contact-us/ — last seen 2026-12-13
- **A11Y-2886bcd9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/home/contact-us/ — last seen 2026-12-13
- **A11Y-12244bb7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/home/contact-us/ — last seen 2026-12-13
- **A11Y-cfcd194d** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.toronto.ca/home/contact-us/ — last seen 2026-12-13
- **A11Y-6e6e8a3d** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/home/contact-us/ — last seen 2026-12-13
- **A11Y-d8a1faaa** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/home/contact-us/ — last seen 2026-12-13
- **A11Y-ecd5aeb3** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/home/contact-us/ — last seen 2026-12-13
- **A11Y-256508cf** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/home/contact-us/ — last seen 2026-12-13
- **A11Y-bb462fc4** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/home/contact-us/ — last seen 2026-12-13
- **A11Y-2049462a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/home/contact-us/ — last seen 2026-12-13
- **A11Y-fe142752** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/home/contact-us/ — last seen 2026-12-13
- **A11Y-16076545** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/home/contact-us/ — last seen 2026-12-13
- **A11Y-80c73f8f** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/contact-us/ — last seen 2026-12-13
- **A11Y-f7c202ef** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/contact-us/ — last seen 2026-12-13
- **A11Y-01b06d30** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/contact-us/ — last seen 2026-12-13
- **A11Y-3dbbb648** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/contact-us/ — last seen 2026-12-13
- **A11Y-71f637d8** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/contact-us/ — last seen 2026-12-13
- **A11Y-25d9a1fc** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/contact-us/ — last seen 2026-12-13
- **A11Y-9bd71c81** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/contact-us/ — last seen 2026-12-13
- **A11Y-7b7dc575** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/contact-us/ — last seen 2026-12-13
- **A11Y-86455ca0** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/contact-us/ — last seen 2026-12-13
- **A11Y-52cbc705** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/contact-us/ — last seen 2026-12-13
- **A11Y-c3313783** `color-contrast` (axe) — https://www.toronto.ca/home/311-toronto-at-your-service/ — last seen 2026-12-13
- **A11Y-7853dd76** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/home/311-toronto-at-your-service/ — last seen 2026-12-13
- **A11Y-1b319eb2** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/home/311-toronto-at-your-service/ — last seen 2026-12-13
- **A11Y-0098ba38** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/home/311-toronto-at-your-service/ — last seen 2026-12-13
- **A11Y-df22179d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/home/311-toronto-at-your-service/ — last seen 2026-12-13
- **A11Y-80f58437** `https://alfa.siteimprove.com/rules/sia-r14` (alfa) — https://www.toronto.ca/home/311-toronto-at-your-service/ — last seen 2026-12-13
- **A11Y-ca29527c** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.toronto.ca/home/311-toronto-at-your-service/ — last seen 2026-12-13
- **A11Y-1d42db58** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/home/311-toronto-at-your-service/ — last seen 2026-12-13
- **A11Y-64d8df2a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/home/311-toronto-at-your-service/ — last seen 2026-12-13
- **A11Y-2c1a5104** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/311-toronto-at-your-service/ — last seen 2026-12-13
- **A11Y-6e7cb478** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/311-toronto-at-your-service/ — last seen 2026-12-13
- **A11Y-c0bced10** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/311-toronto-at-your-service/ — last seen 2026-12-13
- **A11Y-a348fe09** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/311-toronto-at-your-service/ — last seen 2026-12-13
- **A11Y-f23ce43c** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/311-toronto-at-your-service/ — last seen 2026-12-13
- **A11Y-cf933d7e** `https://alfa.siteimprove.com/rules/sia-r74` (alfa) — https://www.toronto.ca/home/311-toronto-at-your-service/ — last seen 2026-12-13
- **A11Y-d6ac1c0b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/ — last seen 2026-12-13
- **A11Y-4aff8765** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/ — last seen 2026-12-13
- **A11Y-197c019f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/ — last seen 2026-12-13
- **A11Y-8227370a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/ — last seen 2026-12-13
- **A11Y-421cfec2** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/ — last seen 2026-12-13
- **A11Y-bc319cb9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/ — last seen 2026-12-13
- **A11Y-be217c60** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/ — last seen 2026-12-13
- **A11Y-04662474** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/ — last seen 2026-12-13
- **A11Y-22534bde** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/ — last seen 2026-12-13
- **A11Y-d016ae5a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/ — last seen 2026-12-13
- **A11Y-14959528** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/ — last seen 2026-12-13
- **A11Y-84f1d149** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/ — last seen 2026-12-13
- **A11Y-5bf54f17** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/ — last seen 2026-12-13
- **A11Y-dccb87f3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/ — last seen 2026-12-13
- **A11Y-f39276ac** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/services-payments/ — last seen 2026-12-13
- **A11Y-e6bd134c** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/services-payments/ — last seen 2026-12-13
- **A11Y-08030781** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/ — last seen 2026-12-13
- **A11Y-92548566** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/ — last seen 2026-12-13
- **A11Y-24832673** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/ — last seen 2026-12-13
- **A11Y-874d9e74** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/ — last seen 2026-12-13
- **A11Y-deefa608** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/ — last seen 2026-12-13
- **A11Y-10744aa3** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/ — last seen 2026-12-13
- **A11Y-11731972** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/ — last seen 2026-12-13
- **A11Y-db9a55f9** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/ — last seen 2026-12-13
- **A11Y-8596f404** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/ — last seen 2026-12-13
- **A11Y-837146db** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/ — last seen 2026-12-13
- **A11Y-b06a07bf** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/ — last seen 2026-12-13
- **A11Y-4eb8c873** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/ — last seen 2026-12-13
- **A11Y-698e26c4** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/ — last seen 2026-12-13
- **A11Y-31303d0d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/ — last seen 2026-12-13
- **A11Y-9284d8f0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/ — last seen 2026-12-13
- **A11Y-f1e41ae6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/ — last seen 2026-12-13
- **A11Y-7fa18ece** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/ — last seen 2026-12-13
- **A11Y-3fb35d24** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/ — last seen 2026-12-13
- **A11Y-59fbfe43** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/ — last seen 2026-12-13
- **A11Y-95f5a508** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/ — last seen 2026-12-13
- **A11Y-b5bc83a6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/ — last seen 2026-12-13
- **A11Y-c4139960** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/ — last seen 2026-12-13
- **A11Y-df421ca5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/ — last seen 2026-12-13
- **A11Y-991598d7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/ — last seen 2026-12-13
- **A11Y-abc9c769** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/community-people/ — last seen 2026-12-13
- **A11Y-9c1c3ff2** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/community-people/ — last seen 2026-12-13
- **A11Y-824a0838** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/ — last seen 2026-12-13
- **A11Y-3311c19b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/ — last seen 2026-12-13
- **A11Y-aadf6762** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/ — last seen 2026-12-13
- **A11Y-4d77de2a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/ — last seen 2026-12-13
- **A11Y-1494b4ce** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/ — last seen 2026-12-13
- **A11Y-61ffbdf3** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/ — last seen 2026-12-13
- **A11Y-3c0a9f7f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/ — last seen 2026-12-13
- **A11Y-aa6b1f2c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/ — last seen 2026-12-13
- **A11Y-2af47cab** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/ — last seen 2026-12-13
- **A11Y-1a82503a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/ — last seen 2026-12-13
- **A11Y-1a26cc1b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/ — last seen 2026-12-13
- **A11Y-5136dc04** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/ — last seen 2026-12-13
- **A11Y-74f5aea0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/ — last seen 2026-12-13
- **A11Y-d1940990** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/ — last seen 2026-12-13
- **A11Y-37df1588** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/ — last seen 2026-12-13
- **A11Y-76b2175c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/ — last seen 2026-12-13
- **A11Y-6fbb00a2** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/ — last seen 2026-12-13
- **A11Y-787b1f39** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/ — last seen 2026-12-13
- **A11Y-204ea7f6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/ — last seen 2026-12-13
- **A11Y-f9edbf7d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/ — last seen 2026-12-13
- **A11Y-5e188e78** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/ — last seen 2026-12-13
- **A11Y-8e049fb2** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/ — last seen 2026-12-13
- **A11Y-132bed29** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/explore-enjoy/ — last seen 2026-12-13
- **A11Y-a0afb397** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/explore-enjoy/ — last seen 2026-12-13
- **A11Y-1c4cdd27** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/ — last seen 2026-12-13
- **A11Y-0303ee06** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/ — last seen 2026-12-13
- **A11Y-f0e64f5d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/ — last seen 2026-12-13
- **A11Y-06ee4531** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/ — last seen 2026-12-13
- **A11Y-5ef4a9cd** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/ — last seen 2026-12-13
- **A11Y-652fff90** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/ — last seen 2026-12-13
- **A11Y-746b43af** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/ — last seen 2026-12-13
- **A11Y-ecee3158** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/ — last seen 2026-12-13
- **A11Y-c9df4acb** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/ — last seen 2026-12-13
- **A11Y-e8197c51** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/ — last seen 2026-12-13
- **A11Y-fd7b4937** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/ — last seen 2026-12-13
- **A11Y-967e2904** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/ — last seen 2026-12-13
- **A11Y-ab4c3acf** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/ — last seen 2026-12-13
- **A11Y-ccfc69cc** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/ — last seen 2026-12-13
- **A11Y-770cfe96** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/ — last seen 2026-12-13
- **A11Y-fa4fe879** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/ — last seen 2026-12-13
- **A11Y-50cfe750** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/ — last seen 2026-12-13
- **A11Y-e66ca62a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/ — last seen 2026-12-13
- **A11Y-9d4a8915** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/ — last seen 2026-12-13
- **A11Y-53f55f6e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/ — last seen 2026-12-13
- **A11Y-8b6c8ad3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/ — last seen 2026-12-13
- **A11Y-740566d2** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/ — last seen 2026-12-13
- **A11Y-48b89edd** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/business-economy/ — last seen 2026-12-13
- **A11Y-19d9943a** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/business-economy/ — last seen 2026-12-13
- **A11Y-71f4f2b7** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/ — last seen 2026-12-13
- **A11Y-b7f3a32b** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/ — last seen 2026-12-13
- **A11Y-cf747a4a** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/ — last seen 2026-12-13
- **A11Y-b6d52b64** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/ — last seen 2026-12-13
- **A11Y-6be3479c** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/ — last seen 2026-12-13
- **A11Y-836116d3** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/ — last seen 2026-12-13
- **A11Y-63f1876a** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/ — last seen 2026-12-13
- **A11Y-5888bda1** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/ — last seen 2026-12-13
- **A11Y-140883aa** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/ — last seen 2026-12-13
- **A11Y-f5463b5d** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/ — last seen 2026-12-13
- **A11Y-eb334678** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/ — last seen 2026-12-13
- **A11Y-0620e89e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/ — last seen 2026-12-13
- **A11Y-6cf37b4c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/ — last seen 2026-12-13
- **A11Y-ecca4a44** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/ — last seen 2026-12-13
- **A11Y-61ec2c56** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/ — last seen 2026-12-13
- **A11Y-bbb2356a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/ — last seen 2026-12-13
- **A11Y-b7f74dd3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/ — last seen 2026-12-13
- **A11Y-a749cf8b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/ — last seen 2026-12-13
- **A11Y-3482b206** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/ — last seen 2026-12-13
- **A11Y-4682f68b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/ — last seen 2026-12-13
- **A11Y-cf0be576** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/ — last seen 2026-12-13
- **A11Y-0092978f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/ — last seen 2026-12-13
- **A11Y-b2ceed9a** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/city-government/ — last seen 2026-12-13
- **A11Y-35458f3a** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/city-government/ — last seen 2026-12-13
- **A11Y-bc1ec194** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/ — last seen 2026-12-13
- **A11Y-4121eb33** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/ — last seen 2026-12-13
- **A11Y-c2f08ba7** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/ — last seen 2026-12-13
- **A11Y-3d1c5c5e** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/ — last seen 2026-12-13
- **A11Y-41dbed9e** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/ — last seen 2026-12-13
- **A11Y-d00b3602** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/ — last seen 2026-12-13
- **A11Y-35c50583** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/ — last seen 2026-12-13
- **A11Y-2f1d6473** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/ — last seen 2026-12-13
- **A11Y-b5f12444** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/ — last seen 2026-12-13
- **A11Y-1c145a81** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/ — last seen 2026-12-13
- **A11Y-e5b74695** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/ — last seen 2026-12-13
- **A11Y-da7486df** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-b09880bc** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-150c3c82** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-22858cc9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-95d780c8** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-691e1acb** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-aafeb90b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-d4a33030** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-2ca64dc2** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-7c567683** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-4665c618** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-58ebd447** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-cb396971** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-3e2b5a7d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-e8a5b3f6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-37fc02d9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-df1735a7** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-dd1fd974** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-92c09834** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-f1a8395c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-5f97b977** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-a5f796dd** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-f36701aa** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-bf029b4a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-b5a38ef2** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-b2a54481** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-b77e7a26** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-a9c3fe0d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-9e3fa095** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-3edd567b** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-eeeb5d70** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-33d03fa1** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-c7579b47** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-a83d3541** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-fb46493f** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-c3ec0694** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-99e5d690** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-ca456af5** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-6597ace2** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/building-construction/ — last seen 2026-12-13
- **A11Y-7e832dfa** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/venues-facilities-bookings/ — last seen 2026-12-13
- **A11Y-ee44a3ec** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/venues-facilities-bookings/ — last seen 2026-12-13
- **A11Y-8cb31c94** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/venues-facilities-bookings/ — last seen 2026-12-13
- **A11Y-f5303e35** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/venues-facilities-bookings/ — last seen 2026-12-13
- **A11Y-cc897f6e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/venues-facilities-bookings/ — last seen 2026-12-13
- **A11Y-f97de038** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/venues-facilities-bookings/ — last seen 2026-12-13
- **A11Y-88a8cd6c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/venues-facilities-bookings/ — last seen 2026-12-13
- **A11Y-f80f3c7f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/venues-facilities-bookings/ — last seen 2026-12-13
- **A11Y-c9051760** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/venues-facilities-bookings/ — last seen 2026-12-13
- **A11Y-121b8bbf** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/venues-facilities-bookings/ — last seen 2026-12-13
- **A11Y-6b319eb3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/venues-facilities-bookings/ — last seen 2026-12-13
- **A11Y-e4055e7a** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.toronto.ca/services-payments/venues-facilities-bookings/ — last seen 2026-12-13
- **A11Y-d2771701** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/services-payments/venues-facilities-bookings/ — last seen 2026-12-13
- **A11Y-408284f8** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/services-payments/venues-facilities-bookings/ — last seen 2026-12-13
- **A11Y-16a4f9dc** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/venues-facilities-bookings/ — last seen 2026-12-13
- **A11Y-f9344919** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/venues-facilities-bookings/ — last seen 2026-12-13
- **A11Y-9e7abaa6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/venues-facilities-bookings/ — last seen 2026-12-13
- **A11Y-20576c4d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/venues-facilities-bookings/ — last seen 2026-12-13
- **A11Y-19ecfa6b** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/venues-facilities-bookings/ — last seen 2026-12-13
- **A11Y-a05c3fd9** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/venues-facilities-bookings/ — last seen 2026-12-13
- **A11Y-38d74b88** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/venues-facilities-bookings/ — last seen 2026-12-13
- **A11Y-79bafac7** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/venues-facilities-bookings/ — last seen 2026-12-13
- **A11Y-9db48cdd** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/venues-facilities-bookings/ — last seen 2026-12-13
- **A11Y-60175039** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/venues-facilities-bookings/ — last seen 2026-12-13
- **A11Y-11777ad0** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/venues-facilities-bookings/ — last seen 2026-12-13
- **A11Y-5582ec27** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/venues-facilities-bookings/ — last seen 2026-12-13
- **A11Y-b10b3cde** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/venues-facilities-bookings/ — last seen 2026-12-13
- **A11Y-86ea8267** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/venues-facilities-bookings/ — last seen 2026-12-13
- **A11Y-fb59dbd5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-ac3c808c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-cf59e96e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-6e058ed2** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-627aeea6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-4ca6844c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-87fdac40** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-1678e8b9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-0c8ee710** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-cfafbfa0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-75266eea** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-63d9589c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-2914e577** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-57ccbf5b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-7bbf6316** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-ba48ddc0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-6caa145f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-72056944** `https://alfa.siteimprove.com/rules/sia-r46` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-34346a16** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-4902612a** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-30ba0921** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-ee7a7ffc** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-11fa7a27** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-bdb63e12** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-a38e90e1** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-32efb51d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-6105f6d5** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-ce12bb57** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-1dc388b2** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-84d5017d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-972ac390** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-e954f3c0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-171a22cd** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-81c82b63** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-9ae3a576** `https://alfa.siteimprove.com/rules/sia-r69` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-7dbcb245** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-bfab43f9** `https://alfa.siteimprove.com/rules/sia-r77` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-380955ab** `https://alfa.siteimprove.com/rules/sia-r77` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-25c575a4** `https://alfa.siteimprove.com/rules/sia-r77` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-f40a2298** `https://alfa.siteimprove.com/rules/sia-r77` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-6280a6de** `https://alfa.siteimprove.com/rules/sia-r77` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-c7e89e83** `https://alfa.siteimprove.com/rules/sia-r77` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-edee5d44** `https://alfa.siteimprove.com/rules/sia-r77` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-b486230c** `https://alfa.siteimprove.com/rules/sia-r77` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-01a94f9c** `https://alfa.siteimprove.com/rules/sia-r77` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-a3e6c331** `https://alfa.siteimprove.com/rules/sia-r77` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-eefd0808** `https://alfa.siteimprove.com/rules/sia-r77` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-21fa3e11** `https://alfa.siteimprove.com/rules/sia-r77` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-c1145005** `https://alfa.siteimprove.com/rules/sia-r77` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-dab85731** `https://alfa.siteimprove.com/rules/sia-r77` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-05cc58da** `https://alfa.siteimprove.com/rules/sia-r77` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-58f66c55** `https://alfa.siteimprove.com/rules/sia-r77` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-7653830f** `https://alfa.siteimprove.com/rules/sia-r77` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-57182b81** `https://alfa.siteimprove.com/rules/sia-r77` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-221f5257** `https://alfa.siteimprove.com/rules/sia-r77` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-0afedac9** `https://alfa.siteimprove.com/rules/sia-r77` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-0f78abc4** `https://alfa.siteimprove.com/rules/sia-r77` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-0e0a2173** `https://alfa.siteimprove.com/rules/sia-r77` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-53a5fa70** `https://alfa.siteimprove.com/rules/sia-r77` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-59a388cb** `https://alfa.siteimprove.com/rules/sia-r77` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-ba24709e** `https://alfa.siteimprove.com/rules/sia-r77` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-3f817df3** `https://alfa.siteimprove.com/rules/sia-r77` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-ba71b417** `https://alfa.siteimprove.com/rules/sia-r77` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-134e72e8** `https://alfa.siteimprove.com/rules/sia-r77` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-bd0d4067** `https://alfa.siteimprove.com/rules/sia-r77` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-b90a3c95** `https://alfa.siteimprove.com/rules/sia-r77` (alfa) — https://www.toronto.ca/services-payments/grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-43e3a6d6** `heading-order` (axe) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-62284b4a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-e03d8333** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-e61d5912** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-26190b95** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-517dadbe** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-c910e873** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-bacff784** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-9ff35f83** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-21c1e870** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-d7145fa6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-05718e8f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-96f3d5e1** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-a3aa451b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-dce1b3ac** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-3133a6a0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-110ed43c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-f3f03623** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-d4068d8a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-fb7c25dd** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-6cb93259** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-1785d39a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-7ee896d6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-2a68a1c1** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-3f00e59a** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-c1bec44b** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-fea9eb74** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-8b93bf0b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-3dbc1962** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-afa39d21** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-f4242063** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-cc017d6c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-5f437c41** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-b5060dc2** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-1f2bcf90** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-b90a7bff** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-843a9192** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-65ef5523** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-2fbabd28** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-01fcc75d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-47f42110** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-47347ba6** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-d53a278c** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-e3565640** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-c4185a26** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-bd9d654d** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-d09d9c36** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-ad3ac038** `heading-hierarchy` (semantica11y) — https://www.toronto.ca/services-payments/permits-licences-bylaws/ — last seen 2026-12-13
- **A11Y-ecf80baa** `heading-order` (axe) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-b2864263** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-949a3d06** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-4edecb21** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-0ec1c684** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-298b46b9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-43cdeb4e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-b8e9a4f5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-932c54f7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-22f2e001** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-07bf24a8** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-ff37ba04** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-a6fbf1fd** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-84998436** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-30cbcc0b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-0bc444e6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-ad1744d5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-87d3c02a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-29b820a7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-21cfd8d7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-af12f7a0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-a53b8153** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-b6add711** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-d11295ec** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-a99e0367** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-d2fed125** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-d02cacaf** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-a12ccbb0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-0c5f37e3** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-e2a2ab79** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-180e3542** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-155e3b48** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-2be83737** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-29e93e87** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-f0c23f7c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-71dc543e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-1c6a2dcf** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-1800c935** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-97b56d2a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-31ceafe9** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-15ed04be** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-80d6ccab** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-5643ad00** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-7f9ab076** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-e7692033** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-e88a8aec** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-54c66c1e** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-20de9bc9** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-75b2fdf5** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-72fe85b4** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-c7ba8933** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-12549914** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-d4aa0326** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-fc3d1ad0** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/property-taxes-utilities/ — last seen 2026-12-13
- **A11Y-14c82cad** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-fe42853e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-2d8093b0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-bd92652c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-bf718a85** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-979bb0c4** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-3564c5e8** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-0d1be096** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-f2dab0e6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-03e1b73d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-c600acf5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-9ecc0a40** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-9829dd89** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-efba19f3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-5db8090f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-42bcbf8d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-211680e0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-d35f3014** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-5f3c8e66** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-39833a50** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-dcedc133** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-853019f3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-1075085c** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-383e795c** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-e7e30219** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-def772cf** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-83c1991b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-524662f2** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-78aae03e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-6839f675** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-273c7102** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-1265a3c3** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-3632a95d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-55246e84** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-b4baed83** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-6ede1a85** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-fc546686** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-db4010c9** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-fa357b75** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-9611ff29** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-1e25af20** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-a597dd3b** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-8b761e4d** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-462c48fe** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-3ef5b7fc** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-8ceef5eb** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-337a8197** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-8fd579b9** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/recycling-organics-garbage/ — last seen 2026-12-13
- **A11Y-e9ccf2ab** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-3ef5e272** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-bc869a89** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-f5e83ece** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-d47048ca** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-cb1d87a2** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-050517fc** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-4bee6c55** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-b046c5e5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-b8708edd** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-5399f0f5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-93ac47a9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-6f55d5b9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-81a3bb0f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-aad7329e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-047adf56** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-dd56d24c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-e67e8b87** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-29104bf9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-f9916a91** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-6447385c** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-ae95be62** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-061fe047** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-284f3841** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-cd79cca4** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-0371b77e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-150a8d21** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-0015412f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-7fd4cfbd** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-ada4d064** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-180a50d5** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-e46a4074** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-7f2050f1** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-e44de839** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-21c1bbd7** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-3fcb8986** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-7053b8a2** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-c21a37ed** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-2b7007d3** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-8c7030fe** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-a61d6819** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-6e04653f** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-07b7b2b1** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-97ee5595** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-d6119a75** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-df5b4483** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/streets-parking-transportation/ — last seen 2026-12-13
- **A11Y-f71df9b5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/tickets-fines-penalties/ — last seen 2026-12-13
- **A11Y-fc0013a8** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/tickets-fines-penalties/ — last seen 2026-12-13
- **A11Y-629f6fe7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/tickets-fines-penalties/ — last seen 2026-12-13
- **A11Y-ed9115b9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/tickets-fines-penalties/ — last seen 2026-12-13
- **A11Y-c8b3221b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/tickets-fines-penalties/ — last seen 2026-12-13
- **A11Y-3feb9229** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/tickets-fines-penalties/ — last seen 2026-12-13
- **A11Y-762289b2** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/tickets-fines-penalties/ — last seen 2026-12-13
- **A11Y-7e21fe0f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/tickets-fines-penalties/ — last seen 2026-12-13
- **A11Y-1d62e355** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/tickets-fines-penalties/ — last seen 2026-12-13
- **A11Y-40167b5e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/tickets-fines-penalties/ — last seen 2026-12-13
- **A11Y-dc22a28f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/tickets-fines-penalties/ — last seen 2026-12-13
- **A11Y-1979dc8b** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.toronto.ca/services-payments/tickets-fines-penalties/ — last seen 2026-12-13
- **A11Y-e9427bf2** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/services-payments/tickets-fines-penalties/ — last seen 2026-12-13
- **A11Y-cf6cbb3c** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/services-payments/tickets-fines-penalties/ — last seen 2026-12-13
- **A11Y-015bedb6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/tickets-fines-penalties/ — last seen 2026-12-13
- **A11Y-16dee772** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/tickets-fines-penalties/ — last seen 2026-12-13
- **A11Y-c187f695** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/tickets-fines-penalties/ — last seen 2026-12-13
- **A11Y-3f2c1307** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/tickets-fines-penalties/ — last seen 2026-12-13
- **A11Y-d6b0680f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/tickets-fines-penalties/ — last seen 2026-12-13
- **A11Y-66838df2** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/tickets-fines-penalties/ — last seen 2026-12-13
- **A11Y-28bb4c9a** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/tickets-fines-penalties/ — last seen 2026-12-13
- **A11Y-0e930c13** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/tickets-fines-penalties/ — last seen 2026-12-13
- **A11Y-c7b4a5a9** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/tickets-fines-penalties/ — last seen 2026-12-13
- **A11Y-ff51e233** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-be9a32dd** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-d18a4a7d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-40ed343b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-88f02bc4** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-8a62884e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-69545a7a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-40f6c66e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-1c6015fd** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-8560bdc4** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-59d94182** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-dee57867** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-75a3d7d4** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-2bb03535** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-5ba8e953** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-f6a1b460** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-98fd013a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-90af35b9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-99644156** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-476064b7** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-87ec93ef** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-fb533c8c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-76e6c7dd** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-8d8f6584** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-e84e3874** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-859f5833** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-f401a341** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-33ccb854** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-e6e97235** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-0e5cdeae** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-a7b49573** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-1f39b58e** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-43fb340b** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-57ea046a** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-b0beea19** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-16ec2ec3** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-06359600** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-3e541d2a** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-7eae3554** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-21196fef** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-4b76cac7** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-62c84333** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-f0e5d99d** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-6d02b5a1** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/services-payments/water-environment/ — last seen 2026-12-13
- **A11Y-8e5618fe** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/animals-pets/ — last seen 2026-12-13
- **A11Y-49f67514** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/animals-pets/ — last seen 2026-12-13
- **A11Y-77cd5b3a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/animals-pets/ — last seen 2026-12-13
- **A11Y-4320b113** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/animals-pets/ — last seen 2026-12-13
- **A11Y-2c26a947** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/animals-pets/ — last seen 2026-12-13
- **A11Y-b1ecf4fb** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/animals-pets/ — last seen 2026-12-13
- **A11Y-c6d99002** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/animals-pets/ — last seen 2026-12-13
- **A11Y-15ed2ca4** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/animals-pets/ — last seen 2026-12-13
- **A11Y-d0d7c2a1** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/animals-pets/ — last seen 2026-12-13
- **A11Y-97ef2a31** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/animals-pets/ — last seen 2026-12-13
- **A11Y-14903d5b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/animals-pets/ — last seen 2026-12-13
- **A11Y-3b76c025** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/animals-pets/ — last seen 2026-12-13
- **A11Y-a17392e9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/animals-pets/ — last seen 2026-12-13
- **A11Y-17f9cdf6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/animals-pets/ — last seen 2026-12-13
- **A11Y-9eb223bd** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/animals-pets/ — last seen 2026-12-13
- **A11Y-39a0048f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/animals-pets/ — last seen 2026-12-13
- **A11Y-dbd6bf63** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/animals-pets/ — last seen 2026-12-13
- **A11Y-2da61fad** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.toronto.ca/community-people/animals-pets/ — last seen 2026-12-13
- **A11Y-f11220b3** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/community-people/animals-pets/ — last seen 2026-12-13
- **A11Y-15239b1f** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/community-people/animals-pets/ — last seen 2026-12-13
- **A11Y-eda06257** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/animals-pets/ — last seen 2026-12-13
- **A11Y-b426d6a5** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/animals-pets/ — last seen 2026-12-13
- **A11Y-b6cefb68** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/animals-pets/ — last seen 2026-12-13
- **A11Y-58bcb7ac** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/animals-pets/ — last seen 2026-12-13
- **A11Y-4ead8550** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/animals-pets/ — last seen 2026-12-13
- **A11Y-55431cc7** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/animals-pets/ — last seen 2026-12-13
- **A11Y-3582a41f** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/animals-pets/ — last seen 2026-12-13
- **A11Y-c1f1299b** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/animals-pets/ — last seen 2026-12-13
- **A11Y-fd681071** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/animals-pets/ — last seen 2026-12-13
- **A11Y-b2228284** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/animals-pets/ — last seen 2026-12-13
- **A11Y-3410256d** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/animals-pets/ — last seen 2026-12-13
- **A11Y-9e27b476** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/animals-pets/ — last seen 2026-12-13
- **A11Y-4e9f3a72** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/animals-pets/ — last seen 2026-12-13
- **A11Y-dcec3487** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/animals-pets/ — last seen 2026-12-13
- **A11Y-17030d8b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/children-parenting/ — last seen 2026-12-13
- **A11Y-0cec8b23** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/children-parenting/ — last seen 2026-12-13
- **A11Y-1e86e887** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/children-parenting/ — last seen 2026-12-13
- **A11Y-edd3a45d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/children-parenting/ — last seen 2026-12-13
- **A11Y-b124d910** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/children-parenting/ — last seen 2026-12-13
- **A11Y-c98b8471** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/children-parenting/ — last seen 2026-12-13
- **A11Y-53add864** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/children-parenting/ — last seen 2026-12-13
- **A11Y-df71ca32** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/children-parenting/ — last seen 2026-12-13
- **A11Y-1f581367** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/children-parenting/ — last seen 2026-12-13
- **A11Y-3628808b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/children-parenting/ — last seen 2026-12-13
- **A11Y-06bd9609** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/children-parenting/ — last seen 2026-12-13
- **A11Y-b2eee6e5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/children-parenting/ — last seen 2026-12-13
- **A11Y-e8cfbfbb** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.toronto.ca/community-people/children-parenting/ — last seen 2026-12-13
- **A11Y-860c61d5** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/community-people/children-parenting/ — last seen 2026-12-13
- **A11Y-35e174e1** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/community-people/children-parenting/ — last seen 2026-12-13
- **A11Y-59cd7448** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/children-parenting/ — last seen 2026-12-13
- **A11Y-1074daa6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/children-parenting/ — last seen 2026-12-13
- **A11Y-d6b386b3** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/children-parenting/ — last seen 2026-12-13
- **A11Y-3331b129** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/children-parenting/ — last seen 2026-12-13
- **A11Y-81d6b808** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/children-parenting/ — last seen 2026-12-13
- **A11Y-47ad4730** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/children-parenting/ — last seen 2026-12-13
- **A11Y-9d039dfa** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/children-parenting/ — last seen 2026-12-13
- **A11Y-eb07f44d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/employment-social-support/ — last seen 2026-12-13
- **A11Y-30444c69** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/employment-social-support/ — last seen 2026-12-13
- **A11Y-5af913d0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/employment-social-support/ — last seen 2026-12-13
- **A11Y-fad01e13** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/employment-social-support/ — last seen 2026-12-13
- **A11Y-126cff98** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/employment-social-support/ — last seen 2026-12-13
- **A11Y-58eea78a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/employment-social-support/ — last seen 2026-12-13
- **A11Y-7d47624c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/employment-social-support/ — last seen 2026-12-13
- **A11Y-31c94e6c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/employment-social-support/ — last seen 2026-12-13
- **A11Y-5168e325** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/employment-social-support/ — last seen 2026-12-13
- **A11Y-05ce2232** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/employment-social-support/ — last seen 2026-12-13
- **A11Y-1b01f18b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/employment-social-support/ — last seen 2026-12-13
- **A11Y-b89b4910** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/employment-social-support/ — last seen 2026-12-13
- **A11Y-c7beda59** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/employment-social-support/ — last seen 2026-12-13
- **A11Y-b9e0d788** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/employment-social-support/ — last seen 2026-12-13
- **A11Y-5b83bb5d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/employment-social-support/ — last seen 2026-12-13
- **A11Y-b7c7ed86** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.toronto.ca/community-people/employment-social-support/ — last seen 2026-12-13
- **A11Y-46984097** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/community-people/employment-social-support/ — last seen 2026-12-13
- **A11Y-4f07e28b** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/community-people/employment-social-support/ — last seen 2026-12-13
- **A11Y-ec60305d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/employment-social-support/ — last seen 2026-12-13
- **A11Y-0ca2fb92** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/employment-social-support/ — last seen 2026-12-13
- **A11Y-d0d7fe50** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/employment-social-support/ — last seen 2026-12-13
- **A11Y-a60b7aea** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/employment-social-support/ — last seen 2026-12-13
- **A11Y-69fb63d4** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/employment-social-support/ — last seen 2026-12-13
- **A11Y-3f82237c** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/employment-social-support/ — last seen 2026-12-13
- **A11Y-a5391b5c** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/employment-social-support/ — last seen 2026-12-13
- **A11Y-33433aae** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/employment-social-support/ — last seen 2026-12-13
- **A11Y-68798cee** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/employment-social-support/ — last seen 2026-12-13
- **A11Y-9f9a93c8** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/employment-social-support/ — last seen 2026-12-13
- **A11Y-8c8d0c52** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/employment-social-support/ — last seen 2026-12-13
- **A11Y-41f4c175** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/employment-social-support/ — last seen 2026-12-13
- **A11Y-fdb04294** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/employment-social-support/ — last seen 2026-12-13
- **A11Y-7cc9476f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-db8be674** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-13ce49de** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-db113655** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-474789da** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-a6169a8a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-6cbfa012** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-44253972** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-ef309f76** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-a58953c7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-6b32d0bd** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-a11d58ca** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-fd129fbd** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-ea7bd96e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-3bff2647** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-36e5aa32** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-4b64fccd** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-9ac616e7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-1f1294e7** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-71f1e853** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-afcc765f** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-d11e6c7a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-a7713868** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-e5613376** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-6bea4d8e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-4004191e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-00c7c918** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-5d82dcaa** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-627af8ad** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-dd8cfd00** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-2b1e891f** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-cf5afbc5** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-df2d889c** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-7f617377** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-8e99b78b** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-ab0eb33c** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-cbefb630** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/get-involved/ — last seen 2026-12-13
- **A11Y-93ad2278** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-0d5819a7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-98671569** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-175676c4** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-8578036e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-02fc0950** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-66a31b7b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-1e7d6bb2** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-47af712f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-aee8074d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-4e5d1cbd** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-2a8e32d2** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-ffcb57b2** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-789fe00c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-87fc3f6a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-5dd992c8** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-8ab17eca** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-32c0beef** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-def3a411** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-9fa8dd1f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-6b977644** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-a3a3df83** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-857f4e66** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-91427781** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-a8a8b0f8** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-14ddc637** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-10cfff1b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-d46ddaf2** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-5df8a7cf** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-dd56de3f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-ed091204** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-8877239f** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-317251bd** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-132914a9** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-b16cf385** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-3e0d62e6** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-1be4f41f** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-3409efbc** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-dc7f22e6** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-4d8226c1** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-e3fd54e9** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-c0aba3c7** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-b4338a05** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-8b54231b** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-3e334c48** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/health-wellness-care/ — last seen 2026-12-13
- **A11Y-bd014781** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/housing-shelter/ — last seen 2026-12-13
- **A11Y-e8d058e6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/housing-shelter/ — last seen 2026-12-13
- **A11Y-8ca66307** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/housing-shelter/ — last seen 2026-12-13
- **A11Y-b55a1dd9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/housing-shelter/ — last seen 2026-12-13
- **A11Y-200347d9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/housing-shelter/ — last seen 2026-12-13
- **A11Y-f6fdb67b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/housing-shelter/ — last seen 2026-12-13
- **A11Y-a33fb650** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/housing-shelter/ — last seen 2026-12-13
- **A11Y-9ed3dc7e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/housing-shelter/ — last seen 2026-12-13
- **A11Y-d5a9c1bd** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/housing-shelter/ — last seen 2026-12-13
- **A11Y-c70e497f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/housing-shelter/ — last seen 2026-12-13
- **A11Y-fd745388** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/housing-shelter/ — last seen 2026-12-13
- **A11Y-1b6d9fec** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/housing-shelter/ — last seen 2026-12-13
- **A11Y-aa1ada83** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/housing-shelter/ — last seen 2026-12-13
- **A11Y-c7e213ae** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/housing-shelter/ — last seen 2026-12-13
- **A11Y-7bfcfdeb** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/community-people/housing-shelter/ — last seen 2026-12-13
- **A11Y-5663eb31** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/community-people/housing-shelter/ — last seen 2026-12-13
- **A11Y-5dd3d8fe** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/housing-shelter/ — last seen 2026-12-13
- **A11Y-3d828057** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/housing-shelter/ — last seen 2026-12-13
- **A11Y-2d82ccfc** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/housing-shelter/ — last seen 2026-12-13
- **A11Y-d726d6e9** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/housing-shelter/ — last seen 2026-12-13
- **A11Y-d19638a9** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/housing-shelter/ — last seen 2026-12-13
- **A11Y-0c5600d6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/housing-shelter/ — last seen 2026-12-13
- **A11Y-ef40a41b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/housing-shelter/ — last seen 2026-12-13
- **A11Y-e4e12837** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/housing-shelter/ — last seen 2026-12-13
- **A11Y-f3ccbea8** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/housing-shelter/ — last seen 2026-12-13
- **A11Y-3e2156cc** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/housing-shelter/ — last seen 2026-12-13
- **A11Y-5d851fc9** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/housing-shelter/ — last seen 2026-12-13
- **A11Y-94ca290c** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/housing-shelter/ — last seen 2026-12-13
- **A11Y-636b702a** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/housing-shelter/ — last seen 2026-12-13
- **A11Y-9373da7e** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/housing-shelter/ — last seen 2026-12-13
- **A11Y-77a33978** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/housing-shelter/ — last seen 2026-12-13
- **A11Y-e1faaec6** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/housing-shelter/ — last seen 2026-12-13
- **A11Y-a652b18e** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/housing-shelter/ — last seen 2026-12-13
- **A11Y-71e9a1a0** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/housing-shelter/ — last seen 2026-12-13
- **A11Y-2186d1a2** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/housing-shelter/ — last seen 2026-12-13
- **A11Y-637a6053** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/public-safety-alerts/ — last seen 2026-12-13
- **A11Y-332c0ea5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/public-safety-alerts/ — last seen 2026-12-13
- **A11Y-76c9f69a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/public-safety-alerts/ — last seen 2026-12-13
- **A11Y-a8a2141f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/public-safety-alerts/ — last seen 2026-12-13
- **A11Y-c8a91308** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/public-safety-alerts/ — last seen 2026-12-13
- **A11Y-28f9dcd7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/public-safety-alerts/ — last seen 2026-12-13
- **A11Y-0986c2a5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/public-safety-alerts/ — last seen 2026-12-13
- **A11Y-f8cccb9e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/public-safety-alerts/ — last seen 2026-12-13
- **A11Y-f80ac1f2** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/public-safety-alerts/ — last seen 2026-12-13
- **A11Y-3ff7ee4f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/public-safety-alerts/ — last seen 2026-12-13
- **A11Y-17a41509** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/public-safety-alerts/ — last seen 2026-12-13
- **A11Y-9b623143** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/community-people/public-safety-alerts/ — last seen 2026-12-13
- **A11Y-bf9f0359** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.toronto.ca/community-people/public-safety-alerts/ — last seen 2026-12-13
- **A11Y-4bc583d0** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/community-people/public-safety-alerts/ — last seen 2026-12-13
- **A11Y-f617a5d6** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/community-people/public-safety-alerts/ — last seen 2026-12-13
- **A11Y-7db78b56** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/public-safety-alerts/ — last seen 2026-12-13
- **A11Y-98d7cda6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/public-safety-alerts/ — last seen 2026-12-13
- **A11Y-dda2222a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/public-safety-alerts/ — last seen 2026-12-13
- **A11Y-620ab01b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/public-safety-alerts/ — last seen 2026-12-13
- **A11Y-8d45ee31** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/public-safety-alerts/ — last seen 2026-12-13
- **A11Y-7cca9771** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/public-safety-alerts/ — last seen 2026-12-13
- **A11Y-2e29414a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/public-safety-alerts/ — last seen 2026-12-13
- **A11Y-ba326b48** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/community-people/public-safety-alerts/ — last seen 2026-12-13
- **A11Y-5ac002c6** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/public-safety-alerts/ — last seen 2026-12-13
- **A11Y-412b7505** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/public-safety-alerts/ — last seen 2026-12-13
- **A11Y-39066ed9** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/public-safety-alerts/ — last seen 2026-12-13
- **A11Y-7ceb6892** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/public-safety-alerts/ — last seen 2026-12-13
- **A11Y-f88d3ed7** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/public-safety-alerts/ — last seen 2026-12-13
- **A11Y-f7dc3e44** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/public-safety-alerts/ — last seen 2026-12-13
- **A11Y-9642cc4e** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/public-safety-alerts/ — last seen 2026-12-13
- **A11Y-6452924a** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/public-safety-alerts/ — last seen 2026-12-13
- **A11Y-6404fb8b** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/public-safety-alerts/ — last seen 2026-12-13
- **A11Y-9a2d4edb** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/public-safety-alerts/ — last seen 2026-12-13
- **A11Y-b13d0bf1** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/public-safety-alerts/ — last seen 2026-12-13
- **A11Y-929d9c50** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/community-people/public-safety-alerts/ — last seen 2026-12-13
- **A11Y-07047a99** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-eb706db5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-4baa8935** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-970c9212** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-26a63c78** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-38c1d987** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-80892b2e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-5367d5a2** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-c003fe75** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-beded988** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-d4f01232** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-00b661fe** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-0b5b1cd8** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-6a304a44** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-c03ad183** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-d733ab79** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-30203687** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-ef288ac3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-e8ed6c38** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-7cbfb944** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-fddce297** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-5a088e45** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-28ac3173** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-fbab4a95** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-2dc6a7b3** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-ad2dc91e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-72e2800c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-4022a703** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-0bda2e5a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-7743f246** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-5114627b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-804bf5d6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-9b43ab0d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-5554497d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-d2c01f4c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-6431893d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-3a30f938** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-2dddb666** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-969c8a0e** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-a89378c4** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-77bd2c0e** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-2c567367** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-cdf54d23** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-9bc404d3** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-b6c36a49** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-090ac244** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-f6c6222c** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-ab85d4a0** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/small-businesses-startups/ — last seen 2026-12-13
- **A11Y-0a1c30e7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/doing-business-with-the-city/ — last seen 2026-12-13
- **A11Y-9ed4a10a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/doing-business-with-the-city/ — last seen 2026-12-13
- **A11Y-2586d943** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/doing-business-with-the-city/ — last seen 2026-12-13
- **A11Y-39b7fed3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/doing-business-with-the-city/ — last seen 2026-12-13
- **A11Y-1479582c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/doing-business-with-the-city/ — last seen 2026-12-13
- **A11Y-24f6932d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/doing-business-with-the-city/ — last seen 2026-12-13
- **A11Y-0bfd8ece** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/doing-business-with-the-city/ — last seen 2026-12-13
- **A11Y-6702559d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/doing-business-with-the-city/ — last seen 2026-12-13
- **A11Y-375b4bab** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/doing-business-with-the-city/ — last seen 2026-12-13
- **A11Y-da54964f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/doing-business-with-the-city/ — last seen 2026-12-13
- **A11Y-d15a69de** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/doing-business-with-the-city/ — last seen 2026-12-13
- **A11Y-892d2ed7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/doing-business-with-the-city/ — last seen 2026-12-13
- **A11Y-d9af5387** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.toronto.ca/business-economy/doing-business-with-the-city/ — last seen 2026-12-13
- **A11Y-c040fddb** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/business-economy/doing-business-with-the-city/ — last seen 2026-12-13
- **A11Y-1f8a22c9** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/business-economy/doing-business-with-the-city/ — last seen 2026-12-13
- **A11Y-04a0b9ff** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/doing-business-with-the-city/ — last seen 2026-12-13
- **A11Y-d328052a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/doing-business-with-the-city/ — last seen 2026-12-13
- **A11Y-6ed02ef0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/doing-business-with-the-city/ — last seen 2026-12-13
- **A11Y-cef969a4** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/doing-business-with-the-city/ — last seen 2026-12-13
- **A11Y-dd39c737** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/doing-business-with-the-city/ — last seen 2026-12-13
- **A11Y-27340ecd** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/doing-business-with-the-city/ — last seen 2026-12-13
- **A11Y-ee2dc318** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/doing-business-with-the-city/ — last seen 2026-12-13
- **A11Y-1c623a77** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/doing-business-with-the-city/ — last seen 2026-12-13
- **A11Y-9172c991** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/doing-business-with-the-city/ — last seen 2026-12-13
- **A11Y-0d894e75** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/doing-business-with-the-city/ — last seen 2026-12-13
- **A11Y-70415933** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/doing-business-with-the-city/ — last seen 2026-12-13
- **A11Y-4e8ef14b** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/doing-business-with-the-city/ — last seen 2026-12-13
- **A11Y-cf7239b5** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/doing-business-with-the-city/ — last seen 2026-12-13
- **A11Y-9637e52b** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/doing-business-with-the-city/ — last seen 2026-12-13
- **A11Y-15df646e** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/doing-business-with-the-city/ — last seen 2026-12-13
- **A11Y-42c87bc0** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/doing-business-with-the-city/ — last seen 2026-12-13
- **A11Y-508879ec** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/doing-business-with-the-city/ — last seen 2026-12-13
- **A11Y-84e888b2** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/doing-business-with-the-city/ — last seen 2026-12-13
- **A11Y-7253930f** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/doing-business-with-the-city/ — last seen 2026-12-13
- **A11Y-a5f75673** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-9f96d9bf** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-24eeb42f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-52734c22** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-310b970c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-3b3129a1** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-d66ed681** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-01269cd7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-c31b2e58** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-2366c2a1** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-4a77bc58** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-95b0ec7a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-69113872** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-e1b1bc3c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-4254b45f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-ce180d34** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-6116fc26** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-da9db111** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-1ae1da21** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-738e99c1** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-4e0c8605** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-afc7fc65** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-6d7a258d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-6cc67300** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-979ca57a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-2bf31aa3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-127160c6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-c0427265** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-6101c0bb** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-c55f21a0** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-ee9287aa** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-050a1205** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-31df52ed** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-b6f09691** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-e38a60bf** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-ef16e2c4** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-5a75ebb8** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-4ae41f7d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-26593b24** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-b8084f7a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-6c51613f** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-367a0fb7** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-8d7d34fd** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-c928bd02** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-0e41dc90** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-3551056f** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-53a1e3cf** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-168a2e18** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-f9f5e44e** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-947d60ad** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-8921690e** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-102ca0fc** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-043d3e8d** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-d8ed9647** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/industry-sector-support/ — last seen 2026-12-13
- **A11Y-8893506b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/partnerships-sponsorships-donations/ — last seen 2026-12-13
- **A11Y-2f8c470b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/partnerships-sponsorships-donations/ — last seen 2026-12-13
- **A11Y-03db9115** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/partnerships-sponsorships-donations/ — last seen 2026-12-13
- **A11Y-b33bf951** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/partnerships-sponsorships-donations/ — last seen 2026-12-13
- **A11Y-0bf4c8b5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/partnerships-sponsorships-donations/ — last seen 2026-12-13
- **A11Y-33373c46** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/partnerships-sponsorships-donations/ — last seen 2026-12-13
- **A11Y-28d6fd3d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/partnerships-sponsorships-donations/ — last seen 2026-12-13
- **A11Y-56775918** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/partnerships-sponsorships-donations/ — last seen 2026-12-13
- **A11Y-982c8c04** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/partnerships-sponsorships-donations/ — last seen 2026-12-13
- **A11Y-a248c61d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/partnerships-sponsorships-donations/ — last seen 2026-12-13
- **A11Y-300ebca2** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/partnerships-sponsorships-donations/ — last seen 2026-12-13
- **A11Y-adaf8bc0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/partnerships-sponsorships-donations/ — last seen 2026-12-13
- **A11Y-fcd0727a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/partnerships-sponsorships-donations/ — last seen 2026-12-13
- **A11Y-e9d7904e** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.toronto.ca/business-economy/partnerships-sponsorships-donations/ — last seen 2026-12-13
- **A11Y-e91903b5** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/business-economy/partnerships-sponsorships-donations/ — last seen 2026-12-13
- **A11Y-f5aad537** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/business-economy/partnerships-sponsorships-donations/ — last seen 2026-12-13
- **A11Y-dafd0550** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/partnerships-sponsorships-donations/ — last seen 2026-12-13
- **A11Y-371f3f14** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/partnerships-sponsorships-donations/ — last seen 2026-12-13
- **A11Y-2b9cf2d1** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/partnerships-sponsorships-donations/ — last seen 2026-12-13
- **A11Y-90e254b2** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/partnerships-sponsorships-donations/ — last seen 2026-12-13
- **A11Y-c58012d1** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/partnerships-sponsorships-donations/ — last seen 2026-12-13
- **A11Y-a23acb00** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/partnerships-sponsorships-donations/ — last seen 2026-12-13
- **A11Y-6a537f08** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/partnerships-sponsorships-donations/ — last seen 2026-12-13
- **A11Y-ac40b95c** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/partnerships-sponsorships-donations/ — last seen 2026-12-13
- **A11Y-de46d6f1** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/partnerships-sponsorships-donations/ — last seen 2026-12-13
- **A11Y-006e0a0e** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/partnerships-sponsorships-donations/ — last seen 2026-12-13
- **A11Y-86e549c1** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-7f334fdd** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-6cf9f47d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-ce4d7057** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-23ba3ead** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-e2e4b0d3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-f406d546** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-b12eef63** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-e223dfe2** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-3f29ca7a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-57946bbb** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-6ab1100d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-2e2911ac** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-23acdab9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-4d742801** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-4488f624** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-601e42b5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-822fe793** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-71c56e49** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-5cea6a79** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-47d91a1e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-f177020b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-a817ed23** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-d8ae8d03** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-ae9c22d7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-2c8ad8ca** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-a6cfc950** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-7a3f8e3f** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-979a8631** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-f860394b** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-ea8ae590** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-657036c6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-5e701d8b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-4fbd175e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-9c3eed8c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-0a58ac85** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-b966faff** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-51fd8c8f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-23daa48b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-e90ee741** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-29308842** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-bd5805b1** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-0299c0c3** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-4a8a1542** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-f0884250** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-0a1f997b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-eafee1b5** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-fda9ddc7** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-6b01c58e** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-276c95ae** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-a69adec1** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-2422defb** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-4e5e04c8** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-0a2039b3** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-45218fed** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-0c7c29f7** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-651b98ad** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-f481f921** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-c2f0a166** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-d0c1c382** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-6ec511b3** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/festivals-events/ — last seen 2026-12-13
- **A11Y-5c998727** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-5a25d25b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-fb421b30** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-f9f8c040** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-446e419e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-dda409b2** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-50f88d97** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-2524f4c9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-7cecd6a5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-a907636a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-120cfe07** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-be6be602** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-dc65a640** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-16825061** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-91030ae9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-7f1a737c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-21d5786b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-33a1f302** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-04594a78** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-6624eb6a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-3a54c0ac** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-e0d51173** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-20cf0a6a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-ba77355e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-91be8835** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-9de1ee73** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-dd18a6db** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-d86c7cc6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-e0527c1f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-a8199621** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-0aca4a41** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-16ba129b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-35662de9** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-5d7a6471** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-2d9a8499** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-5da85060** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-62d8f997** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-375e38db** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-dd474492** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-2358c6b4** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-31492185** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-691039cd** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-2d954e29** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-9c30f193** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-b8502c27** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-6bbde3a7** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-6961fa5b** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-7fd78a4a** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-a2dc327a** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-9b0488b6** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ — last seen 2026-12-13
- **A11Y-c450ddd5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-a52a34ff** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-92333768** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-e279f17f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-cab9fb0a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-dd0798fc** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-f171c461** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-bab51d6e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-c5286461** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-8d768042** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-09a3b183** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-829cb26b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-182e1ec9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-2a81d468** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-2b42fd97** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-1203f95f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-711943d0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-bd131f88** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-ce653b1a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-282557c9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-ec960d46** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-a0754edb** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-2ce17d00** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-7e8e61b3** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-6ac7c96c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-c76a493f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-3f70127b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-f5720257** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-74adaf26** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-c33fa0a7** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-e2617bcd** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-3423f3e7** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-d8c56b2c** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-a7bd8a0a** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-c5ac7c71** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-36006c20** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-e2421cae** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-89b030be** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-6e951689** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-ad01fec2** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-443815b6** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-55c02e2a** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-f687d368** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/history-art-culture/ — last seen 2026-12-13
- **A11Y-abea3bfd** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-098d939c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-aaabeb8c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-f13167fe** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-43b89596** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-4f143ded** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-b20d4854** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-f4d44b3a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-76a2c95f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-2c5305a1** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-217963ba** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-df3302a9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-1e4efbc3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-12b350f0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-f921d8d5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-0133dc4d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-ed66d939** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-08c69ae6** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-7c5d9a10** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-f147c16d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-0c07d3e2** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-5838c56a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-de05838d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-206adafe** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-2e1c5516** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-4f3225a8** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-b02582dc** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-aa444adf** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-2736fade** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-17dfbe26** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-7e148570** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-97320457** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-548dacb9** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-d17e790c** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-88f11fc0** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-8b560cdb** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-69b0c391** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-0c7e2544** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-b2d4528f** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-ced372f7** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-6beb8763** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-c34b2655** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-8456c1fb** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-682f9566** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-3c48791d** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-bdbe12e5** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-636013dd** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-c2eb08f9** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/parks-recreation/ — last seen 2026-12-13
- **A11Y-48201dfb** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-f559d1cf** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-aa680fdb** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-b2fa677d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-c1fb376e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-ed9487ba** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-cc6e8009** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-d8a7f9f7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-4a9e029b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-ced3147c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-1338b736** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-8280373f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-4e177fa0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-0529f359** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-b6d33cd3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-9986a03a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-4cb58b75** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-b086ccb3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-75ecd153** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-d5d58272** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-2cb7e4bc** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-a2865f65** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-ab4dde04** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-680e9aff** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-2102d321** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-3aff71dc** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-bc879c3c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-811dc747** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-014dc6ef** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-64e0476b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-c3a0f580** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-761e7d37** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-c82c15d1** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-f7c8992d** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-7014dedb** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-4226d2f2** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-4c4fb061** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-4af145f2** `https://alfa.siteimprove.com/rules/sia-r86` (alfa) — https://www.toronto.ca/explore-enjoy/visitor-toronto/ — last seen 2026-12-13
- **A11Y-e650ce13** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/accessibility-human-rights/ — last seen 2026-12-13
- **A11Y-68761eb6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/accessibility-human-rights/ — last seen 2026-12-13
- **A11Y-807c17b6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/accessibility-human-rights/ — last seen 2026-12-13
- **A11Y-9c766771** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/accessibility-human-rights/ — last seen 2026-12-13
- **A11Y-f75a245b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/accessibility-human-rights/ — last seen 2026-12-13
- **A11Y-6cb765a4** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/accessibility-human-rights/ — last seen 2026-12-13
- **A11Y-ee8d9f7c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/accessibility-human-rights/ — last seen 2026-12-13
- **A11Y-75a675f2** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.toronto.ca/city-government/accessibility-human-rights/ — last seen 2026-12-13
- **A11Y-8d749c1e** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/city-government/accessibility-human-rights/ — last seen 2026-12-13
- **A11Y-addcaba6** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/city-government/accessibility-human-rights/ — last seen 2026-12-13
- **A11Y-4021bf8b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/accessibility-human-rights/ — last seen 2026-12-13
- **A11Y-54958bd6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/accessibility-human-rights/ — last seen 2026-12-13
- **A11Y-dc531a07** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/accessibility-human-rights/ — last seen 2026-12-13
- **A11Y-723b0cad** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/accessibility-human-rights/ — last seen 2026-12-13
- **A11Y-2cdba647** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/accessibility-human-rights/ — last seen 2026-12-13
- **A11Y-ac2f9123** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/accessibility-human-rights/ — last seen 2026-12-13
- **A11Y-261535f5** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/accessibility-human-rights/ — last seen 2026-12-13
- **A11Y-ed7a2d87** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/accessibility-human-rights/ — last seen 2026-12-13
- **A11Y-9079134a** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/accessibility-human-rights/ — last seen 2026-12-13
- **A11Y-793b58be** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/accessibility-human-rights/ — last seen 2026-12-13
- **A11Y-0b5ff012** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/accessibility-human-rights/ — last seen 2026-12-13
- **A11Y-259f6a06** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/accessibility-human-rights/ — last seen 2026-12-13
- **A11Y-791281ab** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/accessibility-human-rights/ — last seen 2026-12-13
- **A11Y-88146365** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/accessibility-human-rights/ — last seen 2026-12-13
- **A11Y-b8051d9a** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/accessibility-human-rights/ — last seen 2026-12-13
- **A11Y-dbe2d1c7** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/accessibility-human-rights/ — last seen 2026-12-13
- **A11Y-3788ca8b** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/accessibility-human-rights/ — last seen 2026-12-13
- **A11Y-44d98438** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/accessibility-human-rights/ — last seen 2026-12-13
- **A11Y-16f47585** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/accountability-operations-customer-service/ — last seen 2026-12-13
- **A11Y-f7eaf2ec** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/accountability-operations-customer-service/ — last seen 2026-12-13
- **A11Y-15a7db15** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/accountability-operations-customer-service/ — last seen 2026-12-13
- **A11Y-85e63470** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/accountability-operations-customer-service/ — last seen 2026-12-13
- **A11Y-a3010a35** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/accountability-operations-customer-service/ — last seen 2026-12-13
- **A11Y-a12e95eb** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/accountability-operations-customer-service/ — last seen 2026-12-13
- **A11Y-53aa200c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/accountability-operations-customer-service/ — last seen 2026-12-13
- **A11Y-3e3d67b3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/accountability-operations-customer-service/ — last seen 2026-12-13
- **A11Y-6fb2d94f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/accountability-operations-customer-service/ — last seen 2026-12-13
- **A11Y-8e3e4094** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/accountability-operations-customer-service/ — last seen 2026-12-13
- **A11Y-1e2b4762** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.toronto.ca/city-government/accountability-operations-customer-service/ — last seen 2026-12-13
- **A11Y-e7ad1e64** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/city-government/accountability-operations-customer-service/ — last seen 2026-12-13
- **A11Y-c8fb3a19** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/city-government/accountability-operations-customer-service/ — last seen 2026-12-13
- **A11Y-f7d0218d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/accountability-operations-customer-service/ — last seen 2026-12-13
- **A11Y-e6845ab9** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/accountability-operations-customer-service/ — last seen 2026-12-13
- **A11Y-f61c4868** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/accountability-operations-customer-service/ — last seen 2026-12-13
- **A11Y-465f9847** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/accountability-operations-customer-service/ — last seen 2026-12-13
- **A11Y-f911ed8c** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/accountability-operations-customer-service/ — last seen 2026-12-13
- **A11Y-1f110dab** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/accountability-operations-customer-service/ — last seen 2026-12-13
- **A11Y-0ca64e1f** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/accountability-operations-customer-service/ — last seen 2026-12-13
- **A11Y-7fda14ef** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/accountability-operations-customer-service/ — last seen 2026-12-13
- **A11Y-1e8af45d** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/accountability-operations-customer-service/ — last seen 2026-12-13
- **A11Y-f4da4b9a** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/accountability-operations-customer-service/ — last seen 2026-12-13
- **A11Y-acb1f831** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/accountability-operations-customer-service/ — last seen 2026-12-13
- **A11Y-2c531d31** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/awards-tributes/ — last seen 2026-12-13
- **A11Y-27cceb2b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/awards-tributes/ — last seen 2026-12-13
- **A11Y-d4657b60** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/awards-tributes/ — last seen 2026-12-13
- **A11Y-e729ab20** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/awards-tributes/ — last seen 2026-12-13
- **A11Y-58437fa0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/awards-tributes/ — last seen 2026-12-13
- **A11Y-65edb4e0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/awards-tributes/ — last seen 2026-12-13
- **A11Y-fa3571e7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/awards-tributes/ — last seen 2026-12-13
- **A11Y-30692dcf** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/awards-tributes/ — last seen 2026-12-13
- **A11Y-8ebe7623** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/awards-tributes/ — last seen 2026-12-13
- **A11Y-93946673** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/awards-tributes/ — last seen 2026-12-13
- **A11Y-ab046943** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/awards-tributes/ — last seen 2026-12-13
- **A11Y-d0388181** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/awards-tributes/ — last seen 2026-12-13
- **A11Y-e79d35e4** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/awards-tributes/ — last seen 2026-12-13
- **A11Y-32a9b449** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/awards-tributes/ — last seen 2026-12-13
- **A11Y-1175bda8** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.toronto.ca/city-government/awards-tributes/ — last seen 2026-12-13
- **A11Y-1fe9dd68** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/city-government/awards-tributes/ — last seen 2026-12-13
- **A11Y-d9a66d6b** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/city-government/awards-tributes/ — last seen 2026-12-13
- **A11Y-0ef39ea2** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/awards-tributes/ — last seen 2026-12-13
- **A11Y-8415bff7** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/awards-tributes/ — last seen 2026-12-13
- **A11Y-27557b6b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/awards-tributes/ — last seen 2026-12-13
- **A11Y-8f541ab1** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/awards-tributes/ — last seen 2026-12-13
- **A11Y-ed58dbec** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/awards-tributes/ — last seen 2026-12-13
- **A11Y-ab0a073e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/awards-tributes/ — last seen 2026-12-13
- **A11Y-0f51ab72** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/awards-tributes/ — last seen 2026-12-13
- **A11Y-12e3138b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/awards-tributes/ — last seen 2026-12-13
- **A11Y-f35c49ab** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/awards-tributes/ — last seen 2026-12-13
- **A11Y-e5f7644c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/budget-finances/ — last seen 2026-12-13
- **A11Y-b0c21226** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/budget-finances/ — last seen 2026-12-13
- **A11Y-1bdf8a3e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/budget-finances/ — last seen 2026-12-13
- **A11Y-d874eeb7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/budget-finances/ — last seen 2026-12-13
- **A11Y-a4794036** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/budget-finances/ — last seen 2026-12-13
- **A11Y-864ff7a5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/budget-finances/ — last seen 2026-12-13
- **A11Y-a1c30e16** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/budget-finances/ — last seen 2026-12-13
- **A11Y-8632e59d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/budget-finances/ — last seen 2026-12-13
- **A11Y-20229fc3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/budget-finances/ — last seen 2026-12-13
- **A11Y-f944c6ec** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/budget-finances/ — last seen 2026-12-13
- **A11Y-6e05ec5c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/budget-finances/ — last seen 2026-12-13
- **A11Y-44c03367** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.toronto.ca/city-government/budget-finances/ — last seen 2026-12-13
- **A11Y-93e186bb** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/city-government/budget-finances/ — last seen 2026-12-13
- **A11Y-b5cb2e21** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/city-government/budget-finances/ — last seen 2026-12-13
- **A11Y-059f4c83** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/budget-finances/ — last seen 2026-12-13
- **A11Y-b18809c3** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/budget-finances/ — last seen 2026-12-13
- **A11Y-8c99da2f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/budget-finances/ — last seen 2026-12-13
- **A11Y-f83533f5** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/budget-finances/ — last seen 2026-12-13
- **A11Y-07e2328b** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/budget-finances/ — last seen 2026-12-13
- **A11Y-e712f39c** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/budget-finances/ — last seen 2026-12-13
- **A11Y-c5b67336** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/council/ — last seen 2026-12-13
- **A11Y-2f392890** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/council/ — last seen 2026-12-13
- **A11Y-a2a85fbf** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/council/ — last seen 2026-12-13
- **A11Y-39744bbb** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/council/ — last seen 2026-12-13
- **A11Y-db94d20e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/council/ — last seen 2026-12-13
- **A11Y-b4d33f43** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/council/ — last seen 2026-12-13
- **A11Y-0d2d9135** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/council/ — last seen 2026-12-13
- **A11Y-108a0040** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/council/ — last seen 2026-12-13
- **A11Y-99993943** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/council/ — last seen 2026-12-13
- **A11Y-a8028cae** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/council/ — last seen 2026-12-13
- **A11Y-9f7f5c73** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/council/ — last seen 2026-12-13
- **A11Y-eb8150f2** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/council/ — last seen 2026-12-13
- **A11Y-19d22777** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/council/ — last seen 2026-12-13
- **A11Y-fe4b4c72** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/council/ — last seen 2026-12-13
- **A11Y-4f432af7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/council/ — last seen 2026-12-13
- **A11Y-3b178aa9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/council/ — last seen 2026-12-13
- **A11Y-9fdd4c44** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.toronto.ca/city-government/council/ — last seen 2026-12-13
- **A11Y-018fdf95** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/city-government/council/ — last seen 2026-12-13
- **A11Y-8c275d40** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/city-government/council/ — last seen 2026-12-13
- **A11Y-5b27a589** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/council/ — last seen 2026-12-13
- **A11Y-47ead58a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/council/ — last seen 2026-12-13
- **A11Y-aac8a8e9** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/council/ — last seen 2026-12-13
- **A11Y-35afd747** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/council/ — last seen 2026-12-13
- **A11Y-71cc2ba0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/council/ — last seen 2026-12-13
- **A11Y-2510da66** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/council/ — last seen 2026-12-13
- **A11Y-c264c810** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/council/ — last seen 2026-12-13
- **A11Y-0c88cded** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/council/ — last seen 2026-12-13
- **A11Y-f1f7b8bc** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/council/ — last seen 2026-12-13
- **A11Y-61631af2** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/council/ — last seen 2026-12-13
- **A11Y-732e0131** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/council/ — last seen 2026-12-13
- **A11Y-99714b11** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/council/ — last seen 2026-12-13
- **A11Y-012cd765** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/council/ — last seen 2026-12-13
- **A11Y-24a7995f** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/council/ — last seen 2026-12-13
- **A11Y-8aa8b0f9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/data-research-maps/ — last seen 2026-12-13
- **A11Y-aa0a9a08** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/data-research-maps/ — last seen 2026-12-13
- **A11Y-903e92d0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/data-research-maps/ — last seen 2026-12-13
- **A11Y-fa207735** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/data-research-maps/ — last seen 2026-12-13
- **A11Y-2a46e542** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/data-research-maps/ — last seen 2026-12-13
- **A11Y-7df19bdb** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/data-research-maps/ — last seen 2026-12-13
- **A11Y-7ecc7906** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/data-research-maps/ — last seen 2026-12-13
- **A11Y-eaad439e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/data-research-maps/ — last seen 2026-12-13
- **A11Y-e6f6327f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/data-research-maps/ — last seen 2026-12-13
- **A11Y-ca17cd03** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/data-research-maps/ — last seen 2026-12-13
- **A11Y-6ef080f9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/data-research-maps/ — last seen 2026-12-13
- **A11Y-e87e097f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/data-research-maps/ — last seen 2026-12-13
- **A11Y-6f2894ac** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/data-research-maps/ — last seen 2026-12-13
- **A11Y-6c9be7b6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/data-research-maps/ — last seen 2026-12-13
- **A11Y-1b492103** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/data-research-maps/ — last seen 2026-12-13
- **A11Y-dd620f1a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/data-research-maps/ — last seen 2026-12-13
- **A11Y-b27dd4e1** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/data-research-maps/ — last seen 2026-12-13
- **A11Y-e8888d10** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.toronto.ca/city-government/data-research-maps/ — last seen 2026-12-13
- **A11Y-a85bc0fe** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/city-government/data-research-maps/ — last seen 2026-12-13
- **A11Y-b627bf00** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/city-government/data-research-maps/ — last seen 2026-12-13
- **A11Y-77873aeb** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/data-research-maps/ — last seen 2026-12-13
- **A11Y-23d8a005** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/data-research-maps/ — last seen 2026-12-13
- **A11Y-37476e7b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/data-research-maps/ — last seen 2026-12-13
- **A11Y-444aef93** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/data-research-maps/ — last seen 2026-12-13
- **A11Y-f6734a33** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/data-research-maps/ — last seen 2026-12-13
- **A11Y-eda77ab3** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/data-research-maps/ — last seen 2026-12-13
- **A11Y-cf53f06f** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/data-research-maps/ — last seen 2026-12-13
- **A11Y-9239ea19** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/data-research-maps/ — last seen 2026-12-13
- **A11Y-d6d4b616** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/data-research-maps/ — last seen 2026-12-13
- **A11Y-b2af613a** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/data-research-maps/ — last seen 2026-12-13
- **A11Y-01770d1a** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/data-research-maps/ — last seen 2026-12-13
- **A11Y-9a181880** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/data-research-maps/ — last seen 2026-12-13
- **A11Y-f9abdc45** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/data-research-maps/ — last seen 2026-12-13
- **A11Y-13f1fc8c** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/data-research-maps/ — last seen 2026-12-13
- **A11Y-110307ab** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/data-research-maps/ — last seen 2026-12-13
- **A11Y-3c192e5f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-8f0ab5cc** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-c960f1c4** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-a3e62f6d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-4f48fdbb** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-ae682f32** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-0ce45be5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-1a82b642** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-193adf03** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-b04f31e1** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-6fc40187** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-c5721d57** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-09351611** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-eca42aba** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-6e1cb009** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-ac16b86b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-216eccd1** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-6ce390cf** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-ff770ef0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-9c8210a2** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-70fb7274** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-b9c21426** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-426978e9** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-5a9ae15b** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-68b39c2e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-01f3d193** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-4902780d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-ef0d22c7** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-f9a76bd7** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-ef6e6396** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-8808b5b9** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-81d4015c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-ba44dafb** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-1d75e922** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-6c07c5d9** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-e4b42903** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-597ea27c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-2f3228ad** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-72d53b53** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-be03ed71** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-29ca53e7** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-0ac55cec** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-1a3b083f** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-b6f323ba** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-260d36eb** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-726845b0** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-bba187f9** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-086f788e** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-ddbfcb32** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-9b0fc297** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-387257ab** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-49a3af33** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/elections/ — last seen 2026-12-13
- **A11Y-362cfd27** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-baa47d76** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-f5277191** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-af0c5268** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-71690aaf** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-78dc5ac9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-ea5309c2** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-f274a6dc** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-a31d1600** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-1148d6dc** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-277250e3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-d0d7bb5e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-a4462ba6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-3927815c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-1ce79090** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-7db0d76d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-dac93bdf** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-efec4739** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-8b0919da** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-cd7d3104** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-8e5c1860** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-8ad0dd89** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-98c8fe54** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-629cb569** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-90fa6a07** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-be097811** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-af9e45f4** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-b311e625** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-33c48fa8** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-9effaa1c** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-bd1d22d4** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-0e60bbf3** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-c4ebd420** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-99d442d4** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-888f3867** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-c22ad497** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-81c0aa14** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-7477a93e** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-30b84ee4** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-94a99ebd** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-3319d1ab** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/city-government/planning-development/ — last seen 2026-12-13
- **A11Y-5d9fb923** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/home/translate/ — last seen 2026-12-13
- **A11Y-321d2d7e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/home/translate/ — last seen 2026-12-13
- **A11Y-f53e4fd1** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/home/translate/ — last seen 2026-12-13
- **A11Y-6e1d18a3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/home/translate/ — last seen 2026-12-13
- **A11Y-0f81562f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/home/translate/ — last seen 2026-12-13
- **A11Y-5ec09468** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/home/translate/ — last seen 2026-12-13
- **A11Y-bc1edb07** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.toronto.ca/home/translate/ — last seen 2026-12-13
- **A11Y-c6ef4753** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/home/translate/ — last seen 2026-12-13
- **A11Y-71aab893** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/home/translate/ — last seen 2026-12-13
- **A11Y-f74e4acc** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/home/translate/ — last seen 2026-12-13
- **A11Y-b10eb4f4** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/home/translate/ — last seen 2026-12-13
- **A11Y-7571ede5** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/home/translate/ — last seen 2026-12-13
- **A11Y-9d14d292** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/translate/ — last seen 2026-12-13
- **A11Y-d38fa5a8** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/translate/ — last seen 2026-12-13
- **A11Y-0673716b** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/translate/ — last seen 2026-12-13
- **A11Y-9263ce9f** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/translate/ — last seen 2026-12-13
- **A11Y-5580b7e2** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/translate/ — last seen 2026-12-13
- **A11Y-e180d0fb** `https://alfa.siteimprove.com/rules/sia-r8` (alfa) — https://www.toronto.ca/home/translate/ — last seen 2026-12-13
- **A11Y-9ad19f5b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/home/copyright-information/ — last seen 2026-12-13
- **A11Y-9574da1d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/home/copyright-information/ — last seen 2026-12-13
- **A11Y-9b859a33** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/home/copyright-information/ — last seen 2026-12-13
- **A11Y-02174f30** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/home/copyright-information/ — last seen 2026-12-13
- **A11Y-fc382486** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/home/copyright-information/ — last seen 2026-12-13
- **A11Y-fa287b3b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/home/copyright-information/ — last seen 2026-12-13
- **A11Y-054d7b06** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/home/copyright-information/ — last seen 2026-12-13
- **A11Y-7d703c12** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/home/copyright-information/ — last seen 2026-12-13
- **A11Y-64434ce6** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/home/copyright-information/ — last seen 2026-12-13
- **A11Y-26f1b0d9** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/home/copyright-information/ — last seen 2026-12-13
- **A11Y-f7e761ae** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/copyright-information/ — last seen 2026-12-13
- **A11Y-a2b518fd** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/copyright-information/ — last seen 2026-12-13
- **A11Y-a8af44fa** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/home/copyright-information/ — last seen 2026-12-13
- **A11Y-dae6b381** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/ — last seen 2026-12-13
- **A11Y-04739cbb** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/ — last seen 2026-12-13
- **A11Y-f0e75fb2** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/ — last seen 2026-12-13
- **A11Y-2f9d1da5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/ — last seen 2026-12-13
- **A11Y-05c0ad62** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/ — last seen 2026-12-13
- **A11Y-96bd0902** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/ — last seen 2026-12-13
- **A11Y-70d696b0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/ — last seen 2026-12-13
- **A11Y-69fc45f5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/ — last seen 2026-12-13
- **A11Y-324c1108** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/ — last seen 2026-12-13
- **A11Y-fc8635f3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/ — last seen 2026-12-13
- **A11Y-3e09e6f6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/ — last seen 2026-12-13
- **A11Y-b87a7b34** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/ — last seen 2026-12-13
- **A11Y-9b1588cd** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/ — last seen 2026-12-13
- **A11Y-76bec123** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/ — last seen 2026-12-13
- **A11Y-815b8575** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/ — last seen 2026-12-13
- **A11Y-8c20187e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/ — last seen 2026-12-13
- **A11Y-e967cd9a** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/ — last seen 2026-12-13
- **A11Y-024374ca** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/ — last seen 2026-12-13
- **A11Y-53fc1672** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/ — last seen 2026-12-13
- **A11Y-5f078055** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/ — last seen 2026-12-13
- **A11Y-4a418d9d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/ — last seen 2026-12-13
- **A11Y-e7143307** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/ — last seen 2026-12-13
- **A11Y-21e51f4d** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/ — last seen 2026-12-13
- **A11Y-8d4e91b3** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/ — last seen 2026-12-13
- **A11Y-9a9c309a** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/ — last seen 2026-12-13
- **A11Y-75886f7f** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/ — last seen 2026-12-13
- **A11Y-17357476** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/ — last seen 2026-12-13
- **A11Y-a98f6af8** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ — last seen 2026-12-13
- **A11Y-c7ab8c68** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ — last seen 2026-12-13
- **A11Y-bd408f79** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ — last seen 2026-12-13
- **A11Y-de3b213c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ — last seen 2026-12-13
- **A11Y-c66bcda5** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ — last seen 2026-12-13
- **A11Y-3f6195c6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ — last seen 2026-12-13
- **A11Y-5bdfc5d0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ — last seen 2026-12-13
- **A11Y-97bed752** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ — last seen 2026-12-13
- **A11Y-dd1bc7e2** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ — last seen 2026-12-13
- **A11Y-221a79fb** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ — last seen 2026-12-13
- **A11Y-c4ce4cb3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ — last seen 2026-12-13
- **A11Y-7d54b91e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ — last seen 2026-12-13
- **A11Y-39bd8b14** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ — last seen 2026-12-13
- **A11Y-e50f1e86** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ — last seen 2026-12-13
- **A11Y-c301921f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ — last seen 2026-12-13
- **A11Y-0cbc7a39** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ — last seen 2026-12-13
- **A11Y-4dec24a5** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ — last seen 2026-12-13
- **A11Y-8410f2d3** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ — last seen 2026-12-13
- **A11Y-e2e63a04** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ — last seen 2026-12-13
- **A11Y-93b6224d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ — last seen 2026-12-13
- **A11Y-e0d66530** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ — last seen 2026-12-13
- **A11Y-4414fa34** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ — last seen 2026-12-13
- **A11Y-ed1ee441** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ — last seen 2026-12-13
- **A11Y-4fc42dbe** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ — last seen 2026-12-13
- **A11Y-86ad8228** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ — last seen 2026-12-13
- **A11Y-b8d2ad46** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ — last seen 2026-12-13
- **A11Y-054dbe69** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ — last seen 2026-12-13
- **A11Y-bd144085** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ — last seen 2026-12-13
- **A11Y-1777ea0d** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ — last seen 2026-12-13
- **A11Y-fc233559** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ — last seen 2026-12-13
- **A11Y-a1dfb7ee** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ — last seen 2026-12-13
- **A11Y-b1412d99** `aria-expanded` (semantica11y) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ — last seen 2026-12-13
- **A11Y-0f144815** `aria-expanded` (semantica11y) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ — last seen 2026-12-13
- **A11Y-a6c7a3fc** `aria-expanded` (semantica11y) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ — last seen 2026-12-13
- **A11Y-ea418669** `aria-expanded` (semantica11y) — https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ — last seen 2026-12-13
- **A11Y-79822920** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-improvement-areas/ — last seen 2026-12-13
- **A11Y-ff79624c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-improvement-areas/ — last seen 2026-12-13
- **A11Y-f8d8eb24** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-improvement-areas/ — last seen 2026-12-13
- **A11Y-55783d0f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-improvement-areas/ — last seen 2026-12-13
- **A11Y-3fac997c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-improvement-areas/ — last seen 2026-12-13
- **A11Y-a3cd87a7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-improvement-areas/ — last seen 2026-12-13
- **A11Y-270a9bba** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-improvement-areas/ — last seen 2026-12-13
- **A11Y-edc4f94d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-improvement-areas/ — last seen 2026-12-13
- **A11Y-228e9ea0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-improvement-areas/ — last seen 2026-12-13
- **A11Y-a0d8555e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-improvement-areas/ — last seen 2026-12-13
- **A11Y-038f8b30** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-improvement-areas/ — last seen 2026-12-13
- **A11Y-989a12ec** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-improvement-areas/ — last seen 2026-12-13
- **A11Y-20575de3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-improvement-areas/ — last seen 2026-12-13
- **A11Y-d3457490** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-improvement-areas/ — last seen 2026-12-13
- **A11Y-8d7e0a85** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-improvement-areas/ — last seen 2026-12-13
- **A11Y-9974c09f** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.toronto.ca/business-economy/business-improvement-areas/ — last seen 2026-12-13
- **A11Y-b2c60348** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/business-economy/business-improvement-areas/ — last seen 2026-12-13
- **A11Y-5ecf09b7** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/business-economy/business-improvement-areas/ — last seen 2026-12-13
- **A11Y-2fb50747** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-improvement-areas/ — last seen 2026-12-13
- **A11Y-6628f474** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-improvement-areas/ — last seen 2026-12-13
- **A11Y-66a619cb** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-improvement-areas/ — last seen 2026-12-13
- **A11Y-d16478da** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-improvement-areas/ — last seen 2026-12-13
- **A11Y-84f179fe** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-improvement-areas/ — last seen 2026-12-13
- **A11Y-4149064f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-improvement-areas/ — last seen 2026-12-13
- **A11Y-bae9d42b** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-improvement-areas/ — last seen 2026-12-13
- **A11Y-37fb1728** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-improvement-areas/ — last seen 2026-12-13
- **A11Y-180280b2** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/business-improvement-areas/ — last seen 2026-12-13
- **A11Y-3a5f41b5** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/business-improvement-areas/ — last seen 2026-12-13
- **A11Y-d37dc609** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/business-improvement-areas/ — last seen 2026-12-13
- **A11Y-6b94db11** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/business-improvement-areas/ — last seen 2026-12-13
- **A11Y-4cf378ec** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/business-improvement-areas/ — last seen 2026-12-13
- **A11Y-8ab9bb4d** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/business-improvement-areas/ — last seen 2026-12-13
- **A11Y-3cacc6c8** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/business-improvement-areas/ — last seen 2026-12-13
- **A11Y-45b8cd76** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-c5af1154** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-d357d7f4** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-e4a7e8f1** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-33668e2a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-63fb1e62** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-5c39f6ac** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-1d83081a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-7e061a39** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-7c74b9f0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-44cd95b6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-6fd4bca3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-98598d0a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-23510c4f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-b336ff2c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-4ad6f79f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-20bc5d83** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-3cb4affd** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-214debe2** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-72c9813a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-03270b0b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-aea8bb5d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-ffbb5393** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-0911244c** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-61e6bc59** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-01496acc** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-1f5d78c7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-4f6da14a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-30f38239** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-b50f32da** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-ecf0a760** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-3d7233dc** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-12709952** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-00e059ef** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-36faaacb** `https://alfa.siteimprove.com/rules/sia-r53` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-a10a4fd7** `https://alfa.siteimprove.com/rules/sia-r56` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-1e278f21** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-80ce1340** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-53cd9f43** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-deaf166f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-c9c57a15** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-c3a7eb23** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-c28f61a8** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-b5c2b0c2** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-1916613c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-0135e7da** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-a91ae93e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-20425e70** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-184256ee** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-a58d3c56** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-4c423338** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-d44ae4f3** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-2e1f284c** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-39c57d84** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-9cf50f8d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-2f77fc57** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-e807f1b8** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-084c078f** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-b01011f0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-02b9f200** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-6c1c2739** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-db3bb733** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-24433709** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-f2614246** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-758b54c3** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-6e9dc9c2** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-c665d030** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-0060c235** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-87bfba9d** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-642741c0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-44183257** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-0cf81dd3** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-74e6afa0** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-28593843** `https://alfa.siteimprove.com/rules/sia-r69` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-151701ae** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13
- **A11Y-ac74df28** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ — last seen 2026-12-13

## 🎯 Pages with Most Errors

Focus your efforts on these pages to make the biggest impact. Scanner columns show raw failures; the Total column remains unique across the active scanners.

| Page | axe Errors | AccessLint Errors | Total Unique | Page Title |
|---|---:|---:|---:|---|
| [View Page](https://www.toronto.ca/sitemap.html) | 19 | 12 | **31** | XML Sitemap |
| [View Page](https://www.toronto.ca/business-economy/business-improvement-areas/) | 2 | 13 | **15** | Business Improvement Areas &#8211; City of Toronto |
| [View Page](https://jobs.toronto.ca/jobsatcity/) | 5 | 9 | **14** | Jobs at the City |
| [View Page](https://www.toronto.ca/home/311-toronto-at-your-service/) | 3 | 10 | **13** | 311 Toronto &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/city-government/elections/) | 3 | 4 | **7** | Elections &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/home/translate/) | 3 | 4 | **7** | Translate &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/services-payments/property-taxes-utilities/) | 2 | 4 | **6** | Taxes &amp; Utilities &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/services-payments/streets-parking-transportation/) | 2 | 4 | **6** | Streets, Parking &amp; Transportation &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/) | 2 | 4 | **6** | Consultations &#038; Engagement &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/) | 2 | 3 | **5** | City of Toronto |

## 🧭 Reflow Risk (WCAG 1.4.10)

Page-level indicator: resizes to 320 CSS pixels wide and checks for horizontal overflow. This is a risk indicator, not a conformance verdict — see [Behavioral Accessibility Automation](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md) for what it can and cannot detect.

| Page | Result | Details | Page Title |
|---|---|---|---|
| [View Page](https://www.toronto.ca/community-people/health-wellness-care/) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | Public Health &#8211; City of Toronto |

## 🏷️ Semantic HTML & ARIA (Semantica11y)

Checks for non-semantic HTML and ARIA usage with suggestions for semantic improvements. These are suggestions, not WCAG conformance failures — see [semantica11y](https://npm.im/semantica11y) for the rule set.

| Page | Errors | Warnings | Suggestions | Corroborated | Page Title |
|---|---|---|---|---|---|
| [View Page](https://www.toronto.ca/) | 7 | 6 | 0 | - | City of Toronto |
| [View Page](https://jobs.toronto.ca/jobsatcity/) | 4 | 17 | 0 | - | Jobs at the City |
| [View Page](https://www.toronto.ca/home/privacy/) | 7 | 4 | 0 | - | Privacy Statement &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/home/contact-us/) | 7 | 5 | 0 | - | Contact Us &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/home/311-toronto-at-your-service/) | 9 | 5 | 0 | - | 311 Toronto &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/services-payments/) | 7 | 4 | 0 | - | Services &amp; Payments &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/community-people/) | 7 | 4 | 0 | - | Community &amp; People &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/explore-enjoy/) | 7 | 4 | 0 | - | Explore &amp; Enjoy &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/business-economy/) | 7 | 4 | 0 | - | Business &amp; Economy &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/city-government/) | 7 | 4 | 0 | - | City Government &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/services-payments/building-construction/) | 7 | 5 | 0 | - | Building &amp; Construction &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/services-payments/venues-facilities-bookings/) | 7 | 5 | 0 | - | Venues, Facilities &amp; Bookings &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/services-payments/grants-incentives-rebates/) | 7 | 5 | 0 | - | Grants, Incentives &amp; Rebates &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/services-payments/permits-licences-bylaws/) | 7 | 4 | 0 | - | Licences &amp; Permits &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/services-payments/property-taxes-utilities/) | 7 | 5 | 0 | - | Taxes &amp; Utilities &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/services-payments/recycling-organics-garbage/) | 7 | 5 | 0 | - | Garbage, Organics &amp; Recycling &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/services-payments/streets-parking-transportation/) | 7 | 5 | 0 | - | Streets, Parking &amp; Transportation &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/services-payments/tickets-fines-penalties/) | 7 | 5 | 0 | - | Tickets, Fines &amp; Penalties &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/services-payments/water-environment/) | 7 | 5 | 0 | - | Water, Environment &amp; Trees &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/community-people/animals-pets/) | 7 | 5 | 0 | - | Animals &amp; Pets &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/community-people/children-parenting/) | 7 | 5 | 0 | - | Children, Youth, Parents &amp; Seniors &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/community-people/employment-social-support/) | 7 | 5 | 0 | - | Financial &amp; Employment Support &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/community-people/get-involved/) | 7 | 5 | 0 | - | Get Involved &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/community-people/health-wellness-care/) | 7 | 5 | 0 | - | Public Health &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/community-people/housing-shelter/) | 7 | 4 | 0 | - | Housing &amp; Shelter &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/community-people/public-safety-alerts/) | 7 | 5 | 0 | - | Public &amp; Community Safety &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/business-economy/small-businesses-startups/) | 7 | 5 | 0 | - | Small Businesses &amp; Startups &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/business-economy/doing-business-with-the-city/) | 7 | 5 | 0 | - | Doing Business with the City &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/business-economy/industry-sector-support/) | 7 | 5 | 0 | - | Industries &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/business-economy/partnerships-sponsorships-donations/) | 7 | 5 | 0 | - | Partnerships, Sponsorships &amp; Donations &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/explore-enjoy/festivals-events/) | 7 | 5 | 0 | - | Festivals &amp; Events &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/) | 7 | 5 | 0 | - | Beaches, Gardens &amp; Other Attractions &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/explore-enjoy/history-art-culture/) | 7 | 5 | 0 | - | History, Art &amp; Culture &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/explore-enjoy/parks-recreation/) | 7 | 4 | 0 | - | Parks &amp; Recreation &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/explore-enjoy/visitor-toronto/) | 1 | 4 | 0 | - | Tourists &amp; Visitors &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/city-government/accessibility-human-rights/) | 7 | 5 | 0 | - | Accessibility &amp; Human Rights &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/city-government/accountability-operations-customer-service/) | 7 | 5 | 0 | - | Accountability, City Administration &#038; Customer Service &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/city-government/awards-tributes/) | 7 | 5 | 0 | - | Awards &amp; Tributes &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/city-government/budget-finances/) | 7 | 5 | 0 | - | Budget &amp; Finances &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/city-government/council/) | 7 | 5 | 0 | - | Council &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/city-government/data-research-maps/) | 7 | 5 | 0 | - | Data, Research &amp; Maps &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/city-government/elections/) | 7 | 6 | 0 | - | Elections &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/city-government/planning-development/) | 7 | 5 | 0 | - | Planning &amp; Development &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/home/translate/) | 8 | 5 | 0 | - | Translate &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/home/copyright-information/) | 7 | 4 | 0 | - | Copyright Information &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/business-economy/grow-invest-trade/) | 7 | 5 | 0 | - | Grow, Invest &#038; Trade &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/) | 7 | 13 | 0 | - | Consultations &#038; Engagement &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/business-economy/business-improvement-areas/) | 7 | 15 | 0 | - | Business Improvement Areas &#8211; City of Toronto |
| [View Page](https://www.toronto.ca/business-economy/business-grants-incentives-rebates/) | 7 | 14 | 0 | - | Business Grants, Incentives &amp; Rebates &#8211; City of Toronto |

## 🔧 Most Common Issues (ALFA)

These ALFA accessibility issues appear most frequently across your pages:

✅ No ALFA failed rules detected!

## 🔧 Most Common Issues (axe)

These axe accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| landmark-unique | **46** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/landmark-unique) |
| heading-order | **35** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/heading-order) |
| region | **5** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/region) |
| page-has-heading-one | **2** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/page-has-heading-one) |
| color-contrast | **2** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/color-contrast) |
| html-has-lang | **1** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/html-has-lang) |
| landmark-one-main | **1** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/landmark-one-main) |
| target-size | **1** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/target-size) |
| tabindex | **1** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/tabindex) |
| label-content-name-mismatch | **1** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/label-content-name-mismatch) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue. Consider fixing the most common issues first for maximum impact.

> 🤖 **Future Enhancement**: This report will soon include AI-powered fix suggestions for authenticated GitHub users (opt-in only, no auto-run AI).

## 🔍 Cross-Page Patterns: Common HTML Issues

These HTML patterns cause the same accessibility errors across multiple pages. **Fix the pattern once in your codebase to fix it everywhere!**

### 🎯 Top Patterns to Fix (Highest Impact)

#### Pattern 1: Affects 46 page(s) - 46 occurrence(s)

**Scanner**: axe
**Rule**: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate
**Issue**: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

**HTML Pattern**:
```html
<nav id="breadcrumbs" aria-label="breadcrumb">
```

**XPath** (use in browser DevTools):
```
#breadcrumbs
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('#breadcrumbs')`
5. The element will be highlighted

**Affected Pages**:
- https://www.toronto.ca/home/privacy/
- https://www.toronto.ca/home/contact-us/
- https://www.toronto.ca/services-payments/
- https://www.toronto.ca/community-people/
- https://www.toronto.ca/explore-enjoy/
- *...and 41 more page(s)*

---

#### Pattern 2: Affects 22 page(s) - 22 occurrence(s)

**Scanner**: axe
**Rule**: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate
**Issue**: Heading levels should only increase by one

**HTML Pattern**:
```html
<h4 id="related-info-heading" class="list-group-item">Related Information</h4>
```

**XPath** (use in browser DevTools):
```
#related-info-heading
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('#related-info-heading')`
5. The element will be highlighted

**Affected Pages**:
- https://www.toronto.ca/services-payments/building-construction/
- https://www.toronto.ca/services-payments/venues-facilities-bookings/
- https://www.toronto.ca/services-payments/grants-incentives-rebates/
- https://www.toronto.ca/services-payments/streets-parking-transportation/
- https://www.toronto.ca/services-payments/tickets-fines-penalties/
- *...and 17 more page(s)*

---

#### Pattern 3: Affects 11 page(s) - 11 occurrence(s)

**Scanner**: axe
**Rule**: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate
**Issue**: Heading levels should only increase by one

**HTML Pattern**:
```html
<h4 class="list-group-item">Contact Information</h4>
```

**XPath** (use in browser DevTools):
```
#sidebarContact > h4
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('#sidebarContact > h4')`
5. The element will be highlighted

**Affected Pages**:
- https://www.toronto.ca/home/contact-us/
- https://www.toronto.ca/services-payments/property-taxes-utilities/
- https://www.toronto.ca/services-payments/recycling-organics-garbage/
- https://www.toronto.ca/community-people/get-involved/
- https://www.toronto.ca/community-people/health-wellness-care/
- *...and 6 more page(s)*

---

#### Pattern 4: Affects 2 page(s) - 2 occurrence(s)

**Scanner**: axe
**Rule**: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate
**Issue**: All page content should be contained by landmarks

**HTML Pattern**:
```html
<a id="skippy" class="sr-only sr-only-focusable" href="#main"><span>Skip to content</span></a>
```

**XPath** (use in browser DevTools):
```
#skippy
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('#skippy')`
5. The element will be highlighted

**Affected Pages**:
- https://www.toronto.ca/
- https://www.toronto.ca/home/311-toronto-at-your-service/

---

#### Pattern 5: Affects 2 page(s) - 2 occurrence(s)

**Scanner**: axe
**Rule**: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate
**Issue**: Heading levels should only increase by one

**HTML Pattern**:
```html
<h4 class="panel-title">In This Section</h4>
```

**XPath** (use in browser DevTools):
```
.panel-heading > .panel-title
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('.panel-heading > .panel-title')`
5. The element will be highlighted

**Affected Pages**:
- https://www.toronto.ca/business-economy/grow-invest-trade/business-expansion-and-location-assistance/
- https://www.toronto.ca/business-economy/business-grants-incentives-rebates/

---

> 💡 **Pro Tip**: These patterns likely come from shared components or templates in your codebase. Fix them in the component/template source, and the fix will propagate to all affected pages.

## 🧭 Pattern and Container Inventory

**142 unique patterns** across 50 page(s) and 907 occurrence(s). Container categories are selector-derived candidates, not component ownership.

Locator coverage: 114 pattern(s) with selectors, 0 mixed, 27 HTML-only, 1 with no locator.

| Category | Unique patterns | Occurrences | Pages |
|---|---:|---:|---:|
| Header/banner | 1 | 1 | 1 |
| Buttons | 22 | 168 | 49 |
| Complementary content | 1 | 1 | 1 |
| Footer | 1 | 1 | 1 |
| Document/page-level | 7 | 10 | 3 |
| Form controls | 11 | 288 | 49 |
| Frames and embeds | 3 | 3 | 2 |
| Headings | 12 | 75 | 37 |
| Images | 2 | 3 | 3 |
| Links | 24 | 25 | 4 |
| Lists | 19 | 33 | 3 |
| Live regions | 2 | 48 | 47 |
| Main content | 5 | 5 | 2 |
| Navigation | 2 | 47 | 47 |
| Unassigned | 30 | 199 | 50 |

### Patterns by container

| Container | Rule | Engine | Occurrences | Pages | Pattern ID |
|---|---|---|---:|---:|---|
| Form controls (form-control) | missing-form-labels | Semantica11y | 48 | 48 | A11Y-PAT-ABC219B6C113 |
| Unassigned | landmarks/region | AccessLint | 47 | 47 | A11Y-PAT-05F164F921EC |
| Form controls (form-control) | missing-form-labels | Semantica11y | 47 | 47 | A11Y-PAT-0C03C500EA69 |
| Buttons (button) | native-label | Semantica11y | 47 | 47 | A11Y-PAT-1C42600B64E8 |
| Form controls (form-control) | missing-form-labels | Semantica11y | 47 | 47 | A11Y-PAT-511F0A4A2575 |
| Unassigned | landmarks/region | AccessLint | 47 | 47 | A11Y-PAT-66148FC0704B |
| Form controls (form-control) | missing-form-labels | Semantica11y | 47 | 47 | A11Y-PAT-786DF41FA838 |
| Buttons (button) | aria-expanded | Semantica11y | 47 | 47 | A11Y-PAT-7D3DAAAC7471 |
| Form controls (form-control) | missing-form-labels | Semantica11y | 47 | 47 | A11Y-PAT-8F4F5DFBC610 |
| Live regions (live-region) | missing-role-action | Semantica11y | 47 | 47 | A11Y-PAT-D91D35707747 |
| Form controls (form-control) | missing-form-labels | Semantica11y | 47 | 47 | A11Y-PAT-EEDDE80CE04E |
| Unassigned | aria-expanded | Semantica11y | 46 | 46 | A11Y-PAT-8F59A9BD561E |
| Navigation (navigation) | landmark-unique | axe-core | 46 | 46 | A11Y-PAT-F803FB73657F |
| Buttons (button) | aria-expanded | Semantica11y | 46 | 46 | A11Y-PAT-FAA07988A3F4 |
| Headings (heading) | heading-order | axe-core | 22 | 22 | A11Y-PAT-0B50F90AD8F7 |
| Unassigned | heading-hierarchy | Semantica11y | 22 | 22 | A11Y-PAT-2997EEDF9928 |
| Headings (heading) | navigable/heading-order | AccessLint | 22 | 22 | A11Y-PAT-400BE7EFF5F6 |
| Headings (heading) | navigable/heading-order | AccessLint | 11 | 11 | A11Y-PAT-136D0618D82F |
| Unassigned | heading-hierarchy | Semantica11y | 11 | 11 | A11Y-PAT-A7143EB7BF31 |
| Lists (list) | missing-role-action | Semantica11y | 9 | 1 | A11Y-PAT-7834E922E2FF |

_Showing the first 20 of 142 patterns; see `patterns.csv` for all rows._

## 📊 Detailed Results

Complete scan results for all tested pages:

| Submitted URL | Final URL | Status | HTTP | Redirected | Time (ms) | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Duplicates | Notes |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| https://www.toronto.ca/ | https://www.toronto.ca/ | OK | 200 | no | 16730 | 2 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: page-has-heading-one, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region, navigable/page-has-heading-one |
| https://www.toronto.ca/sitemap.html | https://www.toronto.ca/sitemap.html | OK | 200 | no | 16410 | 19 | 0 | 0 | 12 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: color-contrast, html-has-lang, landmark-one-main, region, target-size |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/landmark-main, landmarks/region, readable/html-has-lang |
| https://www.toronto.ca/home/jobs/ | https://jobs.toronto.ca/jobsatcity/ | OK | 200 | yes | 20417 | 5 | 0 | 0 | 9 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: color-contrast, region, tabindex |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, keyboard-accessible/tabindex, labels-and-names/duplicate-id-aria, labels-and-names/label-content-mismatch, landmarks/region |
| https://www.toronto.ca/home/privacy/ | https://www.toronto.ca/home/privacy/ | OK | 200 | no | 22836 | 1 | 0 | 0 | 2 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region |
| https://www.toronto.ca/home/contact-us/ | https://www.toronto.ca/home/contact-us/ | OK | 200 | no | 24540 | 2 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region, navigable/heading-order |
| https://www.toronto.ca/home/311-toronto-at-your-service/ | https://www.toronto.ca/home/311-toronto-at-your-service/ | OK | 200 | no | 28917 | 3 | 0 | 0 | 10 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: labels-and-names/duplicate-id-aria, labels-and-names/frame-title-unique, labels-and-names/label-content-mismatch, landmarks/landmark-main, landmarks/main-is-top-level, landmarks/no-duplicate-main, landmarks/region |
| https://www.toronto.ca/services-payments/ | https://www.toronto.ca/services-payments/ | OK | 200 | no | 26572 | 1 | 0 | 0 | 2 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region |
| https://www.toronto.ca/community-people/ | https://www.toronto.ca/community-people/ | OK | 200 | no | 27844 | 1 | 0 | 0 | 2 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region |
| https://www.toronto.ca/explore-enjoy/ | https://www.toronto.ca/explore-enjoy/ | OK | 200 | no | 28096 | 1 | 0 | 0 | 2 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region |
| https://www.toronto.ca/business-economy/ | https://www.toronto.ca/business-economy/ | OK | 200 | no | 29092 | 1 | 0 | 0 | 2 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region |
| https://www.toronto.ca/city-government/ | https://www.toronto.ca/city-government/ | OK | 200 | no | 29600 | 1 | 0 | 0 | 2 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region |
| https://www.toronto.ca/services-payments/building-construction/ | https://www.toronto.ca/services-payments/building-construction/ | OK | 200 | no | 30740 | 2 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region, navigable/heading-order |
| https://www.toronto.ca/services-payments/venues-facilities-bookings/ | https://www.toronto.ca/services-payments/venues-facilities-bookings/ | OK | 200 | no | 30806 | 2 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region, navigable/heading-order |
| https://www.toronto.ca/services-payments/grants-incentives-rebates/ | https://www.toronto.ca/services-payments/grants-incentives-rebates/ | OK | 200 | no | 32207 | 2 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region, navigable/heading-order |
| https://www.toronto.ca/services-payments/permits-licences-bylaws/ | https://www.toronto.ca/services-payments/permits-licences-bylaws/ | OK | 200 | no | 30827 | 1 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region, text-alternatives/image-alt-words |
| https://www.toronto.ca/services-payments/property-taxes-utilities/ | https://www.toronto.ca/services-payments/property-taxes-utilities/ | OK | 200 | no | 30647 | 2 | 0 | 0 | 4 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region, navigable/heading-order, text-alternatives/image-alt-words |
| https://www.toronto.ca/services-payments/recycling-organics-garbage/ | https://www.toronto.ca/services-payments/recycling-organics-garbage/ | OK | 200 | no | 30727 | 2 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region, navigable/heading-order |
| https://www.toronto.ca/services-payments/streets-parking-transportation/ | https://www.toronto.ca/services-payments/streets-parking-transportation/ | OK | 200 | no | 30782 | 2 | 0 | 0 | 4 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region, navigable/heading-order, text-alternatives/image-alt-words |
| https://www.toronto.ca/services-payments/tickets-fines-penalties/ | https://www.toronto.ca/services-payments/tickets-fines-penalties/ | OK | 200 | no | 30529 | 2 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region, navigable/heading-order |
| https://www.toronto.ca/services-payments/water-environment/ | https://www.toronto.ca/services-payments/water-environment/ | OK | 200 | no | 30543 | 2 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region, navigable/heading-order |
| https://www.toronto.ca/community-people/animals-pets/ | https://www.toronto.ca/community-people/animals-pets/ | OK | 200 | no | 30477 | 2 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region, navigable/heading-order |
| https://www.toronto.ca/community-people/children-parenting/ | https://www.toronto.ca/community-people/children-parenting/ | OK | 200 | no | 31052 | 2 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region, navigable/heading-order |
| https://www.toronto.ca/community-people/employment-social-support/ | https://www.toronto.ca/community-people/employment-social-support/ | OK | 200 | no | 30829 | 2 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region, navigable/heading-order |
| https://www.toronto.ca/community-people/get-involved/ | https://www.toronto.ca/community-people/get-involved/ | OK | 200 | no | 30545 | 2 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region, navigable/heading-order |
| https://www.toronto.ca/community-people/health-wellness-care/ | https://www.toronto.ca/community-people/health-wellness-care/ | OK | 200 | no | 31080 | 2 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region, navigable/heading-order |
| https://www.toronto.ca/community-people/housing-shelter/ | https://www.toronto.ca/community-people/housing-shelter/ | OK | 200 | no | 30544 | 1 | 0 | 0 | 2 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region |
| https://www.toronto.ca/community-people/public-safety-alerts/ | https://www.toronto.ca/community-people/public-safety-alerts/ | OK | 200 | no | 31416 | 2 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region, navigable/heading-order |
| https://www.toronto.ca/business-economy/small-businesses-startups/ | https://www.toronto.ca/business-economy/small-businesses-startups/ | OK | 200 | no | 33552 | 2 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region, navigable/heading-order |
| https://www.toronto.ca/business-economy/doing-business-with-the-city/ | https://www.toronto.ca/business-economy/doing-business-with-the-city/ | OK | 200 | no | 30595 | 2 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region, navigable/heading-order |
| https://www.toronto.ca/business-economy/industry-sector-support/ | https://www.toronto.ca/business-economy/industry-sector-support/ | OK | 200 | no | 30626 | 2 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region, navigable/heading-order |
| https://www.toronto.ca/business-economy/partnerships-sponsorships-donations/ | https://www.toronto.ca/business-economy/partnerships-sponsorships-donations/ | OK | 200 | no | 30420 | 2 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region, navigable/heading-order |
| https://www.toronto.ca/explore-enjoy/festivals-events/ | https://www.toronto.ca/explore-enjoy/festivals-events/ | OK | 200 | no | 30593 | 2 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region, navigable/heading-order |
| https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ | https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/ | OK | 200 | no | 30681 | 2 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region, navigable/heading-order |
| https://www.toronto.ca/explore-enjoy/history-art-culture/ | https://www.toronto.ca/explore-enjoy/history-art-culture/ | OK | 200 | no | 31265 | 2 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region, navigable/heading-order |
| https://www.toronto.ca/explore-enjoy/parks-recreation/ | https://www.toronto.ca/explore-enjoy/parks-recreation/ | OK | 200 | no | 30522 | 1 | 0 | 0 | 2 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region |
| https://www.toronto.ca/explore-enjoy/visitor-toronto/ | https://www.toronto.ca/explore-enjoy/visitor-toronto/ | OK | 200 | no | 30046 | 4 | 0 | 0 | 1 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, page-has-heading-one, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region |
| https://www.toronto.ca/city-government/accessibility-human-rights/ | https://www.toronto.ca/city-government/accessibility-human-rights/ | OK | 200 | no | 30730 | 2 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region, navigable/heading-order |
| https://www.toronto.ca/city-government/accountability-operations-customer-service/ | https://www.toronto.ca/city-government/accountability-operations-customer-service/ | OK | 200 | no | 31803 | 2 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region, navigable/heading-order |
| https://www.toronto.ca/city-government/awards-tributes/ | https://www.toronto.ca/city-government/awards-tributes/ | OK | 200 | no | 31132 | 2 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region, navigable/heading-order |
| https://www.toronto.ca/city-government/budget-finances/ | https://www.toronto.ca/city-government/budget-finances/ | OK | 200 | no | 30521 | 2 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region, navigable/heading-order |
| https://www.toronto.ca/city-government/council/ | https://www.toronto.ca/city-government/council/ | OK | 200 | no | 30437 | 2 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region, navigable/heading-order |
| https://www.toronto.ca/city-government/data-research-maps/ | https://www.toronto.ca/city-government/data-research-maps/ | OK | 200 | no | 30559 | 2 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region, navigable/heading-order |
| https://www.toronto.ca/city-government/elections/ | https://www.toronto.ca/city-government/elections/ | OK | 200 | no | 30741 | 3 | 0 | 0 | 4 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region, navigable/heading-order |
| https://www.toronto.ca/city-government/planning-development/ | https://www.toronto.ca/city-government/planning-development/ | OK | 200 | no | 31090 | 2 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region, navigable/heading-order |
| https://www.toronto.ca/home/translate/ | https://www.toronto.ca/home/translate/ | OK | 200 | no | 31239 | 3 | 0 | 0 | 4 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-unique, select-name |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: labels-and-names/form-label, landmarks/region, navigable/heading-order |
| https://www.toronto.ca/home/copyright-information/ | https://www.toronto.ca/home/copyright-information/ | OK | 200 | no | 30552 | 1 | 0 | 0 | 2 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region |
| https://www.toronto.ca/business-economy/grow-invest-trade/ | https://www.toronto.ca/business-economy/grow-invest-trade/ | OK | 200 | no | 30732 | 2 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region, navigable/heading-order |
| https://www.toronto.ca/business-economy/grow-invest-trade/business-expansion-and-location-assistance/ | https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ | OK | 200 | yes | 31304 | 2 | 0 | 0 | 4 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: adaptable/list-children, landmarks/region, navigable/heading-order |
| https://www.toronto.ca/business-economy/business-improvement-areas/ | https://www.toronto.ca/business-economy/business-improvement-areas/ | OK | 200 | no | 31505 | 2 | 0 | 0 | 13 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: keyboard-accessible/focus-order, landmarks/region, navigable/heading-order |
| https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ | https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ | OK | 200 | no | 31265 | 2 | 0 | 0 | 3 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region, navigable/heading-order |

## Detailed Failure Information (ALFA)

## Detailed Failure Information (axe)

### https://www.toronto.ca/

#### Rule: [page-has-heading-one](https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Page should contain a level-one heading
- HTML: `<html lang="en-CA" class="hydrated" style="height: 100%;">`
- XPath: `html`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: All page content should be contained by landmarks
- HTML: `<a id="skippy" class="sr-only sr-only-focusable" href="#main"><span>Skip to content</span></a>`
- XPath: `#skippy`

### https://www.toronto.ca/sitemap.html

#### Rule: [color-contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<p>`
- XPath: `#footer > p:nth-child(1)`

**Failure 2:**
- First identified: 2026-12-13
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<a rel="external nofollow" href="https://auctollo.com/products/google-xml-sitemap-generator/" title="XML Sitemap Generator for Google">XML Sitemap Generator for Google</a>`
- XPath: `#footer > p:nth-child(1) > a[rel="external nofollow"]:nth-child(1)`

**Failure 3:**
- First identified: 2026-12-13
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<a rel="external nofollow" href="https://auctollo.com/">Auctollo</a>`
- XPath: `p:nth-child(1) > a[href$="auctollo.com/"][rel="external nofollow"]`

**Failure 4:**
- First identified: 2026-12-13
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<p>`
- XPath: `#footer > p:nth-child(2)`

**Failure 5:**
- First identified: 2026-12-13
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<a rel="external nofollow" href="https://auctollo.com/products/google-xml-sitemap-generator/help/" title="Frequently Asked Questions">FAQ</a>`
- XPath: `a[title="Frequently Asked Questions"]`

*... and 1 more failures for this rule*

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: <html> element must have a lang attribute
- HTML: `<html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Document should have one main landmark
- HTML: `<html>`
- XPath: `html`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: All page content should be contained by landmarks
- HTML: `<h1>XML Sitemap Index</h1>`
- XPath: `h1`

**Failure 2:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: All page content should be contained by landmarks
- HTML: `<div id="intro">`
- XPath: `#intro`

**Failure 3:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: All page content should be contained by landmarks
- HTML: `<div id="content">`
- XPath: `#content`

**Failure 4:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: All page content should be contained by landmarks
- HTML: `<div id="footer">`
- XPath: `#footer`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-13
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="https://www.toronto.ca/sitemap-misc.html">https://www.toronto.ca/sitemap-misc.html</a>`
- XPath: `tr:nth-child(2) > td:nth-child(1) > a`

**Failure 2:**
- First identified: 2026-12-13
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="https://www.toronto.ca/page-sitemap.html">https://www.toronto.ca/page-sitemap.html</a>`
- XPath: `.high:nth-child(3) > td:nth-child(1) > a`

**Failure 3:**
- First identified: 2026-12-13
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="https://www.toronto.ca/page-sitemap2.html">https://www.toronto.ca/page-sitemap2.html</a>`
- XPath: `tr:nth-child(4) > td:nth-child(1) > a`

**Failure 4:**
- First identified: 2026-12-13
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="https://www.toronto.ca/page-sitemap3.html">https://www.toronto.ca/page-sitemap3.html</a>`
- XPath: `.high:nth-child(5) > td:nth-child(1) > a`

**Failure 5:**
- First identified: 2026-12-13
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="https://www.toronto.ca/page-sitemap4.html">https://www.toronto.ca/page-sitemap4.html</a>`
- XPath: `tr:nth-child(6) > td:nth-child(1) > a`

*... and 2 more failures for this rule*

### https://www.toronto.ca/home/jobs/

#### Rule: [color-contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<a href="/talentcommunity/subscribe/?locale=en_US" title="create a candidate profile">create a candidate profile</a>`
- XPath: `a[title="create a candidate profile"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<a href="/jobsatcity/content/Internal-Jobs/?locale=en_US" title="Internal Jobs page">Internal Jobs page</a>`
- XPath: `a[title="Internal Jobs page"]`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: All page content should be contained by landmarks
- HTML: `<div class="ukCookiePolicy" style="">`
- XPath: `.ukCookiePolicy`

#### Rule: [tabindex](https://dequeuniversity.com/rules/axe/4.14/tabindex?application=playwright)
**Impact**: serious

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Elements should not have tabindex greater than zero
- HTML: `<button id="cookie-acknowledge" tabindex="1" title="Accept" class="btn bannerButton" aria-label="Accept Use Of Cookies" value="">                 Accept</button>`
- XPath: `#cookie-acknowledge`

**Failure 2:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Elements should not have tabindex greater than zero
- HTML: `<button id="cookie-close" tabindex="1" title="Close" class="btn bannerButton" aria-label="Close Cookies Notice" value="">                 Close</button>`
- XPath: `#cookie-close`

### https://www.toronto.ca/home/privacy/

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/home/contact-us/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Heading levels should only increase by one
- HTML: `<h4 class="list-group-item">Contact Information</h4>`
- XPath: `#sidebarContact > h4`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/home/311-toronto-at-your-service/

#### Rule: [label-content-name-mismatch](https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<button id="open-chat" onclick="showChat()" aria-label="Open Chat Assistant" aria-describedby="chat-tooltip" class="">`
- XPath: `#open-chat`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: All page content should be contained by landmarks
- HTML: `<a id="skippy" class="sr-only sr-only-focusable" href="#main"><span>Skip to content</span></a>`
- XPath: `#skippy`

**Failure 2:**
- First identified: 2026-12-13
- Message: All page content should be contained by landmarks
- HTML: `<a id="skippychat" class="sr-only sr-only-focusable" href="#open-chat"><span>Skip to AI chat</span></a>`
- XPath: `#skippychat`

### https://www.toronto.ca/services-payments/

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/community-people/

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/explore-enjoy/

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/business-economy/

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/city-government/

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/services-payments/building-construction/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Heading levels should only increase by one
- HTML: `<h4 id="related-info-heading" class="list-group-item">Related Information</h4>`
- XPath: `#related-info-heading`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/services-payments/venues-facilities-bookings/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Heading levels should only increase by one
- HTML: `<h4 id="related-info-heading" class="list-group-item">Related Information</h4>`
- XPath: `#related-info-heading`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/services-payments/grants-incentives-rebates/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Heading levels should only increase by one
- HTML: `<h4 id="related-info-heading" class="list-group-item">Related Information</h4>`
- XPath: `#related-info-heading`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/services-payments/permits-licences-bylaws/

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/services-payments/property-taxes-utilities/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-25
- Message: Heading levels should only increase by one
- HTML: `<h4 class="list-group-item">Contact Information</h4>`
- XPath: `h4`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/services-payments/recycling-organics-garbage/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Heading levels should only increase by one
- HTML: `<h4 class="list-group-item">Contact Information</h4>`
- XPath: `#sidebarContact > h4`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/services-payments/streets-parking-transportation/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Heading levels should only increase by one
- HTML: `<h4 id="related-info-heading" class="list-group-item">Related Information</h4>`
- XPath: `#related-info-heading`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/services-payments/tickets-fines-penalties/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Heading levels should only increase by one
- HTML: `<h4 id="related-info-heading" class="list-group-item">Related Information</h4>`
- XPath: `#related-info-heading`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/services-payments/water-environment/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Heading levels should only increase by one
- HTML: `<h4 id="related-info-heading" class="list-group-item">Related Information</h4>`
- XPath: `#related-info-heading`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/community-people/animals-pets/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Heading levels should only increase by one
- HTML: `<h4 id="related-info-heading" class="list-group-item">Related Information</h4>`
- XPath: `#related-info-heading`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/community-people/children-parenting/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Heading levels should only increase by one
- HTML: `<h4 id="related-info-heading" class="list-group-item">Related Information</h4>`
- XPath: `#related-info-heading`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/community-people/employment-social-support/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Heading levels should only increase by one
- HTML: `<h4 id="related-info-heading" class="list-group-item">Related Information</h4>`
- XPath: `#related-info-heading`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/community-people/get-involved/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Heading levels should only increase by one
- HTML: `<h4 class="list-group-item">Contact Information</h4>`
- XPath: `#sidebarContact > h4`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/community-people/health-wellness-care/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Heading levels should only increase by one
- HTML: `<h4 class="list-group-item">Contact Information</h4>`
- XPath: `#sidebarContact > h4`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/community-people/housing-shelter/

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/community-people/public-safety-alerts/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Heading levels should only increase by one
- HTML: `<h4 id="related-info-heading" class="list-group-item">Related Information</h4>`
- XPath: `#related-info-heading`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/business-economy/small-businesses-startups/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Heading levels should only increase by one
- HTML: `<h4 class="list-group-item">Contact Information</h4>`
- XPath: `#sidebarContact > h4`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/business-economy/doing-business-with-the-city/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Heading levels should only increase by one
- HTML: `<h4 id="related-info-heading" class="list-group-item">Related Information</h4>`
- XPath: `#related-info-heading`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/business-economy/industry-sector-support/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Heading levels should only increase by one
- HTML: `<h4 id="related-info-heading" class="list-group-item">Related Information</h4>`
- XPath: `#related-info-heading`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/business-economy/partnerships-sponsorships-donations/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Heading levels should only increase by one
- HTML: `<h4 class="list-group-item">Contact Information</h4>`
- XPath: `#sidebarContact > h4`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/explore-enjoy/festivals-events/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Heading levels should only increase by one
- HTML: `<h4 id="related-info-heading" class="list-group-item">Related Information</h4>`
- XPath: `#related-info-heading`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Heading levels should only increase by one
- HTML: `<h4 id="related-info-heading" class="list-group-item">Related Information</h4>`
- XPath: `#related-info-heading`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/explore-enjoy/history-art-culture/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Heading levels should only increase by one
- HTML: `<h4 id="related-info-heading" class="list-group-item">Related Information</h4>`
- XPath: `#related-info-heading`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/explore-enjoy/parks-recreation/

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/explore-enjoy/visitor-toronto/

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

#### Rule: [page-has-heading-one](https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Page should contain a level-one heading
- HTML: `<html lang="en-CA" class="no-margin hydrated">`
- XPath: `html`

**Failure 2:**
- First identified: 2026-12-13
- Message: Page should contain a level-one heading
- HTML: `<html dir="ltr" lang="en">`
- XPath: `iframe[title="reCAPTCHA"]`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: All page content should be contained by landmarks
- HTML: `<div class="rc-anchor-invisible-text"><span>protected by <strong>reCAPTCHA</strong></span><div class="rc-anchor-pt"></div></div>`
- XPath: `iframe[title="reCAPTCHA"]`

### https://www.toronto.ca/city-government/accessibility-human-rights/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Heading levels should only increase by one
- HTML: `<h4 class="list-group-item">Contact Information</h4>`
- XPath: `h4`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/city-government/accountability-operations-customer-service/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Heading levels should only increase by one
- HTML: `<h4 id="related-info-heading" class="list-group-item">Related Information</h4>`
- XPath: `#related-info-heading`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/city-government/awards-tributes/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Heading levels should only increase by one
- HTML: `<h4 id="related-info-heading" class="list-group-item">Related Information</h4>`
- XPath: `#related-info-heading`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/city-government/budget-finances/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Heading levels should only increase by one
- HTML: `<h4 id="related-info-heading" class="list-group-item">Related Information</h4>`
- XPath: `#related-info-heading`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/city-government/council/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Heading levels should only increase by one
- HTML: `<h4 id="related-info-heading" class="list-group-item">Related Information</h4>`
- XPath: `#related-info-heading`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/city-government/data-research-maps/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Heading levels should only increase by one
- HTML: `<h4 id="related-info-heading" class="list-group-item">Related Information</h4>`
- XPath: `#related-info-heading`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/city-government/elections/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-25
- Message: Heading levels should only increase by one
- HTML: `<h4>2026 Municipal Election Results</h4>`
- XPath: `.pagecontent > h4`

**Failure 2:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Heading levels should only increase by one
- HTML: `<h4 class="list-group-item">Contact Information</h4>`
- XPath: `#sidebarContact > h4`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/city-government/planning-development/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Heading levels should only increase by one
- HTML: `<h4 id="related-info-heading" class="list-group-item">Related Information</h4>`
- XPath: `#related-info-heading`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/home/translate/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Heading levels should only increase by one
- HTML: `<h4 class="list-group-item">Contact Information</h4>`
- XPath: `h4`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

#### Rule: [select-name](https://dequeuniversity.com/rules/axe/4.14/select-name?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Select element must have an accessible name
- HTML: `<select id="tl" class="form-control" name="tl">`
- XPath: `#tl`

### https://www.toronto.ca/home/copyright-information/

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/business-economy/grow-invest-trade/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Heading levels should only increase by one
- HTML: `<h4 id="related-info-heading" class="list-group-item">Related Information</h4>`
- XPath: `#related-info-heading`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/business-economy/grow-invest-trade/business-expansion-and-location-assistance/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Heading levels should only increase by one
- HTML: `<h4 class="panel-title">In This Section</h4>`
- XPath: `.panel-heading > .panel-title`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/business-economy/business-improvement-areas/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Heading levels should only increase by one
- HTML: `<h4 class="list-group-item">Contact Information</h4>`
- XPath: `#sidebarContact > h4`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`

### https://www.toronto.ca/business-economy/business-grants-incentives-rebates/

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Heading levels should only increase by one
- HTML: `<h4 class="panel-title">In This Section</h4>`
- XPath: `.panel-heading > .panel-title`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="breadcrumbs" aria-label="breadcrumb">`
- XPath: `#breadcrumbs`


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

- AccessLint records rule identifiers only for failures, so a rule's execution is unknown unless it failed.
- Frame and shadow-root coverage is bounded by each engine's own traversal. Findings inside frames may be attributed to the frame element in the top document.
- Every accepted page was scanned.

See the HTML report for the per-criterion coverage table and the manual assessment workspace.

## 🔗 Multi-engine evidence

Raw observations are never merged by this section. A correlated issue needs the same resolved target and a compatible failure mechanism.

- Raw engine observations: 291
- Correlated issues (2+ engines, same resolved target): 2
- Verified cross-engine equivalents: 0
- Equivalent but version-mismatched mappings: 2
- Inferred equivalents (no ACT mapping): 0
- Single-engine findings: 3
- Related but distinct findings: 0
- Target disagreements: 1
- Not comparable (different test conditions): 0
- Insufficient evidence (unresolved target or unmapped rule): 284

### Observations per page and engine

| Page | accesslint | axe |
|:---|---:---:|---:|
| https://www.toronto.ca/sitemap.html | 12 | 19 |
| https://www.toronto.ca/business-economy/business-improvement-areas/ | 13 | 2 |
| https://jobs.toronto.ca/jobsatcity/ | 9 | 5 |
| https://www.toronto.ca/home/311-toronto-at-your-service/ | 10 | 3 |
| https://www.toronto.ca/city-government/elections/ | 4 | 3 |
| https://www.toronto.ca/home/translate/ | 4 | 3 |
| https://www.toronto.ca/business-economy/grow-invest-trade/consultations-engagement/ | 4 | 2 |
| https://www.toronto.ca/services-payments/property-taxes-utilities/ | 4 | 2 |
| https://www.toronto.ca/services-payments/streets-parking-transportation/ | 4 | 2 |
| https://www.toronto.ca/ | 3 | 2 |
| https://www.toronto.ca/business-economy/business-grants-incentives-rebates/ | 3 | 2 |
| https://www.toronto.ca/business-economy/doing-business-with-the-city/ | 3 | 2 |
| https://www.toronto.ca/business-economy/grow-invest-trade/ | 3 | 2 |
| https://www.toronto.ca/business-economy/industry-sector-support/ | 3 | 2 |
| https://www.toronto.ca/business-economy/partnerships-sponsorships-donations/ | 3 | 2 |
| https://www.toronto.ca/business-economy/small-businesses-startups/ | 3 | 2 |
| https://www.toronto.ca/city-government/accessibility-human-rights/ | 3 | 2 |
| https://www.toronto.ca/city-government/accountability-operations-customer-service/ | 3 | 2 |
| https://www.toronto.ca/city-government/awards-tributes/ | 3 | 2 |
| https://www.toronto.ca/city-government/budget-finances/ | 3 | 2 |
| https://www.toronto.ca/city-government/council/ | 3 | 2 |
| https://www.toronto.ca/city-government/data-research-maps/ | 3 | 2 |
| https://www.toronto.ca/city-government/planning-development/ | 3 | 2 |
| https://www.toronto.ca/community-people/animals-pets/ | 3 | 2 |
| https://www.toronto.ca/community-people/children-parenting/ | 3 | 2 |

### Correlated findings

#### ACT e086e5 — https://www.toronto.ca/home/translate/

- Target: `dom:v1:57612bd29ee66101e53ea69ee02a20b2c56831d44898d38b5f30d790a8f61845:/html[1]/body[1]/section[1]/div[1]/div[4]/div[1]/div[1]/select[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `select-name` | `#tl` | css | `report.json#/results/44/axe/failures/2` |
| AccessLint | `labels-and-names/form-label` | `#tl` | css | `report.json#/results/44/accesslint/failures/3` |

#### ACT b5c3f8 — https://www.toronto.ca/sitemap.html

- Target: `dom:v1:a9d9e6fe5a5dc19ed11f89fbd232fe6154974756d4e670ebc6e61b5cc8a156ad:/html[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `readable/html-has-lang` | `html` | css | `report.json#/results/1/accesslint/failures/11` |
| axe | `html-has-lang` | `html` | css | `report.json#/results/1/axe/failures/6` |

### Single-engine findings

One engine reported each of these on a target no other engine reported at the same time. Silence is not a pass; these are review candidates, not confirmed misses.

- ACT 2ee8b8 — https://www.toronto.ca/home/311-toronto-at-your-service/
  - Target: `dom:v1:cd1f8860ff2f8c1165cd7f8e2729b00f46bd6d4ef1aa30c66ad0e799dc819140:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[4]/button[1]`
  - Only engine: axe (label-content-name-mismatch)
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://jobs.toronto.ca/jobsatcity/
  - Target: `dom:v1:c656284f56ebfec612a38fba6b309d53e53ec8ecb4505fabe37444abe7235bdc:/html[1]/body[1]/div[2]/div[2]/div[1]/div[1]/div[7]/div[1]/span[1]/p[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT afw4f7 — https://jobs.toronto.ca/jobsatcity/
  - Target: `dom:v1:c656284f56ebfec612a38fba6b309d53e53ec8ecb4505fabe37444abe7235bdc:/html[1]/body[1]/div[2]/div[2]/div[1]/div[1]/div[7]/div[1]/span[1]/p[1]/a[2]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.

### Native rules without an ACT mapping

These rules cannot be compared across engines yet. An engine that stays silent on an unmapped rule is not evidence that it passed.

| Engine | Native rule | Observations |
|---|---|---:|
| AccessLint | `landmarks/region` | 101 |
| axe | `landmark-unique` | 46 |
| AccessLint | `navigable/heading-order` | 36 |
| axe | `heading-order` | 36 |
| AccessLint | `keyboard-accessible/focus-order` | 10 |
| axe | `region` | 9 |
| axe | `target-size` | 7 |
| AccessLint | `labels-and-names/label-content-mismatch` | 4 |
| AccessLint | `labels-and-names/duplicate-id-aria` | 3 |
| AccessLint | `text-alternatives/image-alt-words` | 3 |
| axe | `page-has-heading-one` | 3 |
| AccessLint | `keyboard-accessible/tabindex` | 2 |
| AccessLint | `landmarks/landmark-main` | 2 |
| axe | `tabindex` | 2 |
| AccessLint | `adaptable/list-children` | 1 |
| … | 5 more engine/rule pairs | |

### Target disagreements

- act:afw4f7 on https://jobs.toronto.ca/jobsatcity/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.

### Related but distinct

No target had two different failure mechanisms reported.

## 🧪 ACT rule coverage

Grouped by W3C ACT rule, so engines can be compared on the same test. An engine that reports nothing is silent, not passing; single-engine findings are candidates for either a false positive or a missed detection and need review. Findings include observations whose target could not be resolved; the target count includes only resolved targets.

### [afw4f7 — Text has minimum contrast](https://www.w3.org/WAI/standards-guidelines/act/rules/afw4f7/)

- W3C ACT rule: [afw4f7](https://www.w3.org/WAI/standards-guidelines/act/rules/afw4f7/) (proposed)
- WCAG: 1.4.3
- Engines mapped: axe, equalAccess, accesslint
- Engines reporting: axe, accesslint
- Findings: 16 across 2 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `color-contrast` (verified) | 8 |
| equalAccess | `text_contrast_sufficient` (verified) | 0 |
| accesslint | `distinguishable/color-contrast` (verified) | 8 |

### [09o5cg — Text has enhanced contrast](https://www.w3.org/WAI/standards-guidelines/act/rules/09o5cg/)

- W3C ACT rule: [09o5cg](https://www.w3.org/WAI/standards-guidelines/act/rules/09o5cg/) (proposed)
- WCAG: 1.4.6
- Engines mapped: axe, accesslint
- Engines reporting: axe
- Silent but executed: accesslint (not a pass)
- Findings: 8 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `color-contrast` (verified), `color-contrast-enhanced` (verified) | 8 |
| accesslint | `distinguishable/color-contrast-enhanced` (verified) | 0 |

### [b5c3f8](https://www.w3.org/WAI/standards-guidelines/act/rules/b5c3f8/)

- W3C ACT rule: [b5c3f8](https://www.w3.org/WAI/standards-guidelines/act/rules/b5c3f8/)
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, accesslint
- Findings: 2 across 1 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `html-has-lang` (verified) | 1 |
| alfa | `sia-r4` (verified) | 0 |
| equalAccess | `html_lang_exists` (verified) | 0 |
| accesslint | `readable/html-has-lang` (verified) | 1 |
| sa11y | `META_LANG` (verified) | 0 |

### [e086e5 — Form field has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/e086e5/)

- W3C ACT rule: [e086e5](https://www.w3.org/WAI/standards-guidelines/act/rules/e086e5/)
- WCAG: 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: axe, accesslint
- Findings: 2 across 1 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-input-field-name` (verified), `label` (verified), `select-name` (verified) | 1 |
| alfa | `sia-r8` (verified) | 0 |
| equalAccess | `input_label_exists` (verified) | 0 |
| accesslint | `labels-and-names/form-label` (verified) | 1 |

### [2ee8b8](https://www.w3.org/WAI/standards-guidelines/act/rules/2ee8b8/)

- W3C ACT rule: [2ee8b8](https://www.w3.org/WAI/standards-guidelines/act/rules/2ee8b8/)
- Engines mapped: axe, alfa, equalAccess
- Engines reporting: axe
- Findings: 1 across 1 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `label-content-name-mismatch` (verified) | 1 |
| alfa | `sia-r14` (verified) | 0 |
| equalAccess | `label_name_visible` (verified) | 0 |

## 🕓 Changes since the previous comparable run

- Comparability: comparable-with-unknown-conditions
- Condition uncertainty: one execution has no recorded scan context
- Condition uncertainty: engine versions are not recorded in both executions

- Previous correlated issues: 3
- Current correlated issues: 2
- Persisting: 0
- Changed evidence (same page element, document changed): 2
- Newly observed: 0
- Not observed in this run: 1 (this is not the same as fixed)

### Not observed in this run

These findings were correlated previously and are absent now. Absence can come from a page change, an engine change, a mapping change or an execution-condition change; it does not by itself mean the problem was fixed.

- act:2ee8b8 — https://www.toronto.ca/home/311-toronto-at-your-service/ (`dom:v1:6285d08cf15be86a43b492c576a8e3ec0b828ca36258a36d5d33ecfb717eb30e:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[4]/button[1]`)

### Same element, changed evidence

- act:e086e5 — https://www.toronto.ca/home/translate/: source-page-change
- act:b5c3f8 — https://www.toronto.ca/sitemap.html: source-page-change

Assisted inventory: 50 of 50 pages captured; see assessment-collectors.json.
