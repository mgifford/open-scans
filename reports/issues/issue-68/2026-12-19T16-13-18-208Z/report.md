# Scan Report: London DARKMODE

- Issue: https://github.com/mgifford/open-scans/issues/68
- Submitted by: scheduled-scan
- Scanned at: 2026-12-19T16:12:16.827Z
- Engines requested: axe, ALFA
- Engines executed: axe, ALFA
- ⚠️ axe failed on 2 page(s): Skipped (non-HTML content type: application/pdf)
- ⚠️ ALFA failed on 1 page(s): Skipped because initial URL fetch failed
- Observed engine versions: axe 4.14.0, ALFA 0.84.2
## What these findings are

Automated findings are potential accessibility issues, not a complete assessment of WCAG conformance.
More reported findings do not necessarily indicate better testing. Some findings require human review,
and some may be advisories or incorrect results.

- Engine observations: 2313
- Unique reported occurrences: 2309
- Unique remediation opportunities: 36
- Reported potential failures: 2313
- Advisories: 0
- Findings needing review: 0
- Unresolved observations: 2046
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

- Scan duration: 0.0 minutes
- Total URLs submitted: 100
- Accepted public URLs: 100
- Rejected URLs: 0
- 🎨 **Accessibility personalization (CSS media queries):**
  - 🌙 **Dark mode:** 27 of 100 URLs (27%) support `prefers-color-scheme: dark`
  - ⚡ **Reduced motion:** 93 of 100 URLs (93%) support `prefers-reduced-motion: reduce`
  - 🔍 **High contrast:** 1 of 100 URLs (1%) support `prefers-contrast: more`
  - 🖥️ **Forced colors:** 2 of 100 URLs (2%) support `forced-colors: active`
  - 🪟 **Reduced transparency:** 1 of 100 URLs (1%) support `prefers-reduced-transparency: reduce`
- ALFA outcomes: 107039 passed, 2136 failed, 13882 cantTell, 4968 inapplicable
- axe outcomes: 79935 passed, 177 failed, 231 cantTell, 6164 inapplicable
- Equal Access outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- AccessLint outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- Sa11y outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 warnings, 0 cantTell, 0 inapplicable
- Reflow risk outcomes (WCAG 1.4.10, indicator only — not a conformance verdict): 14 failed, 0 potential, 84 passed, 0 cantTell, 2 not executed
- Semantica11y outcomes (semantic HTML/ARIA suggestions, kept separate from WCAG violation counts): 181 errors, 2847 warnings, 30 suggestions, 2 not executed
- Repeated observations within one engine: 0 (never merged across engines)
- Raw engine observations retained: 2313
- Observations with unresolved or ambiguous targets: 0
- Correlated issues (2+ engines, same resolved target): 100 (0 ACT-verified, 0 inferred)
- Single-engine findings: 39; target disagreements: 3
- Related but distinct: 0; not comparable: 0

## 🔄 Changes Since Last Scan

- 🆕 **14 new unique issue(s)** detected for the first time in this scan

### 🆕 New Issues

- **A11Y-f42099fa** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/
- **A11Y-3255c1e2** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-159b6546** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time
- **A11Y-da28215b** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students
- **A11Y-235031f7** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery
- **A11Y-1a0135ac** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams
- **A11Y-72cad6de** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale
- **A11Y-12f85106** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0
- **A11Y-90996194** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction
- **A11Y-ead7c2bf** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion
- **A11Y-1d007e86** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/events/77-memorial-service-2023
- **A11Y-6ea7a2aa** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/events/remembrance-day-service-2023
- **A11Y-0281eff0** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/events/remembrance-day-service-2024
- **A11Y-abc9d1a3** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/events/remembrance-service-2025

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

