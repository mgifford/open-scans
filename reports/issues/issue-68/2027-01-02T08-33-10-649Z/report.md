# Scan Report: London DARKMODE

- Issue: https://github.com/mgifford/open-scans/issues/68
- Submitted by: scheduled-scan
- Scanned at: 2027-01-02T08:33:06.092Z
- Engines requested: axe, ALFA
- Engines executed: axe, ALFA
- ⚠️ axe failed on 2 page(s): Skipped because initial URL fetch failed
- ⚠️ ALFA failed on 2 page(s): Skipped because initial URL fetch failed
- Observed engine versions: axe 4.14.1, ALFA 0.84.5
## What these findings are

Automated findings are potential accessibility issues, not a complete assessment of WCAG conformance.
More reported findings do not necessarily indicate better testing. Some findings require human review,
and some may be advisories or incorrect results.

- Engine observations: 2310
- Unique reported occurrences: 2306
- Unique remediation opportunities: 34
- Reported potential failures: 2310
- Advisories: 0
- Findings needing review: 0
- Unresolved observations: 2041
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
  - 🔍 **More contrast (`prefers-contrast: more`):** 1 of 65 checked pages has styles for more contrast. 63 pages have none. 1 page could not be determined because not every stylesheet could be read.
  - 🖥️ **Forced colors:** 2 of 100 URLs (2%) support `forced-colors: active`
  - 🪟 **Reduced transparency:** 1 of 100 URLs (1%) support `prefers-reduced-transparency: reduce`
- ALFA outcomes: 106613 passed, 2132 failed, 13883 cantTell, 4888 inapplicable
- axe outcomes: 79939 passed, 178 failed, 201 cantTell, 6254 inapplicable
- Equal Access outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- AccessLint outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- Sa11y outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 warnings, 0 cantTell, 0 inapplicable
- Reflow risk outcomes (WCAG 1.4.10, indicator only — not a conformance verdict): 14 failed, 0 potential, 84 passed, 0 cantTell, 2 not executed
- Semantica11y outcomes (semantic HTML/ARIA suggestions, kept separate from WCAG violation counts): 182 errors, 627 warnings, 30 suggestions, 2 not executed
- Repeated observations within one engine: 0 (never merged across engines)
- Raw engine observations retained: 2310
- Observations with unresolved or ambiguous targets: 0
- Correlated issues (2+ engines, same resolved target): 100 (0 ACT-verified, 0 inferred)
- Single-engine findings: 41; target disagreements: 3
- Related but distinct: 0; not comparable: 0

## Support for more contrast

**Recommendation: add support for `prefers-contrast: more`. Some pages do not respond when a visitor asks their system for more contrast.**

People with low vision, or anyone in bright light, can ask for more contrast in their system settings, for example with Increase contrast in macOS and iOS. Keep your default colours at AA and use stronger ones only when a visitor asks. WCAG 2.2 A and AA do not require this, so it is not counted as a failure.

1 of 65 checked pages has styles for more contrast. 63 pages have none. 1 page could not be determined because not every stylesheet could be read.

In light mode, 190 of 4613 text elements that meet AA are below AAA (7:1, or 4.5:1 for large text). The colour pairs below affect the most text, so start there.

| Mode | Text colour | Background | Contrast now | Aim for | Text elements | Pages | Example element |
|---|---|---|---|---|---|---|---|
| light | #ffffff | #e7135d | 4.51:1 | 7:1 | 63 | 59 | `#edit-submit` |
| light | #1a65a6 | #f4f8fb | 5.69:1 | 7:1 | 49 | 2 | `.js-confirmation-buttons > .govuk-link[href$="cookies"]` |
| light | #1a65a6 | #ffffff | 6.07:1 | 7:1 | 43 | 2 | `.gem-c-contents-list__list-item.gem-c-contents-list__list-item--dashed:nth-child(1) > .gem-c-contents-list__link.gem-print-force-link-styles.govuk-link` |
| light | #255faf | #ffffff | 6.29:1 | 7:1 | 11 | 1 | `a[name="_ftnref1"] > sup` |
| light | #45556c | #f1f5f9 | 6.92:1 | 7:1 | 9 | 1 | `.pl-2\.5` |

```css
@media (prefers-contrast: more) {
  :root {
    /* Replace these with your own custom properties. Aim for 7:1, or
       4.5:1 for large text. Add a second set if you have a dark mode. */
    --text-muted: #333333;
    --link: #003d99;
    --border: #595959;
  }
}
```

