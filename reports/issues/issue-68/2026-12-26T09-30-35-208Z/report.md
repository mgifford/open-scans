# Scan Report: London DARKMODE

- Issue: https://github.com/mgifford/open-scans/issues/68
- Submitted by: scheduled-scan
- Scanned at: 2026-12-26T09:30:06.648Z
- Engines requested: axe, AccessLint
- Engines executed: axe, AccessLint
- ⚠️ axe failed on 2 page(s): Skipped (non-HTML content type: application/pdf)
- ⚠️ AccessLint failed on 31 page(s): page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src *.facebook.com *.fbcdn.net *.facebook.net 127.0.0.1:* 'nonce-DvDtVQO9' blob: 'self' connect.facebook.net 'wasm-unsafe-eval' https://accounts.google.com https://*.google-analytics.com *.goo
- Observed engine versions: axe 4.14.1, AccessLint 0.21.0
## What these findings are

Automated findings are potential accessibility issues, not a complete assessment of WCAG conformance.
More reported findings do not necessarily indicate better testing. Some findings require human review,
and some may be advisories or incorrect results.

- Engine observations: 686
- Unique reported occurrences: 685
- Unique remediation opportunities: 29
- Reported potential failures: 686
- Advisories: 0
- Findings needing review: 0
- Unresolved observations: 353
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

- Scan duration: 22.3 minutes
- Total URLs submitted: 100
- Accepted public URLs: 100
- Rejected URLs: 0
- 🎨 **Accessibility personalization (CSS media queries):**
  - 🌙 **Dark mode:** 27 of 100 URLs (27%) support `prefers-color-scheme: dark`
  - ⚡ **Reduced motion:** 93 of 100 URLs (93%) support `prefers-reduced-motion: reduce`
  - 🔍 **High contrast:** 1 of 100 URLs (1%) support `prefers-contrast: more`
  - 🖥️ **Forced colors:** 2 of 100 URLs (2%) support `forced-colors: active`
  - 🪟 **Reduced transparency:** 1 of 100 URLs (1%) support `prefers-reduced-transparency: reduce`