| Page | axe Errors | ALFA Errors | Total Unique | Page Title |
|---|---:|---:|---:|---|
| [View Page](https://homes.london.gov.uk/) | 15 | 118 | **133** | Home - Homes for Londoners |
| [View Page](https://www.gov.uk/settled-status-eu-citizens-families/applying-for-settled-status) | 3 | 103 | **106** | Apply to the EU Settlement Scheme (settled and pre-settled status): Apply to the EU Settlement Scheme - GOV.UK |
| [View Page](https://nationalcareers.service.gov.uk/) | 3 | 59 | **62** | Careers advice - job profiles, information and resources \| Get careers information and advice |
| [View Page](https://www.london.gov.uk/defending-londons-postal-service) | 4 | 46 | **50** | Defending London&#039;s Postal Service \| London City Hall |
| [View Page](https://www.london.gov.uk/covid-19-resources-and-services-your-language) | 2 | 46 | **48** | COVID-19 resources and services in your language \| London City Hall |
| [View Page](https://data.london.gov.uk/dataset/lfb-financial-and-performance-reporting-201920-e7xqq) | 2 | 44 | **46** | LFB financial and performance reporting 2019&#x2F;20 \| London Datastore |
| [View Page](https://www.london.gov.uk/) | 1 | 39 | **40** | Home page - London City Hall |
| [View Page](https://www.london.gov.uk/publications/festival-ideas-workshop-findings) | 10 | 30 | **40** | Festival of Ideas Workshop Findings \| London City Hall |
| [View Page](https://www.london.gov.uk/media-centre) | 3 | 37 | **40** | Media centre \| London City Hall |
| [View Page](https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall) | 1 | 32 | **33** | Accessibility at City Hall \| London City Hall |

## 🧭 Reflow Risk (WCAG 1.4.10)

Page-level indicator: resizes to 320 CSS pixels wide and checks for horizontal overflow. This is a risk indicator, not a conformance verdict — see [Behavioral Accessibility Automation](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md) for what it can and cannot detect.

| Page | Result | Details | Page Title |
|---|---|---|---|
| [View Page](https://www.london.gov.uk/) | failed | Horizontal overflow detected: 9px of content overflowed the viewport at 320px width | Home page - London City Hall |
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
| [View Page](https://www.london.gov.uk/) | 4 | 41 | 0 | - | Home page - London City Hall |
| [View Page](https://www.facebook.com/OldOakParkRoyal/) | 3 | 31 | 0 | - | Old Oak and Park Royal Development Corporation \| London |
| [View Page](https://www.london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://london.gov.uk/programmes-strategies/accessibility) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://london.gov.uk/programmes-strategies/accessibility-statement-talk-london) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/finding-building-or-land) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://homes.london.gov.uk/) | 36 | 33 | 0 | - | Home - Homes for Londoners |
| [View Page](https://www.london.gov.uk/programmes-strategies/jobs-and-skills/find-adult-learning-providers-near-me) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.london.gov.uk/programmes-strategies/education-and-youth/schools-success/schools-success-mapped) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.london.gov.uk/programmes-strategies/volunteering/search/) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.london.gov.uk/events/2016-03-18/find-your-london/find-your-london-festival-map) | 2 | 40 | 0 | - | Sorry - page not found \| London City Hall |
| [View Page](https://london.gov.uk/programmes-strategies/accessibility/accessible-comms-policy) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://london.gov.uk/programmes-strategies/communities-and-social-justice/help-cost-living/income-and-budgeting/debt-help/where-find-debt-advice) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://london.gov.uk/programmes-strategies/education-and-youth/young-londoners/new-deal-young-people/find-resources-mentoring-programmes/mentoring-and-mental-health-support-programme-funding-2026-27) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://london.gov.uk/programmes-strategies/mayors-office-policing-and-crime/services-we-fund/supporting-victims-and-witnesses) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.london.gov.uk/programmes-strategies/housing-and-land) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall) | 2 | 41 | 0 | - | Accessibility at City Hall \| London City Hall |
| [View Page](https://www.london.gov.uk/publications/festival-ideas-workshop-findings) | 2 | 41 | 0 | - | Festival of Ideas Workshop Findings \| London City Hall |
| [View Page](https://www.london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here) | 2 | 41 | 0 | - | Do you have a rogue landlord? Find out here \| London City Hall |
| [View Page](https://www.london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners) | 2 | 41 | 0 | - | Find out how our empty land is being used to benefit Londoners \| London City Hall |
| [View Page](https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there) | 2 | 42 | 0 | - | Finding ways to get more women into cleantech – and keep them there! \| London City Hall |
| [View Page](https://www.london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring) | 2 | 41 | 0 | - | Step outside and Find Your London this spring \| London City Hall |
| [View Page](https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online) | 4 | 41 | 0 | - | Where to find the best of London’s culture online \| London City Hall |
| [View Page](https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support) | 2 | 41 | 0 | - | RE:NEW support \| London City Hall |
| [View Page](https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/space-register) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://london.gov.uk/programmes-strategies/education-and-youth/healthy-early-years-london-and-healthy-schools-london/accessibility-statement-healthy-early-years-london-and-healthy-schools-london) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting) | 2 | 41 | 0 | - | Centre Stage Report: Supporting Small Theatres in the capital \| London City Hall |
| [View Page](https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time) | 2 | 41 | 0 | - | Accessibility statement for Mayor&#039;s Question Time \| London City Hall |
| [View Page](https://www.london.gov.uk/media-centre) | 2 | 41 | 0 | - | Media centre \| London City Hall |
| [View Page](https://www.gov.uk/settled-status-eu-citizens-families/applying-for-settled-status) | 1 | 12 | 0 | - | Apply to the EU Settlement Scheme (settled and pre-settled status): Apply to the EU Settlement Scheme - GOV.UK |
| [View Page](https://www.london.gov.uk/programmes-strategies/volunteering/resources-organisations-social-enterprises-and-charities/changes-team-london-volunteering-website-faqs) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://consultations.tfl.gov.uk/buses/436-452) | 1 | 0 | 3 | - | Error - Transport for London |
| [View Page](https://www.london.gov.uk/user/login?destination=/programmes-and-strategies/environment-and-climate-change/energy/renew-0/contact-renew) | 2 | 6 | 0 | - | Log in \| London City Hall |
| [View Page](https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already) | 2 | 42 | 0 | - | Could you please confirm if we need to apply for a MAP Quality Mark for Construction provision if it is already under the Mayor’s Construction Academy? Or does the Mayor’s Construction Academy provide the same status as the MAP Quality Mark? \| London City Hall |
| [View Page](https://www.london.gov.uk/covid-19-resources-and-services-your-language) | 4 | 47 | 0 | - | COVID-19 resources and services in your language \| London City Hall |
| [View Page](https://www.london.gov.uk/defending-londons-postal-service) | 2 | 41 | 0 | - | Defending London&#039;s Postal Service \| London City Hall |
| [View Page](https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students) | 2 | 40 | 0 | - | Investigation request into Metropolitan Police actions against University of London Students \| London City Hall |
| [View Page](https://data.london.gov.uk/dataset/lfb-financial-and-performance-reporting-201920-e7xqq) | 1 | 10 | 0 | - | LFB financial and performance reporting 2019&#x2F;20 \| London Datastore |
| [View Page](https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/non-road-mobile-machinery-register/login) | 2 | 40 | 0 | - | Sorry - page not found \| London City Hall |
| [View Page](https://nationalcareers.service.gov.uk/) | 1 | 1 | 1 | - | Careers advice - job profiles, information and resources \| Get careers information and advice |
| [View Page](https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/coronavirus-updates-and-guidance) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery) | 2 | 41 | 0 | - | Accessibility statement for Non-Road Mobile Machinery \| London City Hall |
| [View Page](https://london.gov.uk/programmes-strategies/arts-and-culture/find-out-whats-useful-culture-websites) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-businesses) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.london.gov.uk/programmes-strategies/jobs-and-skills/mayors-construction-academy/register-interest) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-schools) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0) | 2 | 40 | 0 | - | Sorry - page not found \| London City Hall |
| [View Page](https://www.london.gov.uk/report-landlord-or-agent) | 2 | 40 | 0 | - | Sorry - page not found \| London City Hall |
| [View Page](https://www.london.gov.uk/programmes-strategies/mayors-office-policing-and-crime-mopac/mopac-guidance-and-resources/reporting-hate-crime) | 0 | 2 | 1 | - | Just a moment... |
| [View Page](https://www.london.gov.uk/publications/reports-toolkits-and-best-practice-guides) | 2 | 40 | 0 | - | Sorry - page not found \| London City Hall |
| [View Page](https://www.london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley) | 2 | 40 | 0 | - | Request to halt TfL consultation on bus stops in Bromley \| London City Hall |
| [View Page](https://www.london.gov.uk/request-increase-frequency-481-bus) | 2 | 40 | 0 | - | Request to increase frequency of 481 bus \| London City Hall |
| [View Page](https://www.london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale) | 2 | 40 | 0 | - | Request to increase number of bus countdown indicators on Greyhound Lane and Streatham Vale \| London City Hall |
| [View Page](https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams) | 2 | 40 | 0 | - | Request for increased police numbers and local safer neighbourhood teams \| London City Hall |
| [View Page](https://www.london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction) | 2 | 40 | 0 | - | Request for a pedestrian crossing at Tulse Hill and Brixton Water junction \| London City Hall |
| [View Page](https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale) | 2 | 40 | 0 | - | Request to reduce speed limit in Roehampton Vale \| London City Hall |
| [View Page](https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0) | 2 | 40 | 0 | - | Request to reduce speed limit in Roehampton Vale \| London City Hall |
| [View Page](https://www.london.gov.uk/request-replacement-bus-shelter-highbury-grange) | 2 | 40 | 0 | - | Request for replacement bus shelter in Highbury Grange \| London City Hall |
| [View Page](https://www.london.gov.uk/request-restore-lost-southwark-police-officers) | 2 | 40 | 0 | - | Request to restore lost Southwark Police Officers \| London City Hall |
| [View Page](https://www.london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area) | 2 | 40 | 0 | - | Request for review of how to control vehicle speeds in Clapham Common area \| London City Hall |
| [View Page](https://www.london.gov.uk/request-stop-conversion-premier-house) | 2 | 40 | 0 | - | Request to stop conversion of Premier House \| London City Hall |
| [View Page](https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction) | 2 | 40 | 0 | - | Request for traffic lights at Charterhouse Street junction \| London City Hall |
| [View Page](https://www.london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout) | 2 | 40 | 0 | - | Request for traffic safety measures in and around Redbridge roundabout \| London City Hall |
| [View Page](https://www.london.gov.uk/safer-roads-request-chiswick) | 2 | 40 | 0 | - | Safer roads request for Chiswick \| London City Hall |
| [View Page](https://www.london.gov.uk/step-free-access-rayners-lane-tube-station-request) | 2 | 40 | 0 | - | Step-free access at Rayners Lane Tube Station request \| London City Hall |
| [View Page](https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion) | 2 | 41 | 0 | - | London Stalling: Reducing Traffic Congestion in London \| London City Hall |
| [View Page](https://www.london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns) | 2 | 40 | 0 | - | Traffic review request for the junction of the A20 and A205 following safety concerns \| London City Hall |
| [View Page](https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall) | 2 | 45 | 0 | - | How to find City Hall \| London City Hall |
| [View Page](https://www.london.gov.uk/boris-johnson/register-of-interests) | 2 | 40 | 0 | - | Boris Johnson (past staff) - Register of interests \| London City Hall |
| [View Page](https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs) | 2 | 41 | 0 | - | Applying the Government Service Standard in London boroughs \| London City Hall |
| [View Page](https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government) | 2 | 41 | 0 | - | Digital Service Standard for Local Government \| London City Hall |
| [View Page](https://www.london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service) | 2 | 41 | 0 | - | Grenfell Tower National Memorial service \| London City Hall |
| [View Page](https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund) | 2 | 76 | 0 | - | How to register for the COVID Summer Food Fund \| London City Hall |
| [View Page](https://www.london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london) | 2 | 41 | 0 | - | I’m committed to improving mental health services in London \| London City Hall |
| [View Page](https://www.london.gov.uk/content/london-accessible-housing-register) | 2 | 40 | 0 | - | Sorry - page not found \| London City Hall |
| [View Page](https://www.london.gov.uk/events/77-memorial-service-2023) | 2 | 41 | 0 | - | 7/7 Memorial Service 2023 \| London City Hall |
| [View Page](https://www.london.gov.uk/events/77-memorial-service-2024) | 2 | 41 | 0 | - | 7/7 Memorial Service 2024 \| London City Hall |
| [View Page](https://www.london.gov.uk/events/mayors-christmas-carol-service-2023) | 2 | 41 | 0 | - | The Mayor&#039;s Christmas Carol Service 2023 \| London City Hall |
| [View Page](https://www.london.gov.uk/events/mayors-christmas-carol-service-2024) | 2 | 41 | 0 | - | The Mayor&#039;s Christmas Carol Service 2024 \| London City Hall |
| [View Page](https://www.london.gov.uk/events/mayors-christmas-carol-service-2025) | 2 | 41 | 0 | - | The Mayor&#039;s Christmas Carol Service 2025 \| London City Hall |
| [View Page](https://www.london.gov.uk/events/remembrance-day-service-2023) | 2 | 41 | 0 | - | Remembrance Day Service 2023 \| London City Hall |
| [View Page](https://www.london.gov.uk/events/remembrance-day-service-2024) | 2 | 41 | 0 | - | Remembrance Day Service 2024 \| London City Hall |
| [View Page](https://www.london.gov.uk/events/remembrance-service-2025) | 2 | 41 | 0 | - | Remembrance Service 2025 \| London City Hall |
| [View Page](https://www.london.gov.uk/heidi-alexander/register-of-interests) | 2 | 40 | 0 | - | Heidi Alexander (past staff) - Register of interests \| London City Hall |
| [View Page](https://www.london.gov.uk/julia-slay/register-of-interests) | 2 | 40 | 0 | - | Julia Slay - Register of interests \| London City Hall |
| [View Page](https://www.london.gov.uk/mayor-london/mayors-annual-report) | 2 | 57 | 0 | - | The Mayor&#039;s Annual Report \| London City Hall |
| [View Page](https://www.london.gov.uk/motions/70th-anniversary-national-health-service) | 2 | 41 | 0 | - | 70th Anniversary of the National Health Service \| London City Hall |
| [View Page](https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment) | 2 | 41 | 0 | - | Backing Age UK’s Campaign to Fully Reinstate the Winter Fuel Payment \| London City Hall |
| [View Page](https://www.london.gov.uk/motions/banking-services) | 2 | 41 | 0 | - | Banking Services \| London City Hall |
| [View Page](https://www.london.gov.uk/motions/blair-peach-and-cass-report) | 2 | 41 | 0 | - | Blair Peach and the Cass Report \| London City Hall |
| [View Page](https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs) | 2 | 41 | 0 | - | Child and Adolescent Mental Health Services (CAMHS) \| London City Hall |
| [View Page](https://www.london.gov.uk/motions/coroner-report-cycling-fatalities) | 2 | 41 | 0 | - | Coroner report into cycling fatalities \| London City Hall |
| [View Page](https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0) | 2 | 41 | 0 | - | Coroner report into cycling fatalities \| London City Hall |

## 🔧 Most Common Issues (ALFA)

These ALFA accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| [SIA-R111](https://alfa.siteimprove.com/rules/sia-r111): Interactive elements have a sufficient target size | **71** of 100 | [View Rule](https://alfa.siteimprove.com/rules/sia-r111) |
| [SIA-R73](https://alfa.siteimprove.com/rules/sia-r73): Paragraphs of text have a line height that is not too small | **70** of 100 | [View Rule](https://alfa.siteimprove.com/rules/sia-r73) |
| [SIA-R87](https://alfa.siteimprove.com/rules/sia-r87): The first focusable element on the page is a skip link to the main content | **70** of 100 | [View Rule](https://alfa.siteimprove.com/rules/sia-r87) |
| [SIA-R57](https://alfa.siteimprove.com/rules/sia-r57): Visible text content on the page is contained within a landmark region | **68** of 100 | [View Rule](https://alfa.siteimprove.com/rules/sia-r57) |
| [SIA-R66](https://alfa.siteimprove.com/rules/sia-r66): Text has enhanced contrast with its background | **68** of 100 | [View Rule](https://alfa.siteimprove.com/rules/sia-r66) |
| [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43) | **65** of 100 | [View Rule](https://alfa.siteimprove.com/rules/sia-r43) |
| [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9) | **26** of 100 | [View Rule](https://alfa.siteimprove.com/rules/sia-r9) |
| [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96) | **26** of 100 | [View Rule](https://alfa.siteimprove.com/rules/sia-r96) |
| [SIA-R56](https://alfa.siteimprove.com/rules/sia-r56): Landmarks with the same role are distinguishable by their accessible name | **10** of 100 | [View Rule](https://alfa.siteimprove.com/rules/sia-r56) |
| [SIA-R68](https://alfa.siteimprove.com/rules/sia-r68): Elements with an explicit ARIA role have the required owned/child elements | **4** of 100 | [View Rule](https://alfa.siteimprove.com/rules/sia-r68) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue.


## 🔧 Most Common Issues (axe)

These axe accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| svg-img-alt | **65** of 100 | [View Rule](https://dequeuniversity.com/rules/axe/4.11/svg-img-alt) |
| meta-refresh | **26** of 100 | [View Rule](https://dequeuniversity.com/rules/axe/4.11/meta-refresh) |
| landmark-unique | **10** of 100 | [View Rule](https://dequeuniversity.com/rules/axe/4.11/landmark-unique) |
| region | **5** of 100 | [View Rule](https://dequeuniversity.com/rules/axe/4.11/region) |
| heading-order | **4** of 100 | [View Rule](https://dequeuniversity.com/rules/axe/4.11/heading-order) |
| aria-dialog-name | **1** of 100 | [View Rule](https://dequeuniversity.com/rules/axe/4.11/aria-dialog-name) |
| meta-viewport-large | **1** of 100 | [View Rule](https://dequeuniversity.com/rules/axe/4.11/meta-viewport-large) |
| color-contrast | **1** of 100 | [View Rule](https://dequeuniversity.com/rules/axe/4.11/color-contrast) |
| label-content-name-mismatch | **1** of 100 | [View Rule](https://dequeuniversity.com/rules/axe/4.11/label-content-name-mismatch) |
| empty-table-header | **1** of 100 | [View Rule](https://dequeuniversity.com/rules/axe/4.11/empty-table-header) |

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

**712 unique patterns** across 97 page(s) and 5385 occurrence(s). Container categories are selector-derived candidates, not component ownership.

Locator coverage: 588 pattern(s) with selectors, 0 mixed, 123 HTML-only, 1 with no locator.

| Category | Unique patterns | Occurrences | Pages |
|---|---:|---:|---:|
| Header/banner | 5 | 69 | 67 |
| Buttons | 92 | 2269 | 71 |
| Footer | 64 | 408 | 94 |
| Dialogs | 7 | 203 | 69 |
| Document/page-level | 28 | 161 | 40 |
| Forms | 10 | 10 | 2 |
| Form controls | 13 | 79 | 71 |
| Frames and embeds | 2 | 2 | 1 |
| Headings | 9 | 9 | 6 |
| Images | 6 | 138 | 69 |
| Links | 35 | 333 | 71 |
| Lists | 85 | 85 | 3 |
| Main content | 227 | 284 | 69 |
| Navigation | 80 | 1040 | 69 |
| Unassigned | 49 | 295 | 73 |

### Patterns by container

| Container | Rule | Engine | Occurrences | Pages | Pattern ID |
|---|---|---|---:|---:|---|
| Buttons (button) | aria-expanded | Semantica11y | 1950 | 65 | A11Y-PAT-358C46A5BC14 |
| Images (image) | missing-role-action | Semantica11y | 132 | 66 | A11Y-PAT-E627BBD5B00F |
| Unassigned | https://alfa.siteimprove.com/rules/sia-r87 | Siteimprove ALFA | 67 | 67 | A11Y-PAT-2714932DF6AD |
| Dialogs (dialog) | aria-expanded | Semantica11y | 66 | 66 | A11Y-PAT-380F6E7214B4 |
| Unassigned | aria-landmarks | Semantica11y | 66 | 66 | A11Y-PAT-5654C845162E |
| Links (link) | https://alfa.siteimprove.com/rules/sia-r57 | Siteimprove ALFA | 66 | 66 | A11Y-PAT-63FB685E7097 |
| Buttons (button) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 66 | 66 | A11Y-PAT-6A7CC0C8B69F |
| Dialogs (dialog) | aria-modal | Semantica11y | 66 | 66 | A11Y-PAT-B42FE2969C58 |
| Dialogs (dialog) | aria-modal | Semantica11y | 66 | 66 | A11Y-PAT-BF1CBC997EDD |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 65 | 65 | A11Y-PAT-03C0ED9FAE3B |
| Footer (contentinfo) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 65 | 65 | A11Y-PAT-1139AECC18D4 |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 65 | 65 | A11Y-PAT-1331AD10EE3C |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 65 | 65 | A11Y-PAT-137AB917D5DA |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 65 | 65 | A11Y-PAT-1442C6F43A7C |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 65 | 65 | A11Y-PAT-291ECFCA2ED1 |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 65 | 65 | A11Y-PAT-2A1BDD6B9C55 |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 65 | 65 | A11Y-PAT-314B6C71EE95 |
| Footer (contentinfo) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 65 | 65 | A11Y-PAT-34DF26E83482 |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 65 | 65 | A11Y-PAT-3630394BDCF0 |
| Footer (contentinfo) | https://alfa.siteimprove.com/rules/sia-r43 | Siteimprove ALFA | 65 | 65 | A11Y-PAT-3D57FC02C443 |

_Showing the first 20 of 712 patterns; see `patterns.csv` for all rows._

## 📊 Detailed Results

Complete scan results for all tested pages:

| Submitted URL | Final URL | Status | HTTP | Redirected | Time (ms) | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Duplicates | Notes |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| https://london.gov.uk/ | https://www.london.gov.uk/ | OK | 200 | yes | 24279 | 1 | 39 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R60, SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R86 (Elements marked as decorative (e.g. via alt="" or role="presentation") are not exposed in the accessibility tree), SIA-R87 (The first focusable element on the page is a skip link to the main content), SIA-R93 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/find-us-facebook | https://www.facebook.com/OldOakParkRoyal/ | OK | 200 | yes | 29043 | 4 | 7 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R17, SIA-R59 (Document has at least one heading to identify its main content), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-dialog-name, meta-viewport-large |
| https://london.gov.uk/find-advice-and-support | https://www.london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services | FAIL | 403 | yes | 34789 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/warmer-homes-faqs/i-received-support-under-first-phase-warmer-homes-can-i-re-apply-phase-warmer-homes | https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant | FAIL | 403 | yes | 36811 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/programmes-strategies/accessibility | https://london.gov.uk/programmes-strategies/accessibility | FAIL | 403 | no | 36442 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/programmes-strategies/accessibility-statement-talk-london | https://london.gov.uk/programmes-strategies/accessibility-statement-talk-london | FAIL | 403 | no | 36537 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/finding-building-or-land | https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/finding-building-or-land | FAIL | 403 | no | 36479 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/find-affordable-home | https://homes.london.gov.uk/ | OK | 200 | yes | 29420 | 15 | 118 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R14 (The visible label text of an element is included in its accessible name), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R74, SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: color-contrast, label-content-name-mismatch, region |
| https://london.gov.uk/find-course-london | https://www.london.gov.uk/programmes-strategies/jobs-and-skills/find-adult-learning-providers-near-me | FAIL | 403 | yes | 37030 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/find-healthy-school | https://www.london.gov.uk/programmes-strategies/education-and-youth/schools-success/schools-success-mapped | FAIL | 403 | yes | 37220 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/find-opportunities | https://www.london.gov.uk/programmes-strategies/volunteering/search/ | FAIL | 403 | yes | 36718 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/find-your-london-festival | https://www.london.gov.uk/events/2016-03-18/find-your-london/find-your-london-festival-map | FAIL | 404 | yes | 23139 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/programmes-strategies/accessibility/accessible-comms-policy | https://london.gov.uk/programmes-strategies/accessibility/accessible-comms-policy | FAIL | 403 | no | 36401 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services | https://london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services | FAIL | 403 | no | 36576 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/programmes-strategies/communities-and-social-justice/help-cost-living/income-and-budgeting/debt-help/where-find-debt-advice | https://london.gov.uk/programmes-strategies/communities-and-social-justice/help-cost-living/income-and-budgeting/debt-help/where-find-debt-advice | FAIL | 403 | no | 36518 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/programmes-strategies/education-and-youth/young-londoners/new-deal-young-people/find-resources-mentoring-programmes/mentoring-and-mental-health-support-programme-funding-2026-27 | https://london.gov.uk/programmes-strategies/education-and-youth/young-londoners/new-deal-young-people/find-resources-mentoring-programmes/mentoring-and-mental-health-support-programme-funding-2026-27 | FAIL | 403 | no | 36409 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/programmes-strategies/mayors-office-policing-and-crime/services-we-fund/supporting-victims-and-witnesses | https://london.gov.uk/programmes-strategies/mayors-office-policing-and-crime/services-we-fund/supporting-victims-and-witnesses | FAIL | 403 | no | 36442 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/what-affordable-home-and-how-can-i-find-one | https://www.london.gov.uk/programmes-strategies/housing-and-land | FAIL | 403 | yes | 36829 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall | https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall | OK | 200 | yes | 23667 | 1 | 32 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/workshop-findings | https://www.london.gov.uk/publications/festival-ideas-workshop-findings | OK | 200 | yes | 24704 | 10 | 30 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R68 (Elements with an explicit ARIA role have the required owned/child elements), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: empty-table-header, svg-img-alt |
| https://london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here | https://www.london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here | OK | 200 | yes | 24237 | 1 | 25 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners | https://www.london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners | OK | 200 | yes | 22677 | 1 | 25 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there | https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there | OK | 200 | yes | 24428 | 2 | 26 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R53 (Headings do not skip heading levels in the document outline), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, svg-img-alt |
| https://london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring | https://www.london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring | OK | 200 | yes | 22874 | 1 | 25 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/city-hall-blog/where-find-best-londons-culture-online | https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online | OK | 200 | yes | 29813 | 1 | 26 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R86 (Elements marked as decorative (e.g. via alt="" or role="presentation") are not exposed in the accessibility tree), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support | https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support | OK | 200 | yes | 24523 | 1 | 28 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/space-register | https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/space-register | FAIL | 403 | no | 36625 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/programmes-strategies/education-and-youth/healthy-early-years-london-and-healthy-schools-london/accessibility-statement-healthy-early-years-london-and-healthy-schools-london | https://london.gov.uk/programmes-strategies/education-and-youth/healthy-early-years-london-and-healthy-schools-london/accessibility-statement-healthy-early-years-london-and-healthy-schools-london | FAIL | 403 | no | 36485 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/warmer-homes-faqs/where-can-i-find-out-more-about-different-kinds-improvements | https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant | FAIL | 403 | yes | 36728 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting | https://www.london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting | OK | 200 | yes | 23091 | 1 | 25 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time | https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time | OK | 200 | yes | 24300 | 1 | 27 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/apply-access | https://www.london.gov.uk/media-centre | OK | 200 | yes | 23400 | 3 | 37 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R56 (Landmarks with the same role are distinguishable by their accessible name), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, svg-img-alt |
| https://london.gov.uk/apply-settled-status | https://www.gov.uk/settled-status-eu-citizens-families/applying-for-settled-status | OK | 200 | yes | 18519 | 3 | 103 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R14 (The visible label text of an element is included in its accessible name), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
| https://london.gov.uk/bookshop-sales-assistant | https://www.london.gov.uk/programmes-strategies/volunteering/resources-organisations-social-enterprises-and-charities/changes-team-london-volunteering-website-faqs | FAIL | 403 | yes | 37279 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/bus-services-436-and-452 | https://consultations.tfl.gov.uk/buses/436-452 | FAIL | 530 | yes | 18212 | 5 | 3 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R2 (Images have an accessible name or are marked as decorative), SIA-R47, SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: image-alt, landmark-one-main, meta-viewport, region |
| https://london.gov.uk/contact-renew | https://www.london.gov.uk/user/login?destination=/programmes-and-strategies/environment-and-climate-change/energy/renew-0/contact-renew | OK | 200 | yes | 23379 | 1 | 7 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R86 (Elements marked as decorative (e.g. via alt="" or role="presentation") are not exposed in the accessibility tree), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
| https://london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already | https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already | OK | 200 | yes | 24490 | 3 | 30 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R53 (Headings do not skip heading levels in the document outline), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, svg-img-alt |
| https://london.gov.uk/covid-19-resources-and-services-your-language | https://www.london.gov.uk/covid-19-resources-and-services-your-language | OK | 200 | yes | 28850 | 2 | 46 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R53 (Headings do not skip heading levels in the document outline), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, svg-img-alt |
| https://london.gov.uk/defending-londons-postal-service | https://www.london.gov.uk/defending-londons-postal-service | OK | 200 | yes | 24217 | 4 | 46 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R62 (Links within blocks of text are visually distinguishable from surrounding text), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: link-in-text-block, svg-img-alt |
| https://london.gov.uk/download-full-report | https://www.london.gov.uk/sites/default/files/gla_smartlondon_report_web_3.pdf | OK | 200 | yes | 1901 | 0 | 4 | 0 | 0 | 0 | Skipped (non-HTML content type: application/pdf) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R1 (The document has a non-empty <title> element), SIA-R4 (The html element has a non-empty lang attribute), SIA-R59 (Document has at least one heading to identify its main content), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
| https://london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students | https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students | OK | 200 | yes | 23179 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/lfb-reporting | https://data.london.gov.uk/dataset/lfb-financial-and-performance-reporting-201920-e7xqq | OK | 200 | yes | 22935 | 2 | 44 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R56 (Landmarks with the same role are distinguishable by their accessible name), SIA-R66 (Text has enhanced contrast with its background), SIA-R68 (Elements with an explicit ARIA role have the required owned/child elements), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, region |
| https://london.gov.uk/log-or-register | https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/non-road-mobile-machinery-register/login | FAIL | 404 | yes | 23305 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/national-careers-service | https://nationalcareers.service.gov.uk/ | OK | 200 | yes | 24288 | 3 | 59 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R74, SIA-R80 (Line heights of paragraphs of text are not defined using absolute units) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-allowed-attr, aria-prohibited-attr, button-name |
| https://london.gov.uk/pay-it-forward | https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/coronavirus-updates-and-guidance | FAIL | 403 | yes | 37090 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery | https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery | OK | 200 | yes | 24927 | 1 | 27 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/programmes-strategies/arts-and-culture/find-out-whats-useful-culture-websites | https://london.gov.uk/programmes-strategies/arts-and-culture/find-out-whats-useful-culture-websites | FAIL | 403 | no | 36468 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/register | https://london.gov.uk/register | FAIL | - | no | 209 | 0 | 0 | 0 | 0 | 0 | fetch failed |
| https://london.gov.uk/register-your-business | https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-businesses | FAIL | 403 | yes | 36677 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/register-your-interest | https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards | FAIL | 403 | yes | 36673 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/register-your-interest-1 | https://www.london.gov.uk/programmes-strategies/jobs-and-skills/mayors-construction-academy/register-interest | FAIL | 403 | yes | 36813 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/register-your-interest-2 | https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards | FAIL | 403 | yes | 36635 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/register-your-school | https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-schools | FAIL | 403 | yes | 36570 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/renew-programme | https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0 | FAIL | 404 | yes | 23559 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/report-landlord-or-agent | https://www.london.gov.uk/report-landlord-or-agent | FAIL | 404 | yes | 22726 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/reporting-hate-crime | https://www.london.gov.uk/programmes-strategies/mayors-office-policing-and-crime-mopac/mopac-guidance-and-resources/reporting-hate-crime | FAIL | 403 | yes | 36616 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/reports-and-toolkits | https://www.london.gov.uk/publications/reports-toolkits-and-best-practice-guides | FAIL | 404 | yes | 23075 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley | https://www.london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley | OK | 200 | yes | 23122 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/request-increase-frequency-481-bus | https://www.london.gov.uk/request-increase-frequency-481-bus | OK | 200 | yes | 22848 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale | https://www.london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale | OK | 200 | yes | 22790 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams | https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams | OK | 200 | yes | 23094 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction | https://www.london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction | OK | 200 | yes | 23366 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/request-reduce-speed-limit-roehampton-vale | https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale | OK | 200 | yes | 23182 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/request-reduce-speed-limit-roehampton-vale-0 | https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0 | OK | 200 | yes | 23976 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/request-replacement-bus-shelter-highbury-grange | https://www.london.gov.uk/request-replacement-bus-shelter-highbury-grange | OK | 200 | yes | 22883 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/request-restore-lost-southwark-police-officers | https://www.london.gov.uk/request-restore-lost-southwark-police-officers | OK | 200 | yes | 22811 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area | https://www.london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area | OK | 200 | yes | 24185 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/request-stop-conversion-premier-house | https://www.london.gov.uk/request-stop-conversion-premier-house | OK | 200 | yes | 23571 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/request-traffic-lights-charterhouse-street-junction | https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction | OK | 200 | yes | 23256 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout | https://www.london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout | OK | 200 | yes | 23861 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/safer-roads-request-chiswick | https://www.london.gov.uk/safer-roads-request-chiswick | OK | 200 | yes | 23429 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/step-free-access-rayners-lane-tube-station-request | https://www.london.gov.uk/step-free-access-rayners-lane-tube-station-request | OK | 200 | yes | 23235 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/traffic-congestion-report | https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion | OK | 200 | yes | 25708 | 1 | 32 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R68 (Elements with an explicit ARIA role have the required owned/child elements), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns | https://www.london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns | OK | 200 | yes | 23258 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall | https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall | OK | 200 | yes | 26195 | 1 | 25 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/boris-johnson/register-of-interests | https://www.london.gov.uk/boris-johnson/register-of-interests | OK | 200 | yes | 24215 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs | https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs | OK | 200 | yes | 24707 | 1 | 25 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/city-hall-blog/digital-service-standard-local-government | https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government | OK | 200 | yes | 24071 | 2 | 26 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R53 (Headings do not skip heading levels in the document outline), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, svg-img-alt |
| https://london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service | https://www.london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service | OK | 200 | yes | 23751 | 1 | 25 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund | https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund | OK | 200 | yes | 25297 | 1 | 26 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R68 (Elements with an explicit ARIA role have the required owned/child elements), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london | https://www.london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london | OK | 200 | yes | 24405 | 1 | 25 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/content/london-accessible-housing-register | https://www.london.gov.uk/content/london-accessible-housing-register | FAIL | 404 | yes | 23459 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/events/77-memorial-service-2023 | https://www.london.gov.uk/events/77-memorial-service-2023 | OK | 200 | yes | 24493 | 2 | 29 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R56 (Landmarks with the same role are distinguishable by their accessible name), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, svg-img-alt |
| https://london.gov.uk/events/77-memorial-service-2024 | https://www.london.gov.uk/events/77-memorial-service-2024 | OK | 200 | yes | 23948 | 2 | 26 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R56 (Landmarks with the same role are distinguishable by their accessible name), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, svg-img-alt |
| https://london.gov.uk/events/mayors-christmas-carol-service-2023 | https://www.london.gov.uk/events/mayors-christmas-carol-service-2023 | OK | 200 | yes | 24961 | 2 | 27 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R56 (Landmarks with the same role are distinguishable by their accessible name), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, svg-img-alt |
| https://london.gov.uk/events/mayors-christmas-carol-service-2024 | https://www.london.gov.uk/events/mayors-christmas-carol-service-2024 | OK | 200 | yes | 25028 | 2 | 29 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R56 (Landmarks with the same role are distinguishable by their accessible name), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, svg-img-alt |
| https://london.gov.uk/events/mayors-christmas-carol-service-2025 | https://www.london.gov.uk/events/mayors-christmas-carol-service-2025 | OK | 200 | yes | 23572 | 2 | 29 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R56 (Landmarks with the same role are distinguishable by their accessible name), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, svg-img-alt |
| https://london.gov.uk/events/remembrance-day-service-2023 | https://www.london.gov.uk/events/remembrance-day-service-2023 | OK | 200 | yes | 23714 | 2 | 29 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R56 (Landmarks with the same role are distinguishable by their accessible name), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, svg-img-alt |
| https://london.gov.uk/events/remembrance-day-service-2024 | https://www.london.gov.uk/events/remembrance-day-service-2024 | OK | 200 | yes | 24408 | 2 | 29 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R56 (Landmarks with the same role are distinguishable by their accessible name), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, svg-img-alt |
| https://london.gov.uk/events/remembrance-service-2025 | https://www.london.gov.uk/events/remembrance-service-2025 | OK | 200 | yes | 23521 | 2 | 29 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R56 (Landmarks with the same role are distinguishable by their accessible name), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, svg-img-alt |
| https://london.gov.uk/heidi-alexander/register-of-interests | https://www.london.gov.uk/heidi-alexander/register-of-interests | OK | 200 | yes | 25131 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/julia-slay/register-of-interests | https://www.london.gov.uk/julia-slay/register-of-interests | OK | 200 | yes | 24900 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/mayor-london/mayors-annual-report | https://www.london.gov.uk/mayor-london/mayors-annual-report | OK | 200 | yes | 26195 | 1 | 25 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/motions/70th-anniversary-national-health-service | https://www.london.gov.uk/motions/70th-anniversary-national-health-service | OK | 200 | yes | 23650 | 1 | 28 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R71 (Paragraphs of text are not fully justified), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment | https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment | OK | 200 | yes | 24118 | 1 | 26 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/motions/banking-services | https://www.london.gov.uk/motions/banking-services | OK | 200 | yes | 24172 | 1 | 27 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/motions/blair-peach-and-cass-report | https://www.london.gov.uk/motions/blair-peach-and-cass-report | OK | 200 | yes | 24399 | 1 | 25 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs | https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs | OK | 200 | yes | 23504 | 1 | 27 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/motions/coroner-report-cycling-fatalities | https://www.london.gov.uk/motions/coroner-report-cycling-fatalities | OK | 200 | yes | 26491 | 1 | 26 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/motions/coroner-report-cycling-fatalities-0 | https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0 | OK | 200 | yes | 23455 | 1 | 26 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |

## Detailed Failure Information (ALFA)

### https://london.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h3[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/h3[1]/a[1]`

*... and 26 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R60](https://alfa.siteimprove.com/rules/sia-r60)

**Failure 1:**
- First identified: 2026-12-19
- Message: The grouping element has an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[8]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/form[1]/fieldset[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R86: Elements marked as decorative (e.g. via alt="" or role="presentation") are not exposed in the accessibility tree](https://alfa.siteimprove.com/rules/sia-r86)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The element is marked as decorative but is exposed
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[8]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/form[1]/fieldset[2]/div[1]/div[1]/div[1]/div[1]/iframe[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

#### Rule: [SIA-R93](https://alfa.siteimprove.com/rules/sia-r93)

**Failure 1:**
- First identified: 2026-12-19
- Message: line-height is less than 1.5 times the font-size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[5]/div[1]/div[1]/div[2]/div[1]/div[2]/h3[1]`

### https://london.gov.uk/find-us-facebook

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[2]/div[2]/div[1]/form[1]/div[2]/div[4]/span[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[5]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/form[1]/div[1]/div[1]/div[1]/div[6]/div[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[5]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/form[1]/div[1]/div[1]/div[1]/div[7]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[5]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/form[1]/div[1]/div[1]/div[1]/div[9]/div[1]`

#### Rule: [SIA-R17](https://alfa.siteimprove.com/rules/sia-r17)

**Failure 1:**
- First identified: 2026-12-19
- Message: The element is either tabbable or has tabbable descendants
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[3]`

#### Rule: [SIA-R59: Document has at least one heading to identify its main content](https://alfa.siteimprove.com/rules/sia-r59)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The document does not have a heading element
- XPath: `/`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/find-advice-and-support

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/warmer-homes-faqs/i-received-support-under-first-phase-warmer-homes-can-i-re-apply-phase-warmer-homes

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/programmes-strategies/accessibility

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/programmes-strategies/accessibility-statement-talk-london

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/finding-building-or-land

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/find-affordable-home

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/nav[1]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/nav[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/nav[1]/div[1]/div[1]/ul[1]/li[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/nav[1]/div[1]/div[1]/ul[1]/li[4]/a[1]`

*... and 41 more failures for this rule*

#### Rule: [SIA-R14: The visible label text of an element is included in its accessible name](https://alfa.siteimprove.com/rules/sia-r14)
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-19
- Message: The visible text content of the element is not included within its accessible name
- XPath: `/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The visible text content of the element is not included within its accessible name
- XPath: `/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[2]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: The visible text content of the element is not included within its accessible name
- XPath: `/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[3]/div[1]/div[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: The visible text content of the element is not included within its accessible name
- XPath: `/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[4]/div[1]/div[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: The visible text content of the element is not included within its accessible name
- XPath: `/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[5]/div[1]/div[1]/a[1]`

*... and 4 more failures for this rule*

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/div[1]/div[1]/div[1]/h2[1]/button[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]/text()[1]`

*... and 36 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 6.31:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/p[1]/p[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 6.31:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/p[1]/p[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 6.31:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/p[1]/p[3]/text()[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/nav[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/nav[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/text()[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74)

**Failure 1:**
- First identified: 2026-12-19
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/main[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/find-course-london

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/find-healthy-school

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/find-opportunities

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/find-your-london-festival

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/programmes-strategies/accessibility/accessible-comms-policy

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/programmes-strategies/communities-and-social-justice/help-cost-living/income-and-budgeting/debt-help/where-find-debt-advice

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/programmes-strategies/education-and-youth/young-londoners/new-deal-young-people/find-resources-mentoring-programmes/mentoring-and-mental-health-support-programme-funding-2026-27

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/programmes-strategies/mayors-office-policing-and-crime/services-we-fund/supporting-victims-and-witnesses

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/what-affordable-home-and-how-can-i-find-one

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/aside[1]/div[1]/section[1]/div[1]/ol[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/aside[1]/div[1]/section[1]/div[1]/ol[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/aside[1]/div[1]/section[1]/div[1]/ol[1]/li[4]/a[1]`

*... and 22 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/workshop-findings

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[2]/div[1]/div[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ol[1]/li[4]/div[1]/button[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

*... and 17 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R68: Elements with an explicit ARIA role have the required owned/child elements](https://alfa.siteimprove.com/rules/sia-r68)
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-19
- Message: The element owns no elements as required by its semantic role
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[2]/div[1]/div[2]/ul[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[2]/div[1]/div[2]/div[1]/div[6]/div[1]/div[2]/div[1]/div[1]/table[1]/tbody[1]/tr[1]/td[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[2]/div[1]/div[2]/div[1]/div[6]/div[1]/div[2]/div[1]/div[1]/table[1]/tbody[1]/tr[3]/td[2]/p[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R53: Headings do not skip heading levels in the document outline](https://alfa.siteimprove.com/rules/sia-r53)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The heading skips one or more levels
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/h4[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/city-hall-blog/where-find-best-londons-culture-online

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R86: Elements marked as decorative (e.g. via alt="" or role="presentation") are not exposed in the accessibility tree](https://alfa.siteimprove.com/rules/sia-r86)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The element is marked as decorative but is exposed
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[28]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/form[1]/fieldset[2]/div[1]/div[1]/div[1]/div[1]/iframe[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/p[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

*... and 16 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/table[1]/tbody[1]/tr[4]/td[2]/p[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/table[1]/tbody[1]/tr[4]/td[2]/p[2]`

**Failure 3:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/space-register

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/programmes-strategies/education-and-youth/healthy-early-years-london-and-healthy-schools-london/accessibility-statement-healthy-early-years-london-and-healthy-schools-london

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/warmer-homes-faqs/where-can-i-find-out-more-about-different-kinds-improvements

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[9]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/p[4]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

*... and 17 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/apply-access

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/section[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/section[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/section[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 25 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R56: Landmarks with the same role are distinguishable by their accessible name](https://alfa.siteimprove.com/rules/sia-r56)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: Some `navigation` have the same name.
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/div[2]/nav[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Some `region` have the same name.
- XPath: `/html[1]/body[1]/div[2]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/apply-settled-status

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[2]/button[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[2]/button[2]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/nav[1]/ol[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/nav[1]/ol[1]/li[2]/a[1]`

*... and 49 more failures for this rule*

#### Rule: [SIA-R14: The visible label text of an element is included in its accessible name](https://alfa.siteimprove.com/rules/sia-r14)
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-19
- Message: The visible text content of the element is not included within its accessible name
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/div[1]/nav[1]/div[4]/button[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/strong[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/h2[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/button[1]/text()[1]`

*... and 4 more failures for this rule*

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[2]`

**Failure 3:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[3]`

**Failure 4:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/p[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/p[2]`

*... and 32 more failures for this rule*

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/bookshop-sales-assistant

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/bus-services-436-and-452

#### Rule: [SIA-R2: Images have an accessible name or are marked as decorative](https://alfa.siteimprove.com/rules/sia-r2)
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-19
- Message: The image does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/div[1]/img[1]`

#### Rule: [SIA-R47](https://alfa.siteimprove.com/rules/sia-r47)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<meta>` element restricts the ability to zoom
- XPath: `/html[1]/head[1]/meta[2]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[1]/p[1]`

### https://london.gov.uk/contact-renew

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[2]/p[1]/a[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[2]/p[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R86: Elements marked as decorative (e.g. via alt="" or role="presentation") are not exposed in the accessibility tree](https://alfa.siteimprove.com/rules/sia-r86)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The element is marked as decorative but is exposed
- XPath: `/html[1]/body[1]/div[7]/div[1]/div[1]/iframe[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[7]/div[1]/span[1]/div[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[25]/div[1]/span[1]/div[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[26]/div[1]/span[1]/div[1]/a[1]`

*... and 17 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R53: Headings do not skip heading levels in the document outline](https://alfa.siteimprove.com/rules/sia-r53)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The heading skips one or more levels
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/h3[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The heading skips one or more levels
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/h5[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/covid-19-resources-and-services-your-language

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[2]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[3]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]`

*... and 34 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R53: Headings do not skip heading levels in the document outline](https://alfa.siteimprove.com/rules/sia-r53)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The heading skips one or more levels
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/h3[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[6]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/defending-londons-postal-service

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[5]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[5]/a[2]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[6]/a[1]`

*... and 19 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R62: Links within blocks of text are visually distinguishable from surrounding text](https://alfa.siteimprove.com/rules/sia-r62)
**WCAG**: [SC 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color) (Level A)

**Failure 1:**
- First identified: 2026-12-19
- Message: The link is not distinguishable from the surrounding text
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[2]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The link is not distinguishable from the surrounding text
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[1]/a[2]`

**Failure 3:**
- First identified: 2026-12-19
- Message: The link is not distinguishable from the surrounding text
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: The link is not distinguishable from the surrounding text
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[2]/a[2]`

**Failure 5:**
- First identified: 2026-12-19
- Message: The link is not distinguishable from the surrounding text
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[7]/a[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 6.3:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[1]/a[1]/sup[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 6.3:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[1]/a[2]/sup[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 6.3:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 6.3:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[2]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 6.3:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[4]/a[1]/text()[1]`

*... and 7 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/div[2]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/download-full-report

#### Rule: [SIA-R1: The document has a non-empty <title> element](https://alfa.siteimprove.com/rules/sia-r1)
**WCAG**: [SC 2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled) (Level A)

**Failure 1:**
- First identified: 2026-12-19
- Message: The document does not have a `<title>` element The first `<title>` element has no text content
- XPath: `/`

#### Rule: [SIA-R4: The html element has a non-empty lang attribute](https://alfa.siteimprove.com/rules/sia-r4)
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `lang` attribute is either missing, empty, or only whitespace
- XPath: `/html[1]`

#### Rule: [SIA-R59: Document has at least one heading to identify its main content](https://alfa.siteimprove.com/rules/sia-r59)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The document does not have a heading element
- XPath: `/`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The document has no tabbable descendants
- XPath: `/`

### https://london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/lfb-reporting

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[2]/header[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/button[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[2]/header[1]/div[2]/div[3]/div[1]/button[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[2]/main[1]/div[1]/div[1]/div[2]/aside[1]/div[1]/div[1]/div[1]/div[2]/div[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[2]/footer[1]/div[1]/div[3]/div[1]/nav[1]/div[1]/ul[1]/li[1]/a[1]`

*... and 7 more failures for this rule*

#### Rule: [SIA-R56: Landmarks with the same role are distinguishable by their accessible name](https://alfa.siteimprove.com/rules/sia-r56)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: Some `navigation` have the same name.
- XPath: `/html[1]/body[1]/div[1]/div[2]/header[1]/div[2]/div[2]/nav[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 6.36:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[2]/div[1]/ul[1]/li[1]/div[1]/div[2]/div[1]/span[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 6.36:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[2]/div[1]/ul[1]/li[1]/div[1]/div[2]/div[1]/span[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 6.36:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[2]/div[1]/ul[1]/li[2]/div[1]/div[2]/div[1]/span[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 6.36:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[2]/div[1]/ul[1]/li[2]/div[1]/div[2]/div[1]/span[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 6.36:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[2]/div[1]/ul[1]/li[3]/div[1]/div[2]/div[1]/span[1]/text()[1]`

*... and 21 more failures for this rule*

#### Rule: [SIA-R68: Elements with an explicit ARIA role have the required owned/child elements](https://alfa.siteimprove.com/rules/sia-r68)
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-19
- Message: The element owns no elements as required by its semantic role
- XPath: `/html[1]/body[1]/div[3]/ol[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/p[2]`

**Failure 3:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/p[3]`

**Failure 4:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[2]/footer[1]/div[1]/div[3]/div[1]/p[1]`

### https://london.gov.uk/log-or-register

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/national-careers-service

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/form[1]/div[1]/button[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/form[1]/div[1]/button[2]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/form[1]/div[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/section[1]/div[1]/div[1]/span[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/section[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

*... and 12 more failures for this rule*

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 5.35:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 5.35:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/form[1]/div[1]/button[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 5.69:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/form[1]/div[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 5.69:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/section[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 5.69:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/section[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]/text()[1]`

*... and 17 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/section[2]/div[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/main[1]/div[1]/div[3]/div[1]/div[1]/div[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/form[1]/div[1]/fieldset[1]/div[1]/p[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/p[1]`

*... and 4 more failures for this rule*

#### Rule: [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74)

**Failure 1:**
- First identified: 2026-12-19
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/main[1]/div[1]/div[3]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/form[1]/div[1]/fieldset[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[2]/p[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[3]/p[1]`

#### Rule: [SIA-R80: Line heights of paragraphs of text are not defined using absolute units](https://alfa.siteimprove.com/rules/sia-r80)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height is specified using an absolute unit
- XPath: `/html[1]/body[1]/main[1]/div[1]/div[3]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The line height is specified using an absolute unit
- XPath: `/html[1]/body[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/form[1]/div[1]/fieldset[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: The line height is specified using an absolute unit
- XPath: `/html[1]/body[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: The line height is specified using an absolute unit
- XPath: `/html[1]/body[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[2]/p[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: The line height is specified using an absolute unit
- XPath: `/html[1]/body[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[3]/p[1]`

### https://london.gov.uk/pay-it-forward

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[8]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/p[4]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

*... and 17 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/programmes-strategies/arts-and-culture/find-out-whats-useful-culture-websites

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/register-your-business

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/register-your-interest

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/register-your-interest-1

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/register-your-interest-2

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/register-your-school

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/renew-programme

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/report-landlord-or-agent

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/reporting-hate-crime

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2026-12-19
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/reports-and-toolkits

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/request-increase-frequency-481-bus

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/request-reduce-speed-limit-roehampton-vale

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/request-reduce-speed-limit-roehampton-vale-0

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/request-replacement-bus-shelter-highbury-grange

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/request-restore-lost-southwark-police-officers

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/request-stop-conversion-premier-house

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/request-traffic-lights-charterhouse-street-junction

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/safer-roads-request-chiswick

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/step-free-access-rayners-lane-tube-station-request

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/traffic-congestion-report

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R68: Elements with an explicit ARIA role have the required owned/child elements](https://alfa.siteimprove.com/rules/sia-r68)
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-19
- Message: The element owns no elements as required by its semantic role
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[2]/div[1]/div[2]/ul[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[2]/div[3]/div[1]/div[2]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[2]/div[3]/div[1]/div[2]/div[2]/div[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[2]/div[3]/div[1]/div[2]/div[3]/div[1]/div[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[2]/div[3]/div[1]/div[2]/div[4]/div[1]/div[1]/p[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[2]/div[3]/div[1]/div[2]/div[5]/div[1]/div[1]/p[1]`

*... and 2 more failures for this rule*

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/boris-johnson/register-of-interests

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/city-hall-blog/digital-service-standard-local-government

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R53: Headings do not skip heading levels in the document outline](https://alfa.siteimprove.com/rules/sia-r53)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The heading skips one or more levels
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/h3[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R68: Elements with an explicit ARIA role have the required owned/child elements](https://alfa.siteimprove.com/rules/sia-r68)
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-19
- Message: The element owns no elements as required by its semantic role
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/ul[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/content/london-accessible-housing-register

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/events/77-memorial-service-2023

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/section[1]/div[1]/ol[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/section[1]/div[1]/ol[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/section[1]/div[1]/ol[1]/li[3]/a[1]`

*... and 18 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R56: Landmarks with the same role are distinguishable by their accessible name](https://alfa.siteimprove.com/rules/sia-r56)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: Some `region` have the same name.
- XPath: `/html[1]/body[1]/div[2]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/events/77-memorial-service-2024

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R56: Landmarks with the same role are distinguishable by their accessible name](https://alfa.siteimprove.com/rules/sia-r56)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: Some `region` have the same name.
- XPath: `/html[1]/body[1]/div[2]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/events/mayors-christmas-carol-service-2023

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R56: Landmarks with the same role are distinguishable by their accessible name](https://alfa.siteimprove.com/rules/sia-r56)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: Some `region` have the same name.
- XPath: `/html[1]/body[1]/div[2]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/figure[1]/div[1]/div[1]/lite-youtube[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/events/mayors-christmas-carol-service-2024

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/section[1]/div[1]/ol[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/section[1]/div[1]/ol[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

*... and 17 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R56: Landmarks with the same role are distinguishable by their accessible name](https://alfa.siteimprove.com/rules/sia-r56)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: Some `region` have the same name.
- XPath: `/html[1]/body[1]/div[2]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[2]/div[1]/div[2]/div[1]/div[2]/figure[1]/div[1]/div[1]/lite-youtube[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/events/mayors-christmas-carol-service-2025

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/section[1]/div[1]/ol[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/section[1]/div[1]/ol[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

*... and 17 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R56: Landmarks with the same role are distinguishable by their accessible name](https://alfa.siteimprove.com/rules/sia-r56)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: Some `region` have the same name.
- XPath: `/html[1]/body[1]/div[2]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[2]/div[1]/div[2]/div[1]/div[2]/figure[1]/div[1]/div[1]/lite-youtube[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/events/remembrance-day-service-2023

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/section[1]/div[1]/ol[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/section[1]/div[1]/ol[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

*... and 17 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R56: Landmarks with the same role are distinguishable by their accessible name](https://alfa.siteimprove.com/rules/sia-r56)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: Some `region` have the same name.
- XPath: `/html[1]/body[1]/div[2]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[2]/div[1]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/events/remembrance-day-service-2024

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/section[1]/div[1]/ol[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/section[1]/div[1]/ol[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

*... and 17 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R56: Landmarks with the same role are distinguishable by their accessible name](https://alfa.siteimprove.com/rules/sia-r56)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: Some `region` have the same name.
- XPath: `/html[1]/body[1]/div[2]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[2]/div[1]/div[2]/div[1]/div[2]/figure[1]/div[1]/div[1]/lite-youtube[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/events/remembrance-service-2025

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/section[1]/div[1]/ol[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/section[1]/div[1]/ol[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

*... and 17 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R56: Landmarks with the same role are distinguishable by their accessible name](https://alfa.siteimprove.com/rules/sia-r56)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: Some `region` have the same name.
- XPath: `/html[1]/body[1]/div[2]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[2]/div[1]/div[2]/div[1]/div[2]/figure[1]/div[1]/div[1]/lite-youtube[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/heidi-alexander/register-of-interests

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/julia-slay/register-of-interests

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/mayor-london/mayors-annual-report

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/motions/70th-anniversary-national-health-service

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R71: Paragraphs of text are not fully justified](https://alfa.siteimprove.com/rules/sia-r71)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The text of the paragraph is justified
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The text of the paragraph is justified
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/p[3]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/div[2]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/div[2]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/motions/banking-services

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/div[2]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/div[2]/div[2]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/motions/blair-peach-and-cass-report

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/div[2]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/div[2]/div[2]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/motions/coroner-report-cycling-fatalities

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/div[2]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/motions/coroner-report-cycling-fatalities-0

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2026-12-19
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/div[2]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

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

#### Rule: [aria-dialog-name](https://dequeuniversity.com/rules/axe/4.14/aria-dialog-name?application=playwright)
**Impact**: serious

**Failure 1:**
- First identified: 2026-12-12
- Message: ARIA dialog and alertdialog nodes should have an accessible name
- HTML: `<div aria-modal="true" role="dialog" class="x1n2onr6 x1ja2u2z x1afcbsf x78zum5 xdt5ytf x1a2a7pz x6ikm8r x10wlt62 x71s49j x1jx94hy xw5cjc7 x1dmpuos x1vsv7so xau1kf4 x104qc98 x15o3w11 xogydr4 x1vmz7ll x1yyrj1m x193iq5w">`
- XPath: `.x1afcbsf`

**Failure 2:**
- First identified: 2026-12-12
- Message: ARIA dialog and alertdialog nodes should have an accessible name
- HTML: `<div aria-modal="true" role="dialog" class="x1n2onr6 x1ja2u2z x1afcbsf x78zum5 xdt5ytf x1a2a7pz x6ikm8r x10wlt62 x71s49j x1jx94hy xw5cjc7 x1dmpuos x1vsv7so xau1kf4 x104qc98 x15o3w11 xogydr4 x1vmz7ll x1yyrj1m x193iq5w">`
- XPath: `.x1afcbsf`

#### Rule: [meta-viewport-large](https://dequeuniversity.com/rules/axe/4.14/meta-viewport-large?application=playwright)
**Impact**: minor

**Failure 1:**
- First identified: 2026-12-12
- Message: Users should be able to zoom and scale the text up to 500%
- HTML: `<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=2,shrink-to-fit=no">`
- XPath: `meta[name="viewport"]`

**Failure 2:**
- First identified: 2026-12-12
- Message: Users should be able to zoom and scale the text up to 500%
- HTML: `<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=2,shrink-to-fit=no">`
- XPath: `meta[name="viewport"]`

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
- First identified: 2026-12-19
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="/properties/785201/" aria-label="View property details for 'Available' property at 27 Violet Road, London, London E3 3XE, London,  , E3 3XE">`
- XPath: `.property-images > a[href="/properties/785201/"]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="/properties/802832/" aria-label="View property details for 'Available' property at 90 Monier Road, Hackney Wick, E3 2XU">`
- XPath: `.property-images > a[href="/properties/802832/"]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="/properties/794002/" aria-label="View property details for 'Available' property at 10 Avery Avenue, London, E16 4BF">`
- XPath: `.property-images > a[href="/properties/794002/"]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="/properties/794004/" aria-label="View property details for 'Available' property at 10 Avery Avenue, London, E16 4BF">`
- XPath: `.property-images > a[href="/properties/794004/"]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="/properties/796535/" aria-label="View property details for 'Available' property at 51 Glengall Road, SE15 6RZ">`
- XPath: `.property-images > a[href="/properties/796535/"]`

*... and 4 more failures for this rule*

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
- HTML: `<div class="html5-video-player ytp-hide-controls ytp-exp-bottom-control-flexbox ytp-modern-caption ytp-livebadge-color unstarted-mode ytp-large-width-mode" tabindex="" id="movie_player" data-version="/s/player/32ecd6ef/player_embed_tcl.vflset/en_US/base.js" aria-label="YouTube Video Player">`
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
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/julia-slay/register-of-interests

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/mayor-london/mayors-annual-report

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/motions/70th-anniversary-national-health-service

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/motions/banking-services

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/motions/blair-peach-and-cass-report

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/motions/coroner-report-cycling-fatalities

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/motions/coroner-report-cycling-fatalities-0

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-12
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`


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

- axe failed on 2 page(s); its results are partial.
- ALFA failed on 1 page(s); its results are partial.
- Frame and shadow-root coverage is bounded by each engine's own traversal. Findings inside frames may be attributed to the frame element in the top document.
- Every accepted page was scanned.

See the HTML report for the per-criterion coverage table and the manual assessment workspace.

## 🔗 Multi-engine evidence

Raw observations are never merged by this section. A correlated issue needs the same resolved target and a compatible failure mechanism.

- Raw engine observations: 2313
- Correlated issues (2+ engines, same resolved target): 100
- Verified cross-engine equivalents: 0
- Equivalent but version-mismatched mappings: 100
- Inferred equivalents (no ACT mapping): 0
- Single-engine findings: 39
- Related but distinct findings: 0
- Target disagreements: 3
- Not comparable (different test conditions): 0
- Insufficient evidence (unresolved target or unmapped rule): 2046

### Observations per page and engine

| Page | alfa | axe |
|:---|---:---:|---:|
| https://homes.london.gov.uk/ | 118 | 15 |
| https://www.gov.uk/settled-status-eu-citizens-families/applying-for-settled-status | 103 | 3 |
| https://nationalcareers.service.gov.uk/ | 59 | 3 |
| https://www.london.gov.uk/defending-londons-postal-service | 46 | 4 |
| https://www.london.gov.uk/covid-19-resources-and-services-your-language | 46 | 2 |
| https://data.london.gov.uk/dataset/lfb-financial-and-performance-reporting-201920-e7xqq | 44 | 2 |
| https://www.london.gov.uk/ | 39 | 1 |
| https://www.london.gov.uk/media-centre | 37 | 3 |
| https://www.london.gov.uk/publications/festival-ideas-workshop-findings | 30 | 10 |
| https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already | 30 | 3 |
| https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall | 32 | 1 |
| https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion | 32 | 1 |
| https://www.london.gov.uk/events/77-memorial-service-2023 | 29 | 2 |
| https://www.london.gov.uk/events/mayors-christmas-carol-service-2024 | 29 | 2 |
| https://www.london.gov.uk/events/mayors-christmas-carol-service-2025 | 29 | 2 |
| https://www.london.gov.uk/events/remembrance-day-service-2023 | 29 | 2 |
| https://www.london.gov.uk/events/remembrance-day-service-2024 | 29 | 2 |
| https://www.london.gov.uk/events/remembrance-service-2025 | 29 | 2 |
| https://www.london.gov.uk/events/mayors-christmas-carol-service-2023 | 27 | 2 |
| https://www.london.gov.uk/motions/70th-anniversary-national-health-service | 28 | 1 |
| https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support | 28 | 1 |
| https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government | 26 | 2 |
| https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there | 26 | 2 |
| https://www.london.gov.uk/events/77-memorial-service-2024 | 26 | 2 |
| https://www.london.gov.uk/motions/banking-services | 27 | 1 |

### Correlated findings

#### Non-text content lacks a text alternative — https://consultations.tfl.gov.uk/buses/436-452

- Target: `dom:v1:2d94a39d2e054df2ea74f021693da8a4a0a11b1b21d7634432cefb16ba574200:/html[1]/body[1]/div[1]/div[1]/img[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 23a2a8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `image-alt` | `img` | css | `report.json#/results/34/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r2` | `/html[1]/body[1]/div[1]/div[1]/img[1]` | xpath-absolute | `report.json#/results/34/alfa/failures/0` |

#### ACT b4f0c3 — https://consultations.tfl.gov.uk/buses/436-452

- Target: `dom:v1:2d94a39d2e054df2ea74f021693da8a4a0a11b1b21d7634432cefb16ba574200:/html[1]/head[1]/meta[2]` (resolved)
- Engines: ALFA, axe
- ACT rules: b4f0c3
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-viewport` | `meta[name="viewport"]` | css | `report.json#/results/34/axe/failures/2` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r47` | `/html[1]/head[1]/meta[2]` | xpath-absolute | `report.json#/results/34/alfa/failures/1` |

#### ACT 2ee8b8 — https://homes.london.gov.uk/

- Target: `dom:v1:02010152e24e4ba0fb8160a92336965b0e15271a818dccb94b058fe15e481e1b:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/a[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `label-content-name-mismatch` | `.property-images &gt; a[href="/properties/785201/"]` | css | `report.json#/results/7/axe/failures/3` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r14` | `/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/46` |

#### ACT 2ee8b8 — https://homes.london.gov.uk/

- Target: `dom:v1:02010152e24e4ba0fb8160a92336965b0e15271a818dccb94b058fe15e481e1b:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[2]/div[1]/div[1]/a[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r14` | `/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[2]/div[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/47` |
| axe | `label-content-name-mismatch` | `.property-images &gt; a[href="/properties/802832/"]` | css | `report.json#/results/7/axe/failures/4` |

#### ACT 2ee8b8 — https://homes.london.gov.uk/

- Target: `dom:v1:02010152e24e4ba0fb8160a92336965b0e15271a818dccb94b058fe15e481e1b:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[3]/div[1]/div[1]/a[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r14` | `/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[3]/div[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/48` |
| axe | `label-content-name-mismatch` | `.property-images &gt; a[href="/properties/794002/"]` | css | `report.json#/results/7/axe/failures/5` |

#### ACT 2ee8b8 — https://homes.london.gov.uk/

- Target: `dom:v1:02010152e24e4ba0fb8160a92336965b0e15271a818dccb94b058fe15e481e1b:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[4]/div[1]/div[1]/a[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `label-content-name-mismatch` | `.property-images &gt; a[href="/properties/794004/"]` | css | `report.json#/results/7/axe/failures/6` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r14` | `/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[4]/div[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/49` |

#### ACT 2ee8b8 — https://homes.london.gov.uk/

- Target: `dom:v1:02010152e24e4ba0fb8160a92336965b0e15271a818dccb94b058fe15e481e1b:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[5]/div[1]/div[1]/a[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r14` | `/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[5]/div[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/50` |
| axe | `label-content-name-mismatch` | `.property-images &gt; a[href="/properties/796535/"]` | css | `report.json#/results/7/axe/failures/7` |

#### ACT 2ee8b8 — https://homes.london.gov.uk/

- Target: `dom:v1:02010152e24e4ba0fb8160a92336965b0e15271a818dccb94b058fe15e481e1b:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[6]/div[1]/div[1]/a[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r14` | `/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[6]/div[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/51` |
| axe | `label-content-name-mismatch` | `.property-images &gt; a[href="/properties/796534/"]` | css | `report.json#/results/7/axe/failures/8` |

#### ACT 2ee8b8 — https://homes.london.gov.uk/

- Target: `dom:v1:02010152e24e4ba0fb8160a92336965b0e15271a818dccb94b058fe15e481e1b:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[7]/div[1]/div[1]/a[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `label-content-name-mismatch` | `.property-images &gt; a[href="/properties/802719/"]` | css | `report.json#/results/7/axe/failures/9` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r14` | `/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[7]/div[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/52` |

#### ACT 2ee8b8 — https://homes.london.gov.uk/

- Target: `dom:v1:02010152e24e4ba0fb8160a92336965b0e15271a818dccb94b058fe15e481e1b:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[8]/div[1]/div[1]/a[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `label-content-name-mismatch` | `.property-images &gt; a[href="/properties/802718/"]` | css | `report.json#/results/7/axe/failures/10` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r14` | `/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[8]/div[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/53` |

#### ACT 2ee8b8 — https://homes.london.gov.uk/

- Target: `dom:v1:02010152e24e4ba0fb8160a92336965b0e15271a818dccb94b058fe15e481e1b:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[9]/div[1]/div[1]/a[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `label-content-name-mismatch` | `.property-images &gt; a[href="/properties/787098/"]` | css | `report.json#/results/7/axe/failures/11` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r14` | `/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[9]/div[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/54` |

#### ACT bc659a — https://london.gov.uk/programmes-strategies/accessibility-statement-talk-london

- Target: `dom:v1:6440220c6cab81ca3fb6e5db42543c6eacce85b9ccbc9daa5afca2163e5d8c15:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/5/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/5/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/5/axe/failures/0` |

#### ACT bc659a — https://london.gov.uk/programmes-strategies/accessibility/accessible-comms-policy

- Target: `dom:v1:e9b1133c4fda81b744d41d9baaf075706054fd0e11d0900e93b114592f7f0184:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/12/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/12/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/12/alfa/failures/0` |

#### ACT bc659a — https://london.gov.uk/programmes-strategies/accessibility

- Target: `dom:v1:f05e5728b34e8dd173e6c5a96bdb44d69f9d3089db5136b0ecde3fd451be5a43:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/4/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/4/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/4/axe/failures/1` |

#### ACT bc659a — https://london.gov.uk/programmes-strategies/arts-and-culture/find-out-whats-useful-culture-websites

- Target: `dom:v1:c37816379f8f61955dc931f4bda498c110ed98f779e3cc124045ea3734dd0d40:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/46/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/46/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/46/axe/failures/0` |

#### ACT bc659a — https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/finding-building-or-land

- Target: `dom:v1:30a9bb733bd6a72876372bdadc77460b0a6d90c11509dc7e0fe8f3a364591c6e:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/6/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/6/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/6/axe/failures/1` |

#### ACT bc659a — https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/space-register

- Target: `dom:v1:e9bc18bfb05683dc43099666060064ecfe902387c4e7db0c14c9828e1a2cb29f:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/26/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/26/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/26/alfa/failures/0` |

#### ACT bc659a — https://london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services

- Target: `dom:v1:aaf0f3731e278e7c95b41efd4437850cd813686e0d93b22bbaf3b0ecfc12d88b:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/13/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/13/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/13/alfa/failures/0` |

#### ACT bc659a — https://london.gov.uk/programmes-strategies/communities-and-social-justice/help-cost-living/income-and-budgeting/debt-help/where-find-debt-advice

- Target: `dom:v1:337cb036ede784dbc3e968ed2434cb64c323ccbf7bd9182d60c0f40fb8785103:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/14/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/14/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/14/axe/failures/1` |

#### ACT bc659a — https://london.gov.uk/programmes-strategies/education-and-youth/healthy-early-years-london-and-healthy-schools-london/accessibility-statement-healthy-early-years-london-and-healthy-schools-london

- Target: `dom:v1:ab267e01687bff576f0bdea523a0115dbf090cc1ee4f0f1bc57e3cd06180cf8e:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/27/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/27/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/27/alfa/failures/0` |

#### ACT bc659a — https://london.gov.uk/programmes-strategies/education-and-youth/young-londoners/new-deal-young-people/find-resources-mentoring-programmes/mentoring-and-mental-health-support-programme-funding-2026-27

- Target: `dom:v1:eb31f2525eab09592b642280ee32761bd25d751ebe4d636e464346426e0bb627:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/15/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/15/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/15/axe/failures/0` |

#### ACT bc659a — https://london.gov.uk/programmes-strategies/mayors-office-policing-and-crime/services-we-fund/supporting-victims-and-witnesses

- Target: `dom:v1:35f3d79e04426e3f02e53d0a9580e90f06cfc9e7ce7446c6e953564e100822b2:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/16/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/16/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/16/axe/failures/1` |

#### ACT 7d6734 — https://www.london.gov.uk/

- Target: `dom:v1:89ebc126b769651da76f9e57d9c8f2a6fc281def21b33ae3c5f418f402ce991b:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/0/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/0/alfa/failures/31` |

#### ACT 7d6734 — https://www.london.gov.uk/boris-johnson/register-of-interests

- Target: `dom:v1:179fc1192836e4941756ab12203f4601cf3c5b3416bdf4e7be5989f880bc254d:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/75/alfa/failures/19` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/75/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs

- Target: `dom:v1:513e709d946e2ce773378e0622a4d382b156fe0311b92077985bc48b7771d78a:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/76/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/76/alfa/failures/20` |

#### ACT 7d6734 — https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government

- Target: `dom:v1:876e7b8d1583450bd5bde2f02d6029398b9834d93dcfe86c84a17728cf550037:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/77/alfa/failures/20` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/77/axe/failures/1` |

#### ACT 7d6734 — https://www.london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here

- Target: `dom:v1:0b00cdba81015a71a6d836cb7296733cdebdb04113277e38dc43a7d0d4eaf000:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/20/alfa/failures/20` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/20/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners

- Target: `dom:v1:9cbea2775ec572edc8c5838c18496016ead8fac6511f89dc0d2d0a1e689b7501:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/21/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/21/alfa/failures/20` |

#### ACT 7d6734 — https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there

- Target: `dom:v1:c2d040ff5feac37a7aa5149454aedcd2d528375bf5e5e6f0031e708ded927a5d:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/22/alfa/failures/20` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/22/axe/failures/1` |

#### ACT 7d6734 — https://www.london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service

- Target: `dom:v1:8e95d970394c2c29457c5f8412debd9303e31880c5d0103bbb103e07d68f4ffb:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/78/alfa/failures/20` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/78/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund

- Target: `dom:v1:b138c9e127ee49a0380ab7562c4e4ba7d04e2765d620a44863a11b7f8f07559b:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/79/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/79/alfa/failures/20` |

#### ACT 7d6734 — https://www.london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london

- Target: `dom:v1:dfdf040531394f23cf2a8aa37bf051cff72a587a3de7bf93f0b2b5352a18a0dd:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/80/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/80/alfa/failures/20` |

#### ACT 7d6734 — https://www.london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring

- Target: `dom:v1:cba7cf60a19a996517ca4f03e75c8586d8a7fd29886839468ebd9f5824c94f49:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/23/alfa/failures/20` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/23/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online

- Target: `dom:v1:af782383c721f439a83a6ce33f0f5bece32527e25ff7a289b6e3396f52449689:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/24/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/24/alfa/failures/20` |

#### ACT 7d6734 — https://www.london.gov.uk/content/london-accessible-housing-register

- Target: `dom:v1:ae901b2c2da9f04d5a2ef7369a9c4ea0fb73cd71abfdb605e44625ff17063117:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/81/alfa/failures/19` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/81/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already

- Target: `dom:v1:8fb91dee6143e2204986c4a607ccc530c376a906cf6411a71c50b34831eccf5d:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/36/axe/failures/2` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/36/alfa/failures/22` |

#### ACT 7d6734 — https://www.london.gov.uk/covid-19-resources-and-services-your-language

- Target: `dom:v1:6dcdef1d858ea173218aac2b14131525cf4b08fbd559bfee74bd02697b49929e:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/37/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/37/alfa/failures/39` |

#### ACT 7d6734 — https://www.london.gov.uk/defending-londons-postal-service

- Target: `dom:v1:d512b4dcef70be5f4262cd1be9cf44ca6cfe28bedf1c5447c9e54dbb70175d74:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/38/alfa/failures/24` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/38/axe/failures/3` |

#### ACT 7d6734 — https://www.london.gov.uk/events/2016-03-18/find-your-london/find-your-london-festival-map

- Target: `dom:v1:3e4bfdb118accc7acf64d6dec17a3e5b8e26e24639a8f7d49a99967382769497:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/11/alfa/failures/19` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/11/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/events/77-memorial-service-2023

- Target: `dom:v1:5ddc0ce1fae6866529829f10bbf1b37fc3cbc097cb1e136d1f7f9be15a6b0e49:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/82/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/82/alfa/failures/23` |

#### ACT 7d6734 — https://www.london.gov.uk/events/77-memorial-service-2024

- Target: `dom:v1:a18e5017fd93ca879f26b307fb10e15b3da6782f35d071a26754949529a606a0:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/83/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/83/alfa/failures/20` |

#### ACT 7d6734 — https://www.london.gov.uk/events/mayors-christmas-carol-service-2023

- Target: `dom:v1:be2e62ef496821e8db4b628019e1420785b3d2c4d84c808912c086192aa4df18:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/84/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/84/alfa/failures/20` |

#### ACT 7d6734 — https://www.london.gov.uk/events/mayors-christmas-carol-service-2024

- Target: `dom:v1:f4e99c939fb80b474b070395b4d3293541e099c7c06809bf56f63ee97f770c7e:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/85/alfa/failures/22` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/85/axe/failures/1` |

#### ACT 7d6734 — https://www.london.gov.uk/events/mayors-christmas-carol-service-2025

- Target: `dom:v1:6de2fc5d3c8427607a44ad6abdeb1852f7e78209d5f057ccfede380705f1fbac:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/86/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/86/alfa/failures/22` |

#### ACT 7d6734 — https://www.london.gov.uk/events/remembrance-day-service-2023

- Target: `dom:v1:1a8d65192a59be57373d7042784c841fde3b5a9292f70a43326c37b400afbc3e:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/87/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/87/alfa/failures/22` |

#### ACT 7d6734 — https://www.london.gov.uk/events/remembrance-day-service-2024

- Target: `dom:v1:ac86d85d0e7cad6991c5f110396113bf40579d729227b35e50b94e82e58e9f5b:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/88/alfa/failures/22` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/88/axe/failures/1` |

#### ACT 7d6734 — https://www.london.gov.uk/events/remembrance-service-2025

- Target: `dom:v1:f98b2e0467abc1ca0caf70edf102e3fb23f405a78e146e58a8dde572a4b4337b:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/89/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/89/alfa/failures/22` |

#### ACT 7d6734 — https://www.london.gov.uk/heidi-alexander/register-of-interests

- Target: `dom:v1:72cae522dcf1fa1633a6e5c969917619fa5d7d10423e9e530f8478a3a7584598:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/90/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/90/alfa/failures/19` |

#### ACT 7d6734 — https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students

- Target: `dom:v1:4080ee283bb458b7592bc33a7c7dca6cc9b25b72aeefa097eb2dfec581c052a1:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/40/alfa/failures/19` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/40/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/julia-slay/register-of-interests

- Target: `dom:v1:7e0a9ea6b51de388a9f599e296aa4ab9cd92815ad540f2fe10ddb7b6d07a44ba:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/91/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/91/alfa/failures/19` |

#### ACT 7d6734 — https://www.london.gov.uk/mayor-london/mayors-annual-report

- Target: `dom:v1:c50e5524ea1efa9f1b752c9a6cf65a99e0829ab3f2a078cc57aab5c2c85434aa:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/92/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/92/alfa/failures/20` |

#### ACT 7d6734 — https://www.london.gov.uk/media-centre

- Target: `dom:v1:88ae398dfe23b5452467a2cc0186701ebbfb39adcc99a2445b5ebbf7b16734fc:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/31/axe/failures/2` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/31/alfa/failures/30` |

#### ACT 7d6734 — https://www.london.gov.uk/motions/70th-anniversary-national-health-service

- Target: `dom:v1:818ae0be1c4821f866093a1908025e5994ab58093b8a0e2f9b1a6c0ff13bea21:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/93/alfa/failures/20` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/93/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment

- Target: `dom:v1:c2745cf11c29a311026fdbaeaa097df38da0547d6daba99d69f10ddd0682bb29:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/94/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/94/alfa/failures/20` |

#### ACT 7d6734 — https://www.london.gov.uk/motions/banking-services

- Target: `dom:v1:b02d7829ce9c774bf2eb092f0b1c0c56436853ab926e4c0e21b874ba609f04e1:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/95/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/95/alfa/failures/20` |

#### ACT 7d6734 — https://www.london.gov.uk/motions/blair-peach-and-cass-report

- Target: `dom:v1:a2ae6c94e41a735d4b7b27a7ad3c31ded88a8eaf5ecaa0df2c7703f25fd1db6a:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/96/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/96/alfa/failures/20` |

#### ACT 7d6734 — https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs

- Target: `dom:v1:965eab7c8c8a2615621f68cbf15063912618143107640c1d80e836b26b50427a:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/97/alfa/failures/20` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/97/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0

- Target: `dom:v1:5b9db048f81e0498624ed4538ba772b9c3e5bb652ac22c5880df03477e970c51:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/99/alfa/failures/20` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/99/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities

- Target: `dom:v1:b391671e5f1575668ba14578049f3cbd210ffd612bcb8575402b83e6d880d393:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/98/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/98/alfa/failures/20` |

#### ACT 7d6734 — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support

- Target: `dom:v1:f9efac6b4965b134879e004e09711b233fa74903333035ecd7de306558b7b361:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/25/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/25/alfa/failures/21` |

#### ACT 7d6734 — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0

- Target: `dom:v1:ae901b2c2da9f04d5a2ef7369a9c4ea0fb73cd71abfdb605e44625ff17063117:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/53/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/53/alfa/failures/19` |

#### ACT 7d6734 — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/non-road-mobile-machinery-register/login

- Target: `dom:v1:10cc3f6266756ab78c9f4cef4f16e6a573a7f60aa6510dcf17eefb0827b682cf:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/42/alfa/failures/19` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/42/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery

- Target: `dom:v1:6439677939e641cadd65ceb110ae8e092609243132835dfa3e906fcdef661c5f:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/45/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/45/alfa/failures/22` |

#### ACT bc659a — https://www.london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services

- Target: `dom:v1:9b0cd4c46d1fd7cbbf8138feae1f140f18a1b0c2a6b3eb581c0eda1986bef0b8:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/2/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/2/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/2/alfa/failures/0` |

#### ACT bc659a — https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-businesses

- Target: `dom:v1:5bc22e14e1000880fb18f27f10bd32cfa9cd370e457da0e4588fd62a0c20247f:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/48/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/48/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/48/axe/failures/1` |

#### ACT bc659a — https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-schools

- Target: `dom:v1:cf586fad9add9f68e954d7bbc32e6217fa64d367e02ba794fd739833098c36b1:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/52/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/52/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/52/axe/failures/1` |

#### ACT bc659a — https://www.london.gov.uk/programmes-strategies/education-and-youth/schools-success/schools-success-mapped

- Target: `dom:v1:f7b33ea6e05da6bff536f57f3b58850e30ddcfeeed196899bfd2a012aeb652ca:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/9/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/9/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/9/alfa/failures/0` |

#### ACT bc659a — https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant

- Target: `dom:v1:4b5a1d927eb5079855c4ba3d54e3f9517c7b7d73e0d8e7f4b7356f15196f5b35:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/3/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/3/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/3/axe/failures/0` |

#### ACT bc659a — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/coronavirus-updates-and-guidance

- Target: `dom:v1:a28ce690430cf3713a981688eaf108b217deca33353847c4a79e2f0c5802bdaa:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/44/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/44/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/44/axe/failures/1` |

#### ACT bc659a — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards

- Target: `dom:v1:4c1a92ba24804d224f9999546088d7c316cba348b6d51dbabc20293de07378cb:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/49/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/49/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/49/alfa/failures/0` |

#### ACT bc659a — https://www.london.gov.uk/programmes-strategies/housing-and-land

- Target: `dom:v1:f73c24938be0e3ddfbcffe14cf2d2c22ab4a4e752d825a20733506cd74a03517:/html[1]/head[1]/meta[6]` (resolved)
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

#### ACT bc659a — https://www.london.gov.uk/programmes-strategies/jobs-and-skills/find-adult-learning-providers-near-me

- Target: `dom:v1:27903d0b4f42936482b1aff3e17960d292efe8458c51d49624487907cadda4bc:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/8/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/8/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/8/alfa/failures/0` |

#### ACT bc659a — https://www.london.gov.uk/programmes-strategies/jobs-and-skills/mayors-construction-academy/register-interest

- Target: `dom:v1:a9d5ad90780a13f0a841ff911fbb53e3c9d695be21be13f14b277f10f5dd64b7:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/50/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/50/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/50/axe/failures/1` |

#### ACT bc659a — https://www.london.gov.uk/programmes-strategies/mayors-office-policing-and-crime-mopac/mopac-guidance-and-resources/reporting-hate-crime

- Target: `dom:v1:e1f5e3fb08187fa2fdb5fcd80ab0ed76074430878a0716dc2c5c407f34c64a0a:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/55/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/55/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/55/axe/failures/0` |

#### ACT bc659a — https://www.london.gov.uk/programmes-strategies/volunteering/resources-organisations-social-enterprises-and-charities/changes-team-london-volunteering-website-faqs

- Target: `dom:v1:2945e41bf41a0c51cf00cd53513f9be839322bb962075afbd2adc3e0b8bc9fc2:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/33/alfa/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/33/axe/failures/0` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/33/axe/failures/1` |

#### ACT bc659a — https://www.london.gov.uk/programmes-strategies/volunteering/search/

- Target: `dom:v1:bd23476740c3e3a19a7df69e5da6b6e7d0d8a3ca9459229cabb147c38c2d6650:/html[1]/head[1]/meta[6]` (resolved)
- Engines: ALFA, axe
- ACT rules: bc659a
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/10/axe/failures/1` |
| axe | `meta-refresh` | `meta[http-equiv="refresh"]` | css | `report.json#/results/10/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r9` | `/html[1]/head[1]/meta[6]` | xpath-absolute | `report.json#/results/10/alfa/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/publications/festival-ideas-workshop-findings

- Target: `dom:v1:632a3738246a7974852c76a0e1dd6e73ab929d5411c20f894f086feeb158a9f1:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/19/alfa/failures/22` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/19/axe/failures/9` |

#### ACT 7d6734 — https://www.london.gov.uk/publications/reports-toolkits-and-best-practice-guides

- Target: `dom:v1:ae901b2c2da9f04d5a2ef7369a9c4ea0fb73cd71abfdb605e44625ff17063117:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/56/alfa/failures/19` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/56/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/report-landlord-or-agent

- Target: `dom:v1:ae901b2c2da9f04d5a2ef7369a9c4ea0fb73cd71abfdb605e44625ff17063117:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/54/alfa/failures/19` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/54/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley

- Target: `dom:v1:073844d889dd045943e7eb5df8aa4fc3265dddcf4a300753aa2b7199ea574133:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/57/alfa/failures/19` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/57/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/request-increase-frequency-481-bus

- Target: `dom:v1:2547ae207a927954be661633c11fbbf46308001180df0eb71117e1113ea54008:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/58/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/58/alfa/failures/19` |

#### ACT 7d6734 — https://www.london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale

- Target: `dom:v1:95c19816ad67dedaef6b49ab8db993c693dbc8a54b4396ccc44d1b408bdd201d:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/59/alfa/failures/19` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/59/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams

- Target: `dom:v1:1d715d8f9e747176918e80cc3faf8ff09c05b9fd44ef7c2cae14fe4d69c294e4:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/60/alfa/failures/19` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/60/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction

- Target: `dom:v1:6b9f1451c0fb979733ee0aa0c322bf84c5814371f1f204897b850d094d78a54c:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/61/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/61/alfa/failures/19` |

#### ACT 7d6734 — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0

- Target: `dom:v1:290460776f0247f65dcf3665561adb90686e302e09b0d87bc198979a009f3e9c:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/63/alfa/failures/19` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/63/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale

- Target: `dom:v1:caec1a495d85867efde93d024b4a7effd87a29218c24b1d21750f5331b16d78f:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/62/alfa/failures/19` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/62/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/request-replacement-bus-shelter-highbury-grange

- Target: `dom:v1:7fe82daefc0037202df712f47f4d4cf45a2a8784c04ea7b21604404df85229af:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/64/alfa/failures/19` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/64/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/request-restore-lost-southwark-police-officers

- Target: `dom:v1:0c24be5b7d8cd9449a7460524baaf63689cfa25b670a08e57d456b293441bfd4:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/65/alfa/failures/19` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/65/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area

- Target: `dom:v1:c3d22deb398f1ec0bd68cd067401f39930d02dec6201d82bacebbe4e4a1f3a7d:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/66/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/66/alfa/failures/19` |

#### ACT 7d6734 — https://www.london.gov.uk/request-stop-conversion-premier-house

- Target: `dom:v1:4f6a6c8cd967db7a38c41456b46ba5457f30bf73faa0a1f6d66aae4196faeb08:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/67/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/67/alfa/failures/19` |

#### ACT 7d6734 — https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction

- Target: `dom:v1:a2d7a435a8eb789397957847e49815d6898be792274f2d536e72fc302a8d4fdc:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/68/alfa/failures/19` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/68/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout

- Target: `dom:v1:23c6f430f5e8230aa7cffce889ff5468c8ef5ebc50ff2b155716b594a0221bdd:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/69/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/69/alfa/failures/19` |

#### ACT 7d6734 — https://www.london.gov.uk/safer-roads-request-chiswick

- Target: `dom:v1:066e2d63a89da502aa551546f3f2d5c6b694bdbfd55aeaf35ede78451846bb47:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/70/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/70/alfa/failures/19` |

#### ACT 7d6734 — https://www.london.gov.uk/step-free-access-rayners-lane-tube-station-request

- Target: `dom:v1:1316ab5e1e5f63a02d6ebb3871345ed24e1f68b2155d8ed774d4428d4fd38b0a:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/71/alfa/failures/19` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/71/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns

- Target: `dom:v1:b426d0d67543cbb527f3fa32453a7e7d0760b8409f74e674918b2547df8dc877:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/73/alfa/failures/19` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/73/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall

- Target: `dom:v1:138fcbbdf5cd0c8a59e4218501d6d70cadccdc276b5d4597719eccdac685e70c:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/18/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/18/alfa/failures/27` |

#### ACT 7d6734 — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall

- Target: `dom:v1:0d75d61ee4f62c7a5817ba6317b7325e676565cb39e3bbf529739f23847730b3:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/74/alfa/failures/20` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/74/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting

- Target: `dom:v1:e9340fbf18f708a773ab988fad9d39680a3a67864b0e107ec7b02e9b6c7f151b:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/29/alfa/failures/20` |
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/29/axe/failures/0` |

#### ACT 7d6734 — https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion

- Target: `dom:v1:c5fb1d22f678f0bcf28482fd9046c580036f84b6476dfd9f0eb1b60573196df3:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/72/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/72/alfa/failures/20` |

#### ACT 7d6734 — https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time

- Target: `dom:v1:beef83e0c2db8736a9c68c039e9062152b63fd6f156d430ad42d8a5c6d5729b3:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/30/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/30/alfa/failures/22` |

### Single-engine findings

One engine reported each of these on a target no other engine reported at the same time. Silence is not a pass; these are review candidates, not confirmed misses.

- ACT bc4a75 — https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion
  - Target: `dom:v1:c5fb1d22f678f0bcf28482fd9046c580036f84b6476dfd9f0eb1b60573196df3:/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[2]/div[1]/div[2]/ul[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r68)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access, AccessLint.
- ACT 46ca7f — https://www.london.gov.uk/
  - Target: `dom:v1:89ebc126b769651da76f9e57d9c8f2a6fc281def21b33ae3c5f418f402ce991b:/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[8]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/form[1]/fieldset[2]/div[1]/div[1]/div[1]/div[1]/iframe[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r86)
  - Mapped to the same ACT rule but silent here: axe, Equal Access, AccessLint — a candidate for review.
- ACT bisz58 — https://london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services
  - Target: `dom:v1:aaf0f3731e278e7c95b41efd4437850cd813686e0d93b22bbaf3b0ecfc12d88b:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://london.gov.uk/programmes-strategies/accessibility
  - Target: `dom:v1:f05e5728b34e8dd173e6c5a96bdb44d69f9d3089db5136b0ecde3fd451be5a43:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/finding-building-or-land
  - Target: `dom:v1:30a9bb733bd6a72876372bdadc77460b0a6d90c11509dc7e0fe8f3a364591c6e:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/coronavirus-updates-and-guidance
  - Target: `dom:v1:a28ce690430cf3713a981688eaf108b217deca33353847c4a79e2f0c5802bdaa:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 46ca7f — https://www.london.gov.uk/user/login?destination=/programmes-and-strategies/environment-and-climate-change/energy/renew-0/contact-renew
  - Target: `dom:v1:8554a966f8d4ce34cd3481e8a13e035190caa875aa8916301fe22156e7a03734:/html[1]/body[1]/div[7]/div[1]/div[1]/iframe[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r86)
  - Mapped to the same ACT rule but silent here: axe, Equal Access, AccessLint — a candidate for review.
- ACT 46ca7f — https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online
  - Target: `dom:v1:af782383c721f439a83a6ce33f0f5bece32527e25ff7a289b6e3396f52449689:/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[28]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/form[1]/fieldset[2]/div[1]/div[1]/div[1]/div[1]/iframe[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r86)
  - Mapped to the same ACT rule but silent here: axe, Equal Access, AccessLint — a candidate for review.
- ACT 5c01ea — https://nationalcareers.service.gov.uk/
  - Target: `dom:v1:8c010ae9aab2d6f2e219cd42c94ba40667f3a5d9c1da71d4fcc063c6bc603c19:/html[1]/body[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/iframe[1]`
  - Only engine: axe (aria-allowed-attr)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
  - Frame-scoped: reported inside a nested document (#homepagevideo &gt; .ytmVideoInfoVideoTitle). Other engines may not scan frames, so their silence is not a missed detection.
- ACT bisz58 — https://www.london.gov.uk/programmes-strategies/jobs-and-skills/mayors-construction-academy/register-interest
  - Target: `dom:v1:a9d5ad90780a13f0a841ff911fbb53e3c9d695be21be13f14b277f10f5dd64b7:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 97a4e1 — https://nationalcareers.service.gov.uk/
  - Target: `dom:v1:8c010ae9aab2d6f2e219cd42c94ba40667f3a5d9c1da71d4fcc063c6bc603c19:/html[1]/body[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/iframe[1]`
  - Only engine: axe (button-name)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
  - Frame-scoped: reported inside a nested document (#homepagevideo &gt; .ytmVideoInfoChannelAvatar). Other engines may not scan frames, so their silence is not a missed detection.
- ACT bisz58 — https://www.london.gov.uk/programmes-strategies/volunteering/search/
  - Target: `dom:v1:bd23476740c3e3a19a7df69e5da6b6e7d0d8a3ca9459229cabb147c38c2d6650:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://london.gov.uk/programmes-strategies/accessibility-statement-talk-london
  - Target: `dom:v1:6440220c6cab81ca3fb6e5db42543c6eacce85b9ccbc9daa5afca2163e5d8c15:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://london.gov.uk/programmes-strategies/arts-and-culture/find-out-whats-useful-culture-websites
  - Target: `dom:v1:c37816379f8f61955dc931f4bda498c110ed98f779e3cc124045ea3734dd0d40:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://london.gov.uk/programmes-strategies/accessibility/accessible-comms-policy
  - Target: `dom:v1:e9b1133c4fda81b744d41d9baaf075706054fd0e11d0900e93b114592f7f0184:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-schools
  - Target: `dom:v1:cf586fad9add9f68e954d7bbc32e6217fa64d367e02ba794fd739833098c36b1:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant
  - Target: `dom:v1:e865d46800f2ed668de889b9db96c87b6e2772de841aa656ede97b00a1f4579a:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards
  - Target: `dom:v1:fa0c2abadb197087104837386a67a85624c2482ac4c7b448352ce4d1968b9156:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT bc4a75 — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
  - Target: `dom:v1:632a3738246a7974852c76a0e1dd6e73ab929d5411c20f894f086feeb158a9f1:/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[2]/div[1]/div[2]/ul[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r68)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access, AccessLint.
- ACT bisz58 — https://www.london.gov.uk/programmes-strategies/jobs-and-skills/find-adult-learning-providers-near-me
  - Target: `dom:v1:27903d0b4f42936482b1aff3e17960d292efe8458c51d49624487907cadda4bc:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://london.gov.uk/programmes-strategies/mayors-office-policing-and-crime/services-we-fund/supporting-victims-and-witnesses
  - Target: `dom:v1:35f3d79e04426e3f02e53d0a9580e90f06cfc9e7ce7446c6e953564e100822b2:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://london.gov.uk/programmes-strategies/education-and-youth/young-londoners/new-deal-young-people/find-resources-mentoring-programmes/mentoring-and-mental-health-support-programme-funding-2026-27
  - Target: `dom:v1:eb31f2525eab09592b642280ee32761bd25d751ebe4d636e464346426e0bb627:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 78fd32 — https://www.london.gov.uk/
  - Target: `dom:v1:89ebc126b769651da76f9e57d9c8f2a6fc281def21b33ae3c5f418f402ce991b:/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[5]/div[1]/div[1]/div[2]/div[1]/div[2]/h3[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r93)
  - Mapped to the same ACT rule but silent here: axe, Equal Access, AccessLint — a candidate for review.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant
  - Target: `dom:v1:e865d46800f2ed668de889b9db96c87b6e2772de841aa656ede97b00a1f4579a:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT bisz58 — https://www.london.gov.uk/programmes-strategies/mayors-office-policing-and-crime-mopac/mopac-guidance-and-resources/reporting-hate-crime
  - Target: `dom:v1:e1f5e3fb08187fa2fdb5fcd80ab0ed76074430878a0716dc2c5c407f34c64a0a:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/space-register
  - Target: `dom:v1:e9bc18bfb05683dc43099666060064ecfe902387c4e7db0c14c9828e1a2cb29f:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.london.gov.uk/programmes-strategies/education-and-youth/schools-success/schools-success-mapped
  - Target: `dom:v1:f7b33ea6e05da6bff536f57f3b58850e30ddcfeeed196899bfd2a012aeb652ca:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bc4a75 — https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund
  - Target: `dom:v1:b138c9e127ee49a0380ab7562c4e4ba7d04e2765d620a44863a11b7f8f07559b:/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/ul[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r68)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access, AccessLint.
- ACT 2ee8b8 — https://www.gov.uk/settled-status-eu-citizens-families/applying-for-settled-status
  - Target: `dom:v1:96c79282a1e5c7057b0ae95e495ebaec61b039a3843c1644e4426b0242efdc4f:/html[1]/body[1]/header[1]/div[1]/div[1]/div[1]/nav[1]/div[4]/button[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r14)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards
  - Target: `dom:v1:fa0c2abadb197087104837386a67a85624c2482ac4c7b448352ce4d1968b9156:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT bisz58 — https://www.london.gov.uk/programmes-strategies/housing-and-land
  - Target: `dom:v1:f73c24938be0e3ddfbcffe14cf2d2c22ab4a4e752d825a20733506cd74a03517:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-businesses
  - Target: `dom:v1:5bc22e14e1000880fb18f27f10bd32cfa9cd370e457da0e4588fd62a0c20247f:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 5c01ea — https://nationalcareers.service.gov.uk/
  - Target: `dom:v1:8c010ae9aab2d6f2e219cd42c94ba40667f3a5d9c1da71d4fcc063c6bc603c19:/html[1]/body[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/iframe[1]`
  - Only engine: axe (aria-prohibited-attr)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
  - Frame-scoped: reported inside a nested document (#homepagevideo &gt; #movie_player). Other engines may not scan frames, so their silence is not a missed detection.
- ACT bisz58 — https://www.london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services
  - Target: `dom:v1:9b0cd4c46d1fd7cbbf8138feae1f140f18a1b0c2a6b3eb581c0eda1986bef0b8:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards
  - Target: `dom:v1:4c1a92ba24804d224f9999546088d7c316cba348b6d51dbabc20293de07378cb:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://london.gov.uk/programmes-strategies/education-and-youth/healthy-early-years-london-and-healthy-schools-london/accessibility-statement-healthy-early-years-london-and-healthy-schools-london
  - Target: `dom:v1:ab267e01687bff576f0bdea523a0115dbf090cc1ee4f0f1bc57e3cd06180cf8e:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://london.gov.uk/programmes-strategies/communities-and-social-justice/help-cost-living/income-and-budgeting/debt-help/where-find-debt-advice
  - Target: `dom:v1:337cb036ede784dbc3e968ed2434cb64c323ccbf7bd9182d60c0f40fb8785103:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant
  - Target: `dom:v1:4b5a1d927eb5079855c4ba3d54e3f9517c7b7d73e0d8e7f4b7356f15196f5b35:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.london.gov.uk/programmes-strategies/volunteering/resources-organisations-social-enterprises-and-charities/changes-team-london-volunteering-website-faqs
  - Target: `dom:v1:2945e41bf41a0c51cf00cd53513f9be839322bb962075afbd2adc3e0b8bc9fc2:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.

### Native rules without an ACT mapping

These rules cannot be compared across engines yet. An engine that stays silent on an unmapped rule is not evidence that it passed.

| Engine | Native rule | Observations |
|---|---|---:|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r111` | 1482 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r66` | 145 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r73` | 142 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r57` | 117 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r87` | 70 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r56` | 11 |
| axe | `landmark-unique` | 11 |
| axe | `region` | 10 |
| axe | `empty-table-header` | 9 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r74` | 7 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r53` | 5 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r62` | 5 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r80` | 5 |
| axe | `heading-order` | 5 |
| axe | `link-in-text-block` | 3 |
| … | 7 more engine/rule pairs | |

### Target disagreements

- act:2ee8b8 on https://homes.london.gov.uk/: 9 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:bc659a on https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:bc659a on https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.

### Related but distinct

No target had two different failure mechanisms reported.

## 🧪 ACT rule coverage

Grouped by W3C ACT rule, so engines can be compared on the same test. An engine that reports nothing is silent, not passing; single-engine findings are candidates for either a false positive or a missed detection and need review. Findings include observations whose target could not be resolved; the target count includes only resolved targets.

### [7d6734](https://www.w3.org/WAI/standards-guidelines/act/rules/7d6734/)

- W3C ACT rule: [7d6734](https://www.w3.org/WAI/standards-guidelines/act/rules/7d6734/)
- Engines mapped: axe, alfa, accesslint
- Engines reporting: axe, alfa
- Findings: 130 across 62 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `svg-img-alt` (verified) | 65 |
| alfa | `sia-r43` (verified) | 65 |
| accesslint | `text-alternatives/svg-img-alt` (verified) | 0 |

### [bc659a](https://www.w3.org/WAI/standards-guidelines/act/rules/bc659a/)

- W3C ACT rule: [bc659a](https://www.w3.org/WAI/standards-guidelines/act/rules/bc659a/)
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, alfa
- Findings: 78 across 26 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `meta-refresh` (verified) | 52 |
| alfa | `sia-r9` (verified) | 26 |
| equalAccess | `meta_refresh_delay` (verified) | 0 |
| accesslint | `enough-time/meta-refresh` (verified) | 0 |
| sa11y | `META_REFRESH` (verified) | 0 |

### [bisz58](https://www.w3.org/WAI/standards-guidelines/act/rules/bisz58/)

- W3C ACT rule: [bisz58](https://www.w3.org/WAI/standards-guidelines/act/rules/bisz58/)
- Engines mapped: axe, alfa, accesslint, sa11y
- Engines reporting: axe, alfa
- Findings: 78 across 26 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `meta-refresh` (verified), `meta-refresh-no-exceptions` (verified) | 52 |
| alfa | `sia-r96` (verified) | 26 |
| accesslint | `enough-time/meta-refresh-no-exception` (verified) | 0 |
| sa11y | `META_REFRESH` (verified) | 0 |

### [2ee8b8](https://www.w3.org/WAI/standards-guidelines/act/rules/2ee8b8/)

- W3C ACT rule: [2ee8b8](https://www.w3.org/WAI/standards-guidelines/act/rules/2ee8b8/)
- Engines mapped: axe, alfa, equalAccess
- Engines reporting: axe, alfa
- Findings: 19 across 10 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `label-content-name-mismatch` (verified) | 9 |
| alfa | `sia-r14` (verified) | 10 |
| equalAccess | `label_name_visible` (verified) | 0 |

### [bc4a75](https://www.w3.org/WAI/standards-guidelines/act/rules/bc4a75/)

- W3C ACT rule: [bc4a75](https://www.w3.org/WAI/standards-guidelines/act/rules/bc4a75/)
- Engines mapped: axe, alfa
- Engines reporting: alfa
- Findings: 4 across 3 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-required-children` (verified) | 0 |
| alfa | `sia-r68` (verified) | 4 |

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

### [46ca7f — Element marked as decorative is not exposed](https://www.w3.org/WAI/standards-guidelines/act/rules/46ca7f/)

- W3C ACT rule: [46ca7f](https://www.w3.org/WAI/standards-guidelines/act/rules/46ca7f/) (proposed)
- WCAG: 1.1.1
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: alfa
- Findings: 3 across 3 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `presentation-role-conflict` (verified) | 0 |
| alfa | `sia-r86` (verified) | 3 |
| equalAccess | `aria_attribute_valid` (verified) | 0 |
| accesslint | `aria/presentation-role-conflict` (verified) | 0 |

### [afw4f7 — Text has minimum contrast](https://www.w3.org/WAI/standards-guidelines/act/rules/afw4f7/)

- W3C ACT rule: [afw4f7](https://www.w3.org/WAI/standards-guidelines/act/rules/afw4f7/) (proposed)
- WCAG: 1.4.3
- Engines mapped: axe, equalAccess, accesslint
- Engines reporting: axe
- Findings: 3 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `color-contrast` (verified) | 3 |
| equalAccess | `text_contrast_sufficient` (verified) | 0 |
| accesslint | `distinguishable/color-contrast` (verified) | 0 |

### [23a2a8 — Image has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/23a2a8/)

- W3C ACT rule: [23a2a8](https://www.w3.org/WAI/standards-guidelines/act/rules/23a2a8/) (proposed)
- WCAG: 1.1.1
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, alfa
- Findings: 2 across 1 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `image-alt` (verified), `role-img-alt` (verified) | 1 |
| alfa | `sia-r2` (verified) | 1 |
| equalAccess | `img_alt_valid` (verified) | 0 |
| accesslint | `text-alternatives/img-alt` (verified) | 0 |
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

### [b4f0c3 — Meta viewport allows for zoom](https://www.w3.org/WAI/standards-guidelines/act/rules/b4f0c3/)

- W3C ACT rule: [b4f0c3](https://www.w3.org/WAI/standards-guidelines/act/rules/b4f0c3/) (proposed)
- WCAG: 1.4.4, 1.4.10
- Engines mapped: axe, alfa, accesslint, sa11y
- Engines reporting: axe, alfa
- Findings: 2 across 1 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `meta-viewport` (verified) | 1 |
| alfa | `sia-r47` (verified) | 1 |
| accesslint | `distinguishable/meta-viewport` (verified) | 0 |
| sa11y | `META_MAX` (verified), `META_SCALABLE` (verified) | 0 |

### [2779a5 — HTML page has non-empty title](https://www.w3.org/WAI/standards-guidelines/act/rules/2779a5/)

- W3C ACT rule: [2779a5](https://www.w3.org/WAI/standards-guidelines/act/rules/2779a5/)
- WCAG: 2.4.2
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: alfa
- Findings: 1 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `document-title` (verified) | 0 |
| alfa | `sia-r1` (verified) | 1 |
| equalAccess | `page_title_exists` (verified) | 0 |
| accesslint | `navigable/document-title` (verified) | 0 |
| sa11y | `META_TITLE` (verified) | 0 |

### [6cfa84](https://www.w3.org/WAI/standards-guidelines/act/rules/6cfa84/)

- W3C ACT rule: [6cfa84](https://www.w3.org/WAI/standards-guidelines/act/rules/6cfa84/)
- Engines mapped: axe, alfa, accesslint, sa11y
- Engines reporting: alfa
- Findings: 1 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-hidden-focus` (verified) | 0 |
| alfa | `sia-r17` (verified) | 1 |
| accesslint | `aria/aria-hidden-focus` (verified) | 0 |
| sa11y | `HIDDEN_FOCUSABLE` (verified) | 0 |

### [78fd32](https://www.w3.org/WAI/standards-guidelines/act/rules/78fd32/)

- W3C ACT rule: [78fd32](https://www.w3.org/WAI/standards-guidelines/act/rules/78fd32/)
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: alfa
- Findings: 1 across 1 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `avoid-inline-spacing` (verified) | 0 |
| alfa | `sia-r93` (verified) | 1 |
| equalAccess | `text_spacing_valid` (verified) | 0 |
| accesslint | `distinguishable/line-height` (verified) | 0 |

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

### [b5c3f8](https://www.w3.org/WAI/standards-guidelines/act/rules/b5c3f8/)

- W3C ACT rule: [b5c3f8](https://www.w3.org/WAI/standards-guidelines/act/rules/b5c3f8/)
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: alfa
- Findings: 1 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `html-has-lang` (verified) | 0 |
| alfa | `sia-r4` (verified) | 1 |
| equalAccess | `html_lang_exists` (verified) | 0 |
| accesslint | `readable/html-has-lang` (verified) | 0 |
| sa11y | `META_LANG` (verified) | 0 |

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

- Previous correlated issues: 100
- Current correlated issues: 100
- Persisting: 100
- Changed evidence (same page element, document changed): 0
- Newly observed: 0
- Not observed in this run: 0 (this is not the same as fixed)