[How to support more contrast](https://mgifford.github.io/ACCESSIBILITY.md/examples/COLOR_CONTRAST_ACCESSIBILITY_BEST_PRACTICES.html#when-support-for-more-contrast-is-missing)

This checks whether styles exist, not whether they work. Text over images or gradients is not measured.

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
| [View Page](https://homes.london.gov.uk/) | 16 | 120 | **136** | Home - Homes for Londoners |
| [View Page](https://www.gov.uk/settled-status-eu-citizens-families/applying-for-settled-status) | 3 | 103 | **106** | Apply to the EU Settlement Scheme (settled and pre-settled status): Apply to the EU Settlement Scheme - GOV.UK |
| [View Page](https://nationalcareers.service.gov.uk/) | 3 | 59 | **62** | Careers advice - job profiles, information and resources \| Get careers information and advice |
| [View Page](https://www.london.gov.uk/defending-londons-postal-service) | 4 | 46 | **50** | Defending London&#039;s Postal Service \| London City Hall |
| [View Page](https://www.london.gov.uk/covid-19-resources-and-services-your-language) | 2 | 46 | **48** | COVID-19 resources and services in your language \| London City Hall |
| [View Page](https://data.london.gov.uk/dataset/lfb-financial-and-performance-reporting-201920-e7xqq) | 2 | 44 | **46** | LFB financial and performance reporting 2019&#x2F;20 \| London Datastore |
| [View Page](https://www.london.gov.uk/) | 1 | 40 | **41** | Home page - London City Hall |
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
| [View Page](https://www.london.gov.uk/) | 4 | 7 | 0 | - | Home page - London City Hall |
| [View Page](https://www.facebook.com/OldOakParkRoyal/) | 3 | 28 | 0 | - | Old Oak and Park Royal Development Corporation \| London |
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

| Rule | Pages Affected | Documentation |
|---|---:|---|
| [SIA-R111](https://alfa.siteimprove.com/rules/sia-r111): Interactive elements have a sufficient target size | **71** of 100 | [View Rule](https://alfa.siteimprove.com/rules/sia-r111) |
| [SIA-R73](https://alfa.siteimprove.com/rules/sia-r73): Paragraphs of text have a line height that is not too small | **70** of 100 | [View Rule](https://alfa.siteimprove.com/rules/sia-r73) |
| [SIA-R66](https://alfa.siteimprove.com/rules/sia-r66): Text has enhanced contrast with its background | **68** of 100 | [View Rule](https://alfa.siteimprove.com/rules/sia-r66) |
| [SIA-R87](https://alfa.siteimprove.com/rules/sia-r87): The first focusable element on the page is a skip link to the main content | **68** of 100 | [View Rule](https://alfa.siteimprove.com/rules/sia-r87) |
| [SIA-R57](https://alfa.siteimprove.com/rules/sia-r57): Visible text content on the page is contained within a landmark region | **67** of 100 | [View Rule](https://alfa.siteimprove.com/rules/sia-r57) |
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

**689 unique patterns** across 96 page(s) and 3163 occurrence(s). Container categories are selector-derived candidates, not component ownership.

Locator coverage: 581 pattern(s) with selectors, 0 mixed, 107 HTML-only, 1 with no locator.

| Category | Unique patterns | Occurrences | Pages |
|---|---:|---:|---:|
| Header/banner | 6 | 69 | 67 |
| Buttons | 49 | 118 | 70 |
| Footer | 68 | 407 | 94 |
| Dialogs | 6 | 137 | 69 |
| Document/page-level | 27 | 160 | 39 |
| Forms | 10 | 10 | 2 |
| Form controls | 11 | 77 | 69 |
| Frames and embeds | 2 | 2 | 1 |
| Headings | 9 | 9 | 6 |
| Images | 6 | 139 | 69 |
| Links | 37 | 332 | 71 |
| Lists | 85 | 85 | 3 |
| Main content | 231 | 287 | 69 |
| Navigation | 95 | 1040 | 69 |
| Unassigned | 47 | 291 | 72 |

### Patterns by container

| Container | Rule | Engine | Occurrences | Pages | Pattern ID |
|---|---|---|---:|---:|---|
| Images (image) | missing-role-action | Semantica11y | 132 | 66 | A11Y-PAT-E627BBD5B00F |
| Unassigned | aria-landmarks | Semantica11y | 66 | 66 | A11Y-PAT-5654C845162E |
| Dialogs (dialog) | aria-modal | Semantica11y | 66 | 66 | A11Y-PAT-B42FE2969C58 |
| Dialogs (dialog) | aria-modal | Semantica11y | 66 | 66 | A11Y-PAT-BF1CBC997EDD |
| Unassigned | https://alfa.siteimprove.com/rules/sia-r87 | Siteimprove ALFA | 65 | 65 | A11Y-PAT-2714932DF6AD |
| Links (link) | https://alfa.siteimprove.com/rules/sia-r57 | Siteimprove ALFA | 65 | 65 | A11Y-PAT-63FB685E7097 |
| Buttons (button) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 65 | 65 | A11Y-PAT-6A7CC0C8B69F |
| Links (link) | native-label | Semantica11y | 65 | 65 | A11Y-PAT-7B3833541872 |
| Links (link) | native-label | Semantica11y | 65 | 65 | A11Y-PAT-92C90F835BA6 |
| Links (link) | native-label | Semantica11y | 65 | 65 | A11Y-PAT-95EDAFB8EA0C |
| Unassigned | svg-img-alt | axe-core | 65 | 65 | A11Y-PAT-98A5895161C8 |
| Form controls (form-control) | missing-form-labels | Semantica11y | 65 | 65 | A11Y-PAT-C1CC3BC5FF03 |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 64 | 64 | A11Y-PAT-03C0ED9FAE3B |
| Footer (contentinfo) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 64 | 64 | A11Y-PAT-1139AECC18D4 |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 64 | 64 | A11Y-PAT-1331AD10EE3C |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 64 | 64 | A11Y-PAT-137AB917D5DA |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 64 | 64 | A11Y-PAT-1442C6F43A7C |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 64 | 64 | A11Y-PAT-291ECFCA2ED1 |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 64 | 64 | A11Y-PAT-2A1BDD6B9C55 |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 64 | 64 | A11Y-PAT-314B6C71EE95 |

_Showing the first 20 of 689 patterns; see `patterns.csv` for all rows._

## 📊 Detailed Results

Complete scan results for all tested pages:

| Submitted URL | Final URL | Status | HTTP | Redirected | Time (ms) | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Duplicates | Notes |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| https://london.gov.uk/ | https://www.london.gov.uk/ | OK | 200 | yes | 21825 | 1 | 40 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R60, SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R86 (Elements marked as decorative (e.g. via alt="" or role="presentation") are not exposed in the accessibility tree), SIA-R87 (The first focusable element on the page is a skip link to the main content), SIA-R93 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/find-us-facebook | https://www.facebook.com/OldOakParkRoyal/ | OK | 200 | yes | 21561 | 4 | 7 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R17, SIA-R59 (Document has at least one heading to identify its main content), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-dialog-name, meta-viewport-large |
| https://london.gov.uk/find-advice-and-support | https://www.london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services | FAIL | 403 | yes | 22781 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/warmer-homes-faqs/i-received-support-under-first-phase-warmer-homes-can-i-re-apply-phase-warmer-homes | https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant | FAIL | 403 | yes | 21940 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/programmes-strategies/accessibility | https://london.gov.uk/programmes-strategies/accessibility | FAIL | 403 | no | 31234 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/programmes-strategies/accessibility-statement-talk-london | https://london.gov.uk/programmes-strategies/accessibility-statement-talk-london | FAIL | 403 | no | 22065 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/finding-building-or-land | https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/finding-building-or-land | FAIL | 403 | no | 20540 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/find-affordable-home | https://homes.london.gov.uk/ | OK | 200 | yes | 27506 | 16 | 120 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R14 (The visible label text of an element is included in its accessible name), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R74, SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: color-contrast, label-content-name-mismatch, region |
| https://london.gov.uk/find-course-london | https://www.london.gov.uk/programmes-strategies/jobs-and-skills/find-adult-learning-providers-near-me | FAIL | 403 | yes | 22426 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/find-healthy-school | https://www.london.gov.uk/programmes-strategies/education-and-youth/schools-success/schools-success-mapped | FAIL | 403 | yes | 21394 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/find-opportunities | https://www.london.gov.uk/programmes-strategies/volunteering/search/ | FAIL | 403 | yes | 20491 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/find-your-london-festival | https://www.london.gov.uk/events/2016-03-18/find-your-london/find-your-london-festival-map | FAIL | 404 | yes | 24881 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/programmes-strategies/accessibility/accessible-comms-policy | https://london.gov.uk/programmes-strategies/accessibility/accessible-comms-policy | FAIL | 403 | no | 20631 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services | https://london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services | FAIL | 403 | no | 20281 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/programmes-strategies/communities-and-social-justice/help-cost-living/income-and-budgeting/debt-help/where-find-debt-advice | https://london.gov.uk/programmes-strategies/communities-and-social-justice/help-cost-living/income-and-budgeting/debt-help/where-find-debt-advice | FAIL | 403 | no | 20460 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/programmes-strategies/education-and-youth/young-londoners/new-deal-young-people/find-resources-mentoring-programmes/mentoring-and-mental-health-support-programme-funding-2026-27 | https://london.gov.uk/programmes-strategies/education-and-youth/young-londoners/new-deal-young-people/find-resources-mentoring-programmes/mentoring-and-mental-health-support-programme-funding-2026-27 | FAIL | 403 | no | 20884 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/programmes-strategies/mayors-office-policing-and-crime/services-we-fund/supporting-victims-and-witnesses | https://london.gov.uk/programmes-strategies/mayors-office-policing-and-crime/services-we-fund/supporting-victims-and-witnesses | FAIL | 403 | no | 20256 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/what-affordable-home-and-how-can-i-find-one | https://www.london.gov.uk/programmes-strategies/housing-and-land | FAIL | 403 | yes | 20682 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall | https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall | OK | 200 | yes | 25557 | 1 | 32 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/workshop-findings | https://www.london.gov.uk/publications/festival-ideas-workshop-findings | OK | 200 | yes | 26513 | 10 | 30 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R68 (Elements with an explicit ARIA role have the required owned/child elements), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: empty-table-header, svg-img-alt |
| https://london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here | https://www.london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here | OK | 200 | yes | 24431 | 1 | 25 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners | https://www.london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners | OK | 200 | yes | 24568 | 1 | 25 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there | https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there | OK | 200 | yes | 24462 | 2 | 26 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R53 (Headings do not skip heading levels in the document outline), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, svg-img-alt |
| https://london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring | https://www.london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring | OK | 200 | yes | 24396 | 1 | 25 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/city-hall-blog/where-find-best-londons-culture-online | https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online | OK | 200 | yes | 27353 | 1 | 26 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R86 (Elements marked as decorative (e.g. via alt="" or role="presentation") are not exposed in the accessibility tree), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support | https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support | OK | 200 | yes | 24463 | 1 | 28 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/space-register | https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/space-register | FAIL | 403 | no | 20224 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/programmes-strategies/education-and-youth/healthy-early-years-london-and-healthy-schools-london/accessibility-statement-healthy-early-years-london-and-healthy-schools-london | https://london.gov.uk/programmes-strategies/education-and-youth/healthy-early-years-london-and-healthy-schools-london/accessibility-statement-healthy-early-years-london-and-healthy-schools-london | FAIL | 403 | no | 20702 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/warmer-homes-faqs/where-can-i-find-out-more-about-different-kinds-improvements | https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant | FAIL | 403 | yes | 21492 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting | https://www.london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting | OK | 200 | yes | 24372 | 1 | 25 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time | https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time | OK | 200 | yes | 25729 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/apply-access | https://www.london.gov.uk/media-centre | OK | 200 | yes | 24292 | 3 | 37 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R56 (Landmarks with the same role are distinguishable by their accessible name), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, svg-img-alt |
| https://london.gov.uk/apply-settled-status | https://www.gov.uk/settled-status-eu-citizens-families/applying-for-settled-status | OK | 200 | yes | 19662 | 3 | 103 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R14 (The visible label text of an element is included in its accessible name), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
| https://london.gov.uk/bookshop-sales-assistant | https://www.london.gov.uk/programmes-strategies/volunteering/resources-organisations-social-enterprises-and-charities/changes-team-london-volunteering-website-faqs | FAIL | 403 | yes | 21055 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/bus-services-436-and-452 | https://consultations.tfl.gov.uk/buses/436-452 | FAIL | 530 | yes | 18937 | 5 | 3 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R2 (Images have an accessible name or are marked as decorative), SIA-R47, SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: image-alt, landmark-one-main, meta-viewport, region |
| https://london.gov.uk/contact-renew | https://www.london.gov.uk/user/login?destination=/programmes-and-strategies/environment-and-climate-change/energy/renew-0/contact-renew | OK | 200 | yes | 22208 | 1 | 7 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R86 (Elements marked as decorative (e.g. via alt="" or role="presentation") are not exposed in the accessibility tree), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
| https://london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already | https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already | OK | 200 | yes | 25395 | 3 | 30 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R53 (Headings do not skip heading levels in the document outline), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, svg-img-alt |
| https://london.gov.uk/covid-19-resources-and-services-your-language | https://www.london.gov.uk/covid-19-resources-and-services-your-language | OK | 200 | yes | 32680 | 2 | 46 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R53 (Headings do not skip heading levels in the document outline), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, svg-img-alt |
| https://london.gov.uk/defending-londons-postal-service | https://www.london.gov.uk/defending-londons-postal-service | OK | 200 | yes | 24217 | 4 | 46 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R62 (Links within blocks of text are visually distinguishable from surrounding text), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: link-in-text-block, svg-img-alt |
| https://london.gov.uk/download-full-report | https://london.gov.uk/download-full-report | FAIL | - | no | 142 | 0 | 0 | 0 | 0 | 0 | Blocked target 'https://www.london.gov.uk/sites/default/files/gla_smartlondon_report_web_3.pdf': non-web document URLs cannot be accessibility-scanned |
| https://london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students | https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students | OK | 200 | yes | 24209 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/lfb-reporting | https://data.london.gov.uk/dataset/lfb-financial-and-performance-reporting-201920-e7xqq | OK | 200 | yes | 24846 | 2 | 44 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R56 (Landmarks with the same role are distinguishable by their accessible name), SIA-R66 (Text has enhanced contrast with its background), SIA-R68 (Elements with an explicit ARIA role have the required owned/child elements), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, region |
| https://london.gov.uk/log-or-register | https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/non-road-mobile-machinery-register/login | FAIL | 404 | yes | 24815 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/national-careers-service | https://nationalcareers.service.gov.uk/ | OK | 200 | yes | 22179 | 3 | 59 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R74, SIA-R80 (Line heights of paragraphs of text are not defined using absolute units) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-allowed-attr, aria-prohibited-attr, button-name |
| https://london.gov.uk/pay-it-forward | https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/coronavirus-updates-and-guidance | FAIL | 403 | yes | 21273 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery | https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery | OK | 200 | yes | 25516 | 1 | 27 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/programmes-strategies/arts-and-culture/find-out-whats-useful-culture-websites | https://london.gov.uk/programmes-strategies/arts-and-culture/find-out-whats-useful-culture-websites | FAIL | 403 | no | 21776 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/register | https://london.gov.uk/register | FAIL | - | no | 196 | 0 | 0 | 0 | 0 | 0 | fetch failed |
| https://london.gov.uk/register-your-business | https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-businesses | FAIL | 403 | yes | 21251 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/register-your-interest | https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards | FAIL | 403 | yes | 21376 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/register-your-interest-1 | https://www.london.gov.uk/programmes-strategies/jobs-and-skills/mayors-construction-academy/register-interest | FAIL | 403 | yes | 20876 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/register-your-interest-2 | https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards | FAIL | 403 | yes | 21114 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/register-your-school | https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-schools | FAIL | 403 | yes | 21086 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/renew-programme | https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0 | FAIL | 404 | yes | 24014 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/report-landlord-or-agent | https://www.london.gov.uk/report-landlord-or-agent | FAIL | 404 | yes | 23639 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/reporting-hate-crime | https://www.london.gov.uk/programmes-strategies/mayors-office-policing-and-crime-mopac/mopac-guidance-and-resources/reporting-hate-crime | FAIL | 403 | yes | 20257 | 2 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/reports-and-toolkits | https://www.london.gov.uk/publications/reports-toolkits-and-best-practice-guides | FAIL | 404 | yes | 23608 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley | https://www.london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley | OK | 200 | yes | 23713 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/request-increase-frequency-481-bus | https://www.london.gov.uk/request-increase-frequency-481-bus | OK | 200 | yes | 23527 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale | https://www.london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale | OK | 200 | yes | 24250 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams | https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams | OK | 200 | yes | 23871 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction | https://www.london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction | OK | 200 | yes | 23765 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/request-reduce-speed-limit-roehampton-vale | https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale | OK | 200 | yes | 23524 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/request-reduce-speed-limit-roehampton-vale-0 | https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0 | OK | 200 | yes | 24358 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/request-replacement-bus-shelter-highbury-grange | https://www.london.gov.uk/request-replacement-bus-shelter-highbury-grange | OK | 200 | yes | 23651 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/request-restore-lost-southwark-police-officers | https://www.london.gov.uk/request-restore-lost-southwark-police-officers | OK | 200 | yes | 23709 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area | https://www.london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area | OK | 200 | yes | 23752 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/request-stop-conversion-premier-house | https://www.london.gov.uk/request-stop-conversion-premier-house | OK | 200 | yes | 24143 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/request-traffic-lights-charterhouse-street-junction | https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction | OK | 200 | yes | 24085 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout | https://www.london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout | OK | 200 | yes | 23704 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/safer-roads-request-chiswick | https://www.london.gov.uk/safer-roads-request-chiswick | OK | 200 | yes | 23642 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/step-free-access-rayners-lane-tube-station-request | https://www.london.gov.uk/step-free-access-rayners-lane-tube-station-request | OK | 200 | yes | 24727 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/traffic-congestion-report | https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion | OK | 200 | yes | 24923 | 1 | 32 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R68 (Elements with an explicit ARIA role have the required owned/child elements), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns | https://www.london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns | OK | 200 | yes | 25142 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall | https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall | OK | 200 | yes | 25448 | 1 | 25 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/boris-johnson/register-of-interests | https://www.london.gov.uk/boris-johnson/register-of-interests | OK | 200 | yes | 24366 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs | https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs | OK | 200 | yes | 24432 | 1 | 25 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/city-hall-blog/digital-service-standard-local-government | https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government | OK | 200 | yes | 24719 | 2 | 26 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R53 (Headings do not skip heading levels in the document outline), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, svg-img-alt |
| https://london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service | https://www.london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service | OK | 200 | yes | 25174 | 1 | 25 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund | https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund | OK | 200 | yes | 24763 | 1 | 26 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R68 (Elements with an explicit ARIA role have the required owned/child elements), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london | https://www.london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london | OK | 200 | yes | 25134 | 1 | 25 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/content/london-accessible-housing-register | https://www.london.gov.uk/content/london-accessible-housing-register | FAIL | 404 | yes | 24124 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/events/77-memorial-service-2023 | https://www.london.gov.uk/events/77-memorial-service-2023 | OK | 200 | yes | 24708 | 2 | 29 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R56 (Landmarks with the same role are distinguishable by their accessible name), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, svg-img-alt |
| https://london.gov.uk/events/77-memorial-service-2024 | https://www.london.gov.uk/events/77-memorial-service-2024 | OK | 200 | yes | 23896 | 2 | 26 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R56 (Landmarks with the same role are distinguishable by their accessible name), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, svg-img-alt |
| https://london.gov.uk/events/mayors-christmas-carol-service-2023 | https://www.london.gov.uk/events/mayors-christmas-carol-service-2023 | OK | 200 | yes | 24271 | 2 | 27 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R56 (Landmarks with the same role are distinguishable by their accessible name), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, svg-img-alt |
| https://london.gov.uk/events/mayors-christmas-carol-service-2024 | https://www.london.gov.uk/events/mayors-christmas-carol-service-2024 | OK | 200 | yes | 23880 | 2 | 29 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R56 (Landmarks with the same role are distinguishable by their accessible name), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, svg-img-alt |
| https://london.gov.uk/events/mayors-christmas-carol-service-2025 | https://www.london.gov.uk/events/mayors-christmas-carol-service-2025 | OK | 200 | yes | 24754 | 2 | 29 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R56 (Landmarks with the same role are distinguishable by their accessible name), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, svg-img-alt |
| https://london.gov.uk/events/remembrance-day-service-2023 | https://www.london.gov.uk/events/remembrance-day-service-2023 | OK | 200 | yes | 24339 | 2 | 29 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R56 (Landmarks with the same role are distinguishable by their accessible name), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, svg-img-alt |
| https://london.gov.uk/events/remembrance-day-service-2024 | https://www.london.gov.uk/events/remembrance-day-service-2024 | OK | 200 | yes | 24307 | 2 | 29 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R56 (Landmarks with the same role are distinguishable by their accessible name), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, svg-img-alt |
| https://london.gov.uk/events/remembrance-service-2025 | https://www.london.gov.uk/events/remembrance-service-2025 | OK | 200 | yes | 24062 | 2 | 29 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R56 (Landmarks with the same role are distinguishable by their accessible name), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, svg-img-alt |
| https://london.gov.uk/heidi-alexander/register-of-interests | https://www.london.gov.uk/heidi-alexander/register-of-interests | OK | 200 | yes | 23733 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/julia-slay/register-of-interests | https://www.london.gov.uk/julia-slay/register-of-interests | OK | 200 | yes | 24170 | 1 | 24 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/mayor-london/mayors-annual-report | https://www.london.gov.uk/mayor-london/mayors-annual-report | OK | 200 | yes | 24813 | 1 | 25 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/motions/70th-anniversary-national-health-service | https://www.london.gov.uk/motions/70th-anniversary-national-health-service | OK | 200 | yes | 24350 | 1 | 28 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R71 (Paragraphs of text are not fully justified), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment | https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment | OK | 200 | yes | 24306 | 1 | 26 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/motions/banking-services | https://www.london.gov.uk/motions/banking-services | OK | 200 | yes | 24522 | 1 | 27 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/motions/blair-peach-and-cass-report | https://www.london.gov.uk/motions/blair-peach-and-cass-report | OK | 200 | yes | 24200 | 1 | 25 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs | https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs | OK | 200 | yes | 24723 | 1 | 27 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/motions/coroner-report-cycling-fatalities | https://www.london.gov.uk/motions/coroner-report-cycling-fatalities | OK | 200 | yes | 23954 | 1 | 26 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
| https://london.gov.uk/motions/coroner-report-cycling-fatalities-0 | https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0 | OK | 200 | yes | 24813 | 1 | 26 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R43, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |

## Detailed Failure Information (ALFA)

### https://london.gov.uk/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/h3[1]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/h3[1]/a[1]`

*... and 27 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R60](https://alfa.siteimprove.com/rules/sia-r60)

**Failure 1:**
- First identified: 2027-01-02
- Message: The grouping element has an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[8]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/form[1]/fieldset[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R86: Elements marked as decorative (e.g. via alt="" or role="presentation") are not exposed in the accessibility tree](https://alfa.siteimprove.com/rules/sia-r86)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The element is marked as decorative but is exposed
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[8]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/form[1]/fieldset[2]/div[1]/div[1]/div[1]/div[1]/iframe[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

#### Rule: [SIA-R93](https://alfa.siteimprove.com/rules/sia-r93)

**Failure 1:**
- First identified: 2027-01-02
- Message: line-height is less than 1.5 times the font-size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[5]/div[1]/div[1]/div[2]/div[1]/div[2]/h3[1]`

### https://london.gov.uk/find-us-facebook

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[2]/div[2]/div[1]/form[1]/div[2]/div[4]/span[1]/a[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[5]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/form[1]/div[1]/div[1]/div[1]/div[6]/div[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[5]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/form[1]/div[1]/div[1]/div[1]/div[7]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[5]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/div[1]/form[1]/div[1]/div[1]/div[1]/div[9]/div[1]`

#### Rule: [SIA-R17](https://alfa.siteimprove.com/rules/sia-r17)

**Failure 1:**
- First identified: 2027-01-02
- Message: The element is either tabbable or has tabbable descendants
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[3]`

#### Rule: [SIA-R59: Document has at least one heading to identify its main content](https://alfa.siteimprove.com/rules/sia-r59)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The document does not have a heading element
- XPath: `/`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/find-advice-and-support

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/warmer-homes-faqs/i-received-support-under-first-phase-warmer-homes-can-i-re-apply-phase-warmer-homes

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/programmes-strategies/accessibility

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/programmes-strategies/accessibility-statement-talk-london

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/finding-building-or-land

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/find-affordable-home

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/nav[1]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/nav[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/nav[1]/div[1]/div[1]/ul[1]/li[3]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/nav[1]/div[1]/div[1]/ul[1]/li[4]/a[1]`

*... and 41 more failures for this rule*

#### Rule: [SIA-R14: The visible label text of an element is included in its accessible name](https://alfa.siteimprove.com/rules/sia-r14)
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2027-01-02
- Message: The visible text content of the element is not included within its accessible name
- XPath: `/html[1]/body[1]/main[1]/div[3]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: The visible text content of the element is not included within its accessible name
- XPath: `/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: The visible text content of the element is not included within its accessible name
- XPath: `/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[2]/div[1]/div[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: The visible text content of the element is not included within its accessible name
- XPath: `/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[3]/div[1]/div[1]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: The visible text content of the element is not included within its accessible name
- XPath: `/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[4]/div[1]/div[1]/a[1]`

*... and 5 more failures for this rule*

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/div[1]/div[1]/div[1]/h2[1]/button[1]/text()[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]/text()[1]`

*... and 36 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 6.31:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/p[1]/p[1]/text()[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 6.31:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/p[1]/p[2]/text()[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 6.31:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/p[1]/p[3]/text()[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/nav[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[2]/nav[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/text()[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74)

**Failure 1:**
- First identified: 2027-01-02
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/main[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/find-course-london

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/find-healthy-school

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/find-opportunities

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/find-your-london-festival

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/programmes-strategies/accessibility/accessible-comms-policy

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/programmes-strategies/communities-and-social-justice/help-cost-living/income-and-budgeting/debt-help/where-find-debt-advice

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/programmes-strategies/education-and-youth/young-londoners/new-deal-young-people/find-resources-mentoring-programmes/mentoring-and-mental-health-support-programme-funding-2026-27

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/programmes-strategies/mayors-office-policing-and-crime/services-we-fund/supporting-victims-and-witnesses

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/what-affordable-home-and-how-can-i-find-one

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/aside[1]/div[1]/section[1]/div[1]/ol[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/aside[1]/div[1]/section[1]/div[1]/ol[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/aside[1]/div[1]/section[1]/div[1]/ol[1]/li[4]/a[1]`

*... and 22 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/workshop-findings

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[2]/div[1]/div[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ol[1]/li[4]/div[1]/button[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

*... and 17 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R68: Elements with an explicit ARIA role have the required owned/child elements](https://alfa.siteimprove.com/rules/sia-r68)
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2027-01-02
- Message: The element owns no elements as required by its semantic role
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[2]/div[1]/div[2]/ul[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[2]/div[1]/div[2]/div[1]/div[6]/div[1]/div[2]/div[1]/div[1]/table[1]/tbody[1]/tr[1]/td[1]/p[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[2]/div[1]/div[2]/div[1]/div[6]/div[1]/div[2]/div[1]/div[1]/table[1]/tbody[1]/tr[3]/td[2]/p[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R53: Headings do not skip heading levels in the document outline](https://alfa.siteimprove.com/rules/sia-r53)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The heading skips one or more levels
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/h4[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/city-hall-blog/where-find-best-londons-culture-online

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R86: Elements marked as decorative (e.g. via alt="" or role="presentation") are not exposed in the accessibility tree](https://alfa.siteimprove.com/rules/sia-r86)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The element is marked as decorative but is exposed
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[28]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/form[1]/fieldset[2]/div[1]/div[1]/div[1]/div[1]/iframe[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/p[2]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

*... and 16 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/table[1]/tbody[1]/tr[4]/td[2]/p[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/table[1]/tbody[1]/tr[4]/td[2]/p[2]`

**Failure 3:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/space-register

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/programmes-strategies/education-and-youth/healthy-early-years-london-and-healthy-schools-london/accessibility-statement-healthy-early-years-london-and-healthy-schools-london

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/warmer-homes-faqs/where-can-i-find-out-more-about-different-kinds-improvements

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[3]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[9]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/p[4]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[3]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[3]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

*... and 16 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[3]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[3]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[3]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

### https://london.gov.uk/apply-access

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/section[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/section[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/section[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 25 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R56: Landmarks with the same role are distinguishable by their accessible name](https://alfa.siteimprove.com/rules/sia-r56)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: Some `navigation` have the same name.
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/div[2]/nav[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Some `region` have the same name.
- XPath: `/html[1]/body[1]/div[2]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/apply-settled-status

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[2]/button[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[2]/button[2]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[2]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/nav[1]/ol[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/nav[1]/ol[1]/li[2]/a[1]`

*... and 49 more failures for this rule*

#### Rule: [SIA-R14: The visible label text of an element is included in its accessible name](https://alfa.siteimprove.com/rules/sia-r14)
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2027-01-02
- Message: The visible text content of the element is not included within its accessible name
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/div[1]/nav[1]/div[4]/button[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/strong[1]/text()[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[2]/div[1]/div[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/h2[1]/text()[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/button[1]/text()[1]`

*... and 4 more failures for this rule*

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[2]`

**Failure 3:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[3]`

**Failure 4:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/p[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[2]/main[1]/div[2]/div[1]/div[1]/div[2]/p[2]`

*... and 32 more failures for this rule*

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/bookshop-sales-assistant

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/bus-services-436-and-452

#### Rule: [SIA-R2: Images have an accessible name or are marked as decorative](https://alfa.siteimprove.com/rules/sia-r2)
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2027-01-02
- Message: The image does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/div[1]/img[1]`

#### Rule: [SIA-R47](https://alfa.siteimprove.com/rules/sia-r47)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<meta>` element restricts the ability to zoom
- XPath: `/html[1]/head[1]/meta[2]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[1]/p[1]`

### https://london.gov.uk/contact-renew

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[2]/p[1]/a[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[2]/p[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R86: Elements marked as decorative (e.g. via alt="" or role="presentation") are not exposed in the accessibility tree](https://alfa.siteimprove.com/rules/sia-r86)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The element is marked as decorative but is exposed
- XPath: `/html[1]/body[1]/div[7]/div[1]/div[1]/iframe[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[7]/div[1]/span[1]/div[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[25]/div[1]/span[1]/div[1]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/ul[1]/li[26]/div[1]/span[1]/div[1]/a[1]`

*... and 17 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R53: Headings do not skip heading levels in the document outline](https://alfa.siteimprove.com/rules/sia-r53)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The heading skips one or more levels
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/h3[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: The heading skips one or more levels
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/h5[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/covid-19-resources-and-services-your-language

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[2]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[3]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]`

*... and 34 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R53: Headings do not skip heading levels in the document outline](https://alfa.siteimprove.com/rules/sia-r53)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The heading skips one or more levels
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/h3[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[6]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/defending-londons-postal-service

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[5]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[5]/a[2]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[6]/a[1]`

*... and 19 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R62: Links within blocks of text are visually distinguishable from surrounding text](https://alfa.siteimprove.com/rules/sia-r62)
**WCAG**: [SC 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color) (Level A)

**Failure 1:**
- First identified: 2027-01-02
- Message: The link is not distinguishable from the surrounding text
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[2]/a[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: The link is not distinguishable from the surrounding text
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: The link is not distinguishable from the surrounding text
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[7]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: The link is not distinguishable from the surrounding text
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[2]/a[2]`

**Failure 5:**
- First identified: 2027-01-02
- Message: The link is not distinguishable from the surrounding text
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[1]/a[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 6.3:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[1]/a[1]/sup[1]/text()[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 6.3:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[1]/a[2]/sup[1]/text()[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 6.3:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 6.3:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[2]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 6.3:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/p[4]/a[1]/text()[1]`

*... and 7 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/div[2]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/lfb-reporting

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[2]/header[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[2]/header[1]/div[1]/div[1]/div[1]/div[1]/button[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[2]/header[1]/div[2]/div[3]/div[1]/button[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[2]/main[1]/div[1]/div[1]/div[2]/aside[1]/div[1]/div[1]/div[1]/div[2]/div[2]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[2]/footer[1]/div[1]/div[3]/div[1]/nav[1]/div[1]/ul[1]/li[1]/a[1]`

*... and 7 more failures for this rule*

#### Rule: [SIA-R56: Landmarks with the same role are distinguishable by their accessible name](https://alfa.siteimprove.com/rules/sia-r56)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: Some `navigation` have the same name.
- XPath: `/html[1]/body[1]/div[1]/div[2]/header[1]/div[2]/div[2]/nav[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 6.36:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[2]/div[1]/ul[1]/li[1]/div[1]/div[2]/div[1]/span[1]/text()[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 6.36:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[2]/div[1]/ul[1]/li[1]/div[1]/div[2]/div[1]/span[2]/text()[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 6.36:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[2]/div[1]/ul[1]/li[2]/div[1]/div[2]/div[1]/span[1]/text()[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 6.36:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[2]/div[1]/ul[1]/li[2]/div[1]/div[2]/div[1]/span[2]/text()[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 6.36:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[2]/div[1]/ul[1]/li[3]/div[1]/div[2]/div[1]/span[1]/text()[1]`

*... and 21 more failures for this rule*

#### Rule: [SIA-R68: Elements with an explicit ARIA role have the required owned/child elements](https://alfa.siteimprove.com/rules/sia-r68)
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2027-01-02
- Message: The element owns no elements as required by its semantic role
- XPath: `/html[1]/body[1]/div[3]/ol[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/p[2]`

**Failure 3:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[2]/main[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/p[3]`

**Failure 4:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[2]/footer[1]/div[1]/div[3]/div[1]/p[1]`

### https://london.gov.uk/log-or-register

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/national-careers-service

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/form[1]/div[1]/button[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/form[1]/div[1]/button[2]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/form[1]/div[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/section[1]/div[1]/div[1]/span[1]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/section[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

*... and 12 more failures for this rule*

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 5.35:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 5.35:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/form[1]/div[1]/button[2]/text()[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 5.69:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/form[1]/div[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 5.69:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/section[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 5.69:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/section[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]/text()[1]`

*... and 17 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/section[2]/div[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/main[1]/div[1]/div[3]/div[1]/div[1]/div[1]/p[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/form[1]/div[1]/fieldset[1]/div[1]/p[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/p[1]`

*... and 4 more failures for this rule*

#### Rule: [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74)

**Failure 1:**
- First identified: 2027-01-02
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/main[1]/div[1]/div[3]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/form[1]/div[1]/fieldset[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/p[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[2]/p[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[3]/p[1]`

#### Rule: [SIA-R80: Line heights of paragraphs of text are not defined using absolute units](https://alfa.siteimprove.com/rules/sia-r80)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height is specified using an absolute unit
- XPath: `/html[1]/body[1]/main[1]/div[1]/div[3]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: The line height is specified using an absolute unit
- XPath: `/html[1]/body[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/form[1]/div[1]/fieldset[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: The line height is specified using an absolute unit
- XPath: `/html[1]/body[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/p[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: The line height is specified using an absolute unit
- XPath: `/html[1]/body[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[2]/p[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: The line height is specified using an absolute unit
- XPath: `/html[1]/body[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[3]/p[1]`

### https://london.gov.uk/pay-it-forward

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[8]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/p[4]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

*... and 17 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/programmes-strategies/arts-and-culture/find-out-whats-useful-culture-websites

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/register-your-business

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/register-your-interest

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/register-your-interest-1

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/register-your-interest-2

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/register-your-school

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/renew-programme

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/report-landlord-or-agent

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/reporting-hate-crime

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-02
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://london.gov.uk/reports-and-toolkits

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/request-increase-frequency-481-bus

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/request-reduce-speed-limit-roehampton-vale

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/request-reduce-speed-limit-roehampton-vale-0

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/request-replacement-bus-shelter-highbury-grange

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/request-restore-lost-southwark-police-officers

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/request-stop-conversion-premier-house

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/request-traffic-lights-charterhouse-street-junction

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/safer-roads-request-chiswick

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/step-free-access-rayners-lane-tube-station-request

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/traffic-congestion-report

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R68: Elements with an explicit ARIA role have the required owned/child elements](https://alfa.siteimprove.com/rules/sia-r68)
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2027-01-02
- Message: The element owns no elements as required by its semantic role
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[2]/div[1]/div[2]/ul[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[2]/div[3]/div[1]/div[2]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[2]/div[3]/div[1]/div[2]/div[2]/div[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[2]/div[3]/div[1]/div[2]/div[3]/div[1]/div[1]/p[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[2]/div[3]/div[1]/div[2]/div[4]/div[1]/div[1]/p[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[2]/div[3]/div[1]/div[2]/div[5]/div[1]/div[1]/p[1]`

*... and 2 more failures for this rule*

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/boris-johnson/register-of-interests

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/city-hall-blog/digital-service-standard-local-government

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R53: Headings do not skip heading levels in the document outline](https://alfa.siteimprove.com/rules/sia-r53)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The heading skips one or more levels
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/h3[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R68: Elements with an explicit ARIA role have the required owned/child elements](https://alfa.siteimprove.com/rules/sia-r68)
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2027-01-02
- Message: The element owns no elements as required by its semantic role
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/ul[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/content/london-accessible-housing-register

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/events/77-memorial-service-2023

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/section[1]/div[1]/ol[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/section[1]/div[1]/ol[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/section[1]/div[1]/ol[1]/li[3]/a[1]`

*... and 18 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R56: Landmarks with the same role are distinguishable by their accessible name](https://alfa.siteimprove.com/rules/sia-r56)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: Some `region` have the same name.
- XPath: `/html[1]/body[1]/div[2]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/events/77-memorial-service-2024

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R56: Landmarks with the same role are distinguishable by their accessible name](https://alfa.siteimprove.com/rules/sia-r56)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: Some `region` have the same name.
- XPath: `/html[1]/body[1]/div[2]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/events/mayors-christmas-carol-service-2023

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R56: Landmarks with the same role are distinguishable by their accessible name](https://alfa.siteimprove.com/rules/sia-r56)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: Some `region` have the same name.
- XPath: `/html[1]/body[1]/div[2]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[2]/div[1]/div[1]/div[1]/div[2]/figure[1]/div[1]/div[1]/lite-youtube[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/events/mayors-christmas-carol-service-2024

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/section[1]/div[1]/ol[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/section[1]/div[1]/ol[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

*... and 17 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R56: Landmarks with the same role are distinguishable by their accessible name](https://alfa.siteimprove.com/rules/sia-r56)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: Some `region` have the same name.
- XPath: `/html[1]/body[1]/div[2]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[2]/div[1]/div[2]/div[1]/div[2]/figure[1]/div[1]/div[1]/lite-youtube[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/events/mayors-christmas-carol-service-2025

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/section[1]/div[1]/ol[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/section[1]/div[1]/ol[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

*... and 17 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R56: Landmarks with the same role are distinguishable by their accessible name](https://alfa.siteimprove.com/rules/sia-r56)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: Some `region` have the same name.
- XPath: `/html[1]/body[1]/div[2]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[2]/div[1]/div[2]/div[1]/div[2]/figure[1]/div[1]/div[1]/lite-youtube[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/events/remembrance-day-service-2023

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/section[1]/div[1]/ol[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/section[1]/div[1]/ol[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

*... and 17 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R56: Landmarks with the same role are distinguishable by their accessible name](https://alfa.siteimprove.com/rules/sia-r56)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: Some `region` have the same name.
- XPath: `/html[1]/body[1]/div[2]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[2]/div[1]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/events/remembrance-day-service-2024

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/section[1]/div[1]/ol[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/section[1]/div[1]/ol[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

*... and 17 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R56: Landmarks with the same role are distinguishable by their accessible name](https://alfa.siteimprove.com/rules/sia-r56)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: Some `region` have the same name.
- XPath: `/html[1]/body[1]/div[2]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[2]/div[1]/div[2]/div[1]/div[2]/figure[1]/div[1]/div[1]/lite-youtube[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/events/remembrance-service-2025

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/section[1]/div[1]/ol[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/section[1]/div[1]/ol[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

*... and 17 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R56: Landmarks with the same role are distinguishable by their accessible name](https://alfa.siteimprove.com/rules/sia-r56)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: Some `region` have the same name.
- XPath: `/html[1]/body[1]/div[2]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[2]/div[1]/div[2]/div[1]/div[2]/figure[1]/div[1]/div[1]/lite-youtube[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/heidi-alexander/register-of-interests

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/julia-slay/register-of-interests

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/mayor-london/mayors-annual-report

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/motions/70th-anniversary-national-health-service

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R71: Paragraphs of text are not fully justified](https://alfa.siteimprove.com/rules/sia-r71)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The text of the paragraph is justified
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: The text of the paragraph is justified
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/p[3]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/div[2]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/div[2]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/motions/banking-services

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/div[2]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/div[2]/div[2]/div[1]/p[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/motions/blair-peach-and-cass-report

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/div[2]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/div[2]/div[2]/div[1]/p[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/motions/coroner-report-cycling-fatalities

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/div[2]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The first tabbable element in the document is not a semantic link
- XPath: `/`

### https://london.gov.uk/motions/coroner-report-cycling-fatalities-0

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[2]/div[2]/div[2]/button[3]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/header[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 15 more failures for this rule*

#### Rule: [SIA-R43](https://alfa.siteimprove.com/rules/sia-r43)

**Failure 1:**
- First identified: 2027-01-02
- Message: The `<svg>` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/div[2]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2027-01-02
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/p[1]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2027-01-02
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
- First identified: 2026-12-26
- Message: ARIA dialog and alertdialog nodes should have an accessible name
- HTML: `<div aria-modal="true" role="dialog" class="x1n2onr6 x1ja2u2z x1afcbsf x78zum5 xdt5ytf x1a2a7pz x6ikm8r x10wlt62 x71s49j x1jx94hy xw5cjc7 x1dmpuos x1vsv7so xau1kf4 x104qc98 x15o3w11 xogydr4 x1vmz7ll x1yyrj1m x193iq5w">`
- XPath: `.x1afcbsf`

**Failure 2:**
- First identified: 2026-12-26
- Message: ARIA dialog and alertdialog nodes should have an accessible name
- HTML: `<div aria-modal="true" role="dialog" class="x1n2onr6 x1ja2u2z x1afcbsf x78zum5 xdt5ytf x1a2a7pz x6ikm8r x10wlt62 x71s49j x1jx94hy xw5cjc7 x1dmpuos x1vsv7so xau1kf4 x104qc98 x15o3w11 xogydr4 x1vmz7ll x1yyrj1m x193iq5w">`
- XPath: `.x1afcbsf`

#### Rule: [meta-viewport-large](https://dequeuniversity.com/rules/axe/4.14/meta-viewport-large?application=playwright)
**Impact**: minor

**Failure 1:**
- First identified: 2026-12-26
- Message: Users should be able to zoom and scale the text up to 500%
- HTML: `<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=2,shrink-to-fit=no">`
- XPath: `meta[name="viewport"]`

**Failure 2:**
- First identified: 2026-12-26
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
- First identified: 2026-12-26
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="/properties/414568/" aria-label="View property details for 'Available' property at Parkside Triangle, Stafford Road, CR0 4GB" tabindex="0">`
- XPath: `.property-images > a[href="/properties/414568/"]`

**Failure 2:**
- First identified: 2027-01-02
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="/properties/779654/" aria-label="View property details for 'Available' property at 46-52 Norman Road, Greenwich, SE10 9QX">`
- XPath: `.property-images > a[href="/properties/779654/"]`

**Failure 3:**
- First identified: 2027-01-02
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="/properties/779672/" aria-label="View property details for 'Available' property at 46-52 Norman Road, Greenwich, SE10 9QX">`
- XPath: `.property-images > a[href="/properties/779672/"]`

**Failure 4:**
- First identified: 2027-01-02
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="/properties/779676/" aria-label="View property details for 'Available' property at 46-52 Norman Road, Greenwich, SE10 9QX">`
- XPath: `.property-images > a[href="/properties/779676/"]`

**Failure 5:**
- First identified: 2027-01-02
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="/properties/701357/" aria-label="View property details for 'Available' property at Portland Street, Albany Road, SE17 2LY">`
- XPath: `.property-images > a[href="/properties/701357/"]`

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
- HTML: `<a class="ytmVideoInfoVideoTitle" aria-level="2" href="https://www.youtube.com/watch?v=YXR1Ut5ah4s"><span class="ytAttributedStringHost ytmVideoInfoLink ytAttributedStringWhiteSpaceNoWrap" style="">Carpenter: Darren's story</span></a>`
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
- Criteria where a rule produced a result: 28 of 86
- Criteria with no mapped automated rule: 38 of 86
- Criteria with a manual procedure: 39 of 86
- Criteria with a recorded human assessment: 0 in this report

No human assessment records are stored in the scan artifacts. The downloadable HTML report contains guided manual procedures and an assessment workspace that stores records in your browser or in a JSON file you export. Manual testing may also have been performed elsewhere and is not recorded here.

Limitations of this scan's automation:

- axe failed on 2 page(s); its results are partial.
- ALFA failed on 2 page(s); its results are partial.
- Frame and shadow-root coverage is bounded by each engine's own traversal. Findings inside frames may be attributed to the frame element in the top document.
- Every accepted page was scanned.

See the HTML report for the per-criterion coverage table and the manual assessment workspace.

## 🔗 Multi-engine evidence

Raw observations are never merged by this section. A correlated issue needs the same resolved target and a compatible failure mechanism.

- Raw engine observations: 2310
- Correlated issues (2+ engines, same resolved target): 100
- Verified cross-engine equivalents: 0
- Equivalent but version-mismatched mappings: 100
- Inferred equivalents (no ACT mapping): 0
- Single-engine findings: 41
- Related but distinct findings: 0
- Target disagreements: 3
- Not comparable (different test conditions): 0
- Insufficient evidence (unresolved target or unmapped rule): 2041

### Observations per page and engine

| Page | alfa | axe |
|:---|---:---:|---:|
| https://homes.london.gov.uk/ | 120 | 16 |
| https://www.gov.uk/settled-status-eu-citizens-families/applying-for-settled-status | 103 | 3 |
| https://nationalcareers.service.gov.uk/ | 59 | 3 |
| https://www.london.gov.uk/defending-londons-postal-service | 46 | 4 |
| https://www.london.gov.uk/covid-19-resources-and-services-your-language | 46 | 2 |
| https://data.london.gov.uk/dataset/lfb-financial-and-performance-reporting-201920-e7xqq | 44 | 2 |
| https://www.london.gov.uk/ | 40 | 1 |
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

- Target: `dom:v1:5dfd36310894efe5de07f784a460e2237ee0e2cda25c79a9266fe528ff7f7450:/html[1]/body[1]/div[1]/div[1]/img[1]` (resolved)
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

- Target: `dom:v1:5dfd36310894efe5de07f784a460e2237ee0e2cda25c79a9266fe528ff7f7450:/html[1]/head[1]/meta[2]` (resolved)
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

- Target: `dom:v1:e8fbb61fafe82025f35ce7d2b0dc3747d61fccb0f7a89dabb812db346be604ca:/html[1]/body[1]/main[1]/div[3]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r14` | `/html[1]/body[1]/main[1]/div[3]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/46` |
| axe | `label-content-name-mismatch` | `.property-images &gt; a[href="/properties/414568/"]` | css | `report.json#/results/7/axe/failures/3` |

#### ACT 2ee8b8 — https://homes.london.gov.uk/

- Target: `dom:v1:e8fbb61fafe82025f35ce7d2b0dc3747d61fccb0f7a89dabb812db346be604ca:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/a[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `label-content-name-mismatch` | `.property-images &gt; a[href="/properties/779654/"]` | css | `report.json#/results/7/axe/failures/4` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r14` | `/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/47` |

#### ACT 2ee8b8 — https://homes.london.gov.uk/

- Target: `dom:v1:e8fbb61fafe82025f35ce7d2b0dc3747d61fccb0f7a89dabb812db346be604ca:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[2]/div[1]/div[1]/a[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r14` | `/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[2]/div[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/48` |
| axe | `label-content-name-mismatch` | `.property-images &gt; a[href="/properties/779672/"]` | css | `report.json#/results/7/axe/failures/5` |

#### ACT 2ee8b8 — https://homes.london.gov.uk/

- Target: `dom:v1:e8fbb61fafe82025f35ce7d2b0dc3747d61fccb0f7a89dabb812db346be604ca:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[3]/div[1]/div[1]/a[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r14` | `/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[3]/div[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/49` |
| axe | `label-content-name-mismatch` | `.property-images &gt; a[href="/properties/779676/"]` | css | `report.json#/results/7/axe/failures/6` |

#### ACT 2ee8b8 — https://homes.london.gov.uk/

- Target: `dom:v1:e8fbb61fafe82025f35ce7d2b0dc3747d61fccb0f7a89dabb812db346be604ca:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[4]/div[1]/div[1]/a[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r14` | `/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[4]/div[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/50` |
| axe | `label-content-name-mismatch` | `.property-images &gt; a[href="/properties/701357/"]` | css | `report.json#/results/7/axe/failures/7` |

#### ACT 2ee8b8 — https://homes.london.gov.uk/

- Target: `dom:v1:e8fbb61fafe82025f35ce7d2b0dc3747d61fccb0f7a89dabb812db346be604ca:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[5]/div[1]/div[1]/a[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `label-content-name-mismatch` | `.property-images &gt; a[href="/properties/701390/"]` | css | `report.json#/results/7/axe/failures/8` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r14` | `/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[5]/div[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/51` |

#### ACT 2ee8b8 — https://homes.london.gov.uk/

- Target: `dom:v1:e8fbb61fafe82025f35ce7d2b0dc3747d61fccb0f7a89dabb812db346be604ca:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[6]/div[1]/div[1]/a[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r14` | `/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[6]/div[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/52` |
| axe | `label-content-name-mismatch` | `.property-images &gt; a[href="/properties/796000/"]` | css | `report.json#/results/7/axe/failures/9` |

#### ACT 2ee8b8 — https://homes.london.gov.uk/

- Target: `dom:v1:e8fbb61fafe82025f35ce7d2b0dc3747d61fccb0f7a89dabb812db346be604ca:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[7]/div[1]/div[1]/a[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `label-content-name-mismatch` | `.property-images &gt; a[href="/properties/385846/"]` | css | `report.json#/results/7/axe/failures/10` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r14` | `/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[7]/div[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/53` |

#### ACT 2ee8b8 — https://homes.london.gov.uk/

- Target: `dom:v1:e8fbb61fafe82025f35ce7d2b0dc3747d61fccb0f7a89dabb812db346be604ca:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[8]/div[1]/div[1]/a[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `label-content-name-mismatch` | `.property-images &gt; a[href="/properties/406920/"]` | css | `report.json#/results/7/axe/failures/11` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r14` | `/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[8]/div[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/54` |

#### ACT 2ee8b8 — https://homes.london.gov.uk/

- Target: `dom:v1:e8fbb61fafe82025f35ce7d2b0dc3747d61fccb0f7a89dabb812db346be604ca:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[9]/div[1]/div[1]/a[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Equal Access. Silence is not a pass.
- No comparable rule: AccessLint.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `label-content-name-mismatch` | `.property-images &gt; a[href="/properties/437858/"]` | css | `report.json#/results/7/axe/failures/12` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r14` | `/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[9]/div[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/55` |

#### ACT bc659a — https://london.gov.uk/programmes-strategies/accessibility-statement-talk-london

- Target: `dom:v1:9f35c6146fbfa62e6afac1a9c6fd794d24bad69c1bcf6ab1cdfc7c9b4ff92bc1:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:a7d06babd7146a9cddf92fcc8ca925897463151c19c49f1ed55e52b948554175:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:680a362060b2f9d01b86a5e134142ec0ca67ebd825422944386936285d8389ef:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:2f326d7e50490d8b5a2349b5addb8490f5ae6df86182eb6168eadbd05e5b19fc:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:e2ce4ddcda9aa2ba1aee4ec3afcfc6e47fcc04cae694d632babab33be1c6c333:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:3fe4cf75ef6f9a1736f4f85a73d0027d6f2ea0e08ef47edc18cb7a4286e7a639:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:cd82c8e8d93bf288aed184687013849032b83d0b98fbea7f500a0cbb798873ad:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:9aa813b6f1163a7822b5ca41cf1f0b762ae749a1eff497d855721229ef971475:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:ce446850c6b255dae932d0c242f0b3c45fdbab20477fef836508ea97da3be9c8:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:eeb9c5733ca1cf9bee3ce5e4ec0e3cc03e78599c4c9cb182499f6ac2a78da3e4:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:3cf499ca31416fca9e55d3f298df97b768b22723574eccca55fd160847768093:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:8471d43cd6928d72bb3adeb0f7c738b4d7ada52f20acff319e039898640b92d2:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
- Engines: ALFA, axe
- ACT rules: 7d6734
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `svg-img-alt` | `.simple-icons-icon__linkedin` | css | `report.json#/results/0/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r43` | `/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` | xpath-absolute | `report.json#/results/0/alfa/failures/32` |

#### ACT 7d6734 — https://www.london.gov.uk/boris-johnson/register-of-interests

- Target: `dom:v1:d9e02972bb8d093315147a405700faee63c9d68cb36f21708e78ff34dccb59c9:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:face6d15bca5ec14a65fcd19f250c04f6ff6c971911f52e37245576d3c7b659b:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:834ccd8dc32f0e2ad3b80b72fb54d8bb3c687537a1e64094357f23722ecaacf5:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:d1d8837b811536b0ab60344cb697bb39b1e695ed515f8e175e6c978cd261e965:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:269c9338423f9ae1a0486a387770105c1f3a365c6963cd3a742b83ab202486de:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:76faaba7a2582c62218c7fe0cbfe992e1f300ecddfa4fa6e5c5250677d2cddff:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:cdc9fbcea01bcee742e4fc0decc8e852476b1fb219af8f8fada3841cfd77d655:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:766fb8a4462962dd8c2ec20673d89f23b27d7c4addccb85adca29ccafb63dd26:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:58259b11dd60c2f462e4bcd8ec3eb1cbc25ced920d24e4f63ac91ab31a16fa6d:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:d5367b8a06027d571caa8e386d00b8a0cb3a61796c08d4895ef6fbd7742ca56f:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:19f25c0c91e6882c4e5dc9da99dbe5b4434b6bce1d21051a3c72de8d672b725d:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:35072d7ca33f8204d1a269b2203a98610bc6a8ff0c1d58bcb1313b4e50f59c60:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:f930e8aba0bf7fe2a9474960389b09d5a605eace1597592c88ab5c678422cb18:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:e72d4648d31c926fa4f2039415e6b10803b899b232935784afe258ecb4bc6afe:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:88e1bef2b622ecfa5f4a1ffc0ce926307de6d905da96363347079e8c543fa8f0:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:1b5cbd7bb0b6023e06d7275beb889bc32e0fac9eb87a4c8a1be89a52bbf8cc31:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:e337f1f6fe3b36afcaefdc8372a16719a45cf1f2c784d15d0d7724b3aef7aa4f:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:85736a3195ba833e1ff8762a64ebf9e05923fb6cfba471682b8b54b81bdb0965:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:8db241df454438bf64e0b7cbe0e23572e63effc8dca3d47178170fd04627b86e:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:77364c40b0fd376f548660ec75aac39fe641c641b8760888fbd5e3cf1b2f6e9a:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:2cf5485b3ccec37456251c23b4f0c8c0fb967b4788674c81a456ee89ba402159:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:8128969f0217eed14ca3d42d2432c25f616f25c1f5c452a25b4975884ffb131e:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:3dc7c3af070cda386ff7cfa3bd0b836b5782e1412d8eecb5f77a28832920b840:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:f34daf463f98c0b97e73c05300226fe48c9120d121496017b7060f8d4dc6cae6:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:4724ade507c8b52ca07031fcb5e8b7a3c12f7ac7a3bb3232b92f8d7e797d774e:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:d989f5ee720dafddf0000f5ba9c2a13b4579a4af57e88f4ea793129cc52c8f24:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:635bf4b2b3bb57f2778bd6003cfc3d8a621b676cba42e0232d6e2acce87cac13:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:2b6e275664e1e7a17745b86033c0a25e1583c9f3068cb32b2a47d406ec26596f:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:940a9716f5ae6563599deec76a88cd9abf402232d5ed93d113c27d45906091c3:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:2f8cd763095ef1aab907b50855b6a67476c5f017bd5e33d3c67087c7593d19f0:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:8ede91691f11eb815faa85b838eb86e5c896de1497552427d493307f90375ab1:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:a5caf9833a96e2a3b5f16ecc2cc3d127e560449391764c7ed3d0450c4749586d:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:bbd67b027ca9e5fa6c0744e1caf289884dbbe21577e4a7ab90e03d4c685848d2:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:ebbbe5741bafae36a664e27d62f3bda1afe7ff368307b39e105cc6c662be829f:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:d85c5cde8ddc23b8b91d8aa0e7e75791d6962e64c1842339e5baff03a911b4d8:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:d949a6d1dd96485ee3e0da8ddd94b1acebb7e00e96d15f044916b90900eb24e9:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:ba9d8f48557acb6fa0aca517b64e54dccbfec635beccfdf1bb30312faf36bc26:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:91bbf85a8240ca92e2c6798a9a78f26a258e6afd0830fdbcae000d16e0ca6b78:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:91bbf85a8240ca92e2c6798a9a78f26a258e6afd0830fdbcae000d16e0ca6b78:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:d347ad60ec1d52d45422906b208b28bf121317874f9903c90e35fda48946714d:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:e0a7f76549a222c8882c7dbd87c7e2df220f3388744eb17b9ae0745f031e1127:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:960afd520d9d6d51e9a97c79ffda662abe9836295a04143732562b7b8747a7c5:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:140e05fb27a2b52ff9de5f71fdb40ee2060440acca89a69f87ccd5e5e5b31c44:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:c4aeeb18cb13f906803ee12618c5b53ad434fab9cf155d567889ac4c61cc9208:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:1b062cac2f7e92ed0dc0134ab7eaa089a48501fca6a5615b70d1fec31fd06608:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:ba9e9c1ebb4cd160783b6998a6ac5cc6a9931d1fb93a70b62f340cad3ef28e83:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:09a4e277d19bd7c415b6c7a4dfd5e066d8208f62fd44523b87c1d653c4da70dd:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:ab9c66e082d0e43737c8a37ab76ccc7fcde9002813d355bb675066b45f8c81d7:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:8b18743e4451b538610130440f4343d00c3fae8217ce13315aead93999577e1f:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:56bc30028c6373a825df507258bb1165e65bf76db1de1568855541aba06bbdc5:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:43f932b78e8bec9ed3201515a7f7aa358d56d8baaf96de83992df6788b6bcad7:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:668cdbbb7d34a2ab899a2e826c950fb23b316b93061b20e91812c3ed3068aabc:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:ba7f5e9ad87912a04792097caf7768eace3039c6bfbfc663f11cfffde65fe0fd:/html[1]/head[1]/meta[6]` (resolved)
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

- Target: `dom:v1:bf0220474c68cbdcd7f1cd18cf43a5704af5eda7faae6fae05878556c079f463:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:b9b68e1d1e2821f5a263ae70f6524cf3985227fd5701cde35406db1075ced883:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:91bbf85a8240ca92e2c6798a9a78f26a258e6afd0830fdbcae000d16e0ca6b78:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:fef687e17e4f518ea1de9d455d025d1127bb737072dc782071d1a90abedaafaf:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:a8a758b9abb4619c7e33121014a7c75b869787efb2322034e1256069b789a813:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:0c6461aae8c906b787428bf671a2af4d5c612422040abc8feeb6c67108c720e7:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:060abeccc3d4795546ee8a0d5b81a04cb10d6b395337e85f9f51281665aac784:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:e96d357f994265dfd9b72b34bcbf8ecc83f0618f46dce217b6da157e20043975:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:faa2528bc8a6120ad35a94faddbe2d505c9fecc85a135bd875acfa3eff7dabf4:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:0d26b66dfc3467a6ed126d9b32679d064afc00e697cf63988ef64ae31724d527:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:ce7b24ea7f7f4a56840f647c502f3a8f413e7e06ca431400d197f228b0c84688:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:9c0599cb5451f60c32e373ed4f683410a7edf76f1d0c919b10e74c427f6b37ed:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:32b7e81391fa31474b0e058ee0b87a0ba474c67fcc63624dcaeb76f7e829c694:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:5de0fdb4eb58f87ef4eb55ecd4069cec17a4a9f34c6c718265efcf07a616e564:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:35e1e0b8161e4bb7df7fd4a7eeaf096660fd4ddb63a0cabc7a15231f6bab3bd3:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:400a14cd7b53b5664514f0407682865b5a19f6d18f3aeae20a4b56dd63a8eddf:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:04866b557e14dd234bcc50e5ab68ff675139a8bed64368fafde32240620132e4:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:9ef1a5f94fd89d5212cf31f8d6fc8aeac59f7be108d02178e21a9213be36739c:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:0a2de2575f597c623671103bbba627696d0cf23d041c68829498d39e90ca0384:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:5f08e3c8ded669c6b847ac50a374d199598f532edeb5054f5e89322dc2425e35:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:827cd5fd69071487270c7eb57dc743a3b84b274dfd9882ef76b3ef20cc2c45ca:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:4a4671a20a68e69a6348056ef09a4b95c00bcb52a671f84637b001998277093b:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:47135f559288b4ce7ade83d6416b971939ca855caac55dd427daeac7038748de:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

### Single-engine findings

One engine reported each of these on a target no other engine reported at the same time. Silence is not a pass; these are review candidates, not confirmed misses.

- ACT bc4a75 — https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion
  - Target: `dom:v1:47135f559288b4ce7ade83d6416b971939ca855caac55dd427daeac7038748de:/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[2]/div[1]/div[2]/ul[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r68)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access, AccessLint.
- ACT 46ca7f — https://www.london.gov.uk/
  - Target: `dom:v1:8471d43cd6928d72bb3adeb0f7c738b4d7ada52f20acff319e039898640b92d2:/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[8]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/form[1]/fieldset[2]/div[1]/div[1]/div[1]/div[1]/iframe[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r86)
  - Mapped to the same ACT rule but silent here: axe, Equal Access, AccessLint — a candidate for review.
- ACT bisz58 — https://london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services
  - Target: `dom:v1:cd82c8e8d93bf288aed184687013849032b83d0b98fbea7f500a0cbb798873ad:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://london.gov.uk/programmes-strategies/accessibility
  - Target: `dom:v1:680a362060b2f9d01b86a5e134142ec0ca67ebd825422944386936285d8389ef:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/finding-building-or-land
  - Target: `dom:v1:e2ce4ddcda9aa2ba1aee4ec3afcfc6e47fcc04cae694d632babab33be1c6c333:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/coronavirus-updates-and-guidance
  - Target: `dom:v1:ba9e9c1ebb4cd160783b6998a6ac5cc6a9931d1fb93a70b62f340cad3ef28e83:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 6cfa84 — https://www.facebook.com/OldOakParkRoyal/
  - Target: `dom:v1:16e3f68578bb73a2c776382aaf0c4ad230247a0400c7bcf361aef7a85d373938:/html[1]/body[1]/div[2]/div[1]/div[1]/div[1]/div[3]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r17)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 46ca7f — https://www.london.gov.uk/user/login?destination=/programmes-and-strategies/environment-and-climate-change/energy/renew-0/contact-renew
  - Target: `dom:v1:b0234bb6d65f4169aad501bec8922912a5ebede77e11b210312967401dbd7d96:/html[1]/body[1]/div[7]/div[1]/div[1]/iframe[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r86)
  - Mapped to the same ACT rule but silent here: axe, Equal Access, AccessLint — a candidate for review.
- ACT 46ca7f — https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online
  - Target: `dom:v1:19f25c0c91e6882c4e5dc9da99dbe5b4434b6bce1d21051a3c72de8d672b725d:/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[28]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/form[1]/fieldset[2]/div[1]/div[1]/div[1]/div[1]/iframe[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r86)
  - Mapped to the same ACT rule but silent here: axe, Equal Access, AccessLint — a candidate for review.
- ACT bisz58 — https://www.london.gov.uk/programmes-strategies/jobs-and-skills/mayors-construction-academy/register-interest
  - Target: `dom:v1:56bc30028c6373a825df507258bb1165e65bf76db1de1568855541aba06bbdc5:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 5c01ea — https://nationalcareers.service.gov.uk/
  - Target: `dom:v1:37641292531cee655c71531143ea2d4f67f0e209281cba8b7745addb7a09f8d4:/html[1]/body[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/iframe[1]`
  - Only engine: axe (aria-allowed-attr)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
  - Frame-scoped: reported inside a nested document (#homepagevideo &gt; .ytmVideoInfoVideoTitle). Other engines may not scan frames, so their silence is not a missed detection.
- ACT 97a4e1 — https://nationalcareers.service.gov.uk/
  - Target: `dom:v1:37641292531cee655c71531143ea2d4f67f0e209281cba8b7745addb7a09f8d4:/html[1]/body[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/iframe[1]`
  - Only engine: axe (button-name)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
  - Frame-scoped: reported inside a nested document (#homepagevideo &gt; .ytmVideoInfoChannelAvatar). Other engines may not scan frames, so their silence is not a missed detection.
- ACT bisz58 — https://www.london.gov.uk/programmes-strategies/volunteering/search/
  - Target: `dom:v1:ba7f5e9ad87912a04792097caf7768eace3039c6bfbfc663f11cfffde65fe0fd:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://london.gov.uk/programmes-strategies/accessibility-statement-talk-london
  - Target: `dom:v1:9f35c6146fbfa62e6afac1a9c6fd794d24bad69c1bcf6ab1cdfc7c9b4ff92bc1:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://london.gov.uk/programmes-strategies/arts-and-culture/find-out-whats-useful-culture-websites
  - Target: `dom:v1:2f326d7e50490d8b5a2349b5addb8490f5ae6df86182eb6168eadbd05e5b19fc:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 5c01ea — https://nationalcareers.service.gov.uk/
  - Target: `dom:v1:37641292531cee655c71531143ea2d4f67f0e209281cba8b7745addb7a09f8d4:/html[1]/body[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/iframe[1]`
  - Only engine: axe (aria-prohibited-attr)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
  - Frame-scoped: reported inside a nested document (#homepagevideo &gt; #movie_player). Other engines may not scan frames, so their silence is not a missed detection.
- ACT bisz58 — https://london.gov.uk/programmes-strategies/accessibility/accessible-comms-policy
  - Target: `dom:v1:a7d06babd7146a9cddf92fcc8ca925897463151c19c49f1ed55e52b948554175:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-schools
  - Target: `dom:v1:140e05fb27a2b52ff9de5f71fdb40ee2060440acca89a69f87ccd5e5e5b31c44:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant
  - Target: `dom:v1:deff6f5204ce428a5874de32bd42da408f199feafe82ffb347476f5ab3191a97:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards
  - Target: `dom:v1:5081f075ba8da37ac97280f0a6530bb57fdf28af345408c9f843a10af7325048:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT bc4a75 — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
  - Target: `dom:v1:bf0220474c68cbdcd7f1cd18cf43a5704af5eda7faae6fae05878556c079f463:/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[2]/div[1]/div[2]/ul[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r68)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access, AccessLint.
- ACT bisz58 — https://www.london.gov.uk/programmes-strategies/jobs-and-skills/find-adult-learning-providers-near-me
  - Target: `dom:v1:8b18743e4451b538610130440f4343d00c3fae8217ce13315aead93999577e1f:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://london.gov.uk/programmes-strategies/mayors-office-policing-and-crime/services-we-fund/supporting-victims-and-witnesses
  - Target: `dom:v1:3cf499ca31416fca9e55d3f298df97b768b22723574eccca55fd160847768093:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://london.gov.uk/programmes-strategies/education-and-youth/young-londoners/new-deal-young-people/find-resources-mentoring-programmes/mentoring-and-mental-health-support-programme-funding-2026-27
  - Target: `dom:v1:eeb9c5733ca1cf9bee3ce5e4ec0e3cc03e78599c4c9cb182499f6ac2a78da3e4:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 78fd32 — https://www.london.gov.uk/
  - Target: `dom:v1:8471d43cd6928d72bb3adeb0f7c738b4d7ada52f20acff319e039898640b92d2:/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[5]/div[1]/div[1]/div[2]/div[1]/div[2]/h3[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r93)
  - Mapped to the same ACT rule but silent here: axe, Equal Access, AccessLint — a candidate for review.
- ACT 7d6734 — https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time
  - Target: `dom:v1:3f62ac4d0ec2ca367da8dc16e4c24d106255d16330a57b99645e197b882c677c:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]`
  - Only engine: axe (svg-img-alt)
  - Mapped to the same ACT rule but silent here: ALFA, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant
  - Target: `dom:v1:deff6f5204ce428a5874de32bd42da408f199feafe82ffb347476f5ab3191a97:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT bisz58 — https://www.london.gov.uk/programmes-strategies/mayors-office-policing-and-crime-mopac/mopac-guidance-and-resources/reporting-hate-crime
  - Target: `dom:v1:43f932b78e8bec9ed3201515a7f7aa358d56d8baaf96de83992df6788b6bcad7:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/space-register
  - Target: `dom:v1:3fe4cf75ef6f9a1736f4f85a73d0027d6f2ea0e08ef47edc18cb7a4286e7a639:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.london.gov.uk/programmes-strategies/education-and-youth/schools-success/schools-success-mapped
  - Target: `dom:v1:c4aeeb18cb13f906803ee12618c5b53ad434fab9cf155d567889ac4c61cc9208:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bc4a75 — https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund
  - Target: `dom:v1:766fb8a4462962dd8c2ec20673d89f23b27d7c4addccb85adca29ccafb63dd26:/html[1]/body[1]/div[4]/div[1]/main[1]/div[2]/div[1]/div[1]/article[1]/div[3]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/ul[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r68)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access, AccessLint.
- ACT 2ee8b8 — https://www.gov.uk/settled-status-eu-citizens-families/applying-for-settled-status
  - Target: `dom:v1:23c3fe8c192706212feae4ec9435d0c59e54c06248f1ac2be8ad4057f287e84e:/html[1]/body[1]/header[1]/div[1]/div[1]/div[1]/nav[1]/div[4]/button[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r14)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards
  - Target: `dom:v1:5081f075ba8da37ac97280f0a6530bb57fdf28af345408c9f843a10af7325048:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT bisz58 — https://www.london.gov.uk/programmes-strategies/housing-and-land
  - Target: `dom:v1:ab9c66e082d0e43737c8a37ab76ccc7fcde9002813d355bb675066b45f8c81d7:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-businesses
  - Target: `dom:v1:960afd520d9d6d51e9a97c79ffda662abe9836295a04143732562b7b8747a7c5:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services
  - Target: `dom:v1:e0a7f76549a222c8882c7dbd87c7e2df220f3388744eb17b9ae0745f031e1127:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards
  - Target: `dom:v1:09a4e277d19bd7c415b6c7a4dfd5e066d8208f62fd44523b87c1d653c4da70dd:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://london.gov.uk/programmes-strategies/education-and-youth/healthy-early-years-london-and-healthy-schools-london/accessibility-statement-healthy-early-years-london-and-healthy-schools-london
  - Target: `dom:v1:ce446850c6b255dae932d0c242f0b3c45fdbab20477fef836508ea97da3be9c8:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://london.gov.uk/programmes-strategies/communities-and-social-justice/help-cost-living/income-and-budgeting/debt-help/where-find-debt-advice
  - Target: `dom:v1:9aa813b6f1163a7822b5ca41cf1f0b762ae749a1eff497d855721229ef971475:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant
  - Target: `dom:v1:1b062cac2f7e92ed0dc0134ab7eaa089a48501fca6a5615b70d1fec31fd06608:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.
- ACT bisz58 — https://www.london.gov.uk/programmes-strategies/volunteering/resources-organisations-social-enterprises-and-charities/changes-team-london-volunteering-website-faqs
  - Target: `dom:v1:668cdbbb7d34a2ab899a2e826c950fb23b316b93061b20e91812c3ed3068aabc:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: Equal Access.

### Native rules without an ACT mapping

These rules cannot be compared across engines yet. An engine that stays silent on an unmapped rule is not evidence that it passed.

| Engine | Native rule | Observations |
|---|---|---:|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r111` | 1482 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r66` | 146 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r73` | 142 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r57` | 116 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r87` | 68 |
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

- act:2ee8b8 on https://homes.london.gov.uk/: 10 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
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
- Findings: 130 across 63 resolved target(s)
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
- Findings: 21 across 11 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `label-content-name-mismatch` (verified) | 10 |
| alfa | `sia-r14` (verified) | 11 |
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

### [6cfa84](https://www.w3.org/WAI/standards-guidelines/act/rules/6cfa84/)

- W3C ACT rule: [6cfa84](https://www.w3.org/WAI/standards-guidelines/act/rules/6cfa84/)
- Engines mapped: axe, alfa, accesslint, sa11y
- Engines reporting: alfa
- Findings: 1 across 1 resolved target(s)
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