- ALFA outcomes: 0 passed, 0 failed, 0 cantTell, 0 inapplicable
- axe outcomes: 80892 passed, 176 failed, 164 cantTell, 6148 inapplicable
- Equal Access outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- AccessLint outcomes: 5976 passed, 510 failed (510 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- Sa11y outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 warnings, 0 cantTell, 0 inapplicable
- Reflow risk outcomes (WCAG 1.4.10, indicator only — not a conformance verdict): 15 failed, 0 potential, 83 passed, 0 cantTell, 2 not executed
- Semantica11y outcomes (semantic HTML/ARIA suggestions, kept separate from WCAG violation counts): 180 errors, 632 warnings, 30 suggestions, 2 not executed
- Repeated observations within one engine: 1 (never merged across engines)
- Raw engine observations retained: 686
- Observations with unresolved or ambiguous targets: 9
- Correlated issues (2+ engines, same resolved target): 67 (0 ACT-verified, 0 inferred)
- Single-engine findings: 197; target disagreements: 69
- Related but distinct: 0; not comparable: 0

## 🔄 Changes Since Last Scan

- 🆕 **219 new unique issue(s)** detected for the first time in this scan
- ✅ **46 previously-tracked issue(s)** not detected in this scan (not necessarily resolved — see below)

### 🆕 New Issues

- **A11Y-f42099fa** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/
- **A11Y-394dbb52** `rule:page-has-heading-one|light` (axe) — https://www.facebook.com/login/?next=https%3A%2F%2Fwww.facebook.com%2FOldOakParkRoyal%2F
- **A11Y-f721c693** `rule:aria-landmarks|light` (semantica11y) — https://www.facebook.com/login/?next=https%3A%2F%2Fwww.facebook.com%2FOldOakParkRoyal%2F
- **A11Y-9d0a9d63** `rule:aria-landmarks|light` (semantica11y) — https://www.facebook.com/login/?next=https%3A%2F%2Fwww.facebook.com%2FOldOakParkRoyal%2F
- **A11Y-95a8dfe4** `rule:aria-landmarks|light` (semantica11y) — https://www.facebook.com/login/?next=https%3A%2F%2Fwww.facebook.com%2FOldOakParkRoyal%2F
- **A11Y-8af08019** `rule:missing-form-labels|light` (semantica11y) — https://www.facebook.com/login/?next=https%3A%2F%2Fwww.facebook.com%2FOldOakParkRoyal%2F
- **A11Y-8e6e35bc** `rule:heading-hierarchy|light` (semantica11y) — https://www.facebook.com/login/?next=https%3A%2F%2Fwww.facebook.com%2FOldOakParkRoyal%2F
- **A11Y-285c3363** `rule:aria-actions|light` (semantica11y) — https://www.facebook.com/login/?next=https%3A%2F%2Fwww.facebook.com%2FOldOakParkRoyal%2F
- **A11Y-889a1e83** `rule:aria-structure|light` (semantica11y) — https://www.facebook.com/login/?next=https%3A%2F%2Fwww.facebook.com%2FOldOakParkRoyal%2F
- **A11Y-6e7380d4** `rule:aria-structure|light` (semantica11y) — https://www.facebook.com/login/?next=https%3A%2F%2Fwww.facebook.com%2FOldOakParkRoyal%2F
- **A11Y-79dc1b28** `rule:native-label|light` (semantica11y) — https://www.facebook.com/login/?next=https%3A%2F%2Fwww.facebook.com%2FOldOakParkRoyal%2F
- **A11Y-42200aa2** `rule:reflow-risk|light` (reflowRisk) — https://www.facebook.com/login/?next=https%3A%2F%2Fwww.facebook.com%2FOldOakParkRoyal%2F
- **A11Y-457611fc** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services
- **A11Y-368af552** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant
- **A11Y-ff88b425** `rule:aria-landmarks|light` (semantica11y) — https://london.gov.uk/programmes-strategies/accessibility
- **A11Y-44e58ed2** `rule:aria-landmarks|light` (semantica11y) — https://london.gov.uk/programmes-strategies/accessibility-statement-talk-london
- **A11Y-c7018fdb** `rule:aria-landmarks|light` (semantica11y) — https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/finding-building-or-land
- **A11Y-3f8a29a2** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/jobs-and-skills/find-adult-learning-providers-near-me
- **A11Y-bd5aef04** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/education-and-youth/schools-success/schools-success-mapped
- **A11Y-ee6d33bd** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/volunteering/search/
- **A11Y-d927da8e** `rule:aria-landmarks|light` (semantica11y) — https://london.gov.uk/programmes-strategies/accessibility/accessible-comms-policy
- **A11Y-149ddba5** `rule:aria-landmarks|light` (semantica11y) — https://london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services
- **A11Y-e009ab28** `rule:aria-landmarks|light` (semantica11y) — https://london.gov.uk/programmes-strategies/communities-and-social-justice/help-cost-living/income-and-budgeting/debt-help/where-find-debt-advice
- **A11Y-28ff1d3f** `rule:aria-landmarks|light` (semantica11y) — https://london.gov.uk/programmes-strategies/education-and-youth/young-londoners/new-deal-young-people/find-resources-mentoring-programmes/mentoring-and-mental-health-support-programme-funding-2026-27
- **A11Y-4b5cbcfd** `rule:aria-landmarks|light` (semantica11y) — https://london.gov.uk/programmes-strategies/mayors-office-policing-and-crime/services-we-fund/supporting-victims-and-witnesses
- **A11Y-bf737b99** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/housing-and-land
- **A11Y-3255c1e2** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-b4538165** `rule:aria-landmarks|light` (semantica11y) — https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/space-register
- **A11Y-dfa31240** `rule:aria-landmarks|light` (semantica11y) — https://london.gov.uk/programmes-strategies/education-and-youth/healthy-early-years-london-and-healthy-schools-london/accessibility-statement-healthy-early-years-london-and-healthy-schools-london
- **A11Y-37c59c2b** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant
- **A11Y-159b6546** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time
- **A11Y-dfac8e81** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/volunteering/resources-organisations-social-enterprises-and-charities/changes-team-london-volunteering-website-faqs
- **A11Y-da28215b** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students
- **A11Y-cc2e1587** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/coronavirus-updates-and-guidance
- **A11Y-235031f7** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery
- **A11Y-9a82a724** `rule:aria-landmarks|light` (semantica11y) — https://london.gov.uk/programmes-strategies/arts-and-culture/find-out-whats-useful-culture-websites
- **A11Y-2e115080** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-businesses
- **A11Y-e415333b** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards
- **A11Y-a0ea2f7c** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/jobs-and-skills/mayors-construction-academy/register-interest
- **A11Y-de7c3689** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards
- **A11Y-c7fbce42** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-schools
- **A11Y-a3eb1f76** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/mayors-office-policing-and-crime-mopac/mopac-guidance-and-resources/reporting-hate-crime
- **A11Y-1a0135ac** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams
- **A11Y-72cad6de** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale
- **A11Y-12f85106** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0
- **A11Y-90996194** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction
- **A11Y-ead7c2bf** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion
- **A11Y-1d007e86** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/events/77-memorial-service-2023
- **A11Y-6ea7a2aa** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/events/remembrance-day-service-2023
- **A11Y-0281eff0** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/events/remembrance-day-service-2024
- **A11Y-abc9d1a3** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/events/remembrance-service-2025
- **A11Y-dd766db5** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/heidi-alexander/register-of-interests
- **A11Y-cb6b5040** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/heidi-alexander/register-of-interests
- **A11Y-de19354b** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/heidi-alexander/register-of-interests
- **A11Y-254aa28b** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/heidi-alexander/register-of-interests
- **A11Y-4cc6b273** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/heidi-alexander/register-of-interests
- **A11Y-d78885c5** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/heidi-alexander/register-of-interests
- **A11Y-96cbb722** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/heidi-alexander/register-of-interests
- **A11Y-8a52926d** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/heidi-alexander/register-of-interests
- **A11Y-cadced20** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/heidi-alexander/register-of-interests
- **A11Y-909a6b1f** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/heidi-alexander/register-of-interests
- **A11Y-b70bf981** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/heidi-alexander/register-of-interests
- **A11Y-894dde3d** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/heidi-alexander/register-of-interests
- **A11Y-5d0d8769** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/heidi-alexander/register-of-interests
- **A11Y-82ab55ba** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/heidi-alexander/register-of-interests
- **A11Y-f2e41506** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/heidi-alexander/register-of-interests
- **A11Y-771f1d0a** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/heidi-alexander/register-of-interests
- **A11Y-511b3fa2** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/julia-slay/register-of-interests
- **A11Y-b5f1a007** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/julia-slay/register-of-interests
- **A11Y-30006e4d** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/julia-slay/register-of-interests
- **A11Y-89516797** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/julia-slay/register-of-interests
- **A11Y-bb56277b** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/julia-slay/register-of-interests
- **A11Y-4336618f** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/julia-slay/register-of-interests
- **A11Y-338db119** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/julia-slay/register-of-interests
- **A11Y-fe08a492** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/julia-slay/register-of-interests
- **A11Y-a9fd47ba** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/julia-slay/register-of-interests
- **A11Y-2e7464c0** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/julia-slay/register-of-interests
- **A11Y-57348f33** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/julia-slay/register-of-interests
- **A11Y-751d9974** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/julia-slay/register-of-interests
- **A11Y-42bb5aa3** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/julia-slay/register-of-interests
- **A11Y-1540aa27** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/julia-slay/register-of-interests
- **A11Y-099a790e** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/julia-slay/register-of-interests
- **A11Y-05687dc8** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/julia-slay/register-of-interests
- **A11Y-3c5e54da** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-1bec9038** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-f4b1eedb** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-b3b1c251** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-c153a473** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-b3a39ab5** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-88f7cec0** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-c5171b0a** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-8b8ddf32** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-47a51a08** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-1dd68e98** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-2eb4708e** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-d550d5a6** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-7441dfc5** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-14fda581** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-08fc8cef** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-f98f3033** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-af3b90e8** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/motions/70th-anniversary-national-health-service
- **A11Y-b2a84dbf** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/motions/70th-anniversary-national-health-service
- **A11Y-8728d43a** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/motions/70th-anniversary-national-health-service
- **A11Y-8a307500** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/motions/70th-anniversary-national-health-service
- **A11Y-ee3dd645** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/motions/70th-anniversary-national-health-service
- **A11Y-6fe38719** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/motions/70th-anniversary-national-health-service
- **A11Y-2fd342ed** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/motions/70th-anniversary-national-health-service
- **A11Y-b99397f6** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/motions/70th-anniversary-national-health-service
- **A11Y-fb260fd7** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/motions/70th-anniversary-national-health-service
- **A11Y-7af3319a** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/motions/70th-anniversary-national-health-service
- **A11Y-04cfae42** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/motions/70th-anniversary-national-health-service
- **A11Y-68393eb5** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/motions/70th-anniversary-national-health-service
- **A11Y-2b981fb1** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/motions/70th-anniversary-national-health-service
- **A11Y-82483ee3** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/motions/70th-anniversary-national-health-service
- **A11Y-fea7aedd** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/motions/70th-anniversary-national-health-service
- **A11Y-ab5ca2be** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/motions/70th-anniversary-national-health-service
- **A11Y-dd677a77** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/motions/70th-anniversary-national-health-service
- **A11Y-23859b27** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment
- **A11Y-2120132b** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment
- **A11Y-2e6bbdd7** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment
- **A11Y-6388fac7** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment
- **A11Y-bd7a568d** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment
- **A11Y-9d421c86** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment
- **A11Y-7091c84a** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment
- **A11Y-3704adb4** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment
- **A11Y-f894b203** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment
- **A11Y-99c415d3** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment
- **A11Y-9e9d1fd7** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment
- **A11Y-e74e18f0** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment
- **A11Y-57cdf84b** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment
- **A11Y-7b212201** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment
- **A11Y-4b035cfa** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment
- **A11Y-94dc55dd** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment
- **A11Y-aba1d744** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment
- **A11Y-b8ec76fd** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/motions/banking-services
- **A11Y-8a49adaa** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/motions/banking-services
- **A11Y-f0d55aa4** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/motions/banking-services
- **A11Y-0fe6a129** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/motions/banking-services
- **A11Y-5b31fec8** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/motions/banking-services
- **A11Y-13999d1b** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/motions/banking-services
- **A11Y-1b40bb10** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/motions/banking-services
- **A11Y-c4ff68e6** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/motions/banking-services
- **A11Y-16286586** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/motions/banking-services
- **A11Y-858bbb38** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/motions/banking-services
- **A11Y-52fef3e8** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/motions/banking-services
- **A11Y-7efad658** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/motions/banking-services
- **A11Y-8410d015** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/motions/banking-services
- **A11Y-3f98abb8** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/motions/banking-services
- **A11Y-40b93899** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/motions/banking-services
- **A11Y-a877a8c5** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/motions/banking-services
- **A11Y-452d2497** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/motions/banking-services
- **A11Y-f1b678b7** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/motions/blair-peach-and-cass-report
- **A11Y-1ed19b1f** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/motions/blair-peach-and-cass-report
- **A11Y-df231a98** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/motions/blair-peach-and-cass-report
- **A11Y-3a88d785** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/motions/blair-peach-and-cass-report
- **A11Y-3457c485** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/motions/blair-peach-and-cass-report
- **A11Y-0ab90640** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/motions/blair-peach-and-cass-report
- **A11Y-c36b993b** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/motions/blair-peach-and-cass-report
- **A11Y-01ee8f4a** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/motions/blair-peach-and-cass-report
- **A11Y-57046706** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/motions/blair-peach-and-cass-report
- **A11Y-50707085** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/motions/blair-peach-and-cass-report
- **A11Y-64ec92dd** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/motions/blair-peach-and-cass-report
- **A11Y-061fdb54** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/motions/blair-peach-and-cass-report
- **A11Y-ee1dd4ee** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/motions/blair-peach-and-cass-report
- **A11Y-552780e6** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/motions/blair-peach-and-cass-report
- **A11Y-7dd918c4** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/motions/blair-peach-and-cass-report
- **A11Y-d54bb7ce** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/motions/blair-peach-and-cass-report
- **A11Y-f3fd8245** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/motions/blair-peach-and-cass-report
- **A11Y-13435f5d** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs
- **A11Y-6095cf32** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs
- **A11Y-6fb22ca8** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs
- **A11Y-31ff9686** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs
- **A11Y-8396f997** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs
- **A11Y-480dc9de** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs
- **A11Y-25f67f9e** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs
- **A11Y-c43ca3f1** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs
- **A11Y-101075ca** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs
- **A11Y-080ce680** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs
- **A11Y-2d26afff** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs
- **A11Y-e6002ae8** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs
- **A11Y-f7a8b1b3** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs
- **A11Y-d08c224e** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs
- **A11Y-2d0ce2c8** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs
- **A11Y-a65a7dfe** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs
- **A11Y-23804074** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs
- **A11Y-e5ef5c3a** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities
- **A11Y-96a7225d** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities
- **A11Y-4db3dd3d** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities
- **A11Y-009e5a6a** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities
- **A11Y-76c011bb** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities
- **A11Y-be5d3e6b** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities
- **A11Y-1bf2e802** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities
- **A11Y-a3fa1f6d** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities
- **A11Y-622f98f4** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities
- **A11Y-9707d64a** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities
- **A11Y-b36e27a4** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities
- **A11Y-231fc170** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities
- **A11Y-3de18b26** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities
- **A11Y-f87f4c21** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities
- **A11Y-a7ae63c8** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities
- **A11Y-13962222** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities
- **A11Y-3020c4a4** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities
- **A11Y-334d48f1** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0
- **A11Y-a9ce0f3c** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0
- **A11Y-333fdcc6** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0
- **A11Y-c7614541** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0
- **A11Y-90407567** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0
- **A11Y-266a15fd** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0
- **A11Y-7d47624c** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0
- **A11Y-4d9be312** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0
- **A11Y-d327d3d9** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0
- **A11Y-5fe645ea** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0
- **A11Y-7913c4b5** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0
- **A11Y-a7c7a2df** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0
- **A11Y-031ed81f** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0
- **A11Y-480529af** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0
- **A11Y-a6e998a6** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0
- **A11Y-7dc6128d** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0
- **A11Y-dd5ab9d5** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0

### ✅ Not Observed in This Scan

_Absence from this scan is not proof of resolution — the page may not have loaded, the rule may not have run, or the element may have moved. Retest and verify before closing the tracked issue._

- **A11Y-9b64f11a** `aria-dialog-name` (axe) — https://www.facebook.com/OldOakParkRoyal/ — last seen 2026-12-26
- **A11Y-8d09da2f** `meta-viewport-large` (axe) — https://www.facebook.com/OldOakParkRoyal/ — last seen 2026-12-26
- **A11Y-4b646683** `aria-dialog-name` (axe) — https://www.facebook.com/OldOakParkRoyal/ — last seen 2026-12-26
- **A11Y-dfadc9fc** `meta-viewport-large` (axe) — https://www.facebook.com/OldOakParkRoyal/ — last seen 2026-12-26
- **A11Y-34812d89** `aria-landmarks` (semantica11y) — https://www.facebook.com/OldOakParkRoyal/ — last seen 2026-12-26
- **A11Y-ccd99033** `aria-landmarks` (semantica11y) — https://www.facebook.com/OldOakParkRoyal/ — last seen 2026-12-26
- **A11Y-218968a9** `aria-landmarks` (semantica11y) — https://www.facebook.com/OldOakParkRoyal/ — last seen 2026-12-26
- **A11Y-f5ec477f** `missing-form-labels` (semantica11y) — https://www.facebook.com/OldOakParkRoyal/ — last seen 2026-12-26
- **A11Y-4e32d083** `aria-actions` (semantica11y) — https://www.facebook.com/OldOakParkRoyal/ — last seen 2026-12-26
- **A11Y-f1dd1890** `aria-actions` (semantica11y) — https://www.facebook.com/OldOakParkRoyal/ — last seen 2026-12-26
- **A11Y-61ec9004** `aria-actions` (semantica11y) — https://www.facebook.com/OldOakParkRoyal/ — last seen 2026-12-26
- **A11Y-c4e4fc6b** `aria-actions` (semantica11y) — https://www.facebook.com/OldOakParkRoyal/ — last seen 2026-12-26
- **A11Y-d475b448** `aria-actions` (semantica11y) — https://www.facebook.com/OldOakParkRoyal/ — last seen 2026-12-26
- **A11Y-dafa14e2** `aria-actions` (semantica11y) — https://www.facebook.com/OldOakParkRoyal/ — last seen 2026-12-26
- **A11Y-a7652099** `aria-actions` (semantica11y) — https://www.facebook.com/OldOakParkRoyal/ — last seen 2026-12-26
- **A11Y-92ca674a** `aria-actions` (semantica11y) — https://www.facebook.com/OldOakParkRoyal/ — last seen 2026-12-26
- **A11Y-7c55b362** `aria-modal` (semantica11y) — https://www.facebook.com/OldOakParkRoyal/ — last seen 2026-12-26
- **A11Y-aa2eb986** `missing-role-action` (semantica11y) — https://www.facebook.com/OldOakParkRoyal/ — last seen 2026-12-26
- **A11Y-2d5095b6** `native-label` (semantica11y) — https://www.facebook.com/OldOakParkRoyal/ — last seen 2026-12-26
- **A11Y-87089e00** `missing-key-landmark` (semantica11y) — https://www.facebook.com/OldOakParkRoyal/ — last seen 2026-12-26
- **A11Y-0584f066** `aria-landmarks` (semantica11y) — https://www.london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services — last seen 2026-12-26
- **A11Y-b0dedfb3** `aria-landmarks` (semantica11y) — https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant — last seen 2026-12-26
- **A11Y-b1b6a5a6** `aria-landmarks` (semantica11y) — https://london.gov.uk/programmes-strategies/accessibility — last seen 2026-12-26
- **A11Y-dbcedfd5** `aria-landmarks` (semantica11y) — https://london.gov.uk/programmes-strategies/accessibility-statement-talk-london — last seen 2026-12-26
- **A11Y-3a313a6b** `aria-landmarks` (semantica11y) — https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/finding-building-or-land — last seen 2026-12-26
- **A11Y-f9aaedf3** `aria-landmarks` (semantica11y) — https://www.london.gov.uk/programmes-strategies/jobs-and-skills/find-adult-learning-providers-near-me — last seen 2026-12-26
- **A11Y-8a2216bb** `aria-landmarks` (semantica11y) — https://www.london.gov.uk/programmes-strategies/education-and-youth/schools-success/schools-success-mapped — last seen 2026-12-26
- **A11Y-42efd732** `aria-landmarks` (semantica11y) — https://www.london.gov.uk/programmes-strategies/volunteering/search/ — last seen 2026-12-26
- **A11Y-e9a1b7bc** `aria-landmarks` (semantica11y) — https://london.gov.uk/programmes-strategies/accessibility/accessible-comms-policy — last seen 2026-12-26
- **A11Y-58b91514** `aria-landmarks` (semantica11y) — https://london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services — last seen 2026-12-26
- **A11Y-aee59d66** `aria-landmarks` (semantica11y) — https://london.gov.uk/programmes-strategies/communities-and-social-justice/help-cost-living/income-and-budgeting/debt-help/where-find-debt-advice — last seen 2026-12-26
- **A11Y-83586863** `aria-landmarks` (semantica11y) — https://london.gov.uk/programmes-strategies/education-and-youth/young-londoners/new-deal-young-people/find-resources-mentoring-programmes/mentoring-and-mental-health-support-programme-funding-2026-27 — last seen 2026-12-26
- **A11Y-08c7167e** `aria-landmarks` (semantica11y) — https://london.gov.uk/programmes-strategies/mayors-office-policing-and-crime/services-we-fund/supporting-victims-and-witnesses — last seen 2026-12-26
- **A11Y-7d43c707** `aria-landmarks` (semantica11y) — https://www.london.gov.uk/programmes-strategies/housing-and-land — last seen 2026-12-26
- **A11Y-6caeea75** `aria-landmarks` (semantica11y) — https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/space-register — last seen 2026-12-26
- **A11Y-f45a27b8** `aria-landmarks` (semantica11y) — https://london.gov.uk/programmes-strategies/education-and-youth/healthy-early-years-london-and-healthy-schools-london/accessibility-statement-healthy-early-years-london-and-healthy-schools-london — last seen 2026-12-26
- **A11Y-d77869d0** `aria-landmarks` (semantica11y) — https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant — last seen 2026-12-26
- **A11Y-5179ac5f** `aria-landmarks` (semantica11y) — https://www.london.gov.uk/programmes-strategies/volunteering/resources-organisations-social-enterprises-and-charities/changes-team-london-volunteering-website-faqs — last seen 2026-12-26
- **A11Y-5ec460b4** `aria-landmarks` (semantica11y) — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/coronavirus-updates-and-guidance — last seen 2026-12-26
- **A11Y-691fde5b** `aria-landmarks` (semantica11y) — https://london.gov.uk/programmes-strategies/arts-and-culture/find-out-whats-useful-culture-websites — last seen 2026-12-26
- **A11Y-3fbd4b28** `aria-landmarks` (semantica11y) — https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-businesses — last seen 2026-12-26
- **A11Y-8620a93b** `aria-landmarks` (semantica11y) — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards — last seen 2026-12-26
- **A11Y-7f37a322** `aria-landmarks` (semantica11y) — https://www.london.gov.uk/programmes-strategies/jobs-and-skills/mayors-construction-academy/register-interest — last seen 2026-12-26
- **A11Y-ff7a58aa** `aria-landmarks` (semantica11y) — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards — last seen 2026-12-26
- **A11Y-bf1d9337** `aria-landmarks` (semantica11y) — https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-schools — last seen 2026-12-26
- **A11Y-d1a1f866** `aria-landmarks` (semantica11y) — https://www.london.gov.uk/programmes-strategies/mayors-office-policing-and-crime-mopac/mopac-guidance-and-resources/reporting-hate-crime — last seen 2026-12-26

## 📝 Duplicate Page Titles

Pages should have a descriptive, unique `<title>` so users can tell them apart in browser tabs, history, and bookmarks ([WCAG 2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html)).

- **"Just a moment..."** — 24 pages:
  - https://www.london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services
  - https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant
  - https://london.gov.uk/programmes-strategies/accessibility
  - https://london.gov.uk/programmes-strategies/accessibility-statement-talk-london
  - https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/finding-building-or-land
  - https://www.london.gov.uk/programmes-strategies/jobs-and-skills/find-adult-learning-providers-near-me
  - https://www.london.gov.uk/programmes-strategies/education-and-youth/schools-success/schools-success-mapped
  - https://www.london.gov.uk/programmes-strategies/volunteering/search/
  - https://london.gov.uk/programmes-strategies/accessibility/accessible-comms-policy
  - https://london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services
  - https://london.gov.uk/programmes-strategies/communities-and-social-justice/help-cost-living/income-and-budgeting/debt-help/where-find-debt-advice
  - https://london.gov.uk/programmes-strategies/education-and-youth/young-londoners/new-deal-young-people/find-resources-mentoring-programmes/mentoring-and-mental-health-support-programme-funding-2026-27
  - https://london.gov.uk/programmes-strategies/mayors-office-policing-and-crime/services-we-fund/supporting-victims-and-witnesses
  - https://www.london.gov.uk/programmes-strategies/housing-and-land
  - https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/space-register
  - https://london.gov.uk/programmes-strategies/education-and-youth/healthy-early-years-london-and-healthy-schools-london/accessibility-statement-healthy-early-years-london-and-healthy-schools-london
  - https://www.london.gov.uk/programmes-strategies/volunteering/resources-organisations-social-enterprises-and-charities/changes-team-london-volunteering-website-faqs
  - https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/coronavirus-updates-and-guidance
  - https://london.gov.uk/programmes-strategies/arts-and-culture/find-out-whats-useful-culture-websites
  - https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-businesses
  - https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards
  - https://www.london.gov.uk/programmes-strategies/jobs-and-skills/mayors-construction-academy/register-interest
  - https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-schools
  - https://www.london.gov.uk/programmes-strategies/mayors-office-policing-and-crime-mopac/mopac-guidance-and-resources/reporting-hate-crime
- **"Sorry - page not found | London City Hall"** — 6 pages:
  - https://www.london.gov.uk/events/2016-03-18/find-your-london/find-your-london-festival-map
  - https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/non-road-mobile-machinery-register/login
  - https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0
  - https://www.london.gov.uk/report-landlord-or-agent
  - https://www.london.gov.uk/publications/reports-toolkits-and-best-practice-guides
  - https://www.london.gov.uk/content/london-accessible-housing-register
- **"Coroner report into cycling fatalities | London City Hall"** — 2 pages:
  - https://www.london.gov.uk/motions/coroner-report-cycling-fatalities
  - https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0
- **"Request to reduce speed limit in Roehampton Vale | London City Hall"** — 2 pages:
  - https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale
  - https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0

## 🎯 Pages with Most Errors

Focus your efforts on these pages to make the biggest impact. Scanner columns show raw failures; the Total column remains unique across the active scanners.

| Page | axe Errors | AccessLint Errors | Total Unique | Page Title |
|---|---:|---:|---:|---|
| [View Page](https://www.london.gov.uk/publications/festival-ideas-workshop-findings) | 10 | 16 | **26** | Festival of Ideas Workshop Findings \| London City Hall |
| [View Page](https://homes.london.gov.uk/) | 16 | 7 | **23** | Home - Homes for Londoners |
| [View Page](https://www.london.gov.uk/defending-londons-postal-service) | 4 | 12 | **16** | Defending London&#039;s Postal Service \| London City Hall |
| [View Page](https://www.london.gov.uk/media-centre) | 3 | 9 | **12** | Media centre \| London City Hall |
| [View Page](https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already) | 3 | 9 | **12** | Could you please confirm if we need to apply for a MAP Quality Mark for Construction provision if it is already under the Mayor’s Construction Academy? Or does the Mayor’s Construction Academy provide the same status as the MAP Quality Mark? \| London City Hall |
| [View Page](https://www.london.gov.uk/events/mayors-christmas-carol-service-2024) | 2 | 10 | **12** | The Mayor&#039;s Christmas Carol Service 2024 \| London City Hall |
| [View Page](https://www.london.gov.uk/covid-19-resources-and-services-your-language) | 2 | 9 | **11** | COVID-19 resources and services in your language \| London City Hall |
| [View Page](https://www.london.gov.uk/events/77-memorial-service-2023) | 2 | 9 | **11** | 7/7 Memorial Service 2023 \| London City Hall |
| [View Page](https://www.london.gov.uk/events/77-memorial-service-2024) | 2 | 9 | **11** | 7/7 Memorial Service 2024 \| London City Hall |
| [View Page](https://www.london.gov.uk/events/mayors-christmas-carol-service-2023) | 2 | 9 | **11** | The Mayor&#039;s Christmas Carol Service 2023 \| London City Hall |

## 🧭 Reflow Risk (WCAG 1.4.10)

Page-level indicator: resizes to 320 CSS pixels wide and checks for horizontal overflow. This is a risk indicator, not a conformance verdict — see [Behavioral Accessibility Automation](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md) for what it can and cannot detect.

| Page | Result | Details | Page Title |
|---|---|---|---|
| [View Page](https://www.london.gov.uk/) | failed | Horizontal overflow detected: 9px of content overflowed the viewport at 320px width | Home page - London City Hall |
| [View Page](https://www.facebook.com/login/?next=https%3A%2F%2Fwww.facebook.com%2FOldOakParkRoyal%2F) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | Log into Facebook |
| [View Page](https://www.london.gov.uk/publications/festival-ideas-workshop-findings) | failed | Horizontal overflow detected: 88px of content overflowed the viewport at 320px width | Festival of Ideas Workshop Findings \| London City Hall |
| [View Page](https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time) | failed | Horizontal overflow detected: 4px of content overflowed the viewport at 320px width | Accessibility statement for Mayor&#039;s Question Time \| London City Hall |
| [View Page](https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students) | failed | Horizontal overflow detected: 7px of content overflowed the viewport at 320px width | Investigation request into Metropolitan Police actions against University of London Students \| London City Hall |
| [View Page](https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery) | failed | Horizontal overflow detected: 4px of content overflowed the viewport at 320px width | Accessibility statement for Non-Road Mobile Machinery \| London City Hall |
| [View Page](https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams) | failed | Horizontal overflow detected: 65px of content overflowed the viewport at 320px width | Request for increased police numbers and local safer neighbourhood teams \| London City Hall |
| [View Page](https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale) | failed | Horizontal overflow detected: 3px of content overflowed the viewport at 320px width | Request to reduce speed limit in Roehampton Vale \| London City Hall |
| [View Page](https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0) | failed | Horizontal overflow detected: 3px of content overflowed the viewport at 320px width | Request to reduce speed limit in Roehampton Vale \| London City Hall |
| [View Page](https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction) | failed | Horizontal overflow detected: 23px of content overflowed the viewport at 320px width | Request for traffic lights at Charterhouse Street junction \| London City Hall |
| [View Page](https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion) | failed | Horizontal overflow detected: 9px of content overflowed the viewport at 320px width | London Stalling: Reducing Traffic Congestion in London \| London City Hall |
| [View Page](https://www.london.gov.uk/events/77-memorial-service-2023) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | 7/7 Memorial Service 2023 \| London City Hall |
| [View Page](https://www.london.gov.uk/events/remembrance-day-service-2023) | failed | Horizontal overflow detected: 42px of content overflowed the viewport at 320px width | Remembrance Day Service 2023 \| London City Hall |
| [View Page](https://www.london.gov.uk/events/remembrance-day-service-2024) | failed | Horizontal overflow detected: 42px of content overflowed the viewport at 320px width | Remembrance Day Service 2024 \| London City Hall |
| [View Page](https://www.london.gov.uk/events/remembrance-service-2025) | failed | Horizontal overflow detected: 42px of content overflowed the viewport at 320px width | Remembrance Service 2025 \| London City Hall |

## 🏷️ Semantic HTML & ARIA (Semantica11y)

Checks for non-semantic HTML and ARIA usage with suggestions for semantic improvements. These are suggestions, not WCAG conformance failures — see [semantica11y](https://npm.im/semantica11y) for the rule set.

| Page | Errors | Warnings | Suggestions | Corroborated | Page Title |
|---|---|---|---|---|---|
| [View Page](https://www.london.gov.uk/) | 4 | 8 | 0 | - | Home page - London City Hall |
| [View Page](https://www.facebook.com/login/?next=https%3A%2F%2Fwww.facebook.com%2FOldOakParkRoyal%2F) | 1 | 32 | 0 | - | Log into Facebook |
| [View Page](https://www.london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://london.gov.uk/programmes-strategies/accessibility) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://london.gov.uk/programmes-strategies/accessibility-statement-talk-london) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/finding-building-or-land) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://homes.london.gov.uk/) | 37 | 5 | 0 | - | Home - Homes for Londoners |
| [View Page](https://www.london.gov.uk/programmes-strategies/jobs-and-skills/find-adult-learning-providers-near-me) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.london.gov.uk/programmes-strategies/education-and-youth/schools-success/schools-success-mapped) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.london.gov.uk/programmes-strategies/volunteering/search/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.london.gov.uk/events/2016-03-18/find-your-london/find-your-london-festival-map) | 2 | 7 | 0 | - | Sorry - page not found \| London City Hall |
| [View Page](https://london.gov.uk/programmes-strategies/accessibility/accessible-comms-policy) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://london.gov.uk/programmes-strategies/communities-and-social-justice/help-cost-living/income-and-budgeting/debt-help/where-find-debt-advice) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://london.gov.uk/programmes-strategies/education-and-youth/young-londoners/new-deal-young-people/find-resources-mentoring-programmes/mentoring-and-mental-health-support-programme-funding-2026-27) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://london.gov.uk/programmes-strategies/mayors-office-policing-and-crime/services-we-fund/supporting-victims-and-witnesses) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.london.gov.uk/programmes-strategies/housing-and-land) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall) | 2 | 8 | 0 | - | Accessibility at City Hall \| London City Hall |
| [View Page](https://www.london.gov.uk/publications/festival-ideas-workshop-findings) | 2 | 8 | 0 | - | Festival of Ideas Workshop Findings \| London City Hall |
| [View Page](https://www.london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here) | 2 | 8 | 0 | - | Do you have a rogue landlord? Find out here \| London City Hall |
| [View Page](https://www.london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners) | 2 | 8 | 0 | - | Find out how our empty land is being used to benefit Londoners \| London City Hall |
| [View Page](https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there) | 2 | 9 | 0 | - | Finding ways to get more women into cleantech – and keep them there! \| London City Hall |
| [View Page](https://www.london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring) | 2 | 8 | 0 | - | Step outside and Find Your London this spring \| London City Hall |
| [View Page](https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online) | 4 | 8 | 0 | - | Where to find the best of London’s culture online \| London City Hall |
| [View Page](https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support) | 2 | 8 | 0 | - | RE:NEW support \| London City Hall |
| [View Page](https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/space-register) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://london.gov.uk/programmes-strategies/education-and-youth/healthy-early-years-london-and-healthy-schools-london/accessibility-statement-healthy-early-years-london-and-healthy-schools-london) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting) | 2 | 8 | 0 | - | Centre Stage Report: Supporting Small Theatres in the capital \| London City Hall |
| [View Page](https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time) | 2 | 8 | 0 | - | Accessibility statement for Mayor&#039;s Question Time \| London City Hall |
| [View Page](https://www.london.gov.uk/media-centre) | 2 | 8 | 0 | - | Media centre \| London City Hall |
| [View Page](https://www.gov.uk/settled-status-eu-citizens-families/applying-for-settled-status) | 1 | 3 | 0 | - | Apply to the EU Settlement Scheme (settled and pre-settled status): Apply to the EU Settlement Scheme - GOV.UK |
| [View Page](https://www.london.gov.uk/programmes-strategies/volunteering/resources-organisations-social-enterprises-and-charities/changes-team-london-volunteering-website-faqs) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://consultations.tfl.gov.uk/buses/436-452) | 1 | 0 | 3 | - | Error - Transport for London |
| [View Page](https://www.london.gov.uk/user/login?destination=/programmes-and-strategies/environment-and-climate-change/energy/renew-0/contact-renew) | 2 | 5 | 0 | - | Log in \| London City Hall |
| [View Page](https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already) | 2 | 9 | 0 | - | Could you please confirm if we need to apply for a MAP Quality Mark for Construction provision if it is already under the Mayor’s Construction Academy? Or does the Mayor’s Construction Academy provide the same status as the MAP Quality Mark? \| London City Hall |
| [View Page](https://www.london.gov.uk/covid-19-resources-and-services-your-language) | 4 | 11 | 0 | - | COVID-19 resources and services in your language \| London City Hall |
| [View Page](https://www.london.gov.uk/defending-londons-postal-service) | 2 | 8 | 0 | - | Defending London&#039;s Postal Service \| London City Hall |
| [View Page](https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students) | 2 | 7 | 0 | - | Investigation request into Metropolitan Police actions against University of London Students \| London City Hall |
| [View Page](https://data.london.gov.uk/dataset/lfb-financial-and-performance-reporting-201920-e7xqq) | 1 | 3 | 0 | - | LFB financial and performance reporting 2019&#x2F;20 \| London Datastore |
| [View Page](https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/non-road-mobile-machinery-register/login) | 2 | 7 | 0 | - | Sorry - page not found \| London City Hall |
| [View Page](https://nationalcareers.service.gov.uk/) | 1 | 1 | 1 | - | Careers advice - job profiles, information and resources \| Get careers information and advice |
| [View Page](https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/coronavirus-updates-and-guidance) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery) | 2 | 8 | 0 | - | Accessibility statement for Non-Road Mobile Machinery \| London City Hall |
| [View Page](https://london.gov.uk/programmes-strategies/arts-and-culture/find-out-whats-useful-culture-websites) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-businesses) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.london.gov.uk/programmes-strategies/jobs-and-skills/mayors-construction-academy/register-interest) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-schools) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0) | 2 | 7 | 0 | - | Sorry - page not found \| London City Hall |
| [View Page](https://www.london.gov.uk/report-landlord-or-agent) | 2 | 7 | 0 | - | Sorry - page not found \| London City Hall |
| [View Page](https://www.london.gov.uk/programmes-strategies/mayors-office-policing-and-crime-mopac/mopac-guidance-and-resources/reporting-hate-crime) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.london.gov.uk/publications/reports-toolkits-and-best-practice-guides) | 2 | 7 | 0 | - | Sorry - page not found \| London City Hall |
| [View Page](https://www.london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley) | 2 | 7 | 0 | - | Request to halt TfL consultation on bus stops in Bromley \| London City Hall |
| [View Page](https://www.london.gov.uk/request-increase-frequency-481-bus) | 2 | 7 | 0 | - | Request to increase frequency of 481 bus \| London City Hall |
| [View Page](https://www.london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale) | 2 | 7 | 0 | - | Request to increase number of bus countdown indicators on Greyhound Lane and Streatham Vale \| London City Hall |
| [View Page](https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams) | 2 | 7 | 0 | - | Request for increased police numbers and local safer neighbourhood teams \| London City Hall |
| [View Page](https://www.london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction) | 2 | 7 | 0 | - | Request for a pedestrian crossing at Tulse Hill and Brixton Water junction \| London City Hall |
| [View Page](https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale) | 2 | 7 | 0 | - | Request to reduce speed limit in Roehampton Vale \| London City Hall |
| [View Page](https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0) | 2 | 7 | 0 | - | Request to reduce speed limit in Roehampton Vale \| London City Hall |
| [View Page](https://www.london.gov.uk/request-replacement-bus-shelter-highbury-grange) | 2 | 7 | 0 | - | Request for replacement bus shelter in Highbury Grange \| London City Hall |
| [View Page](https://www.london.gov.uk/request-restore-lost-southwark-police-officers) | 2 | 7 | 0 | - | Request to restore lost Southwark Police Officers \| London City Hall |
| [View Page](https://www.london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area) | 2 | 7 | 0 | - | Request for review of how to control vehicle speeds in Clapham Common area \| London City Hall |
| [View Page](https://www.london.gov.uk/request-stop-conversion-premier-house) | 2 | 7 | 0 | - | Request to stop conversion of Premier House \| London City Hall |
| [View Page](https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction) | 2 | 7 | 0 | - | Request for traffic lights at Charterhouse Street junction \| London City Hall |
| [View Page](https://www.london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout) | 2 | 7 | 0 | - | Request for traffic safety measures in and around Redbridge roundabout \| London City Hall |
| [View Page](https://www.london.gov.uk/safer-roads-request-chiswick) | 2 | 7 | 0 | - | Safer roads request for Chiswick \| London City Hall |
| [View Page](https://www.london.gov.uk/step-free-access-rayners-lane-tube-station-request) | 2 | 7 | 0 | - | Step-free access at Rayners Lane Tube Station request \| London City Hall |
| [View Page](https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion) | 2 | 8 | 0 | - | London Stalling: Reducing Traffic Congestion in London \| London City Hall |
| [View Page](https://www.london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns) | 2 | 7 | 0 | - | Traffic review request for the junction of the A20 and A205 following safety concerns \| London City Hall |
| [View Page](https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall) | 2 | 8 | 0 | - | How to find City Hall \| London City Hall |
| [View Page](https://www.london.gov.uk/boris-johnson/register-of-interests) | 2 | 7 | 0 | - | Boris Johnson (past staff) - Register of interests \| London City Hall |
| [View Page](https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs) | 2 | 8 | 0 | - | Applying the Government Service Standard in London boroughs \| London City Hall |
| [View Page](https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government) | 2 | 8 | 0 | - | Digital Service Standard for Local Government \| London City Hall |
| [View Page](https://www.london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service) | 2 | 8 | 0 | - | Grenfell Tower National Memorial service \| London City Hall |
| [View Page](https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund) | 2 | 40 | 0 | - | How to register for the COVID Summer Food Fund \| London City Hall |
| [View Page](https://www.london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london) | 2 | 8 | 0 | - | I’m committed to improving mental health services in London \| London City Hall |
| [View Page](https://www.london.gov.uk/content/london-accessible-housing-register) | 2 | 7 | 0 | - | Sorry - page not found \| London City Hall |
| [View Page](https://www.london.gov.uk/events/77-memorial-service-2023) | 2 | 8 | 0 | - | 7/7 Memorial Service 2023 \| London City Hall |
| [View Page](https://www.london.gov.uk/events/77-memorial-service-2024) | 2 | 8 | 0 | - | 7/7 Memorial Service 2024 \| London City Hall |
| [View Page](https://www.london.gov.uk/events/mayors-christmas-carol-service-2023) | 2 | 8 | 0 | - | The Mayor&#039;s Christmas Carol Service 2023 \| London City Hall |
| [View Page](https://www.london.gov.uk/events/mayors-christmas-carol-service-2024) | 2 | 8 | 0 | - | The Mayor&#039;s Christmas Carol Service 2024 \| London City Hall |
| [View Page](https://www.london.gov.uk/events/mayors-christmas-carol-service-2025) | 2 | 8 | 0 | - | The Mayor&#039;s Christmas Carol Service 2025 \| London City Hall |
| [View Page](https://www.london.gov.uk/events/remembrance-day-service-2023) | 2 | 8 | 0 | - | Remembrance Day Service 2023 \| London City Hall |
| [View Page](https://www.london.gov.uk/events/remembrance-day-service-2024) | 2 | 8 | 0 | - | Remembrance Day Service 2024 \| London City Hall |
| [View Page](https://www.london.gov.uk/events/remembrance-service-2025) | 2 | 8 | 0 | - | Remembrance Service 2025 \| London City Hall |
| [View Page](https://www.london.gov.uk/heidi-alexander/register-of-interests) | 2 | 7 | 0 | - | Heidi Alexander (past staff) - Register of interests \| London City Hall |
| [View Page](https://www.london.gov.uk/julia-slay/register-of-interests) | 2 | 7 | 0 | - | Julia Slay - Register of interests \| London City Hall |
| [View Page](https://www.london.gov.uk/mayor-london/mayors-annual-report) | 2 | 8 | 0 | - | The Mayor&#039;s Annual Report \| London City Hall |
| [View Page](https://www.london.gov.uk/motions/70th-anniversary-national-health-service) | 2 | 8 | 0 | - | 70th Anniversary of the National Health Service \| London City Hall |
| [View Page](https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment) | 2 | 8 | 0 | - | Backing Age UK’s Campaign to Fully Reinstate the Winter Fuel Payment \| London City Hall |
| [View Page](https://www.london.gov.uk/motions/banking-services) | 2 | 8 | 0 | - | Banking Services \| London City Hall |
| [View Page](https://www.london.gov.uk/motions/blair-peach-and-cass-report) | 2 | 8 | 0 | - | Blair Peach and the Cass Report \| London City Hall |
| [View Page](https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs) | 2 | 8 | 0 | - | Child and Adolescent Mental Health Services (CAMHS) \| London City Hall |
| [View Page](https://www.london.gov.uk/motions/coroner-report-cycling-fatalities) | 2 | 8 | 0 | - | Coroner report into cycling fatalities \| London City Hall |
| [View Page](https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0) | 2 | 8 | 0 | - | Coroner report into cycling fatalities \| London City Hall |

## 🔧 Most Common Issues (ALFA)

These ALFA accessibility issues appear most frequently across your pages:

✅ No ALFA failed rules detected!

## 🔧 Most Common Issues (axe)

These axe accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| svg-img-alt | **65** of 100 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/svg-img-alt) |
| meta-refresh | **26** of 100 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/meta-refresh) |
| landmark-unique | **10** of 100 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/landmark-unique) |
| region | **5** of 100 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/region) |
| heading-order | **4** of 100 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/heading-order) |
| page-has-heading-one | **1** of 100 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/page-has-heading-one) |
| color-contrast | **1** of 100 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/color-contrast) |
| label-content-name-mismatch | **1** of 100 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/label-content-name-mismatch) |
| empty-table-header | **1** of 100 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/empty-table-header) |
| image-alt | **1** of 100 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/image-alt) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue. Consider fixing the most common issues first for maximum impact.

> 🤖 **Future Enhancement**: This report will soon include AI-powered fix suggestions for authenticated GitHub users (opt-in only, no auto-run AI).

## 🔍 Cross-Page Patterns: Common HTML Issues

These HTML patterns cause the same accessibility errors across multiple pages. **Fix the pattern once in your codebase to fix it everywhere!**

### 🎯 Top Patterns to Fix (Highest Impact)

#### Pattern 1: Affects 65 page(s) - 65 occurrence(s)

**Scanner**: axe
**Rule**: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**Issue**: <svg> elements with an img or image role must have alternative text

**HTML Pattern**:
```html
<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">
```

**XPath** (use in browser DevTools):
```
.simple-icons-icon__linkedin
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('.simple-icons-icon__linkedin')`
5. The element will be highlighted

**Affected Pages**:
- https://london.gov.uk/
- https://london.gov.uk/find-your-london-festival
- https://london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall
- https://london.gov.uk/workshop-findings
- https://london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here
- *...and 60 more page(s)*

---

#### Pattern 2: Affects 26 page(s) - 52 occurrence(s)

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
- https://london.gov.uk/find-advice-and-support
- https://london.gov.uk/warmer-homes-faqs/i-received-support-under-first-phase-warmer-homes-can-i-re-apply-phase-warmer-homes
- https://london.gov.uk/programmes-strategies/accessibility
- https://london.gov.uk/programmes-strategies/accessibility-statement-talk-london
- https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/finding-building-or-land
- *...and 21 more page(s)*

---

#### Pattern 3: Affects 6 page(s) - 6 occurrence(s)

**Scanner**: axe
**Rule**: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate
**Issue**: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

**HTML Pattern**:
```html
<section class="u-space-y-6 u-p-6 sm:u-p-12 md:u-p-7 lg:u-p-8 xl:u-p-12 xl:u-p-11 xxl:u-p-10 u-bg-off-white has-light-bg" aria-labelledby="key-info-heading">
```

**XPath** (use in browser DevTools):
```
.layout__region--first > .u-items-baseline.u-h-full > .layout__region.u-space-y-1.u-w-full > section
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('.layout__region--first > .u-items-baseline.u-h-full > .layout__region.u-space-y-1.u-w-full > section')`
5. The element will be highlighted

**Affected Pages**:
- https://london.gov.uk/apply-access
- https://london.gov.uk/events/77-memorial-service-2023
- https://london.gov.uk/events/mayors-christmas-carol-service-2025
- https://london.gov.uk/events/remembrance-day-service-2023
- https://london.gov.uk/events/remembrance-day-service-2024
- *...and 1 more page(s)*

---

#### Pattern 4: Affects 3 page(s) - 3 occurrence(s)

**Scanner**: axe
**Rule**: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate
**Issue**: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

**HTML Pattern**:
```html
<section class="node--event u-space-y-6 u-p-6 sm:u-p-12 md:u-p-7 lg:u-p-8 xl:u-p-12 xl:u-p-11 xxl:u-p-10 u-bg-off-white has-light-bg" aria-labelledby="key-info-heading">
```

**XPath** (use in browser DevTools):
```
.lg\:u-col-span-4 > section
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('.lg\:u-col-span-4 > section')`
5. The element will be highlighted

**Affected Pages**:
- https://london.gov.uk/events/77-memorial-service-2024
- https://london.gov.uk/events/mayors-christmas-carol-service-2023
- https://london.gov.uk/events/mayors-christmas-carol-service-2024

---

> 💡 **Pro Tip**: These patterns likely come from shared components or templates in your codebase. Fix them in the component/template source, and the fix will propagate to all affected pages.

## 🧭 Pattern and Container Inventory

**211 unique patterns** across 96 page(s) and 1542 occurrence(s). Container categories are selector-derived candidates, not component ownership.

Locator coverage: 119 pattern(s) with selectors, 0 mixed, 90 HTML-only, 2 with no locator.

| Category | Unique patterns | Occurrences | Pages |
|---|---:|---:|---:|
| Header/banner | 1 | 1 | 1 |
| Buttons | 33 | 35 | 6 |
| Footer | 3 | 27 | 25 |
| Dialogs | 4 | 134 | 68 |
| Document/page-level | 14 | 221 | 94 |
| Form controls | 11 | 76 | 69 |
| Frames and embeds | 1 | 1 | 1 |
| Headings | 13 | 21 | 15 |
| Images | 6 | 138 | 68 |
| Links | 36 | 462 | 70 |
| Lists | 2 | 26 | 1 |
| Live regions | 1 | 1 | 1 |
| Main content | 27 | 27 | 25 |
| Navigation | 3 | 3 | 3 |
| Unassigned | 56 | 369 | 72 |

### Patterns by container

| Container | Rule | Engine | Occurrences | Pages | Pattern ID |
|---|---|---|---:|---:|---|
| Images (image) | missing-role-action | Semantica11y | 132 | 66 | A11Y-PAT-E627BBD5B00F |
| Unassigned | aria-landmarks | Semantica11y | 66 | 66 | A11Y-PAT-5654C845162E |
| Dialogs (dialog) | aria-modal | Semantica11y | 66 | 66 | A11Y-PAT-B42FE2969C58 |
| Document/page-level (document) | landmarks/region | AccessLint | 66 | 66 | A11Y-PAT-B7AAFB07BE7D |
| Dialogs (dialog) | aria-modal | Semantica11y | 66 | 66 | A11Y-PAT-BF1CBC997EDD |
| Document/page-level (document) | landmarks/region | AccessLint | 66 | 66 | A11Y-PAT-C0E652290BAA |
| Links (link) | distinguishable/color-contrast | AccessLint | 65 | 65 | A11Y-PAT-155AD1F35A41 |
| Links (link) | distinguishable/color-contrast | AccessLint | 65 | 65 | A11Y-PAT-592205C6BC00 |
| Unassigned | readable/valid-lang | AccessLint | 65 | 65 | A11Y-PAT-5D8CE19A1FE4 |
| Links (link) | native-label | Semantica11y | 65 | 65 | A11Y-PAT-7B3833541872 |
| Links (link) | native-label | Semantica11y | 65 | 65 | A11Y-PAT-92C90F835BA6 |
| Links (link) | native-label | Semantica11y | 65 | 65 | A11Y-PAT-95EDAFB8EA0C |
| Unassigned | svg-img-alt | axe-core | 65 | 65 | A11Y-PAT-98A5895161C8 |
| Form controls (form-control) | missing-form-labels | Semantica11y | 65 | 65 | A11Y-PAT-C1CC3BC5FF03 |
| Links (link) | text-alternatives/svg-img-alt | AccessLint | 65 | 65 | A11Y-PAT-EFFD8FE28C15 |
| Unassigned | readable/valid-lang | AccessLint | 65 | 65 | A11Y-PAT-FAFE863A7B3D |
| Links (link) | native-label | Semantica11y | 37 | 37 | A11Y-PAT-135A72D04C0E |
| Unassigned | aria-structure | Semantica11y | 32 | 1 | A11Y-PAT-96DC0F989A1C |
| Document/page-level (document) | meta-refresh | axe-core | 30 | 13 | A11Y-PAT-3B89D17A30F4 |
| Lists (list) | aria-structure | Semantica11y | 25 | 1 | A11Y-PAT-AB5E75C78311 |

_Showing the first 20 of 211 patterns; see `patterns.csv` for all rows._

## 📊 Detailed Results

Complete scan results for all tested pages:

| Submitted URL | Final URL | Status | HTTP | Redirected | Time (ms) | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Duplicates | Notes |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| https://london.gov.uk/ | https://www.london.gov.uk/ | OK | 200 | yes | 17157 | 1 | 0 | 0 | 9 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, distinguishable/line-height, landmarks/region, readable/valid-lang, text-alternatives/image-alt-words, text-alternatives/svg-img-alt |
| https://london.gov.uk/find-us-facebook | https://www.facebook.com/login/?next=https%3A%2F%2Fwww.facebook.com%2FOldOakParkRoyal%2F | OK | 200 | yes | 17086 | 2 | 0 | 0 | 0 | 1 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: page-has-heading-one |
| https://london.gov.uk/find-advice-and-support | https://www.london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services | FAIL | 403 | yes | 40172 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/warmer-homes-faqs/i-received-support-under-first-phase-warmer-homes-can-i-re-apply-phase-warmer-homes | https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant | FAIL | 403 | yes | 39554 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/programmes-strategies/accessibility | https://london.gov.uk/programmes-strategies/accessibility | FAIL | 403 | no | 39054 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/programmes-strategies/accessibility-statement-talk-london | https://london.gov.uk/programmes-strategies/accessibility-statement-talk-london | FAIL | 403 | no | 38983 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/finding-building-or-land | https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/finding-building-or-land | FAIL | 403 | no | 38727 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/find-affordable-home | https://homes.london.gov.uk/ | OK | 200 | yes | 33987 | 16 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: color-contrast, label-content-name-mismatch, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: adaptable/list-children, distinguishable/color-contrast, landmarks/region |
| https://london.gov.uk/find-course-london | https://www.london.gov.uk/programmes-strategies/jobs-and-skills/find-adult-learning-providers-near-me | FAIL | 403 | yes | 39351 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/find-healthy-school | https://www.london.gov.uk/programmes-strategies/education-and-youth/schools-success/schools-success-mapped | FAIL | 403 | yes | 39166 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/find-opportunities | https://www.london.gov.uk/programmes-strategies/volunteering/search/ | FAIL | 403 | yes | 39405 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/find-your-london-festival | https://www.london.gov.uk/events/2016-03-18/find-your-london/find-your-london-festival-map | FAIL | 404 | yes | 33175 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/programmes-strategies/accessibility/accessible-comms-policy | https://london.gov.uk/programmes-strategies/accessibility/accessible-comms-policy | FAIL | 403 | no | 38875 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services | https://london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services | FAIL | 403 | no | 38821 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/programmes-strategies/communities-and-social-justice/help-cost-living/income-and-budgeting/debt-help/where-find-debt-advice | https://london.gov.uk/programmes-strategies/communities-and-social-justice/help-cost-living/income-and-budgeting/debt-help/where-find-debt-advice | FAIL | 403 | no | 38745 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/programmes-strategies/education-and-youth/young-londoners/new-deal-young-people/find-resources-mentoring-programmes/mentoring-and-mental-health-support-programme-funding-2026-27 | https://london.gov.uk/programmes-strategies/education-and-youth/young-londoners/new-deal-young-people/find-resources-mentoring-programmes/mentoring-and-mental-health-support-programme-funding-2026-27 | FAIL | 403 | no | 38728 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/programmes-strategies/mayors-office-policing-and-crime/services-we-fund/supporting-victims-and-witnesses | https://london.gov.uk/programmes-strategies/mayors-office-policing-and-crime/services-we-fund/supporting-victims-and-witnesses | FAIL | 403 | no | 38774 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/what-affordable-home-and-how-can-i-find-one | https://www.london.gov.uk/programmes-strategies/housing-and-land | FAIL | 403 | yes | 38957 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall | https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall | OK | 200 | yes | 31074 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/workshop-findings | https://www.london.gov.uk/publications/festival-ideas-workshop-findings | OK | 200 | yes | 30846 | 10 | 0 | 0 | 16 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: empty-table-header, svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: adaptable/empty-table-header, distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here | https://www.london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here | OK | 200 | yes | 31047 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners | https://www.london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners | OK | 200 | yes | 30417 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there | https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there | OK | 200 | yes | 31218 | 2 | 0 | 0 | 8 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, navigable/heading-order, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring | https://www.london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring | OK | 200 | yes | 31600 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/city-hall-blog/where-find-best-londons-culture-online | https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online | OK | 200 | yes | 33330 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support | https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support | OK | 200 | yes | 30275 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/space-register | https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/space-register | FAIL | 403 | no | 38758 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/programmes-strategies/education-and-youth/healthy-early-years-london-and-healthy-schools-london/accessibility-statement-healthy-early-years-london-and-healthy-schools-london | https://london.gov.uk/programmes-strategies/education-and-youth/healthy-early-years-london-and-healthy-schools-london/accessibility-statement-healthy-early-years-london-and-healthy-schools-london | FAIL | 403 | no | 38671 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/warmer-homes-faqs/where-can-i-find-out-more-about-different-kinds-improvements | https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant | FAIL | 403 | yes | 39736 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting | https://www.london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting | OK | 200 | yes | 30440 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time | https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time | OK | 200 | yes | 29927 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/apply-access | https://www.london.gov.uk/media-centre | OK | 200 | yes | 30080 | 3 | 0 | 0 | 9 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, labels-and-names/duplicate-id-aria, landmarks/landmark-unique, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/apply-settled-status | https://www.gov.uk/settled-status-eu-citizens-families/applying-for-settled-status | OK | 200 | yes | 10219 | 3 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
| https://london.gov.uk/bookshop-sales-assistant | https://www.london.gov.uk/programmes-strategies/volunteering/resources-organisations-social-enterprises-and-charities/changes-team-london-volunteering-website-faqs | FAIL | 403 | yes | 39715 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/bus-services-436-and-452 | https://consultations.tfl.gov.uk/buses/436-452 | FAIL | 530 | yes | 27719 | 5 | 0 | 0 | 5 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: image-alt, landmark-one-main, meta-viewport, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/meta-viewport, landmarks/landmark-main, landmarks/region, text-alternatives/img-alt |
| https://london.gov.uk/contact-renew | https://www.london.gov.uk/user/login?destination=/programmes-and-strategies/environment-and-climate-change/energy/renew-0/contact-renew | OK | 200 | yes | 31491 | 1 | 0 | 0 | 2 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region |
| https://london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already | https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already | OK | 200 | yes | 31324 | 3 | 0 | 0 | 9 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, navigable/heading-order, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/covid-19-resources-and-services-your-language | https://www.london.gov.uk/covid-19-resources-and-services-your-language | OK | 200 | yes | 37698 | 2 | 0 | 0 | 9 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, navigable/heading-order, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/defending-londons-postal-service | https://www.london.gov.uk/defending-londons-postal-service | OK | 200 | yes | 33274 | 4 | 0 | 0 | 12 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: link-in-text-block, svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, distinguishable/link-in-text-block, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/download-full-report | https://www.london.gov.uk/sites/default/files/gla_smartlondon_report_web_3.pdf | OK | 200 | yes | 787 | 0 | 0 | 0 | 0 | 0 | Skipped (not requested) |
| https://london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students | https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students | OK | 200 | yes | 30896 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/lfb-reporting | https://data.london.gov.uk/dataset/lfb-financial-and-performance-reporting-201920-e7xqq | OK | 200 | yes | 32529 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, region |
| https://london.gov.uk/log-or-register | https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/non-road-mobile-machinery-register/login | FAIL | 404 | yes | 31031 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/national-careers-service | https://nationalcareers.service.gov.uk/ | OK | 200 | yes | 17371 | 3 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-allowed-attr, aria-prohibited-attr, button-name |
| https://london.gov.uk/pay-it-forward | https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/coronavirus-updates-and-guidance | FAIL | 403 | yes | 39378 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery | https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery | OK | 200 | yes | 31408 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/programmes-strategies/arts-and-culture/find-out-whats-useful-culture-websites | https://london.gov.uk/programmes-strategies/arts-and-culture/find-out-whats-useful-culture-websites | FAIL | 403 | no | 38680 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/register | https://london.gov.uk/register | FAIL | - | no | 263 | 0 | 0 | 0 | 0 | 0 | fetch failed |
| https://london.gov.uk/register-your-business | https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-businesses | FAIL | 403 | yes | 39224 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/register-your-interest | https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards | FAIL | 403 | yes | 39030 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/register-your-interest-1 | https://www.london.gov.uk/programmes-strategies/jobs-and-skills/mayors-construction-academy/register-interest | FAIL | 403 | yes | 38979 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/register-your-interest-2 | https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards | FAIL | 403 | yes | 39069 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/register-your-school | https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-schools | FAIL | 403 | yes | 38964 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/renew-programme | https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0 | FAIL | 404 | yes | 31388 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/report-landlord-or-agent | https://www.london.gov.uk/report-landlord-or-agent | FAIL | 404 | yes | 31225 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/reporting-hate-crime | https://www.london.gov.uk/programmes-strategies/mayors-office-policing-and-crime-mopac/mopac-guidance-and-resources/reporting-hate-crime | FAIL | 403 | yes | 39070 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/reports-and-toolkits | https://www.london.gov.uk/publications/reports-toolkits-and-best-practice-guides | FAIL | 404 | yes | 30889 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley | https://www.london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley | OK | 200 | yes | 30499 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/request-increase-frequency-481-bus | https://www.london.gov.uk/request-increase-frequency-481-bus | OK | 200 | yes | 30856 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale | https://www.london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale | OK | 200 | yes | 30637 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams | https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams | OK | 200 | yes | 30799 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction | https://www.london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction | OK | 200 | yes | 30576 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/request-reduce-speed-limit-roehampton-vale | https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale | OK | 200 | yes | 30647 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/request-reduce-speed-limit-roehampton-vale-0 | https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0 | OK | 200 | yes | 30558 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/request-replacement-bus-shelter-highbury-grange | https://www.london.gov.uk/request-replacement-bus-shelter-highbury-grange | OK | 200 | yes | 30381 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/request-restore-lost-southwark-police-officers | https://www.london.gov.uk/request-restore-lost-southwark-police-officers | OK | 200 | yes | 30790 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area | https://www.london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area | OK | 200 | yes | 30698 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/request-stop-conversion-premier-house | https://www.london.gov.uk/request-stop-conversion-premier-house | OK | 200 | yes | 30841 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/request-traffic-lights-charterhouse-street-junction | https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction | OK | 200 | yes | 30798 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout | https://www.london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout | OK | 200 | yes | 31068 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/safer-roads-request-chiswick | https://www.london.gov.uk/safer-roads-request-chiswick | OK | 200 | yes | 30724 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/step-free-access-rayners-lane-tube-station-request | https://www.london.gov.uk/step-free-access-rayners-lane-tube-station-request | OK | 200 | yes | 30709 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/traffic-congestion-report | https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion | OK | 200 | yes | 32931 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns | https://www.london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns | OK | 200 | yes | 30759 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall | https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall | OK | 200 | yes | 32556 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/boris-johnson/register-of-interests | https://www.london.gov.uk/boris-johnson/register-of-interests | OK | 200 | yes | 30907 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs | https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs | OK | 200 | yes | 31050 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/city-hall-blog/digital-service-standard-local-government | https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government | OK | 200 | yes | 31019 | 2 | 0 | 0 | 8 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, navigable/heading-order, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service | https://www.london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service | OK | 200 | yes | 32035 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund | https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund | OK | 200 | yes | 31899 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london | https://www.london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london | OK | 200 | yes | 31079 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/content/london-accessible-housing-register | https://www.london.gov.uk/content/london-accessible-housing-register | FAIL | 404 | yes | 30742 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/events/77-memorial-service-2023 | https://www.london.gov.uk/events/77-memorial-service-2023 | OK | 200 | yes | 30400 | 2 | 0 | 0 | 9 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, labels-and-names/duplicate-id-aria, landmarks/landmark-unique, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/events/77-memorial-service-2024 | https://www.london.gov.uk/events/77-memorial-service-2024 | OK | 200 | yes | 30071 | 2 | 0 | 0 | 9 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, labels-and-names/duplicate-id-aria, landmarks/landmark-unique, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/events/mayors-christmas-carol-service-2023 | https://www.london.gov.uk/events/mayors-christmas-carol-service-2023 | OK | 200 | yes | 31634 | 2 | 0 | 0 | 9 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, labels-and-names/duplicate-id-aria, landmarks/landmark-unique, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/events/mayors-christmas-carol-service-2024 | https://www.london.gov.uk/events/mayors-christmas-carol-service-2024 | OK | 200 | yes | 30745 | 2 | 0 | 0 | 10 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, labels-and-names/duplicate-id-aria, landmarks/landmark-unique, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/events/mayors-christmas-carol-service-2025 | https://www.london.gov.uk/events/mayors-christmas-carol-service-2025 | OK | 200 | yes | 30168 | 2 | 0 | 0 | 9 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, labels-and-names/duplicate-id-aria, landmarks/landmark-unique, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/events/remembrance-day-service-2023 | https://www.london.gov.uk/events/remembrance-day-service-2023 | OK | 200 | yes | 30869 | 2 | 0 | 0 | 9 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, labels-and-names/duplicate-id-aria, landmarks/landmark-unique, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/events/remembrance-day-service-2024 | https://www.london.gov.uk/events/remembrance-day-service-2024 | OK | 200 | yes | 30927 | 2 | 0 | 0 | 9 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, labels-and-names/duplicate-id-aria, landmarks/landmark-unique, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/events/remembrance-service-2025 | https://www.london.gov.uk/events/remembrance-service-2025 | OK | 200 | yes | 30529 | 2 | 0 | 0 | 9 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, labels-and-names/duplicate-id-aria, landmarks/landmark-unique, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/heidi-alexander/register-of-interests | https://www.london.gov.uk/heidi-alexander/register-of-interests | OK | 200 | yes | 15537 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/julia-slay/register-of-interests | https://www.london.gov.uk/julia-slay/register-of-interests | OK | 200 | yes | 21453 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/mayor-london/mayors-annual-report | https://www.london.gov.uk/mayor-london/mayors-annual-report | OK | 200 | yes | 25798 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/motions/70th-anniversary-national-health-service | https://www.london.gov.uk/motions/70th-anniversary-national-health-service | OK | 200 | yes | 26416 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment | https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment | OK | 200 | yes | 28610 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/motions/banking-services | https://www.london.gov.uk/motions/banking-services | OK | 200 | yes | 30383 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/motions/blair-peach-and-cass-report | https://www.london.gov.uk/motions/blair-peach-and-cass-report | OK | 200 | yes | 30697 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs | https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs | OK | 200 | yes | 31862 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/motions/coroner-report-cycling-fatalities | https://www.london.gov.uk/motions/coroner-report-cycling-fatalities | OK | 200 | yes | 31485 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/motions/coroner-report-cycling-fatalities-0 | https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0 | OK | 200 | yes | 31892 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |

## Detailed Failure Information (ALFA)

## Detailed Failure Information (axe)

### https://london.gov.uk/

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/find-us-facebook

#### Rule: [page-has-heading-one](https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-26
- Message: Page should contain a level-one heading
- HTML: `<html id="facebook" class="_9dls __fb-light-mode" lang="en" dir="ltr">`
- XPath: `#facebook`

### https://london.gov.uk/find-advice-and-support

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

### https://london.gov.uk/warmer-homes-faqs/i-received-support-under-first-phase-warmer-homes-can-i-re-apply-phase-warmer-homes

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

### https://london.gov.uk/programmes-strategies/accessibility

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

### https://london.gov.uk/programmes-strategies/accessibility-statement-talk-london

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

### https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/finding-building-or-land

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

### https://london.gov.uk/find-affordable-home

#### Rule: [color-contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<p>We use some essential cookies to make this website work.</p>`
- XPath: `p > p:nth-child(1)`

**Failure 2:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<p>We'd like to set additional cookies to understand how you use london.gov.uk, remember your settings and improve government services.</p>`
- XPath: `p > p:nth-child(2)`

**Failure 3:**
- First identified: 2026-12-12
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<p>We also use cookies set by other sites to help us deliver content from their services.</p>`
- XPath: `p:nth-child(3)`

#### Rule: [label-content-name-mismatch](https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-26
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="/properties/414568/" aria-label="View property details for 'Available' property at Parkside Triangle, Stafford Road, CR0 4GB" tabindex="0">`
- XPath: `.property-images > a[href="/properties/414568/"]`

**Failure 2:**
- First identified: 2026-12-26
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="/properties/780577/" aria-label="View property details for 'Available' property at FLAT 5 Triangle Court, 315 Camberwell New Road, SE5 0AT">`
- XPath: `.property-images > a[href="/properties/780577/"]`

**Failure 3:**
- First identified: 2026-12-26
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="/properties/652290/" aria-label="View property details for 'Available' property at London, Lambeth, SE11 5DE">`
- XPath: `.property-images > a[href="/properties/652290/"]`

**Failure 4:**
- First identified: 2026-12-26
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="/properties/781697/" aria-label="View property details for 'Available' property at London, Lambeth, SE11 5DE">`
- XPath: `.property-images > a[href="/properties/781697/"]`

**Failure 5:**
- First identified: 2026-12-26
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="/properties/652289/" aria-label="View property details for 'Available' property at London, Lambeth, SE11 5DE">`
- XPath: `.property-images > a[href="/properties/652289/"]`

*... and 5 more failures for this rule*

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="footer-locations-grid slide-toggle__child">`
- XPath: `.footer-locations-grid`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="https://www.sharetobuy.com/" aria-label="Share to Buy">`
- XPath: `a[aria-label="Share to Buy"]`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="footer-inline-nav inline-nav">`
- XPath: `.footer-inline-nav`

### https://london.gov.uk/find-course-london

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

### https://london.gov.uk/find-healthy-school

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

### https://london.gov.uk/find-opportunities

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

### https://london.gov.uk/find-your-london-festival

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/programmes-strategies/accessibility/accessible-comms-policy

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

### https://london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services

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

### https://london.gov.uk/programmes-strategies/communities-and-social-justice/help-cost-living/income-and-budgeting/debt-help/where-find-debt-advice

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

### https://london.gov.uk/programmes-strategies/education-and-youth/young-londoners/new-deal-young-people/find-resources-mentoring-programmes/mentoring-and-mental-health-support-programme-funding-2026-27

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

### https://london.gov.uk/programmes-strategies/mayors-office-policing-and-crime/services-we-fund/supporting-victims-and-witnesses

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

### https://london.gov.uk/what-affordable-home-and-how-can-i-find-one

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

### https://london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/workshop-findings

#### Rule: [empty-table-header](https://dequeuniversity.com/rules/axe/4.14/empty-table-header?application=playwright)
**Impact**: minor

**Failure 1:**
- First identified: 2026-12-12
- Message: Table header text should not be empty
- HTML: `<th>&nbsp;</th>`
- XPath: `tr:nth-child(2) > th`

**Failure 2:**
- First identified: 2026-12-12
- Message: Table header text should not be empty
- HTML: `<th>&nbsp;</th>`
- XPath: `tr:nth-child(3) > th`

**Failure 3:**
- First identified: 2026-12-12
- Message: Table header text should not be empty
- HTML: `<th>&nbsp;</th>`
- XPath: `tr:nth-child(5) > th`

**Failure 4:**
- First identified: 2026-12-12
- Message: Table header text should not be empty
- HTML: `<th>&nbsp;</th>`
- XPath: `tr:nth-child(6) > th`

**Failure 5:**
- First identified: 2026-12-12
- Message: Table header text should not be empty
- HTML: `<th>&nbsp;</th>`
- XPath: `tr:nth-child(7) > th`

*... and 4 more failures for this rule*

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Heading levels should only increase by one
- HTML: `<h4 id="by-karen-lawrence-commissioner-on-the-london-sustainable-development-commission">`
- XPath: `#by-karen-lawrence-commissioner-on-the-london-sustainable-development-commission`

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/city-hall-blog/where-find-best-londons-culture-online

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/space-register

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

### https://london.gov.uk/programmes-strategies/education-and-youth/healthy-early-years-london-and-healthy-schools-london/accessibility-statement-healthy-early-years-london-and-healthy-schools-london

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

### https://london.gov.uk/warmer-homes-faqs/where-can-i-find-out-more-about-different-kinds-improvements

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

### https://london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/apply-access

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<section class="u-space-y-6 u-p-6 sm:u-p-12 md:u-p-7 lg:u-p-8 xl:u-p-12 xl:u-p-11 xxl:u-p-10 u-bg-off-white has-light-bg" aria-labelledby="key-info-heading">`
- XPath: `.layout__region--first > .u-items-baseline.u-h-full > .layout__region.u-space-y-1.u-w-full > section`

**Failure 2:**
- First identified: 2026-12-12
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav>`
- XPath: `.layout__region--first > .u-items-baseline.u-h-full > .layout__region.u-space-y-1.u-w-full > section > nav`

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/apply-settled-status

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-19
- Message: All page content should be contained by landmarks
- HTML: `<a data-module="govuk-skip-link" class="gem-c-skip-link govuk-skip-link govuk-!-display-none-print" href="#content" data-govuk-skip-link-init="" data-govuk-skip-link-module-started="true">Skip to main content</a>`
- XPath: `.gem-c-skip-link.govuk-skip-link[href$="#content"]`

**Failure 2:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div data-module="ga4-link-tracker" class="gem-c-step-nav-header" title="Stay in the UK ('settled status'): step by step" data-ga4-link-tracker-module-started="true">`
- XPath: `.gem-c-step-nav-header`

**Failure 3:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<h2 class="gem-c-feedback__prompt-question">Is this page useful?</h2>`
- XPath: `.gem-c-feedback__prompt-question`

### https://london.gov.uk/bookshop-sales-assistant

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

### https://london.gov.uk/bus-services-436-and-452

#### Rule: [image-alt](https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright)
**Impact**: critical
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Images must have alternative text
- HTML: `<img src="data:image/svg+xml;b..." height="40">`
- XPath: `img`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Document should have one main landmark
- HTML: `<html lang="en" class="">`
- XPath: `html`

#### Rule: [meta-viewport](https://dequeuniversity.com/rules/axe/4.14/meta-viewport?application=playwright)
**Impact**: moderate
**WCAG**: [SC 1.4.4](https://www.w3.org/WAI/WCAG22/Understanding/resize-text) (Level AA)

**Failure 1:**
- First identified: 2026-12-12
- Message: Zooming and scaling must not be disabled
- HTML: `<meta name="viewport" content="width=device-width, initial-scale = 1.0, maximum-scale=1.0, user-scalable=no">`
- XPath: `meta[name="viewport"]`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="top-row">`
- XPath: `.top-row`

**Failure 2:**
- First identified: 2026-12-12
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: All page content should be contained by landmarks
- HTML: `<div id="full-width-content">`
- XPath: `#full-width-content`

### https://london.gov.uk/contact-renew

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<div class="rc-anchor-invisible-text"><span>protected by <strong>reCAPTCHA</strong></span><div class="rc-anchor-pt"></div></div>`
- XPath: `iframe[title="reCAPTCHA"]`

### https://london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Heading levels should only increase by one
- HTML: `<h3 class="h3">                     Related questions             </h3>`
- XPath: `.u-space-y-4 > h3`

**Failure 2:**
- First identified: 2026-12-12
- Message: Heading levels should only increase by one
- HTML: `<h5 class="h5">                     General             </h5>`
- XPath: `h5`

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/covid-19-resources-and-services-your-language

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Heading levels should only increase by one
- HTML: `<h3 class="u-py-3 u-px-5 u-bg-off-white h5">                     Filter results             </h3>`
- XPath: `.h5.u-bg-off-white.u-px-5`

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/defending-londons-postal-service

#### Rule: [link-in-text-block](https://dequeuniversity.com/rules/axe/4.14/link-in-text-block?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Links must be distinguishable without relying on color
- HTML: `<a href="https://www.london.g..." name="_ftnref3" style="margin: 0px; padding..." title="">`
- XPath: `a[name="_ftnref3"]`

**Failure 2:**
- First identified: 2026-12-12
- Message: Links must be distinguishable without relying on color
- HTML: `<a href="https://www.london.g..." name="_ftnref4" style="margin: 0px; padding..." title="">`
- XPath: `a[name="_ftnref4"]`

**Failure 3:**
- First identified: 2026-12-12
- Message: Links must be distinguishable without relying on color
- HTML: `<a href="https://www.london.g..." name="_ftn4" style="margin: 0px; padding..." title="">`
- XPath: `a[name="_ftn4"]`

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/lfb-reporting

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav data-slot="root" class="relative flex gap-1.5 [&>div]:min-w-0 justify-between items-stretch xl:-ml-[2px]" data-orientation="horizontal" dir="ltr" data-reka-navigation-menu="">`
- XPath: `.xl\:-ml-\[2px\]`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: All page content should be contained by landmarks
- HTML: `<a href="#skip-to-content" class="absolute -left-[9999px] top-0 z-100 opacity-0 py-2 px-4 bg-neutral-800 text-white focus:left-0 focus:opacity-100"> Skip to content </a>`
- XPath: `.-left-\[9999px\]`

### https://london.gov.uk/log-or-register

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/national-careers-service

#### Rule: [aria-allowed-attr](https://dequeuniversity.com/rules/axe/4.14/aria-allowed-attr?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must only use supported ARIA attributes
- HTML: `<a class="ytmVideoInfoVideoTitle" aria-level="2" href="https://www.youtube.com/watch?v=mjtvNFEtPQo"><span class="ytAttributedStringHost ytmVideoInfoLink ytAttributedStringWhiteSpaceNoWrap" style="">Market trader: Mattia's story</span></a>`
- XPath: `#homepagevideo`

#### Rule: [aria-prohibited-attr](https://dequeuniversity.com/rules/axe/4.14/aria-prohibited-attr?application=playwright)
**Impact**: serious
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Elements must only use permitted ARIA attributes
- HTML: `<div class="html5-video-player ytp-hide-controls ytp-exp-bottom-control-flexbox ytp-modern-caption ytp-livebadge-color unstarted-mode ytp-large-width-mode" tabindex="" id="movie_player" data-version="/s/player/e03ac44d/player_embed_tcl.vflset/en_US/base.js" aria-label="YouTube Video Player">`
- XPath: `#homepagevideo`

#### Rule: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: Buttons must have discernible text
- HTML: `<button class="ytmVideoInfoLink ytmVideoInfoChannelAvatar"><img class="ytCoreImageHost ytmVideoInfoChannelLogo ytCoreImageFillParentHeight ytCoreImageFillParentWidth ytCoreImageContentModeScaleAspectFill" alt="thumbnail-image" style="background-color: transparent;"></button>`
- XPath: `#homepagevideo`

### https://london.gov.uk/pay-it-forward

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

### https://london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/programmes-strategies/arts-and-culture/find-out-whats-useful-culture-websites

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

### https://london.gov.uk/register-your-business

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

### https://london.gov.uk/register-your-interest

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

### https://london.gov.uk/register-your-interest-1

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

### https://london.gov.uk/register-your-interest-2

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

### https://london.gov.uk/register-your-school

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

### https://london.gov.uk/renew-programme

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/report-landlord-or-agent

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/reporting-hate-crime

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

### https://london.gov.uk/reports-and-toolkits

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/request-increase-frequency-481-bus

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/request-reduce-speed-limit-roehampton-vale

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/request-reduce-speed-limit-roehampton-vale-0

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/request-replacement-bus-shelter-highbury-grange

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/request-restore-lost-southwark-police-officers

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/request-stop-conversion-premier-house

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/request-traffic-lights-charterhouse-street-junction

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/safer-roads-request-chiswick

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/step-free-access-rayners-lane-tube-station-request

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/traffic-congestion-report

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/boris-johnson/register-of-interests

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/city-hall-blog/digital-service-standard-local-government

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Heading levels should only increase by one
- HTML: `<h3 id="digital-service-design-in-central-government">Digital Service Design in central government</h3>`
- XPath: `#digital-service-design-in-central-government`

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/content/london-accessible-housing-register

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/events/77-memorial-service-2023

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<section class="u-space-y-6 u-p-6 sm:u-p-12 md:u-p-7 lg:u-p-8 xl:u-p-12 xl:u-p-11 xxl:u-p-10 u-bg-off-white has-light-bg" aria-labelledby="key-info-heading">`
- XPath: `.jump_links > section`

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/events/77-memorial-service-2024

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<section class="node--event u-space-y-6 u-p-6 sm:u-p-12 md:u-p-7 lg:u-p-8 xl:u-p-12 xl:u-p-11 xxl:u-p-10 u-bg-off-white has-light-bg" aria-labelledby="key-info-heading">`
- XPath: `.lg\:u-col-span-4 > section`

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/events/mayors-christmas-carol-service-2023

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<section class="node--event u-space-y-6 u-p-6 sm:u-p-12 md:u-p-7 lg:u-p-8 xl:u-p-12 xl:u-p-11 xxl:u-p-10 u-bg-off-white has-light-bg" aria-labelledby="key-info-heading">`
- XPath: `.lg\:u-col-span-4 > section`

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/events/mayors-christmas-carol-service-2024

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<section class="node--event u-space-y-6 u-p-6 sm:u-p-12 md:u-p-7 lg:u-p-8 xl:u-p-12 xl:u-p-11 xxl:u-p-10 u-bg-off-white has-light-bg" aria-labelledby="key-info-heading">`
- XPath: `.lg\:u-col-span-4 > .node--event`

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/events/mayors-christmas-carol-service-2025

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<section class="u-space-y-6 u-p-6 sm:u-p-12 md:u-p-7 lg:u-p-8 xl:u-p-12 xl:u-p-11 xxl:u-p-10 u-bg-off-white has-light-bg" aria-labelledby="key-info-heading">`
- XPath: `.jump_links > section`

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/events/remembrance-day-service-2023

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<section class="u-space-y-6 u-p-6 sm:u-p-12 md:u-p-7 lg:u-p-8 xl:u-p-12 xl:u-p-11 xxl:u-p-10 u-bg-off-white has-light-bg" aria-labelledby="key-info-heading">`
- XPath: `.jump_links > section`

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/events/remembrance-day-service-2024

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<section class="u-space-y-6 u-p-6 sm:u-p-12 md:u-p-7 lg:u-p-8 xl:u-p-12 xl:u-p-11 xxl:u-p-10 u-bg-off-white has-light-bg" aria-labelledby="key-info-heading">`
- XPath: `.jump_links > section`

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/events/remembrance-service-2025

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-12
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<section class="u-space-y-6 u-p-6 sm:u-p-12 md:u-p-7 lg:u-p-8 xl:u-p-12 xl:u-p-11 xxl:u-p-10 u-bg-off-white has-light-bg" aria-labelledby="key-info-heading">`
- XPath: `.jump_links > section`

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/heidi-alexander/register-of-interests

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-26
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/julia-slay/register-of-interests

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-26
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/mayor-london/mayors-annual-report

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-26
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/motions/70th-anniversary-national-health-service

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-26
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-26
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/motions/banking-services

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-26
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/motions/blair-peach-and-cass-report

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-26
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-26
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/motions/coroner-report-cycling-fatalities

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-26
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/motions/coroner-report-cycling-fatalities-0

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-26
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`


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

- axe failed on 2 page(s); its results are partial.
- AccessLint failed on 31 page(s); its results are partial.
- Frame and shadow-root coverage is bounded by each engine's own traversal. Findings inside frames may be attributed to the frame element in the top document.
- Every accepted page was scanned.

See the HTML report for the per-criterion coverage table and the manual assessment workspace.

## 🔗 Multi-engine evidence

Raw observations are never merged by this section. A correlated issue needs the same resolved target and a compatible failure mechanism.

- Raw engine observations: 686
- Correlated issues (2+ engines, same resolved target): 67
- Verified cross-engine equivalents: 0
- Equivalent but version-mismatched mappings: 67
- Inferred equivalents (no ACT mapping): 0
- Single-engine findings: 197
- Related but distinct findings: 0
- Target disagreements: 69
- Not comparable (different test conditions): 0
- Insufficient evidence (unresolved target or unmapped rule): 353

### Observations per page and engine

| Page | accesslint | axe |
|:---|---:---:|---:|
| https://www.london.gov.uk/publications/festival-ideas-workshop-findings | 16 | 10 |
| https://homes.london.gov.uk/ | 7 | 16 |
| https://www.london.gov.uk/defending-londons-postal-service | 12 | 4 |
| https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already | 9 | 3 |
| https://www.london.gov.uk/events/mayors-christmas-carol-service-2024 | 10 | 2 |
| https://www.london.gov.uk/media-centre | 9 | 3 |
| https://www.london.gov.uk/covid-19-resources-and-services-your-language | 9 | 2 |
| https://www.london.gov.uk/events/77-memorial-service-2023 | 9 | 2 |
| https://www.london.gov.uk/events/77-memorial-service-2024 | 9 | 2 |
| https://www.london.gov.uk/events/mayors-christmas-carol-service-2023 | 9 | 2 |
| https://www.london.gov.uk/events/mayors-christmas-carol-service-2025 | 9 | 2 |
| https://www.london.gov.uk/events/remembrance-day-service-2023 | 9 | 2 |
| https://www.london.gov.uk/events/remembrance-day-service-2024 | 9 | 2 |
| https://www.london.gov.uk/events/remembrance-service-2025 | 9 | 2 |
| https://consultations.tfl.gov.uk/buses/436-452 | 5 | 5 |
| https://www.london.gov.uk/ | 9 | 1 |
| https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government | 8 | 2 |
| https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there | 8 | 2 |
| https://www.london.gov.uk/boris-johnson/register-of-interests | 7 | 1 |
| https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs | 7 | 1 |
| https://www.london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here | 7 | 1 |
| https://www.london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners | 7 | 1 |
| https://www.london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service | 7 | 1 |
| https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund | 7 | 1 |
| https://www.london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london | 7 | 1 |

### Correlated findings

#### Non-text content lacks a text alternative — https://consultations.tfl.gov.uk/buses/436-452

- Target: `dom:v1:41493bc8d8decc3d87df4d61990d356c320e5353f417cd1254a206144fc6e70f:/html[1]/body[1]/div[1]/div[1]/img[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 23a2a8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/img-alt` | `div &gt; img` | css | `report.json#/results/34/accesslint/failures/0` |
| axe | `image-alt` | `img` | css | `report.json#/results/34/axe/failures/0` |

#### ACT b4f0c3 — https://consultations.tfl.gov.uk/buses/436-452

- Target: `dom:v1:41493bc8d8decc3d87df4d61990d356c320e5353f417cd1254a206144fc6e70f:/html[1]/head[1]/meta[2]` (resolved)
- Engines: AccessLint, axe
- ACT rules: b4f0c3
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `distinguishable/meta-viewport` | `head &gt; meta[name="viewport"]` | css | `report.json#/results/34/accesslint/failures/2` |
| AccessLint | `distinguishable/meta-viewport` | `head &gt; meta[name="viewport"]` | css | `report.json#/results/34/accesslint/failures/1` |
| axe | `meta-viewport` | `meta[name="viewport"]` | css | `report.json#/results/34/axe/failures/2` |

#### ACT 7d6734 — https://www.london.gov.uk/

- Target: `dom:v1:800dae8086b1324f74275c78f3c2e3974ed272cc991d84be4ddb4ed779e418bc:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/0/axe/failures/0` |
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/0/accesslint/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/boris-johnson/register-of-interests

- Target: `dom:v1:3d9a5af14db3e6b67dfcffad0834a283f3b0eb407d2c98089a428b20596c94b4:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/75/axe/failures/0` |
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/75/accesslint/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs

- Target: `dom:v1:ebb5902520c5d35a1e238388ff60e331afeacc4bc1790bc97ce238abf6481493:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/76/axe/failures/0` |
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/76/accesslint/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government

- Target: `dom:v1:c6069bae844ee0ac8488711c3e937c04e7d94f4925a683ba36cef3f268034489:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/77/accesslint/failures/0` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/77/axe/failures/1` |

#### ACT 7d6734 — https://www.london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here

- Target: `dom:v1:a89eeb1c4bdd41b1ccb16cb9de580046331c3cd98050f0bd1e05f087db06de0a:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/20/accesslint/failures/0` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/20/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners

- Target: `dom:v1:f0d03589940a00446173dd7694e26475269bb3c7e42a8798f6afa672f1d9b83a:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/21/axe/failures/0` |
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/21/accesslint/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there

- Target: `dom:v1:0bc7597651e7cb7d86888d664315538b7d6f027ef0b2abd3e0b1cb4964d5c93a:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/22/accesslint/failures/0` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/22/axe/failures/1` |

#### ACT 7d6734 — https://www.london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service

- Target: `dom:v1:eacd161c95658b9ce3f2ea389029af6cc4cfc7f3a2c9eb1adc01b0c3f44dbb7b:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/78/accesslint/failures/0` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/78/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund

- Target: `dom:v1:7d912b91a42a5af2ddd07a22321597661600ef758782c9200a1c1ebd3e55f8b8:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/79/axe/failures/0` |
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/79/accesslint/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london

- Target: `dom:v1:b6eaef34c5728b66bd1318c0e4c443b36293c3933a83e414f8fcb161917694b3:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/80/axe/failures/0` |
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/80/accesslint/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring

- Target: `dom:v1:02b08450b9292da61124dababd198771f9b6f8b331dad823d8b87791957176bf:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/23/axe/failures/0` |
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/23/accesslint/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online

- Target: `dom:v1:30bd26cd100dc9a0ada47dd31325ea022d771afddb0885ba608a17330c8f2c80:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/24/accesslint/failures/0` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/24/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/content/london-accessible-housing-register

- Target: `dom:v1:238d0d9c5906538bc50c51f0cd9a52d97870e74821b4d3900994d8f6695c1e96:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/81/axe/failures/0` |
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/81/accesslint/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already

- Target: `dom:v1:550de4163db3588fd1b7d254b5ab651b16657303f8250b85b32620c8a9c1b9cc:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/36/accesslint/failures/0` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/36/axe/failures/2` |

#### ACT 7d6734 — https://www.london.gov.uk/covid-19-resources-and-services-your-language

- Target: `dom:v1:3b9a6344776944889187d8a57c1a4653c5499b069dc670519f1c133ec0acb4e2:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/37/axe/failures/1` |
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/37/accesslint/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/defending-londons-postal-service

- Target: `dom:v1:15a86704cec8c873fc984c8e626d5410a833b492edab0e581ada36335bdd52fc:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/38/axe/failures/3` |
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/38/accesslint/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/events/2016-03-18/find-your-london/find-your-london-festival-map

- Target: `dom:v1:7e76599920bc2337ab39ab736a790a1179b7bfcdd6059769f37efd73df01678a:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/11/accesslint/failures/0` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/11/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/events/77-memorial-service-2023

- Target: `dom:v1:5e2ff85b5f9fdcf9fe59d9fef35144b49848225a766416af64d48d98b72cb7fe:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/82/accesslint/failures/0` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/82/axe/failures/1` |

#### ACT 7d6734 — https://www.london.gov.uk/events/77-memorial-service-2024

- Target: `dom:v1:91bf22b2c796506edb8d5310e6c3122ce729eb074ba1a786d3886e347cd578f7:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/83/accesslint/failures/0` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/83/axe/failures/1` |

#### ACT 7d6734 — https://www.london.gov.uk/events/mayors-christmas-carol-service-2023

- Target: `dom:v1:6a04dccc2adc0d568faf28a47b302c431f497a854051a3c2a7837303110f08fe:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/84/axe/failures/1` |
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/84/accesslint/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/events/mayors-christmas-carol-service-2024

- Target: `dom:v1:2c4e183f329f71c8047cbf8e280af77ab3548e015da5cbe2f5762c7ceb1cfb31:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/85/accesslint/failures/0` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/85/axe/failures/1` |

#### ACT 7d6734 — https://www.london.gov.uk/events/mayors-christmas-carol-service-2025

- Target: `dom:v1:36ed387c53a5058f318e346cfac4011c436ef5fe8f550ee2e81b2f50fefae443:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/86/axe/failures/1` |
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/86/accesslint/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/events/remembrance-day-service-2023

- Target: `dom:v1:e4fbaaa30b7d8081153050848b6976d625b32bfe70b319c7a2a9c007edee3007:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/87/axe/failures/1` |
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/87/accesslint/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/events/remembrance-day-service-2024

- Target: `dom:v1:60947c951cf5b31ffea07745e7bfbc0df80e7ec2fd49646d979e492b50281337:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/88/axe/failures/1` |
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/88/accesslint/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/events/remembrance-service-2025

- Target: `dom:v1:c208f6f1f709f937279b28c1b607abb0578905bd9c1a9bef4d7b6c39c242000f:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/89/axe/failures/1` |
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/89/accesslint/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/heidi-alexander/register-of-interests

- Target: `dom:v1:c72bec7536b8265bfa41633830742c776196580125b503ce76fbb58b4b39d041:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/90/axe/failures/0` |
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/90/accesslint/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students

- Target: `dom:v1:d0bead365d56183e2d2db124f97f789b2ff108698e9658d5ca1fb67b0e6835cb:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/40/accesslint/failures/0` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/40/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/julia-slay/register-of-interests

- Target: `dom:v1:49172f4680985f4a407c89b60703e8440f7d8fa5b9645d77b263fbe433a9c30f:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/91/axe/failures/0` |
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/91/accesslint/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/mayor-london/mayors-annual-report

- Target: `dom:v1:134ceca16c0a5f47cbc743692451ee14785c76eb1f4f8dad2a2c65722c366958:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/92/axe/failures/0` |
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/92/accesslint/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/media-centre

- Target: `dom:v1:e65b4dc8b291ca8a534bb8b45c2f6a7202aceb2faf290763d60cbf7f0ad208e6:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/31/axe/failures/2` |
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/31/accesslint/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/motions/70th-anniversary-national-health-service

- Target: `dom:v1:2c5e0362b5af7cb53d6dd58164d5ac5917513b75711f8633bef690a285752fc4:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/93/accesslint/failures/0` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/93/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment

- Target: `dom:v1:63460b53f2fb58e1acca6e43dd5a5b0d0123574a07284e1fc64afad5289c3fd7:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/94/axe/failures/0` |
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/94/accesslint/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/motions/banking-services

- Target: `dom:v1:a02d3b56a9b1a5980c50dbda39616095ca7ef8ed99cbfe01f8bc2f2ccd0036f1:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/95/axe/failures/0` |
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/95/accesslint/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/motions/blair-peach-and-cass-report

- Target: `dom:v1:d51d9e1faf44a4ede0e6e53ca6cc9310cb6babc0f3ab668498bc47284bc21fde:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/96/axe/failures/0` |
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/96/accesslint/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs

- Target: `dom:v1:cd69470f1a2738e5043fc8c6da487b6827531e5da3d6ed05a09aab2e60650faf:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/97/accesslint/failures/0` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/97/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0

- Target: `dom:v1:28118daf6d715ac5dbb179d5be1d69fa1e107980f96364821dab91b58eb83baf:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/99/accesslint/failures/0` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/99/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities

- Target: `dom:v1:7721a7384455527dca7bc7c4742364df3c83019183df30e2aba644a1614bef4e:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/98/axe/failures/0` |
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/98/accesslint/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support

- Target: `dom:v1:0ebcd8b9c6974382f10e8e8b7bd1384c1290fb65ec0587c9492dc70bd38e4033:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/25/axe/failures/0` |
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/25/accesslint/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0

- Target: `dom:v1:ffda861740489c72e5783810ae7e58e75caf062bd816f2169ea455529030ec6e:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/53/accesslint/failures/0` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/53/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/non-road-mobile-machinery-register/login

- Target: `dom:v1:c3620e78ce5e21edec67c80217c7cdd6eae4fb708b228a80ee533a6b56a5586d:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/42/axe/failures/0` |
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/42/accesslint/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery

- Target: `dom:v1:8c1daa11055abf747999e6865fd48ba755e89e1c6ec79cad79213ea9d6dccaba:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/45/axe/failures/0` |
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/45/accesslint/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/publications/festival-ideas-workshop-findings

- Target: `dom:v1:e31c0f6492951a528fdcca576c01fd02cc89921d9d590e497b0bc5e2c217a0c9:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/19/accesslint/failures/0` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/19/axe/failures/9` |

#### ACT 7d6734 — https://www.london.gov.uk/publications/reports-toolkits-and-best-practice-guides

- Target: `dom:v1:f55c7b60c01c172c90285aaf4b60610cde8364febbea2436f80aeb2e87e699b6:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/56/accesslint/failures/0` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/56/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/report-landlord-or-agent

- Target: `dom:v1:6f64ee589597341394c9196cd3cd9f322315712e1a6c7ccd71d8c54da24b3c51:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/54/accesslint/failures/0` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/54/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley

- Target: `dom:v1:ca54057540ee589a8dc1d1a21036f215520f486376599fe668e621300c58b613:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/57/accesslint/failures/0` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/57/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/request-increase-frequency-481-bus

- Target: `dom:v1:0cde1d7678979953015ba7cf790590fa4a57b787e4dddef2ad39725b3da9079c:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/58/axe/failures/0` |
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/58/accesslint/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale

- Target: `dom:v1:62d3f45184378691a1f5fd705c9ee39c0783f5852c9c89c80f1656050d9feeb2:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/59/accesslint/failures/0` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/59/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams

- Target: `dom:v1:05712a3d5bbc8596529dae0720303683a6b2831447f5c2fec99ac42847104226:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/60/accesslint/failures/0` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/60/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction

- Target: `dom:v1:4f3b9fb4765ae54b273a19ce92212e3d0156405bdfab32cf7010f7493174ed98:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/61/axe/failures/0` |
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/61/accesslint/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0

- Target: `dom:v1:4744e519172be2a11bc3198df94a200481829ff277ad6629c23de1a66c156a6b:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/63/accesslint/failures/0` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/63/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale

- Target: `dom:v1:e9d352662e28ba16f00455f9e5c18dc89bba9cc00b11a5caabdc8c7816594094:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/62/accesslint/failures/0` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/62/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/request-replacement-bus-shelter-highbury-grange

- Target: `dom:v1:4e120806cfb34d9b1790ef12600a06ee8c4042d027e5d6fd5e168fafe30bc03e:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/64/axe/failures/0` |
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/64/accesslint/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/request-restore-lost-southwark-police-officers

- Target: `dom:v1:6ec900b9209da77ad8893b95f3728c3969b91851ee2da1366020ccf8ec151507:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/65/accesslint/failures/0` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/65/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area

- Target: `dom:v1:413960f45df6a94cd7e60953f90e4cbaf09e9715e6d4e9863559bc150c6ff7ba:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/66/accesslint/failures/0` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/66/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/request-stop-conversion-premier-house

- Target: `dom:v1:ad619b29c2b170a09b8a3a928e0aa9a7556ebe5c834e92a607af494ef94ac5d9:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/67/axe/failures/0` |
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/67/accesslint/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction

- Target: `dom:v1:91ccc848b3d191f4f46ca56b50d03b024aa7b6898173e948426989a87c870037:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/68/accesslint/failures/0` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/68/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout

- Target: `dom:v1:9c8a07df52d4931bbbff909670982cafb0cdc60079fc24ae3147f5eeec334e0b:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/69/axe/failures/0` |
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/69/accesslint/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/safer-roads-request-chiswick

- Target: `dom:v1:29d1f2d7af5a3aaa9daffa4bd17cba75fdd638b09b2a2a8be62636c06e238012:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/70/axe/failures/0` |
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/70/accesslint/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/step-free-access-rayners-lane-tube-station-request

- Target: `dom:v1:dd5195a8f59ed138367a583f1d48a89685e3dd7a2e192e4e47734ff2549cb9a1:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/71/accesslint/failures/0` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/71/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns

- Target: `dom:v1:36a1206421acad7dfa5a92e70a89ae45c593344f828154ed094d71dd9c9d444a:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/73/axe/failures/0` |
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/73/accesslint/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall

- Target: `dom:v1:9791ad2fc63cfc4e863ace8d280a864846da7cdb9f380e5ef07ae49142370f30:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/18/axe/failures/0` |
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/18/accesslint/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall

- Target: `dom:v1:0cbdcf0506e258332278bded0df99bf2d83815ba7b3a06c55121fa54e72332e2:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/74/accesslint/failures/0` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/74/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting

- Target: `dom:v1:e2f050c4cb8a05d35383a3eacc3154ea54a345d727b0dd4ad899e57265238b99:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/29/accesslint/failures/0` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/29/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion

- Target: `dom:v1:283959a17e942e9fd22447d018957984e06422c316c7d8cdfd89c4385a3c3053:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/72/axe/failures/0` |
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/72/accesslint/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time

- Target: `dom:v1:9b187dd87433447a8ebf3cae022392eeeb7f728a1bba270b4283a432ae063ef9:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: AccessLint, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/svg-img-alt` | `a[href="https://www.linkedin.com/company/greater-london-authority/"] &gt; div &gt; svg` | css | `report.json#/results/30/accesslint/failures/0` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/30/axe/failures/0` |

### Single-engine findings

One engine reported each of these on a target no other engine reported at the same time. Silence is not a pass; these are review candidates, not confirmed misses.

- ACT afw4f7 — https://www.london.gov.uk/events/remembrance-day-service-2024
  - Target: `dom:v1:60947c951cf5b31ffea07745e7bfbc0df80e7ec2fd49646d979e492b50281337:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs
  - Target: `dom:v1:cd69470f1a2738e5043fc8c6da487b6827531e5da3d6ed05a09aab2e60650faf:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/space-register
  - Target: `dom:v1:750b84f3b123f3ebcd96b73b3233d850d6cb0cc4acb50aae050c536fa9eccccd:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/covid-19-resources-and-services-your-language
  - Target: `dom:v1:3b9a6344776944889187d8a57c1a4653c5499b069dc670519f1c133ec0acb4e2:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2ee8b8 — https://homes.london.gov.uk/
  - Target: `dom:v1:c4bf5a0d96384dc69e059965f7a76a5b4401df3850d61fe9b353779190bb1c10:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[3]/div[1]/div[1]/a[1]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.london.gov.uk/events/mayors-christmas-carol-service-2023
  - Target: `dom:v1:6a04dccc2adc0d568faf28a47b302c431f497a854051a3c2a7837303110f08fe:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/education-and-youth/schools-success/schools-success-mapped
  - Target: `dom:v1:cffea8501785f971fa028e158c92e187527cca389565000fb1d387bbaa927c2e:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0
  - Target: `dom:v1:4744e519172be2a11bc3198df94a200481829ff277ad6629c23de1a66c156a6b:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://london.gov.uk/programmes-strategies/accessibility/accessible-comms-policy
  - Target: `dom:v1:dbb1fbd636190bdc57bb88f6cd24b683461a4c539167d47a84818ab26b58a6d8:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/content/london-accessible-housing-register
  - Target: `dom:v1:238d0d9c5906538bc50c51f0cd9a52d97870e74821b4d3900994d8f6695c1e96:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment
  - Target: `dom:v1:63460b53f2fb58e1acca6e43dd5a5b0d0123574a07284e1fc64afad5289c3fd7:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/events/mayors-christmas-carol-service-2024
  - Target: `dom:v1:2c4e183f329f71c8047cbf8e280af77ab3548e015da5cbe2f5762c7ceb1cfb31:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://london.gov.uk/programmes-strategies/education-and-youth/young-londoners/new-deal-young-people/find-resources-mentoring-programmes/mentoring-and-mental-health-support-programme-funding-2026-27
  - Target: `dom:v1:22296926c17c709b3262c400e0616d9f4aa3d207441271a489efff6605ec3849:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns
  - Target: `dom:v1:36a1206421acad7dfa5a92e70a89ae45c593344f828154ed094d71dd9c9d444a:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs
  - Target: `dom:v1:ebb5902520c5d35a1e238388ff60e331afeacc4bc1790bc97ce238abf6481493:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/events/remembrance-day-service-2024
  - Target: `dom:v1:60947c951cf5b31ffea07745e7bfbc0df80e7ec2fd49646d979e492b50281337:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-businesses
  - Target: `dom:v1:e1ffc3e4eeed06d27fe51d5134ca9421736764ac2817467d2507fc96a4d863af:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/events/2016-03-18/find-your-london/find-your-london-festival-map
  - Target: `dom:v1:7e76599920bc2337ab39ab736a790a1179b7bfcdd6059769f37efd73df01678a:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/julia-slay/register-of-interests
  - Target: `dom:v1:49172f4680985f4a407c89b60703e8440f7d8fa5b9645d77b263fbe433a9c30f:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time
  - Target: `dom:v1:9b187dd87433447a8ebf3cae022392eeeb7f728a1bba270b4283a432ae063ef9:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2ee8b8 — https://homes.london.gov.uk/
  - Target: `dom:v1:c4bf5a0d96384dc69e059965f7a76a5b4401df3850d61fe9b353779190bb1c10:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[2]/div[1]/div[1]/a[1]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant
  - Target: `dom:v1:35fe2ba7bb375dc2118ae0ba5fedc0b0a945f8238a05cf30b0987aec92e567ff:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there
  - Target: `dom:v1:0bc7597651e7cb7d86888d664315538b7d6f027ef0b2abd3e0b1cb4964d5c93a:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2ee8b8 — https://homes.london.gov.uk/
  - Target: `dom:v1:c4bf5a0d96384dc69e059965f7a76a5b4401df3850d61fe9b353779190bb1c10:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[4]/div[1]/div[1]/a[1]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.london.gov.uk/
  - Target: `dom:v1:800dae8086b1324f74275c78f3c2e3974ed272cc991d84be4ddb4ed779e418bc:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/events/2016-03-18/find-your-london/find-your-london-festival-map
  - Target: `dom:v1:7e76599920bc2337ab39ab736a790a1179b7bfcdd6059769f37efd73df01678a:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale
  - Target: `dom:v1:e9d352662e28ba16f00455f9e5c18dc89bba9cc00b11a5caabdc8c7816594094:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
  - Target: `dom:v1:e31c0f6492951a528fdcca576c01fd02cc89921d9d590e497b0bc5e2c217a0c9:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities
  - Target: `dom:v1:7721a7384455527dca7bc7c4742364df3c83019183df30e2aba644a1614bef4e:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns
  - Target: `dom:v1:36a1206421acad7dfa5a92e70a89ae45c593344f828154ed094d71dd9c9d444a:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/motions/blair-peach-and-cass-report
  - Target: `dom:v1:d51d9e1faf44a4ede0e6e53ca6cc9310cb6babc0f3ab668498bc47284bc21fde:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-schools
  - Target: `dom:v1:b9478fd8e23276fa4a5f997b414b322fc80740bc714a10e4fecd94d428cfabfb:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/events/mayors-christmas-carol-service-2024
  - Target: `dom:v1:2c4e183f329f71c8047cbf8e280af77ab3548e015da5cbe2f5762c7ceb1cfb31:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2ee8b8 — https://homes.london.gov.uk/
  - Target: `dom:v1:c4bf5a0d96384dc69e059965f7a76a5b4401df3850d61fe9b353779190bb1c10:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/a[1]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/mayors-office-policing-and-crime-mopac/mopac-guidance-and-resources/reporting-hate-crime
  - Target: `dom:v1:fded3b90d497b08252f367804a3297c2faac763975eaf6b9799560b058ea451c:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/media-centre
  - Target: `dom:v1:e65b4dc8b291ca8a534bb8b45c2f6a7202aceb2faf290763d60cbf7f0ad208e6:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://london.gov.uk/programmes-strategies/accessibility/accessible-comms-policy
  - Target: `dom:v1:dbb1fbd636190bdc57bb88f6cd24b683461a4c539167d47a84818ab26b58a6d8:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/request-stop-conversion-premier-house
  - Target: `dom:v1:ad619b29c2b170a09b8a3a928e0aa9a7556ebe5c834e92a607af494ef94ac5d9:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time
  - Target: `dom:v1:9b187dd87433447a8ebf3cae022392eeeb7f728a1bba270b4283a432ae063ef9:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-replacement-bus-shelter-highbury-grange
  - Target: `dom:v1:4e120806cfb34d9b1790ef12600a06ee8c4042d027e5d6fd5e168fafe30bc03e:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/report-landlord-or-agent
  - Target: `dom:v1:6f64ee589597341394c9196cd3cd9f322315712e1a6c7ccd71d8c54da24b3c51:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction
  - Target: `dom:v1:4f3b9fb4765ae54b273a19ce92212e3d0156405bdfab32cf7010f7493174ed98:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/mayor-london/mayors-annual-report
  - Target: `dom:v1:134ceca16c0a5f47cbc743692451ee14785c76eb1f4f8dad2a2c65722c366958:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
  - Target: `dom:v1:e31c0f6492951a528fdcca576c01fd02cc89921d9d590e497b0bc5e2c217a0c9:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall
  - Target: `dom:v1:0cbdcf0506e258332278bded0df99bf2d83815ba7b3a06c55121fa54e72332e2:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT 5c01ea — https://nationalcareers.service.gov.uk/
  - Target: `dom:v1:30dadd1158383ed17be03c0f1860c61b16ef3ae8e3982d34998b0cc41b4c0887:/html[1]/body[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/iframe[1]`
  - Only engine: axe (aria-allowed-attr)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
  - Frame-scoped: reported inside a nested document (#homepagevideo &gt; .ytmVideoInfoVideoTitle). Other engines may not scan frames, so their silence is not a missed detection.
- ACT afw4f7 — https://www.london.gov.uk/events/77-memorial-service-2023
  - Target: `dom:v1:5e2ff85b5f9fdcf9fe59d9fef35144b49848225a766416af64d48d98b72cb7fe:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/events/remembrance-day-service-2023
  - Target: `dom:v1:e4fbaaa30b7d8081153050848b6976d625b32bfe70b319c7a2a9c007edee3007:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/report-landlord-or-agent
  - Target: `dom:v1:6f64ee589597341394c9196cd3cd9f322315712e1a6c7ccd71d8c54da24b3c51:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/publications/reports-toolkits-and-best-practice-guides
  - Target: `dom:v1:f55c7b60c01c172c90285aaf4b60610cde8364febbea2436f80aeb2e87e699b6:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support
  - Target: `dom:v1:0ebcd8b9c6974382f10e8e8b7bd1384c1290fb65ec0587c9492dc70bd38e4033:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs
  - Target: `dom:v1:cd69470f1a2738e5043fc8c6da487b6827531e5da3d6ed05a09aab2e60650faf:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting
  - Target: `dom:v1:e2f050c4cb8a05d35383a3eacc3154ea54a345d727b0dd4ad899e57265238b99:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT 97a4e1 — https://nationalcareers.service.gov.uk/
  - Target: `dom:v1:30dadd1158383ed17be03c0f1860c61b16ef3ae8e3982d34998b0cc41b4c0887:/html[1]/body[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/iframe[1]`
  - Only engine: axe (button-name)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
  - Frame-scoped: reported inside a nested document (#homepagevideo &gt; .ytmVideoInfoChannelAvatar). Other engines may not scan frames, so their silence is not a missed detection.
- ACT bc659a — https://london.gov.uk/programmes-strategies/arts-and-culture/find-out-whats-useful-culture-websites
  - Target: `dom:v1:105f9700c1a3a36358e150493caf106d31f2f15093681b99d0596991473781b4:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/events/remembrance-service-2025
  - Target: `dom:v1:c208f6f1f709f937279b28c1b607abb0578905bd9c1a9bef4d7b6c39c242000f:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government
  - Target: `dom:v1:c6069bae844ee0ac8488711c3e937c04e7d94f4925a683ba36cef3f268034489:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/jobs-and-skills/find-adult-learning-providers-near-me
  - Target: `dom:v1:0f676ae08a0a92b363fca77e5588e6c3f286e9f863d12a9025153d180def5e87:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT bc659a — https://london.gov.uk/programmes-strategies/mayors-office-policing-and-crime/services-we-fund/supporting-victims-and-witnesses
  - Target: `dom:v1:a4512d6dfbe5342340b238fa2cc6035670e672c9096f10de1b33ef9a3746fc6f:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/step-free-access-rayners-lane-tube-station-request
  - Target: `dom:v1:dd5195a8f59ed138367a583f1d48a89685e3dd7a2e192e4e47734ff2549cb9a1:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities
  - Target: `dom:v1:7721a7384455527dca7bc7c4742364df3c83019183df30e2aba644a1614bef4e:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area
  - Target: `dom:v1:413960f45df6a94cd7e60953f90e4cbaf09e9715e6d4e9863559bc150c6ff7ba:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT 5c01ea — https://nationalcareers.service.gov.uk/
  - Target: `dom:v1:30dadd1158383ed17be03c0f1860c61b16ef3ae8e3982d34998b0cc41b4c0887:/html[1]/body[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/iframe[1]`
  - Only engine: axe (aria-prohibited-attr)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
  - Frame-scoped: reported inside a nested document (#homepagevideo &gt; #movie_player). Other engines may not scan frames, so their silence is not a missed detection.
- ACT afw4f7 — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/non-road-mobile-machinery-register/login
  - Target: `dom:v1:c3620e78ce5e21edec67c80217c7cdd6eae4fb708b228a80ee533a6b56a5586d:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/housing-and-land
  - Target: `dom:v1:30ae3862c1dbecc606fd66f286fba657a7b01c718cc1a7d5f9175c0bb696cd02:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/motions/banking-services
  - Target: `dom:v1:a02d3b56a9b1a5980c50dbda39616095ca7ef8ed99cbfe01f8bc2f2ccd0036f1:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://london.gov.uk/programmes-strategies/accessibility
  - Target: `dom:v1:27143bc43628532d6993525f3cfc282a40bdb1d069f0869b0ce6f08f9a6beb49:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant
  - Target: `dom:v1:2225f18baf70bc1274146082adabdc42ecd1457494439734ffc1b00be81eb96b:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/motions/banking-services
  - Target: `dom:v1:a02d3b56a9b1a5980c50dbda39616095ca7ef8ed99cbfe01f8bc2f2ccd0036f1:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale
  - Target: `dom:v1:e9d352662e28ba16f00455f9e5c18dc89bba9cc00b11a5caabdc8c7816594094:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students
  - Target: `dom:v1:d0bead365d56183e2d2db124f97f789b2ff108698e9658d5ca1fb67b0e6835cb:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service
  - Target: `dom:v1:eacd161c95658b9ce3f2ea389029af6cc4cfc7f3a2c9eb1adc01b0c3f44dbb7b:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/motions/70th-anniversary-national-health-service
  - Target: `dom:v1:2c5e0362b5af7cb53d6dd58164d5ac5917513b75711f8633bef690a285752fc4:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-restore-lost-southwark-police-officers
  - Target: `dom:v1:6ec900b9209da77ad8893b95f3728c3969b91851ee2da1366020ccf8ec151507:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london
  - Target: `dom:v1:b6eaef34c5728b66bd1318c0e4c443b36293c3933a83e414f8fcb161917694b3:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://london.gov.uk/programmes-strategies/accessibility
  - Target: `dom:v1:27143bc43628532d6993525f3cfc282a40bdb1d069f0869b0ce6f08f9a6beb49:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/jobs-and-skills/mayors-construction-academy/register-interest
  - Target: `dom:v1:e411704437f9711816ef34fcd64d3e4f2b6c9fb0ee2eaa2a2d36eeace16d4b5f:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here
  - Target: `dom:v1:a89eeb1c4bdd41b1ccb16cb9de580046331c3cd98050f0bd1e05f087db06de0a:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards
  - Target: `dom:v1:b623e638130b774f3573cc7493946bb8ae9e78c546fa546a6c75a0865e6bed4c:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://homes.london.gov.uk/
  - Target: `dom:v1:c4bf5a0d96384dc69e059965f7a76a5b4401df3850d61fe9b353779190bb1c10:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[2]/div[2]/ul[1]/li[3]/a[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/space-register
  - Target: `dom:v1:750b84f3b123f3ebcd96b73b3233d850d6cb0cc4acb50aae050c536fa9eccccd:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners
  - Target: `dom:v1:f0d03589940a00446173dd7694e26475269bb3c7e42a8798f6afa672f1d9b83a:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/content/london-accessible-housing-register
  - Target: `dom:v1:238d0d9c5906538bc50c51f0cd9a52d97870e74821b4d3900994d8f6695c1e96:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-increase-frequency-481-bus
  - Target: `dom:v1:0cde1d7678979953015ba7cf790590fa4a57b787e4dddef2ad39725b3da9079c:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction
  - Target: `dom:v1:91ccc848b3d191f4f46ca56b50d03b024aa7b6898173e948426989a87c870037:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0
  - Target: `dom:v1:ffda861740489c72e5783810ae7e58e75caf062bd816f2169ea455529030ec6e:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale
  - Target: `dom:v1:62d3f45184378691a1f5fd705c9ee39c0783f5852c9c89c80f1656050d9feeb2:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting
  - Target: `dom:v1:e2f050c4cb8a05d35383a3eacc3154ea54a345d727b0dd4ad899e57265238b99:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley
  - Target: `dom:v1:ca54057540ee589a8dc1d1a21036f215520f486376599fe668e621300c58b613:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area
  - Target: `dom:v1:413960f45df6a94cd7e60953f90e4cbaf09e9715e6d4e9863559bc150c6ff7ba:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards
  - Target: `dom:v1:57967ae678a730dd442b4dfaa066c15c43d8feaa2cdb8d37a2419c1457717862:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0
  - Target: `dom:v1:28118daf6d715ac5dbb179d5be1d69fa1e107980f96364821dab91b58eb83baf:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-stop-conversion-premier-house
  - Target: `dom:v1:ad619b29c2b170a09b8a3a928e0aa9a7556ebe5c834e92a607af494ef94ac5d9:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services
  - Target: `dom:v1:65e74eee3267a00312f849c27d534e356c5b395a96c91968d5baa017bcd26a91:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring
  - Target: `dom:v1:02b08450b9292da61124dababd198771f9b6f8b331dad823d8b87791957176bf:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://london.gov.uk/programmes-strategies/education-and-youth/healthy-early-years-london-and-healthy-schools-london/accessibility-statement-healthy-early-years-london-and-healthy-schools-london
  - Target: `dom:v1:544f96f8c0fdbb69ab160e183fcf159ac2b4143029c5d7c5549db62628af449c:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT bc659a — https://london.gov.uk/programmes-strategies/education-and-youth/young-londoners/new-deal-young-people/find-resources-mentoring-programmes/mentoring-and-mental-health-support-programme-funding-2026-27
  - Target: `dom:v1:22296926c17c709b3262c400e0616d9f4aa3d207441271a489efff6605ec3849:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/events/mayors-christmas-carol-service-2025
  - Target: `dom:v1:36ed387c53a5058f318e346cfac4011c436ef5fe8f550ee2e81b2f50fefae443:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/boris-johnson/register-of-interests
  - Target: `dom:v1:3d9a5af14db3e6b67dfcffad0834a283f3b0eb407d2c98089a428b20596c94b4:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already
  - Target: `dom:v1:550de4163db3588fd1b7d254b5ab651b16657303f8250b85b32620c8a9c1b9cc:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services
  - Target: `dom:v1:65e74eee3267a00312f849c27d534e356c5b395a96c91968d5baa017bcd26a91:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/events/remembrance-service-2025
  - Target: `dom:v1:c208f6f1f709f937279b28c1b607abb0578905bd9c1a9bef4d7b6c39c242000f:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout
  - Target: `dom:v1:9c8a07df52d4931bbbff909670982cafb0cdc60079fc24ae3147f5eeec334e0b:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall
  - Target: `dom:v1:0cbdcf0506e258332278bded0df99bf2d83815ba7b3a06c55121fa54e72332e2:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support
  - Target: `dom:v1:0ebcd8b9c6974382f10e8e8b7bd1384c1290fb65ec0587c9492dc70bd38e4033:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/mayor-london/mayors-annual-report
  - Target: `dom:v1:134ceca16c0a5f47cbc743692451ee14785c76eb1f4f8dad2a2c65722c366958:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online
  - Target: `dom:v1:30bd26cd100dc9a0ada47dd31325ea022d771afddb0885ba608a17330c8f2c80:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/jobs-and-skills/find-adult-learning-providers-near-me
  - Target: `dom:v1:0f676ae08a0a92b363fca77e5588e6c3f286e9f863d12a9025153d180def5e87:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/motions/70th-anniversary-national-health-service
  - Target: `dom:v1:2c5e0362b5af7cb53d6dd58164d5ac5917513b75711f8633bef690a285752fc4:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-increase-frequency-481-bus
  - Target: `dom:v1:0cde1d7678979953015ba7cf790590fa4a57b787e4dddef2ad39725b3da9079c:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/housing-and-land
  - Target: `dom:v1:30ae3862c1dbecc606fd66f286fba657a7b01c718cc1a7d5f9175c0bb696cd02:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant
  - Target: `dom:v1:2225f18baf70bc1274146082adabdc42ecd1457494439734ffc1b00be81eb96b:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT 2ee8b8 — https://homes.london.gov.uk/
  - Target: `dom:v1:c4bf5a0d96384dc69e059965f7a76a5b4401df3850d61fe9b353779190bb1c10:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[6]/div[1]/div[1]/a[1]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.london.gov.uk/motions/blair-peach-and-cass-report
  - Target: `dom:v1:d51d9e1faf44a4ede0e6e53ca6cc9310cb6babc0f3ab668498bc47284bc21fde:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall
  - Target: `dom:v1:9791ad2fc63cfc4e863ace8d280a864846da7cdb9f380e5ef07ae49142370f30:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards
  - Target: `dom:v1:57967ae678a730dd442b4dfaa066c15c43d8feaa2cdb8d37a2419c1457717862:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT bc659a — https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/finding-building-or-land
  - Target: `dom:v1:ec2c0f9c2cc32ba64dd51bc61c07d3848f672f5a51a00924724736e7a8a48ec3:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/publications/reports-toolkits-and-best-practice-guides
  - Target: `dom:v1:f55c7b60c01c172c90285aaf4b60610cde8364febbea2436f80aeb2e87e699b6:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale
  - Target: `dom:v1:62d3f45184378691a1f5fd705c9ee39c0783f5852c9c89c80f1656050d9feeb2:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion
  - Target: `dom:v1:283959a17e942e9fd22447d018957984e06422c316c7d8cdfd89c4385a3c3053:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/heidi-alexander/register-of-interests
  - Target: `dom:v1:c72bec7536b8265bfa41633830742c776196580125b503ce76fbb58b4b39d041:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0
  - Target: `dom:v1:4744e519172be2a11bc3198df94a200481829ff277ad6629c23de1a66c156a6b:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout
  - Target: `dom:v1:9c8a07df52d4931bbbff909670982cafb0cdc60079fc24ae3147f5eeec334e0b:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2ee8b8 — https://homes.london.gov.uk/
  - Target: `dom:v1:c4bf5a0d96384dc69e059965f7a76a5b4401df3850d61fe9b353779190bb1c10:/html[1]/body[1]/main[1]/div[3]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.london.gov.uk/events/mayors-christmas-carol-service-2023
  - Target: `dom:v1:6a04dccc2adc0d568faf28a47b302c431f497a854051a3c2a7837303110f08fe:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/events/mayors-christmas-carol-service-2025
  - Target: `dom:v1:36ed387c53a5058f318e346cfac4011c436ef5fe8f550ee2e81b2f50fefae443:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/events/77-memorial-service-2024
  - Target: `dom:v1:91bf22b2c796506edb8d5310e6c3122ce729eb074ba1a786d3886e347cd578f7:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/volunteering/search/
  - Target: `dom:v1:d980574ed8fadaa7cfce1ecce59b5594c7384d978ccac900f22326c4477af1d0:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/non-road-mobile-machinery-register/login
  - Target: `dom:v1:c3620e78ce5e21edec67c80217c7cdd6eae4fb708b228a80ee533a6b56a5586d:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs
  - Target: `dom:v1:ebb5902520c5d35a1e238388ff60e331afeacc4bc1790bc97ce238abf6481493:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards
  - Target: `dom:v1:b623e638130b774f3573cc7493946bb8ae9e78c546fa546a6c75a0865e6bed4c:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT bc659a — https://london.gov.uk/programmes-strategies/mayors-office-policing-and-crime/services-we-fund/supporting-victims-and-witnesses
  - Target: `dom:v1:a4512d6dfbe5342340b238fa2cc6035670e672c9096f10de1b33ef9a3746fc6f:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant
  - Target: `dom:v1:35fe2ba7bb375dc2118ae0ba5fedc0b0a945f8238a05cf30b0987aec92e567ff:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/events/remembrance-day-service-2023
  - Target: `dom:v1:e4fbaaa30b7d8081153050848b6976d625b32bfe70b319c7a2a9c007edee3007:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-businesses
  - Target: `dom:v1:e1ffc3e4eeed06d27fe51d5134ca9421736764ac2817467d2507fc96a4d863af:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall
  - Target: `dom:v1:9791ad2fc63cfc4e863ace8d280a864846da7cdb9f380e5ef07ae49142370f30:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/events/77-memorial-service-2024
  - Target: `dom:v1:91bf22b2c796506edb8d5310e6c3122ce729eb074ba1a786d3886e347cd578f7:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service
  - Target: `dom:v1:eacd161c95658b9ce3f2ea389029af6cc4cfc7f3a2c9eb1adc01b0c3f44dbb7b:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/julia-slay/register-of-interests
  - Target: `dom:v1:49172f4680985f4a407c89b60703e8440f7d8fa5b9645d77b263fbe433a9c30f:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/volunteering/search/
  - Target: `dom:v1:d980574ed8fadaa7cfce1ecce59b5594c7384d978ccac900f22326c4477af1d0:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams
  - Target: `dom:v1:05712a3d5bbc8596529dae0720303683a6b2831447f5c2fec99ac42847104226:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery
  - Target: `dom:v1:8c1daa11055abf747999e6865fd48ba755e89e1c6ec79cad79213ea9d6dccaba:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services
  - Target: `dom:v1:a3e436a567cccab652667781b26956b012a4b8002b9d55d499d7ffc6d084882f:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT 2ee8b8 — https://homes.london.gov.uk/
  - Target: `dom:v1:c4bf5a0d96384dc69e059965f7a76a5b4401df3850d61fe9b353779190bb1c10:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[7]/div[1]/div[1]/a[1]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there
  - Target: `dom:v1:0bc7597651e7cb7d86888d664315538b7d6f027ef0b2abd3e0b1cb4964d5c93a:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/heidi-alexander/register-of-interests
  - Target: `dom:v1:c72bec7536b8265bfa41633830742c776196580125b503ce76fbb58b4b39d041:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners
  - Target: `dom:v1:f0d03589940a00446173dd7694e26475269bb3c7e42a8798f6afa672f1d9b83a:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/finding-building-or-land
  - Target: `dom:v1:ec2c0f9c2cc32ba64dd51bc61c07d3848f672f5a51a00924724736e7a8a48ec3:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT 2ee8b8 — https://homes.london.gov.uk/
  - Target: `dom:v1:c4bf5a0d96384dc69e059965f7a76a5b4401df3850d61fe9b353779190bb1c10:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[5]/div[1]/div[1]/a[1]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0
  - Target: `dom:v1:28118daf6d715ac5dbb179d5be1d69fa1e107980f96364821dab91b58eb83baf:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://london.gov.uk/programmes-strategies/arts-and-culture/find-out-whats-useful-culture-websites
  - Target: `dom:v1:105f9700c1a3a36358e150493caf106d31f2f15093681b99d0596991473781b4:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund
  - Target: `dom:v1:7d912b91a42a5af2ddd07a22321597661600ef758782c9200a1c1ebd3e55f8b8:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/events/77-memorial-service-2023
  - Target: `dom:v1:5e2ff85b5f9fdcf9fe59d9fef35144b49848225a766416af64d48d98b72cb7fe:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://london.gov.uk/programmes-strategies/accessibility-statement-talk-london
  - Target: `dom:v1:ec3e421c8074a672bab665ad3c932724c0f7bbfc1fce22c5b6b68f5524536041:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/boris-johnson/register-of-interests
  - Target: `dom:v1:3d9a5af14db3e6b67dfcffad0834a283f3b0eb407d2c98089a428b20596c94b4:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online
  - Target: `dom:v1:30bd26cd100dc9a0ada47dd31325ea022d771afddb0885ba608a17330c8f2c80:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/volunteering/resources-organisations-social-enterprises-and-charities/changes-team-london-volunteering-website-faqs
  - Target: `dom:v1:1337d3e1d894bd6a7c7e76e5bd096e3016e2fe15d19be777e74f3d72d6149ab1:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/step-free-access-rayners-lane-tube-station-request
  - Target: `dom:v1:dd5195a8f59ed138367a583f1d48a89685e3dd7a2e192e4e47734ff2549cb9a1:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction
  - Target: `dom:v1:91ccc848b3d191f4f46ca56b50d03b024aa7b6898173e948426989a87c870037:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams
  - Target: `dom:v1:05712a3d5bbc8596529dae0720303683a6b2831447f5c2fec99ac42847104226:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://london.gov.uk/programmes-strategies/accessibility-statement-talk-london
  - Target: `dom:v1:ec3e421c8074a672bab665ad3c932724c0f7bbfc1fce22c5b6b68f5524536041:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery
  - Target: `dom:v1:8c1daa11055abf747999e6865fd48ba755e89e1c6ec79cad79213ea9d6dccaba:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/education-and-youth/schools-success/schools-success-mapped
  - Target: `dom:v1:cffea8501785f971fa028e158c92e187527cca389565000fb1d387bbaa927c2e:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley
  - Target: `dom:v1:ca54057540ee589a8dc1d1a21036f215520f486376599fe668e621300c58b613:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government
  - Target: `dom:v1:c6069bae844ee0ac8488711c3e937c04e7d94f4925a683ba36cef3f268034489:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here
  - Target: `dom:v1:a89eeb1c4bdd41b1ccb16cb9de580046331c3cd98050f0bd1e05f087db06de0a:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/covid-19-resources-and-services-your-language
  - Target: `dom:v1:3b9a6344776944889187d8a57c1a4653c5499b069dc670519f1c133ec0acb4e2:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://london.gov.uk/programmes-strategies/communities-and-social-justice/help-cost-living/income-and-budgeting/debt-help/where-find-debt-advice
  - Target: `dom:v1:17e8f1faea09b3f17525de59b20d29c0299fcbecb2fe96dc28b57812638f2869:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT bc659a — https://london.gov.uk/programmes-strategies/communities-and-social-justice/help-cost-living/income-and-budgeting/debt-help/where-find-debt-advice
  - Target: `dom:v1:17e8f1faea09b3f17525de59b20d29c0299fcbecb2fe96dc28b57812638f2869:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://homes.london.gov.uk/
  - Target: `dom:v1:c4bf5a0d96384dc69e059965f7a76a5b4401df3850d61fe9b353779190bb1c10:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[2]/div[2]/ul[1]/li[2]/a[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund
  - Target: `dom:v1:7d912b91a42a5af2ddd07a22321597661600ef758782c9200a1c1ebd3e55f8b8:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-replacement-bus-shelter-highbury-grange
  - Target: `dom:v1:4e120806cfb34d9b1790ef12600a06ee8c4042d027e5d6fd5e168fafe30bc03e:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://london.gov.uk/programmes-strategies/education-and-youth/healthy-early-years-london-and-healthy-schools-london/accessibility-statement-healthy-early-years-london-and-healthy-schools-london
  - Target: `dom:v1:544f96f8c0fdbb69ab160e183fcf159ac2b4143029c5d7c5549db62628af449c:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already
  - Target: `dom:v1:550de4163db3588fd1b7d254b5ab651b16657303f8250b85b32620c8a9c1b9cc:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/mayors-office-policing-and-crime-mopac/mopac-guidance-and-resources/reporting-hate-crime
  - Target: `dom:v1:fded3b90d497b08252f367804a3297c2faac763975eaf6b9799560b058ea451c:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/safer-roads-request-chiswick
  - Target: `dom:v1:29d1f2d7af5a3aaa9daffa4bd17cba75fdd638b09b2a2a8be62636c06e238012:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-schools
  - Target: `dom:v1:b9478fd8e23276fa4a5f997b414b322fc80740bc714a10e4fecd94d428cfabfb:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0
  - Target: `dom:v1:ffda861740489c72e5783810ae7e58e75caf062bd816f2169ea455529030ec6e:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services
  - Target: `dom:v1:a3e436a567cccab652667781b26956b012a4b8002b9d55d499d7ffc6d084882f:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/
  - Target: `dom:v1:800dae8086b1324f74275c78f3c2e3974ed272cc991d84be4ddb4ed779e418bc:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/jobs-and-skills/mayors-construction-academy/register-interest
  - Target: `dom:v1:e411704437f9711816ef34fcd64d3e4f2b6c9fb0ee2eaa2a2d36eeace16d4b5f:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/defending-londons-postal-service
  - Target: `dom:v1:15a86704cec8c873fc984c8e626d5410a833b492edab0e581ada36335bdd52fc:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion
  - Target: `dom:v1:283959a17e942e9fd22447d018957984e06422c316c7d8cdfd89c4385a3c3053:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring
  - Target: `dom:v1:02b08450b9292da61124dababd198771f9b6f8b331dad823d8b87791957176bf:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-restore-lost-southwark-police-officers
  - Target: `dom:v1:6ec900b9209da77ad8893b95f3728c3969b91851ee2da1366020ccf8ec151507:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students
  - Target: `dom:v1:d0bead365d56183e2d2db124f97f789b2ff108698e9658d5ca1fb67b0e6835cb:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/volunteering/resources-organisations-social-enterprises-and-charities/changes-team-london-volunteering-website-faqs
  - Target: `dom:v1:1337d3e1d894bd6a7c7e76e5bd096e3016e2fe15d19be777e74f3d72d6149ab1:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/coronavirus-updates-and-guidance
  - Target: `dom:v1:b2d2ee2b6d197357d44d7f11fa1abd742a1a88efe645eadfa3735f26bc76c870:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction
  - Target: `dom:v1:4f3b9fb4765ae54b273a19ce92212e3d0156405bdfab32cf7010f7493174ed98:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2ee8b8 — https://homes.london.gov.uk/
  - Target: `dom:v1:c4bf5a0d96384dc69e059965f7a76a5b4401df3850d61fe9b353779190bb1c10:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[8]/div[1]/div[1]/a[1]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/coronavirus-updates-and-guidance
  - Target: `dom:v1:b2d2ee2b6d197357d44d7f11fa1abd742a1a88efe645eadfa3735f26bc76c870:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/safer-roads-request-chiswick
  - Target: `dom:v1:29d1f2d7af5a3aaa9daffa4bd17cba75fdd638b09b2a2a8be62636c06e238012:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment
  - Target: `dom:v1:63460b53f2fb58e1acca6e43dd5a5b0d0123574a07284e1fc64afad5289c3fd7:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london
  - Target: `dom:v1:b6eaef34c5728b66bd1318c0e4c443b36293c3933a83e414f8fcb161917694b3:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2ee8b8 — https://homes.london.gov.uk/
  - Target: `dom:v1:c4bf5a0d96384dc69e059965f7a76a5b4401df3850d61fe9b353779190bb1c10:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[9]/div[1]/div[1]/a[1]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.london.gov.uk/media-centre
  - Target: `dom:v1:e65b4dc8b291ca8a534bb8b45c2f6a7202aceb2faf290763d60cbf7f0ad208e6:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/defending-londons-postal-service
  - Target: `dom:v1:15a86704cec8c873fc984c8e626d5410a833b492edab0e581ada36335bdd52fc:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.

### Native rules without an ACT mapping

These rules cannot be compared across engines yet. An engine that stays silent on an unmapped rule is not evidence that it passed.

| Engine | Native rule | Observations |
|---|---|---:|
| AccessLint | `landmarks/region` | 135 |
| axe | `landmark-unique` | 11 |
| AccessLint | `landmarks/landmark-unique` | 10 |
| axe | `region` | 10 |
| AccessLint | `adaptable/empty-table-header` | 9 |
| AccessLint | `labels-and-names/duplicate-id-aria` | 9 |
| axe | `empty-table-header` | 9 |
| AccessLint | `distinguishable/link-in-text-block` | 5 |
| AccessLint | `navigable/heading-order` | 5 |
| axe | `heading-order` | 5 |
| axe | `link-in-text-block` | 3 |
| AccessLint | `adaptable/list-children` | 1 |
| AccessLint | `landmarks/landmark-main` | 1 |
| AccessLint | `text-alternatives/image-alt-words` | 1 |
| axe | `landmark-one-main` | 1 |
| … | 1 more engine/rule pairs | |

### Target disagreements

- act:afw4f7 on https://www.london.gov.uk/events/remembrance-day-service-2024: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/covid-19-resources-and-services-your-language: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:2ee8b8 on https://homes.london.gov.uk/: 10 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/events/mayors-christmas-carol-service-2023: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/content/london-accessible-housing-register: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/events/mayors-christmas-carol-service-2024: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/events/2016-03-18/find-your-london/find-your-london-festival-map: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/julia-slay/register-of-interests: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:bc659a on https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/publications/festival-ideas-workshop-findings: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/motions/coroner-report-cycling-fatalities: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/motions/blair-peach-and-cass-report: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/media-centre: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/request-stop-conversion-premier-house: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/request-replacement-bus-shelter-highbury-grange: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/report-landlord-or-agent: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/mayor-london/mayors-annual-report: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/events/77-memorial-service-2023: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/events/remembrance-day-service-2023: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/publications/reports-toolkits-and-best-practice-guides: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/events/remembrance-service-2025: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/step-free-access-rayners-lane-tube-station-request: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/non-road-mobile-machinery-register/login: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/motions/banking-services: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/motions/70th-anniversary-national-health-service: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/request-restore-lost-southwark-police-officers: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:bc659a on https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://homes.london.gov.uk/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/request-increase-frequency-481-bus: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/events/mayors-christmas-carol-service-2025: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/boris-johnson/register-of-interests: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/heidi-alexander/register-of-interests: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/events/77-memorial-service-2024: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/safer-roads-request-chiswick: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/defending-londons-postal-service: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.

### Related but distinct

No target had two different failure mechanisms reported.

## 🧪 ACT rule coverage

Grouped by W3C ACT rule, so engines can be compared on the same test. An engine that reports nothing is silent, not passing; single-engine findings are candidates for either a false positive or a missed detection and need review. Findings include observations whose target could not be resolved; the target count includes only resolved targets.

### [afw4f7 — Text has minimum contrast](https://www.w3.org/WAI/standards-guidelines/act/rules/afw4f7/)

- W3C ACT rule: [afw4f7](https://www.w3.org/WAI/standards-guidelines/act/rules/afw4f7/) (proposed)
- WCAG: 1.4.3
- Engines mapped: axe, equalAccess, accesslint
- Engines reporting: axe, accesslint
- Findings: 138 across 132 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `color-contrast` (verified) | 3 |
| equalAccess | `text_contrast_sufficient` (verified) | 0 |
| accesslint | `distinguishable/color-contrast` (verified) | 135 |

### [7d6734](https://www.w3.org/WAI/standards-guidelines/act/rules/7d6734/)

- W3C ACT rule: [7d6734](https://www.w3.org/WAI/standards-guidelines/act/rules/7d6734/)
- Engines mapped: axe, alfa, accesslint
- Engines reporting: axe, accesslint
- Findings: 130 across 65 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `svg-img-alt` (verified) | 65 |
| alfa | `sia-r43` (verified) | 0 |
| accesslint | `text-alternatives/svg-img-alt` (verified) | 65 |

### [de46e4](https://www.w3.org/WAI/standards-guidelines/act/rules/de46e4/)

- W3C ACT rule: [de46e4](https://www.w3.org/WAI/standards-guidelines/act/rules/de46e4/)
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: accesslint
- Findings: 130 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `valid-lang` (verified) | 0 |
| alfa | `sia-r7` (verified) | 0 |
| equalAccess | `element_lang_valid` (verified) | 0 |
| accesslint | `readable/valid-lang` (verified) | 130 |

### [bc659a](https://www.w3.org/WAI/standards-guidelines/act/rules/bc659a/)

- W3C ACT rule: [bc659a](https://www.w3.org/WAI/standards-guidelines/act/rules/bc659a/)
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe
- Findings: 52 across 26 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `meta-refresh` (verified) | 52 |
| alfa | `sia-r9` (verified) | 0 |
| equalAccess | `meta_refresh_delay` (verified) | 0 |
| accesslint | `enough-time/meta-refresh` (verified) | 0 |
| sa11y | `META_REFRESH` (verified) | 0 |

### [bisz58](https://www.w3.org/WAI/standards-guidelines/act/rules/bisz58/)

- W3C ACT rule: [bisz58](https://www.w3.org/WAI/standards-guidelines/act/rules/bisz58/)
- Engines mapped: axe, alfa, accesslint, sa11y
- Engines reporting: axe
- Findings: 52 across 26 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `meta-refresh` (verified), `meta-refresh-no-exceptions` (verified) | 52 |
| alfa | `sia-r96` (verified) | 0 |
| accesslint | `enough-time/meta-refresh-no-exception` (verified) | 0 |
| sa11y | `META_REFRESH` (verified) | 0 |

### [2ee8b8](https://www.w3.org/WAI/standards-guidelines/act/rules/2ee8b8/)

- W3C ACT rule: [2ee8b8](https://www.w3.org/WAI/standards-guidelines/act/rules/2ee8b8/)
- Engines mapped: axe, alfa, equalAccess
- Engines reporting: axe
- Findings: 10 across 10 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `label-content-name-mismatch` (verified) | 10 |
| alfa | `sia-r14` (verified) | 0 |
| equalAccess | `label_name_visible` (verified) | 0 |

### [09o5cg — Text has enhanced contrast](https://www.w3.org/WAI/standards-guidelines/act/rules/09o5cg/)

- W3C ACT rule: [09o5cg](https://www.w3.org/WAI/standards-guidelines/act/rules/09o5cg/) (proposed)
- WCAG: 1.4.6
- Engines mapped: axe, accesslint
- Engines reporting: axe
- Findings: 3 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `color-contrast` (verified), `color-contrast-enhanced` (verified) | 3 |
| accesslint | `distinguishable/color-contrast-enhanced` (verified) | 0 |

### [b4f0c3 — Meta viewport allows for zoom](https://www.w3.org/WAI/standards-guidelines/act/rules/b4f0c3/)

- W3C ACT rule: [b4f0c3](https://www.w3.org/WAI/standards-guidelines/act/rules/b4f0c3/) (proposed)
- WCAG: 1.4.4, 1.4.10
- Engines mapped: axe, alfa, accesslint, sa11y
- Engines reporting: axe, accesslint
- Findings: 3 across 1 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `meta-viewport` (verified) | 1 |
| alfa | `sia-r47` (verified) | 0 |
| accesslint | `distinguishable/meta-viewport` (verified) | 2 |
| sa11y | `META_MAX` (verified), `META_SCALABLE` (verified) | 0 |

### [23a2a8 — Image has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/23a2a8/)

- W3C ACT rule: [23a2a8](https://www.w3.org/WAI/standards-guidelines/act/rules/23a2a8/) (proposed)
- WCAG: 1.1.1
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, accesslint
- Findings: 2 across 1 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `image-alt` (verified), `role-img-alt` (verified) | 1 |
| alfa | `sia-r2` (verified) | 0 |
| equalAccess | `img_alt_valid` (verified) | 0 |
| accesslint | `text-alternatives/img-alt` (verified) | 1 |
| sa11y | `ALT_UNPRONOUNCEABLE` (verified), `LINK_ALT_UNPRONOUNCEABLE` (verified), `MISSING_ALT` (verified), `MISSING_ALT_LINK` (verified), `MISSING_ALT_LINK_HAS_TEXT` (verified) | 0 |

### [5c01ea](https://www.w3.org/WAI/standards-guidelines/act/rules/5c01ea/)

- W3C ACT rule: [5c01ea](https://www.w3.org/WAI/standards-guidelines/act/rules/5c01ea/)
- Engines mapped: axe, alfa, equalAccess
- Engines reporting: axe
- Findings: 2 across 1 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-allowed-attr` (verified), `aria-prohibited-attr` (verified) | 2 |
| alfa | `sia-r18` (verified) | 0 |
| equalAccess | `aria_attribute_valid` (verified) | 0 |

### [78fd32](https://www.w3.org/WAI/standards-guidelines/act/rules/78fd32/)

- W3C ACT rule: [78fd32](https://www.w3.org/WAI/standards-guidelines/act/rules/78fd32/)
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: accesslint
- Findings: 1 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `avoid-inline-spacing` (verified) | 0 |
| alfa | `sia-r93` (verified) | 0 |
| equalAccess | `text_spacing_valid` (verified) | 0 |
| accesslint | `distinguishable/line-height` (verified) | 1 |

### [97a4e1 — Button has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/97a4e1/)

- W3C ACT rule: [97a4e1](https://www.w3.org/WAI/standards-guidelines/act/rules/97a4e1/)
- WCAG: 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe
- Findings: 1 across 1 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-command-name` (verified), `button-name` (verified) | 1 |
| alfa | `sia-r12` (verified) | 0 |
| equalAccess | `input_label_exists` (verified) | 0 |
| accesslint | `labels-and-names/button-name` (verified) | 0 |
| sa11y | `BTN_EMPTY` (verified), `BTN_EMPTY_LABELLEDBY` (verified) | 0 |

### [m6b1q3 — Menuitem has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/m6b1q3/)

- W3C ACT rule: [m6b1q3](https://www.w3.org/WAI/standards-guidelines/act/rules/m6b1q3/)
- WCAG: 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: axe
- Findings: 1 across 1 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `button-name` (verified) | 1 |
| alfa | `sia-r94` (verified) | 0 |
| equalAccess | `aria_widget_labelled` (verified) | 0 |
| accesslint | `labels-and-names/aria-command-name` (verified) | 0 |

## 🕓 Changes since the previous comparable run

- Comparability: comparable-with-unknown-conditions
- Condition uncertainty: one execution has no recorded scan context
- Condition uncertainty: engine versions are not recorded in both executions

- Previous correlated issues: 57
- Current correlated issues: 67
- Persisting: 57
- Changed evidence (same page element, document changed): 0
- Newly observed: 10
- Not observed in this run: 0 (this is not the same as fixed)
