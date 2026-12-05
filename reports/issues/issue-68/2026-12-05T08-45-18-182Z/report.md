# Scan Report: London DARKMODE

- Issue: https://github.com/mgifford/open-scans/issues/68
- Submitted by: mgifford
- Scanned at: 2026-12-05T08:44:51.114Z
- Engines requested: axe, AccessLint
- Engines executed: axe, AccessLint
- ⚠️ axe failed on 2 page(s): Skipped (non-HTML content type: application/pdf)
- ⚠️ AccessLint failed on 31 page(s): page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src *.facebook.com *.fbcdn.net *.facebook.net 127.0.0.1:* 'nonce-NHR6gjAf' blob: 'self' connect.facebook.net 'wasm-unsafe-eval' https://accounts.google.com https://*.google-analytics.com *.goo
- Scan duration: 64.3 minutes
- Total URLs submitted: 100
- Accepted public URLs: 100
- Rejected URLs: 0
- 🎨 **Accessibility personalization (CSS media queries):**
  - 🌙 **Dark mode:** 27 of 100 URLs (27%) support `prefers-color-scheme: dark`
  - ⚡ **Reduced motion:** 93 of 100 URLs (93%) support `prefers-reduced-motion: reduce`
  - 🔍 **High contrast:** 1 of 100 URLs (1%) support `prefers-contrast: more`
  - 🖥️ **Forced colors:** 2 of 100 URLs (2%) support `forced-colors: active`
  - 🪟 Reduced transparency: None of the scanned URLs support `prefers-reduced-transparency: reduce`
- ALFA outcomes: 0 passed, 0 failed, 0 cantTell, 0 inapplicable
- axe outcomes: 76990 passed, 177 failed, 213 cantTell, 6168 inapplicable
- Equal Access outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- AccessLint outcomes: 6043 passed, 443 failed (443 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- Sa11y outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 warnings, 0 cantTell, 0 inapplicable
- Reflow risk outcomes (WCAG 1.4.10, indicator only — not a conformance verdict): 14 failed, 0 potential, 84 passed, 0 cantTell, 2 not executed
- Semantica11y outcomes (semantic HTML/ARIA suggestions, kept separate from WCAG violation counts): 180 errors, 2832 warnings, 31 suggestions, 2 not executed
- Repeated observations within one engine: 0 (never merged across engines)
- Raw engine observations retained: 620
- Observations with unresolved or ambiguous targets: 9
- Correlated issues (2+ engines, same resolved target): 67 (0 ACT-verified, 0 inferred)
- Single-engine findings: 196; target disagreements: 69
- Related but distinct: 0; not comparable: 0

## 🔄 Changes Since Last Scan

- 🆕 **1641 new unique issue(s)** detected for the first time in this scan

### 🆕 New Issues

- **A11Y-16aa6558** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/
- **A11Y-b1a567ce** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/
- **A11Y-7528ccf7** `rule:distinguishable/line-height|light` (accesslint) — https://www.london.gov.uk/
- **A11Y-cf54c448** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/
- **A11Y-8ec95824** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/
- **A11Y-e4323544** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/
- **A11Y-f8af49a0** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/
- **A11Y-8367d359** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/
- **A11Y-9b4f3709** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/
- **A11Y-2995216e** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/
- **A11Y-aa2eee14** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/
- **A11Y-b48e89a4** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/
- **A11Y-6e3c3513** `rule:heading-hierarchy|light` (semantica11y) — https://www.london.gov.uk/
- **A11Y-bf34cdc4** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/
- **A11Y-d9511663** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/
- **A11Y-5350120a** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/
- **A11Y-04e121f3** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/
- **A11Y-e78963fb** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/
- **A11Y-42ebb0a6** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/
- **A11Y-da922d6a** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/
- **A11Y-11b507e7** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/
- **A11Y-070c22d2** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/
- **A11Y-29b2a4a5** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/
- **A11Y-f42099fa** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/
- **A11Y-9b64f11a** `rule:aria-dialog-name|light` (axe) — https://www.facebook.com/OldOakParkRoyal/
- **A11Y-8d09da2f** `rule:meta-viewport-large|light` (axe) — https://www.facebook.com/OldOakParkRoyal/
- **A11Y-4b646683** `rule:aria-dialog-name|dark` (axe) — https://www.facebook.com/OldOakParkRoyal/
- **A11Y-dfadc9fc** `rule:meta-viewport-large|dark` (axe) — https://www.facebook.com/OldOakParkRoyal/
- **A11Y-34812d89** `rule:aria-landmarks|light` (semantica11y) — https://www.facebook.com/OldOakParkRoyal/
- **A11Y-ccd99033** `rule:aria-landmarks|light` (semantica11y) — https://www.facebook.com/OldOakParkRoyal/
- **A11Y-218968a9** `rule:aria-landmarks|light` (semantica11y) — https://www.facebook.com/OldOakParkRoyal/
- **A11Y-f5ec477f** `rule:missing-form-labels|light` (semantica11y) — https://www.facebook.com/OldOakParkRoyal/
- **A11Y-4e32d083** `rule:aria-actions|light` (semantica11y) — https://www.facebook.com/OldOakParkRoyal/
- **A11Y-f1dd1890** `rule:aria-actions|light` (semantica11y) — https://www.facebook.com/OldOakParkRoyal/
- **A11Y-61ec9004** `rule:aria-actions|light` (semantica11y) — https://www.facebook.com/OldOakParkRoyal/
- **A11Y-c4e4fc6b** `rule:aria-actions|light` (semantica11y) — https://www.facebook.com/OldOakParkRoyal/
- **A11Y-d475b448** `rule:aria-actions|light` (semantica11y) — https://www.facebook.com/OldOakParkRoyal/
- **A11Y-dafa14e2** `rule:aria-actions|light` (semantica11y) — https://www.facebook.com/OldOakParkRoyal/
- **A11Y-a7652099** `rule:aria-actions|light` (semantica11y) — https://www.facebook.com/OldOakParkRoyal/
- **A11Y-92ca674a** `rule:aria-actions|light` (semantica11y) — https://www.facebook.com/OldOakParkRoyal/
- **A11Y-605c2b69** `rule:aria-expanded|light` (semantica11y) — https://www.facebook.com/OldOakParkRoyal/
- **A11Y-a704024d** `rule:aria-expanded|light` (semantica11y) — https://www.facebook.com/OldOakParkRoyal/
- **A11Y-7c55b362** `rule:aria-modal|light` (semantica11y) — https://www.facebook.com/OldOakParkRoyal/
- **A11Y-aa2eb986** `rule:missing-role-action|light` (semantica11y) — https://www.facebook.com/OldOakParkRoyal/
- **A11Y-2d5095b6** `rule:native-label|light` (semantica11y) — https://www.facebook.com/OldOakParkRoyal/
- **A11Y-87089e00** `rule:missing-key-landmark|light` (semantica11y) — https://www.facebook.com/OldOakParkRoyal/
- **A11Y-06c73961** `wcag:wcag221|light` (axe) — https://www.london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services
- **A11Y-44186fb5** `wcag:wcag221|dark` (axe) — https://www.london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services
- **A11Y-02e295bc** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services
- **A11Y-558eef4e** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services
- **A11Y-99eeff1a** `rule:missing-key-landmark|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services
- **A11Y-53db68ea** `wcag:wcag221|light` (axe) — https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant
- **A11Y-bb893792** `wcag:wcag221|dark` (axe) — https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant
- **A11Y-5c91b663** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant
- **A11Y-3edf0b9f** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant
- **A11Y-88d0817f** `rule:missing-key-landmark|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant
- **A11Y-4aff83ed** `wcag:wcag221|light` (axe) — https://london.gov.uk/programmes-strategies/accessibility
- **A11Y-fdc53c20** `wcag:wcag221|dark` (axe) — https://london.gov.uk/programmes-strategies/accessibility
- **A11Y-0948813d** `rule:aria-landmarks|light` (semantica11y) — https://london.gov.uk/programmes-strategies/accessibility
- **A11Y-eaff7176** `rule:aria-landmarks|light` (semantica11y) — https://london.gov.uk/programmes-strategies/accessibility
- **A11Y-448c5003** `rule:missing-key-landmark|light` (semantica11y) — https://london.gov.uk/programmes-strategies/accessibility
- **A11Y-b92eadbf** `wcag:wcag221|light` (axe) — https://london.gov.uk/programmes-strategies/accessibility-statement-talk-london
- **A11Y-7229c37a** `wcag:wcag221|dark` (axe) — https://london.gov.uk/programmes-strategies/accessibility-statement-talk-london
- **A11Y-534bbb64** `rule:aria-landmarks|light` (semantica11y) — https://london.gov.uk/programmes-strategies/accessibility-statement-talk-london
- **A11Y-7f7d46f3** `rule:aria-landmarks|light` (semantica11y) — https://london.gov.uk/programmes-strategies/accessibility-statement-talk-london
- **A11Y-93275fc7** `rule:missing-key-landmark|light` (semantica11y) — https://london.gov.uk/programmes-strategies/accessibility-statement-talk-london
- **A11Y-2ecc9905** `wcag:wcag221|light` (axe) — https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/finding-building-or-land
- **A11Y-6aaa109d** `wcag:wcag221|dark` (axe) — https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/finding-building-or-land
- **A11Y-55ee9164** `rule:aria-landmarks|light` (semantica11y) — https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/finding-building-or-land
- **A11Y-e76d3d83** `rule:aria-landmarks|light` (semantica11y) — https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/finding-building-or-land
- **A11Y-862393bb** `rule:missing-key-landmark|light` (semantica11y) — https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/finding-building-or-land
- **A11Y-df401391** `wcag:wcag143|light` (axe) — https://homes.london.gov.uk/
- **A11Y-7ce745bd** `wcag:wcag143|light` (axe) — https://homes.london.gov.uk/
- **A11Y-74e49bf3** `wcag:wcag143|light` (axe) — https://homes.london.gov.uk/
- **A11Y-7f8c0f33** `wcag:wcag253|light` (axe) — https://homes.london.gov.uk/
- **A11Y-0491bcc7** `wcag:wcag253|light` (axe) — https://homes.london.gov.uk/
- **A11Y-e93ff8ca** `wcag:wcag253|light` (axe) — https://homes.london.gov.uk/
- **A11Y-e7ff8edc** `wcag:wcag253|light` (axe) — https://homes.london.gov.uk/
- **A11Y-dc360534** `wcag:wcag253|light` (axe) — https://homes.london.gov.uk/
- **A11Y-ea7c0206** `wcag:wcag253|light` (axe) — https://homes.london.gov.uk/
- **A11Y-17823828** `wcag:wcag253|light` (axe) — https://homes.london.gov.uk/
- **A11Y-ee1c262e** `wcag:wcag253|light` (axe) — https://homes.london.gov.uk/
- **A11Y-436d109b** `wcag:wcag253|light` (axe) — https://homes.london.gov.uk/
- **A11Y-f111314f** `rule:region|light` (axe) — https://homes.london.gov.uk/
- **A11Y-90ee2231** `rule:region|light` (axe) — https://homes.london.gov.uk/
- **A11Y-7112ab3d** `rule:region|light` (axe) — https://homes.london.gov.uk/
- **A11Y-5bfa3e6d** `rule:adaptable/list-children|light` (accesslint) — https://homes.london.gov.uk/
- **A11Y-77a63884** `rule:distinguishable/color-contrast|light` (accesslint) — https://homes.london.gov.uk/
- **A11Y-28f4f140** `rule:distinguishable/color-contrast|light` (accesslint) — https://homes.london.gov.uk/
- **A11Y-cde4eece** `rule:distinguishable/color-contrast|light` (accesslint) — https://homes.london.gov.uk/
- **A11Y-f5dd5be3** `rule:distinguishable/color-contrast|light` (accesslint) — https://homes.london.gov.uk/
- **A11Y-f47c4504** `rule:distinguishable/color-contrast|light` (accesslint) — https://homes.london.gov.uk/
- **A11Y-60351783** `rule:aria-landmarks|light` (semantica11y) — https://homes.london.gov.uk/
- **A11Y-dde704d6** `rule:missing-form-labels|light` (semantica11y) — https://homes.london.gov.uk/
- **A11Y-2c6deae4** `rule:aria-expanded|light` (semantica11y) — https://homes.london.gov.uk/
- **A11Y-7693b3bd** `rule:aria-expanded|light` (semantica11y) — https://homes.london.gov.uk/
- **A11Y-dcefd079** `rule:aria-expanded|light` (semantica11y) — https://homes.london.gov.uk/
- **A11Y-8d06fb44** `rule:aria-expanded|light` (semantica11y) — https://homes.london.gov.uk/
- **A11Y-2e0efb01** `rule:aria-modal|light` (semantica11y) — https://homes.london.gov.uk/
- **A11Y-9d5648fc** `rule:missing-role-action|light` (semantica11y) — https://homes.london.gov.uk/
- **A11Y-adde7dfa** `rule:native-label|light` (semantica11y) — https://homes.london.gov.uk/
- **A11Y-f34fa160** `rule:native-label|light` (semantica11y) — https://homes.london.gov.uk/
- **A11Y-de96db27** `rule:native-label|light` (semantica11y) — https://homes.london.gov.uk/
- **A11Y-75bf6f22** `rule:native-label|light` (semantica11y) — https://homes.london.gov.uk/
- **A11Y-707da313** `rule:native-label|light` (semantica11y) — https://homes.london.gov.uk/
- **A11Y-22843ce6** `rule:native-label|light` (semantica11y) — https://homes.london.gov.uk/
- **A11Y-1c76cf11** `rule:native-label|light` (semantica11y) — https://homes.london.gov.uk/
- **A11Y-c49edb4e** `rule:native-label|light` (semantica11y) — https://homes.london.gov.uk/
- **A11Y-4e16d9f3** `rule:native-label|light` (semantica11y) — https://homes.london.gov.uk/
- **A11Y-bc156507** `rule:native-label|light` (semantica11y) — https://homes.london.gov.uk/
- **A11Y-ce69bc5d** `rule:native-label|light` (semantica11y) — https://homes.london.gov.uk/
- **A11Y-9d8572ac** `rule:native-label|light` (semantica11y) — https://homes.london.gov.uk/
- **A11Y-96663858** `rule:native-label|light` (semantica11y) — https://homes.london.gov.uk/
- **A11Y-9d545361** `rule:native-label|light` (semantica11y) — https://homes.london.gov.uk/
- **A11Y-acda0579** `rule:native-label|light` (semantica11y) — https://homes.london.gov.uk/
- **A11Y-29251f34** `rule:native-label|light` (semantica11y) — https://homes.london.gov.uk/
- **A11Y-08052600** `rule:native-label|light` (semantica11y) — https://homes.london.gov.uk/
- **A11Y-5dff8b87** `rule:native-label|light` (semantica11y) — https://homes.london.gov.uk/
- **A11Y-22dbc046** `rule:native-label|light` (semantica11y) — https://homes.london.gov.uk/
- **A11Y-64f3feaf** `rule:native-label|light` (semantica11y) — https://homes.london.gov.uk/
- **A11Y-d419b385** `rule:native-label|light` (semantica11y) — https://homes.london.gov.uk/
- **A11Y-09d0f9db** `rule:native-label|light` (semantica11y) — https://homes.london.gov.uk/
- **A11Y-0db04a76** `rule:native-label|light` (semantica11y) — https://homes.london.gov.uk/
- **A11Y-ae3eed5f** `rule:native-label|light` (semantica11y) — https://homes.london.gov.uk/
- **A11Y-74478af2** `rule:native-label|light` (semantica11y) — https://homes.london.gov.uk/
- **A11Y-cb4409b6** `rule:native-label|light` (semantica11y) — https://homes.london.gov.uk/
- **A11Y-a34e6e68** `rule:native-label|light` (semantica11y) — https://homes.london.gov.uk/
- **A11Y-d75796a3** `rule:native-label|light` (semantica11y) — https://homes.london.gov.uk/
- **A11Y-860f23c8** `wcag:wcag221|light` (axe) — https://www.london.gov.uk/programmes-strategies/jobs-and-skills/find-adult-learning-providers-near-me
- **A11Y-7db8e0eb** `wcag:wcag221|dark` (axe) — https://www.london.gov.uk/programmes-strategies/jobs-and-skills/find-adult-learning-providers-near-me
- **A11Y-7de30533** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/jobs-and-skills/find-adult-learning-providers-near-me
- **A11Y-9a12f95d** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/jobs-and-skills/find-adult-learning-providers-near-me
- **A11Y-409e7062** `rule:missing-key-landmark|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/jobs-and-skills/find-adult-learning-providers-near-me
- **A11Y-cc12e4e9** `wcag:wcag221|light` (axe) — https://www.london.gov.uk/programmes-strategies/education-and-youth/schools-success/schools-success-mapped
- **A11Y-93cc614b** `wcag:wcag221|dark` (axe) — https://www.london.gov.uk/programmes-strategies/education-and-youth/schools-success/schools-success-mapped
- **A11Y-2eedf8f0** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/education-and-youth/schools-success/schools-success-mapped
- **A11Y-ff2442b2** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/education-and-youth/schools-success/schools-success-mapped
- **A11Y-dc28e690** `rule:missing-key-landmark|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/education-and-youth/schools-success/schools-success-mapped
- **A11Y-30827396** `wcag:wcag221|light` (axe) — https://www.london.gov.uk/programmes-strategies/volunteering/search/
- **A11Y-080ab5d5** `wcag:wcag221|dark` (axe) — https://www.london.gov.uk/programmes-strategies/volunteering/search/
- **A11Y-73e3eea8** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/volunteering/search/
- **A11Y-57bf7f9f** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/volunteering/search/
- **A11Y-6b6db5f7** `rule:missing-key-landmark|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/volunteering/search/
- **A11Y-3f48eb10** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/events/2016-03-18/find-your-london/find-your-london-festival-map
- **A11Y-1fe8373a** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/events/2016-03-18/find-your-london/find-your-london-festival-map
- **A11Y-2f957615** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/events/2016-03-18/find-your-london/find-your-london-festival-map
- **A11Y-aaf837bb** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/events/2016-03-18/find-your-london/find-your-london-festival-map
- **A11Y-3ba64782** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/events/2016-03-18/find-your-london/find-your-london-festival-map
- **A11Y-7249923b** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/events/2016-03-18/find-your-london/find-your-london-festival-map
- **A11Y-809e5b7f** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/events/2016-03-18/find-your-london/find-your-london-festival-map
- **A11Y-f1d8f8f0** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/events/2016-03-18/find-your-london/find-your-london-festival-map
- **A11Y-ac590ea5** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/events/2016-03-18/find-your-london/find-your-london-festival-map
- **A11Y-d9887304** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/events/2016-03-18/find-your-london/find-your-london-festival-map
- **A11Y-c951d134** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/events/2016-03-18/find-your-london/find-your-london-festival-map
- **A11Y-133b049b** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/events/2016-03-18/find-your-london/find-your-london-festival-map
- **A11Y-55c8ec81** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/events/2016-03-18/find-your-london/find-your-london-festival-map
- **A11Y-4104e0d3** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/events/2016-03-18/find-your-london/find-your-london-festival-map
- **A11Y-39a8b973** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/events/2016-03-18/find-your-london/find-your-london-festival-map
- **A11Y-c6c9cd28** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/events/2016-03-18/find-your-london/find-your-london-festival-map
- **A11Y-d2b89e50** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/events/2016-03-18/find-your-london/find-your-london-festival-map
- **A11Y-7d995332** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/events/2016-03-18/find-your-london/find-your-london-festival-map
- **A11Y-c0dd3441** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/events/2016-03-18/find-your-london/find-your-london-festival-map
- **A11Y-c1c7bbea** `wcag:wcag221|light` (axe) — https://london.gov.uk/programmes-strategies/accessibility/accessible-comms-policy
- **A11Y-f4c4094b** `wcag:wcag221|dark` (axe) — https://london.gov.uk/programmes-strategies/accessibility/accessible-comms-policy
- **A11Y-7dd7f3a0** `rule:aria-landmarks|light` (semantica11y) — https://london.gov.uk/programmes-strategies/accessibility/accessible-comms-policy
- **A11Y-057f3663** `rule:aria-landmarks|light` (semantica11y) — https://london.gov.uk/programmes-strategies/accessibility/accessible-comms-policy
- **A11Y-acbcdd81** `rule:missing-key-landmark|light` (semantica11y) — https://london.gov.uk/programmes-strategies/accessibility/accessible-comms-policy
- **A11Y-4d9dbec1** `wcag:wcag221|light` (axe) — https://london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services
- **A11Y-d7ff4e93** `wcag:wcag221|dark` (axe) — https://london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services
- **A11Y-13894d6d** `rule:aria-landmarks|light` (semantica11y) — https://london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services
- **A11Y-9c8188b7** `rule:aria-landmarks|light` (semantica11y) — https://london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services
- **A11Y-ecb30f28** `rule:missing-key-landmark|light` (semantica11y) — https://london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services
- **A11Y-dc4c49e3** `wcag:wcag221|light` (axe) — https://london.gov.uk/programmes-strategies/communities-and-social-justice/help-cost-living/income-and-budgeting/debt-help/where-find-debt-advice
- **A11Y-3ecb1489** `wcag:wcag221|dark` (axe) — https://london.gov.uk/programmes-strategies/communities-and-social-justice/help-cost-living/income-and-budgeting/debt-help/where-find-debt-advice
- **A11Y-473efa13** `rule:aria-landmarks|light` (semantica11y) — https://london.gov.uk/programmes-strategies/communities-and-social-justice/help-cost-living/income-and-budgeting/debt-help/where-find-debt-advice
- **A11Y-d180d13f** `rule:aria-landmarks|light` (semantica11y) — https://london.gov.uk/programmes-strategies/communities-and-social-justice/help-cost-living/income-and-budgeting/debt-help/where-find-debt-advice
- **A11Y-82530f67** `rule:missing-key-landmark|light` (semantica11y) — https://london.gov.uk/programmes-strategies/communities-and-social-justice/help-cost-living/income-and-budgeting/debt-help/where-find-debt-advice
- **A11Y-40093779** `wcag:wcag221|light` (axe) — https://london.gov.uk/programmes-strategies/education-and-youth/young-londoners/new-deal-young-people/find-resources-mentoring-programmes/mentoring-and-mental-health-support-programme-funding-2026-27
- **A11Y-aa7ec7c0** `wcag:wcag221|dark` (axe) — https://london.gov.uk/programmes-strategies/education-and-youth/young-londoners/new-deal-young-people/find-resources-mentoring-programmes/mentoring-and-mental-health-support-programme-funding-2026-27
- **A11Y-4f1d9266** `rule:aria-landmarks|light` (semantica11y) — https://london.gov.uk/programmes-strategies/education-and-youth/young-londoners/new-deal-young-people/find-resources-mentoring-programmes/mentoring-and-mental-health-support-programme-funding-2026-27
- **A11Y-221cf3b1** `rule:aria-landmarks|light` (semantica11y) — https://london.gov.uk/programmes-strategies/education-and-youth/young-londoners/new-deal-young-people/find-resources-mentoring-programmes/mentoring-and-mental-health-support-programme-funding-2026-27
- **A11Y-198d943d** `rule:missing-key-landmark|light` (semantica11y) — https://london.gov.uk/programmes-strategies/education-and-youth/young-londoners/new-deal-young-people/find-resources-mentoring-programmes/mentoring-and-mental-health-support-programme-funding-2026-27
- **A11Y-2b5e2143** `wcag:wcag221|light` (axe) — https://london.gov.uk/programmes-strategies/mayors-office-policing-and-crime/services-we-fund/supporting-victims-and-witnesses
- **A11Y-5d36830e** `wcag:wcag221|dark` (axe) — https://london.gov.uk/programmes-strategies/mayors-office-policing-and-crime/services-we-fund/supporting-victims-and-witnesses
- **A11Y-d642897d** `rule:aria-landmarks|light` (semantica11y) — https://london.gov.uk/programmes-strategies/mayors-office-policing-and-crime/services-we-fund/supporting-victims-and-witnesses
- **A11Y-bd5923f3** `rule:aria-landmarks|light` (semantica11y) — https://london.gov.uk/programmes-strategies/mayors-office-policing-and-crime/services-we-fund/supporting-victims-and-witnesses
- **A11Y-b7e84ab7** `rule:missing-key-landmark|light` (semantica11y) — https://london.gov.uk/programmes-strategies/mayors-office-policing-and-crime/services-we-fund/supporting-victims-and-witnesses
- **A11Y-6f34cc56** `wcag:wcag221|light` (axe) — https://www.london.gov.uk/programmes-strategies/housing-and-land
- **A11Y-8d39102d** `wcag:wcag221|dark` (axe) — https://www.london.gov.uk/programmes-strategies/housing-and-land
- **A11Y-9dccd1eb** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/housing-and-land
- **A11Y-fcb0fa14** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/housing-and-land
- **A11Y-223442ff** `rule:missing-key-landmark|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/housing-and-land
- **A11Y-dbe70ebd** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall
- **A11Y-6fe3f9ca** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall
- **A11Y-1456842d** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall
- **A11Y-8cb080df** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall
- **A11Y-fc06e20a** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall
- **A11Y-883ae6cc** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall
- **A11Y-8ee35797** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall
- **A11Y-41eb25a7** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall
- **A11Y-aff61df6** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall
- **A11Y-420aaadb** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall
- **A11Y-32d205b2** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall
- **A11Y-c75c01fd** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall
- **A11Y-5a8eb14d** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall
- **A11Y-d5ccfc7c** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall
- **A11Y-dfb037c9** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall
- **A11Y-31a93a32** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall
- **A11Y-1b8205ee** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall
- **A11Y-9c181979** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall
- **A11Y-ee05dbf0** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall
- **A11Y-d0ffed29** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall
- **A11Y-8a05dbe7** `rule:empty-table-header|light` (axe) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-881f08ec** `rule:empty-table-header|light` (axe) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-ff703d2a** `rule:empty-table-header|light` (axe) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-ccab4eda** `rule:empty-table-header|light` (axe) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-43ff290a** `rule:empty-table-header|light` (axe) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-209c4f63** `rule:empty-table-header|light` (axe) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-92f736e1** `rule:empty-table-header|light` (axe) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-e25dfc83** `rule:empty-table-header|light` (axe) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-9ad18ec8** `rule:empty-table-header|light` (axe) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-2f20eb64** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-8824e8c5** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-7459b536** `rule:adaptable/empty-table-header|light` (accesslint) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-493369a1** `rule:adaptable/empty-table-header|light` (accesslint) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-24b5444a** `rule:adaptable/empty-table-header|light` (accesslint) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-7c536b6f** `rule:adaptable/empty-table-header|light` (accesslint) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-69c4d20c** `rule:adaptable/empty-table-header|light` (accesslint) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-0f2de1ee** `rule:adaptable/empty-table-header|light` (accesslint) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-60e668d7** `rule:adaptable/empty-table-header|light` (accesslint) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-1c11fa00** `rule:adaptable/empty-table-header|light` (accesslint) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-13a7cf5a** `rule:adaptable/empty-table-header|light` (accesslint) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-205b4ed8** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-82a7783c** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-aa6769f0** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-9cf8cab3** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-a0ab7d4c** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-588988d9** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-e70fce82** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-5c167fa5** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-dbfa8c9c** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-b84197e3** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-603dc96a** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-44d710d9** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-b2aab5ce** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-a98541a3** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-e630042d** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-51e0e27d** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-90483d9b** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-300dc206** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-3255c1e2** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
- **A11Y-b807777d** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here
- **A11Y-4f76b4d9** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here
- **A11Y-56d1ee6f** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here
- **A11Y-81cc8875** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here
- **A11Y-2a5c71f9** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here
- **A11Y-dc5e68d5** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here
- **A11Y-295de483** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here
- **A11Y-8032feb5** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here
- **A11Y-1e8dc49e** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here
- **A11Y-423ed0b9** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here
- **A11Y-ecc2adfd** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here
- **A11Y-490fe4c0** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here
- **A11Y-dce84e0d** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here
- **A11Y-15bde70a** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here
- **A11Y-9db9eb70** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here
- **A11Y-66bb4bd4** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here
- **A11Y-23889764** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here
- **A11Y-95070db5** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here
- **A11Y-20b7f1d9** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here
- **A11Y-f9531808** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here
- **A11Y-7056d3f7** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners
- **A11Y-c44ed42f** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners
- **A11Y-5b5ed43b** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners
- **A11Y-54fba088** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners
- **A11Y-b571cb16** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners
- **A11Y-40cdef3f** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners
- **A11Y-6140e2f9** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners
- **A11Y-caf40ad0** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners
- **A11Y-6745611d** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners
- **A11Y-7a2a5812** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners
- **A11Y-ecfd1f1e** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners
- **A11Y-2c03963d** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners
- **A11Y-7ac4d16a** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners
- **A11Y-eac82fcc** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners
- **A11Y-a28bbc4d** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners
- **A11Y-b0a35e0d** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners
- **A11Y-57801bd1** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners
- **A11Y-289aacc0** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners
- **A11Y-25897a38** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners
- **A11Y-67c54e4f** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners
- **A11Y-36e40900** `rule:heading-order|light` (axe) — https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there
- **A11Y-be3bfae6** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there
- **A11Y-13dbc30b** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there
- **A11Y-eb2ccae8** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there
- **A11Y-6ae18d7e** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there
- **A11Y-fff9424b** `rule:navigable/heading-order|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there
- **A11Y-dbc76101** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there
- **A11Y-1f7eb21d** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there
- **A11Y-d0b32a1f** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there
- **A11Y-40bbf17e** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there
- **A11Y-2968b98b** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there
- **A11Y-cd0528a0** `rule:heading-hierarchy|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there
- **A11Y-d934caf2** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there
- **A11Y-2996b671** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there
- **A11Y-25397655** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there
- **A11Y-430d79a3** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there
- **A11Y-550d206b** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there
- **A11Y-65665c32** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there
- **A11Y-84804f6b** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there
- **A11Y-d4e2a0be** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there
- **A11Y-40b18299** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there
- **A11Y-ba04d88d** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there
- **A11Y-8bddf84a** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there
- **A11Y-4cb44a9c** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring
- **A11Y-cac8e71a** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring
- **A11Y-4013965b** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring
- **A11Y-8cea9b8c** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring
- **A11Y-4fb651c3** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring
- **A11Y-4f2a8325** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring
- **A11Y-2704e749** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring
- **A11Y-887d11d8** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring
- **A11Y-6735e41f** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring
- **A11Y-6f162c29** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring
- **A11Y-b3c3c3b3** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring
- **A11Y-a60301ad** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring
- **A11Y-8239f5c4** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring
- **A11Y-42267889** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring
- **A11Y-b172350d** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring
- **A11Y-422f970c** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring
- **A11Y-3f7b228f** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring
- **A11Y-410866c5** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring
- **A11Y-844c33ec** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring
- **A11Y-5bf57062** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring
- **A11Y-029e0581** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online
- **A11Y-b0dcf21a** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online
- **A11Y-c9cc1117** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online
- **A11Y-ec50bd24** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online
- **A11Y-fafd31b3** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online
- **A11Y-f6bb837b** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online
- **A11Y-a946dfdf** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online
- **A11Y-2643a89b** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online
- **A11Y-86316daf** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online
- **A11Y-98d6b219** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online
- **A11Y-c175097d** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online
- **A11Y-2a6f8a51** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online
- **A11Y-76bf84e5** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online
- **A11Y-b97f0e5e** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online
- **A11Y-8227e0aa** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online
- **A11Y-7006a29b** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online
- **A11Y-89826a61** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online
- **A11Y-1c4811fa** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online
- **A11Y-9f71afb0** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online
- **A11Y-c9a42bac** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online
- **A11Y-db749f48** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online
- **A11Y-9dd7e267** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online
- **A11Y-a981eb98** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support
- **A11Y-66e698a4** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support
- **A11Y-ac308b95** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support
- **A11Y-635c9db6** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support
- **A11Y-4464494f** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support
- **A11Y-6ea5892b** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support
- **A11Y-83da31fa** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support
- **A11Y-9b2d3eb0** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support
- **A11Y-5b683a05** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support
- **A11Y-b3cf5196** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support
- **A11Y-293f3382** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support
- **A11Y-67dd632a** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support
- **A11Y-fd854c77** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support
- **A11Y-b9d94796** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support
- **A11Y-decb37d9** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support
- **A11Y-09375117** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support
- **A11Y-efdded92** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support
- **A11Y-9fb91ff7** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support
- **A11Y-bee3153d** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support
- **A11Y-14f54514** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support
- **A11Y-65ede0e0** `wcag:wcag221|light` (axe) — https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/space-register
- **A11Y-0d5162e5** `wcag:wcag221|dark` (axe) — https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/space-register
- **A11Y-0d123e92** `rule:aria-landmarks|light` (semantica11y) — https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/space-register
- **A11Y-867a096d** `rule:aria-landmarks|light` (semantica11y) — https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/space-register
- **A11Y-de72668c** `rule:missing-key-landmark|light` (semantica11y) — https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/space-register
- **A11Y-4872ff5f** `wcag:wcag221|light` (axe) — https://london.gov.uk/programmes-strategies/education-and-youth/healthy-early-years-london-and-healthy-schools-london/accessibility-statement-healthy-early-years-london-and-healthy-schools-london
- **A11Y-dec3ea98** `wcag:wcag221|dark` (axe) — https://london.gov.uk/programmes-strategies/education-and-youth/healthy-early-years-london-and-healthy-schools-london/accessibility-statement-healthy-early-years-london-and-healthy-schools-london
- **A11Y-e933df53** `rule:aria-landmarks|light` (semantica11y) — https://london.gov.uk/programmes-strategies/education-and-youth/healthy-early-years-london-and-healthy-schools-london/accessibility-statement-healthy-early-years-london-and-healthy-schools-london
- **A11Y-004efc88** `rule:aria-landmarks|light` (semantica11y) — https://london.gov.uk/programmes-strategies/education-and-youth/healthy-early-years-london-and-healthy-schools-london/accessibility-statement-healthy-early-years-london-and-healthy-schools-london
- **A11Y-2f7bb325** `rule:missing-key-landmark|light` (semantica11y) — https://london.gov.uk/programmes-strategies/education-and-youth/healthy-early-years-london-and-healthy-schools-london/accessibility-statement-healthy-early-years-london-and-healthy-schools-london
- **A11Y-7a6fb88c** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant
- **A11Y-62b88a25** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting
- **A11Y-db5f82c0** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting
- **A11Y-f95d3829** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting
- **A11Y-0e80a8da** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting
- **A11Y-1ca819a0** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting
- **A11Y-fe73ea7a** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting
- **A11Y-22dd0ecb** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting
- **A11Y-16c2e70f** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting
- **A11Y-b1f35cc6** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting
- **A11Y-bca52e04** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting
- **A11Y-b0d97963** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting
- **A11Y-fe9f1489** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting
- **A11Y-d685f87d** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting
- **A11Y-c81fea2c** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting
- **A11Y-02c86f73** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting
- **A11Y-15db7def** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting
- **A11Y-ec944950** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting
- **A11Y-a8de671d** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting
- **A11Y-4d0fb50d** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting
- **A11Y-0fbc9eac** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting
- **A11Y-1af25306** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time
- **A11Y-46fd9cfd** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time
- **A11Y-8dc5e48a** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time
- **A11Y-d7bed5fc** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time
- **A11Y-14ba14ff** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time
- **A11Y-3b8c93ec** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time
- **A11Y-d0d5bcdf** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time
- **A11Y-0886c347** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time
- **A11Y-c7339de5** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time
- **A11Y-1840af43** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time
- **A11Y-10b473f8** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time
- **A11Y-f04493c1** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time
- **A11Y-617e7286** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time
- **A11Y-5ef041a9** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time
- **A11Y-5cfd2541** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time
- **A11Y-df7942bb** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time
- **A11Y-3f02ad60** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time
- **A11Y-99204be7** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time
- **A11Y-d23a6406** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time
- **A11Y-301d8612** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time
- **A11Y-159b6546** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time
- **A11Y-5adfe10b** `rule:landmark-unique|light` (axe) — https://www.london.gov.uk/media-centre
- **A11Y-b8ae3e38** `rule:landmark-unique|light` (axe) — https://www.london.gov.uk/media-centre
- **A11Y-6f78ec79** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/media-centre
- **A11Y-b873182c** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/media-centre
- **A11Y-292af28b** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/media-centre
- **A11Y-8fa48719** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/media-centre
- **A11Y-5ecec6e3** `rule:landmarks/landmark-unique|light` (accesslint) — https://www.london.gov.uk/media-centre
- **A11Y-f9fc6121** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/media-centre
- **A11Y-8a87772f** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/media-centre
- **A11Y-eb298b9b** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/media-centre
- **A11Y-b57bbd5f** `rule:labels-and-names/duplicate-id-aria|light` (accesslint) — https://www.london.gov.uk/media-centre
- **A11Y-02c56465** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/media-centre
- **A11Y-091aac7d** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/media-centre
- **A11Y-91c73a72** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/media-centre
- **A11Y-5a9cd0bc** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/media-centre
- **A11Y-690a4d19** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/media-centre
- **A11Y-db484b56** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/media-centre
- **A11Y-4abc6ca2** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/media-centre
- **A11Y-4f271ff7** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/media-centre
- **A11Y-b9f8ecf0** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/media-centre
- **A11Y-4f46cad3** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/media-centre
- **A11Y-ce0f3e43** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/media-centre
- **A11Y-ba1c88ac** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/media-centre
- **A11Y-ba776ecf** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/media-centre
- **A11Y-2c0c9c8d** `rule:region|light` (axe) — https://www.gov.uk/settled-status-eu-citizens-families/applying-for-settled-status
- **A11Y-9b7d2a0f** `rule:region|light` (axe) — https://www.gov.uk/settled-status-eu-citizens-families/applying-for-settled-status
- **A11Y-4ef6b4ee** `rule:region|light` (axe) — https://www.gov.uk/settled-status-eu-citizens-families/applying-for-settled-status
- **A11Y-2ad244ef** `rule:aria-landmarks|light` (semantica11y) — https://www.gov.uk/settled-status-eu-citizens-families/applying-for-settled-status
- **A11Y-6274a78d** `rule:aria-actions|light` (semantica11y) — https://www.gov.uk/settled-status-eu-citizens-families/applying-for-settled-status
- **A11Y-a537f07d** `rule:aria-actions|light` (semantica11y) — https://www.gov.uk/settled-status-eu-citizens-families/applying-for-settled-status
- **A11Y-8a08e7b9** `rule:aria-expanded|light` (semantica11y) — https://www.gov.uk/settled-status-eu-citizens-families/applying-for-settled-status
- **A11Y-77275842** `rule:aria-expanded|light` (semantica11y) — https://www.gov.uk/settled-status-eu-citizens-families/applying-for-settled-status
- **A11Y-4b9cc6b7** `rule:aria-expanded|light` (semantica11y) — https://www.gov.uk/settled-status-eu-citizens-families/applying-for-settled-status
- **A11Y-c6284ebb** `rule:aria-expanded|light` (semantica11y) — https://www.gov.uk/settled-status-eu-citizens-families/applying-for-settled-status
- **A11Y-c302ddc0** `rule:aria-expanded|light` (semantica11y) — https://www.gov.uk/settled-status-eu-citizens-families/applying-for-settled-status
- **A11Y-83c018c8** `rule:aria-expanded|light` (semantica11y) — https://www.gov.uk/settled-status-eu-citizens-families/applying-for-settled-status
- **A11Y-84e38450** `rule:native-label|light` (semantica11y) — https://www.gov.uk/settled-status-eu-citizens-families/applying-for-settled-status
- **A11Y-16ed0a7f** `wcag:wcag221|light` (axe) — https://www.london.gov.uk/programmes-strategies/volunteering/resources-organisations-social-enterprises-and-charities/changes-team-london-volunteering-website-faqs
- **A11Y-421cdecc** `wcag:wcag221|dark` (axe) — https://www.london.gov.uk/programmes-strategies/volunteering/resources-organisations-social-enterprises-and-charities/changes-team-london-volunteering-website-faqs
- **A11Y-f5aff02a** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/volunteering/resources-organisations-social-enterprises-and-charities/changes-team-london-volunteering-website-faqs
- **A11Y-b8604503** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/volunteering/resources-organisations-social-enterprises-and-charities/changes-team-london-volunteering-website-faqs
- **A11Y-b4102bcf** `rule:missing-key-landmark|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/volunteering/resources-organisations-social-enterprises-and-charities/changes-team-london-volunteering-website-faqs
- **A11Y-621e7409** `wcag:wcag111|light` (axe) — https://consultations.tfl.gov.uk/buses/436-452
- **A11Y-c3c81374** `rule:landmark-one-main|light` (axe) — https://consultations.tfl.gov.uk/buses/436-452
- **A11Y-679ac163** `wcag:wcag144|light` (axe) — https://consultations.tfl.gov.uk/buses/436-452
- **A11Y-e4a957f0** `rule:region|light` (axe) — https://consultations.tfl.gov.uk/buses/436-452
- **A11Y-f47cea57** `rule:region|light` (axe) — https://consultations.tfl.gov.uk/buses/436-452
- **A11Y-76b5083e** `rule:text-alternatives/img-alt|light` (accesslint) — https://consultations.tfl.gov.uk/buses/436-452
- **A11Y-ad3aba9c** `rule:distinguishable/meta-viewport|light` (accesslint) — https://consultations.tfl.gov.uk/buses/436-452
- **A11Y-6876fd6c** `rule:landmarks/landmark-main|light` (accesslint) — https://consultations.tfl.gov.uk/buses/436-452
- **A11Y-82658d46** `rule:landmarks/region|light` (accesslint) — https://consultations.tfl.gov.uk/buses/436-452
- **A11Y-33f47698** `rule:image-alt|light` (semantica11y) — https://consultations.tfl.gov.uk/buses/436-452
- **A11Y-f307d244** `rule:missing-key-landmark|light` (semantica11y) — https://consultations.tfl.gov.uk/buses/436-452
- **A11Y-1b07c968** `rule:region|light` (axe) — https://www.london.gov.uk/user/login?destination=/programmes-and-strategies/environment-and-climate-change/energy/renew-0/contact-renew
- **A11Y-f6e38cb0** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/user/login?destination=/programmes-and-strategies/environment-and-climate-change/energy/renew-0/contact-renew
- **A11Y-a61e697c** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/user/login?destination=/programmes-and-strategies/environment-and-climate-change/energy/renew-0/contact-renew
- **A11Y-b7b6c8e9** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/user/login?destination=/programmes-and-strategies/environment-and-climate-change/energy/renew-0/contact-renew
- **A11Y-b4826a56** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/user/login?destination=/programmes-and-strategies/environment-and-climate-change/energy/renew-0/contact-renew
- **A11Y-01df433f** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/user/login?destination=/programmes-and-strategies/environment-and-climate-change/energy/renew-0/contact-renew
- **A11Y-51faad9c** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/user/login?destination=/programmes-and-strategies/environment-and-climate-change/energy/renew-0/contact-renew
- **A11Y-ef505921** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/user/login?destination=/programmes-and-strategies/environment-and-climate-change/energy/renew-0/contact-renew
- **A11Y-9826f692** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/user/login?destination=/programmes-and-strategies/environment-and-climate-change/energy/renew-0/contact-renew
- **A11Y-071e0445** `rule:heading-order|light` (axe) — https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already
- **A11Y-568192fb** `rule:heading-order|light` (axe) — https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already
- **A11Y-48b8bb32** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already
- **A11Y-0c677d84** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already
- **A11Y-dd52b192** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already
- **A11Y-bea0c74d** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already
- **A11Y-6a796117** `rule:navigable/heading-order|light` (accesslint) — https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already
- **A11Y-064f1711** `rule:navigable/heading-order|light` (accesslint) — https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already
- **A11Y-432f49c0** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already
- **A11Y-ea63729f** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already
- **A11Y-526eda71** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already
- **A11Y-84511ec5** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already
- **A11Y-d84fff4d** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already
- **A11Y-5aad4e65** `rule:heading-hierarchy|light` (semantica11y) — https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already
- **A11Y-2c5d4f49** `rule:heading-hierarchy|light` (semantica11y) — https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already
- **A11Y-a29f9998** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already
- **A11Y-22170210** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already
- **A11Y-e1bf33ef** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already
- **A11Y-110ef8c7** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already
- **A11Y-1711c253** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already
- **A11Y-e10866b0** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already
- **A11Y-340e3ec6** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already
- **A11Y-76d1555e** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already
- **A11Y-f363252a** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already
- **A11Y-1a8d3591** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already
- **A11Y-48ce28c9** `rule:heading-order|light` (axe) — https://www.london.gov.uk/covid-19-resources-and-services-your-language
- **A11Y-6c6993ab** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/covid-19-resources-and-services-your-language
- **A11Y-0da9be0a** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/covid-19-resources-and-services-your-language
- **A11Y-ce8575ed** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/covid-19-resources-and-services-your-language
- **A11Y-5fe46937** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/covid-19-resources-and-services-your-language
- **A11Y-c74ef0ad** `rule:navigable/heading-order|light` (accesslint) — https://www.london.gov.uk/covid-19-resources-and-services-your-language
- **A11Y-cc355176** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/covid-19-resources-and-services-your-language
- **A11Y-1be276a4** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/covid-19-resources-and-services-your-language
- **A11Y-20ae351d** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/covid-19-resources-and-services-your-language
- **A11Y-af7849c8** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/covid-19-resources-and-services-your-language
- **A11Y-26eb11c8** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/covid-19-resources-and-services-your-language
- **A11Y-4a1fa8db** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/covid-19-resources-and-services-your-language
- **A11Y-abd51c45** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/covid-19-resources-and-services-your-language
- **A11Y-1237f6d2** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/covid-19-resources-and-services-your-language
- **A11Y-1ad85f74** `rule:aria-actions|light` (semantica11y) — https://www.london.gov.uk/covid-19-resources-and-services-your-language
- **A11Y-548550f3** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/covid-19-resources-and-services-your-language
- **A11Y-0b4c238d** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/covid-19-resources-and-services-your-language
- **A11Y-7603070e** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/covid-19-resources-and-services-your-language
- **A11Y-07c872ae** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/covid-19-resources-and-services-your-language
- **A11Y-714ad9b8** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/covid-19-resources-and-services-your-language
- **A11Y-300f84fd** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/covid-19-resources-and-services-your-language
- **A11Y-e0879abe** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/covid-19-resources-and-services-your-language
- **A11Y-33027099** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/covid-19-resources-and-services-your-language
- **A11Y-3ab6adb0** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/covid-19-resources-and-services-your-language
- **A11Y-d92597c0** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/covid-19-resources-and-services-your-language
- **A11Y-deb260ab** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/covid-19-resources-and-services-your-language
- **A11Y-fb2f203a** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/covid-19-resources-and-services-your-language
- **A11Y-f008e13f** `wcag:wcag141|light` (axe) — https://www.london.gov.uk/defending-londons-postal-service
- **A11Y-5fca79a9** `wcag:wcag141|light` (axe) — https://www.london.gov.uk/defending-londons-postal-service
- **A11Y-e7d3cc80** `wcag:wcag141|light` (axe) — https://www.london.gov.uk/defending-londons-postal-service
- **A11Y-5ffd04ae** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/defending-londons-postal-service
- **A11Y-579036ec** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/defending-londons-postal-service
- **A11Y-951e16e4** `rule:distinguishable/link-in-text-block|light` (accesslint) — https://www.london.gov.uk/defending-londons-postal-service
- **A11Y-38ee9f13** `rule:distinguishable/link-in-text-block|light` (accesslint) — https://www.london.gov.uk/defending-londons-postal-service
- **A11Y-ab6aa97e** `rule:distinguishable/link-in-text-block|light` (accesslint) — https://www.london.gov.uk/defending-londons-postal-service
- **A11Y-9c5e693c** `rule:distinguishable/link-in-text-block|light` (accesslint) — https://www.london.gov.uk/defending-londons-postal-service
- **A11Y-198bcbc7** `rule:distinguishable/link-in-text-block|light` (accesslint) — https://www.london.gov.uk/defending-londons-postal-service
- **A11Y-ebddc680** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/defending-londons-postal-service
- **A11Y-3baafc7d** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/defending-londons-postal-service
- **A11Y-8dcb9c77** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/defending-londons-postal-service
- **A11Y-fddbb551** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/defending-londons-postal-service
- **A11Y-3e22676a** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/defending-londons-postal-service
- **A11Y-4e0fe78c** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/defending-londons-postal-service
- **A11Y-bd514d0d** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/defending-londons-postal-service
- **A11Y-2d035cdd** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/defending-londons-postal-service
- **A11Y-a52d3284** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/defending-londons-postal-service
- **A11Y-0924eba9** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/defending-londons-postal-service
- **A11Y-f0d7c257** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/defending-londons-postal-service
- **A11Y-a46cd26f** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/defending-londons-postal-service
- **A11Y-1af88cc0** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/defending-londons-postal-service
- **A11Y-c56c4ac5** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/defending-londons-postal-service
- **A11Y-2ae107e7** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/defending-londons-postal-service
- **A11Y-90780338** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/defending-londons-postal-service
- **A11Y-dcc28dbd** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/defending-londons-postal-service
- **A11Y-ffc90caa** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/defending-londons-postal-service
- **A11Y-aedb37f4** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students
- **A11Y-3d062e1b** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students
- **A11Y-a6a36fcf** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students
- **A11Y-eddec4d2** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students
- **A11Y-972e9424** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students
- **A11Y-f3c1012f** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students
- **A11Y-134ceac7** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students
- **A11Y-ca2b35cd** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students
- **A11Y-712f87ca** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students
- **A11Y-6c09af28** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students
- **A11Y-6d29cef8** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students
- **A11Y-d9011d7e** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students
- **A11Y-6c18df17** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students
- **A11Y-5c9f0473** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students
- **A11Y-dc360916** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students
- **A11Y-02e1495c** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students
- **A11Y-8923f571** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students
- **A11Y-54229ad9** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students
- **A11Y-6622c947** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students
- **A11Y-da28215b** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students
- **A11Y-626fa6dc** `rule:landmark-unique|light` (axe) — https://data.london.gov.uk/dataset/lfb-financial-and-performance-reporting-201920-e7xqq
- **A11Y-1b9db6e5** `rule:region|light` (axe) — https://data.london.gov.uk/dataset/lfb-financial-and-performance-reporting-201920-e7xqq
- **A11Y-aa6a7bdb** `rule:labels-and-names/label-content-mismatch|light` (accesslint) — https://data.london.gov.uk/dataset/lfb-financial-and-performance-reporting-201920-e7xqq
- **A11Y-01c0ac71** `rule:aria-landmarks|light` (semantica11y) — https://data.london.gov.uk/dataset/lfb-financial-and-performance-reporting-201920-e7xqq
- **A11Y-19efc440** `rule:aria-landmarks|light` (semantica11y) — https://data.london.gov.uk/dataset/lfb-financial-and-performance-reporting-201920-e7xqq
- **A11Y-5972448f** `rule:aria-expanded|light` (semantica11y) — https://data.london.gov.uk/dataset/lfb-financial-and-performance-reporting-201920-e7xqq
- **A11Y-2b5e082a** `rule:aria-expanded|light` (semantica11y) — https://data.london.gov.uk/dataset/lfb-financial-and-performance-reporting-201920-e7xqq
- **A11Y-e81b4607** `rule:aria-expanded|light` (semantica11y) — https://data.london.gov.uk/dataset/lfb-financial-and-performance-reporting-201920-e7xqq
- **A11Y-d6e04d69** `rule:aria-expanded|light` (semantica11y) — https://data.london.gov.uk/dataset/lfb-financial-and-performance-reporting-201920-e7xqq
- **A11Y-c05edfd4** `rule:aria-expanded|light` (semantica11y) — https://data.london.gov.uk/dataset/lfb-financial-and-performance-reporting-201920-e7xqq
- **A11Y-63fbd443** `rule:aria-expanded|light` (semantica11y) — https://data.london.gov.uk/dataset/lfb-financial-and-performance-reporting-201920-e7xqq
- **A11Y-4e8a88b8** `rule:aria-expanded|light` (semantica11y) — https://data.london.gov.uk/dataset/lfb-financial-and-performance-reporting-201920-e7xqq
- **A11Y-e103a520** `rule:aria-modal|light` (semantica11y) — https://data.london.gov.uk/dataset/lfb-financial-and-performance-reporting-201920-e7xqq
- **A11Y-acddaf24** `rule:native-label|light` (semantica11y) — https://data.london.gov.uk/dataset/lfb-financial-and-performance-reporting-201920-e7xqq
- **A11Y-7e2746d2** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/non-road-mobile-machinery-register/login
- **A11Y-a3134281** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/non-road-mobile-machinery-register/login
- **A11Y-98123d2f** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/non-road-mobile-machinery-register/login
- **A11Y-deb466b4** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/non-road-mobile-machinery-register/login
- **A11Y-d0a8d1de** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/non-road-mobile-machinery-register/login
- **A11Y-bd7324a8** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/non-road-mobile-machinery-register/login
- **A11Y-0c379282** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/non-road-mobile-machinery-register/login
- **A11Y-4e434475** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/non-road-mobile-machinery-register/login
- **A11Y-7266960b** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/non-road-mobile-machinery-register/login
- **A11Y-35ff3565** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/non-road-mobile-machinery-register/login
- **A11Y-dbb09d31** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/non-road-mobile-machinery-register/login
- **A11Y-bd038ae4** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/non-road-mobile-machinery-register/login
- **A11Y-30438f8f** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/non-road-mobile-machinery-register/login
- **A11Y-23c3e3f6** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/non-road-mobile-machinery-register/login
- **A11Y-85f48849** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/non-road-mobile-machinery-register/login
- **A11Y-c4be5eaf** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/non-road-mobile-machinery-register/login
- **A11Y-f863d436** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/non-road-mobile-machinery-register/login
- **A11Y-0848b370** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/non-road-mobile-machinery-register/login
- **A11Y-d8209831** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/non-road-mobile-machinery-register/login
- **A11Y-6f786a20** `wcag:wcag412|light` (axe) — https://nationalcareers.service.gov.uk/
- **A11Y-358325ec** `rule:aria-landmarks|light` (semantica11y) — https://nationalcareers.service.gov.uk/
- **A11Y-dd4f1ea2** `rule:missing-form-labels|light` (semantica11y) — https://nationalcareers.service.gov.uk/
- **A11Y-5d317fa4** `rule:missing-key-landmark|light` (semantica11y) — https://nationalcareers.service.gov.uk/
- **A11Y-d97b0f31** `wcag:wcag221|light` (axe) — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/coronavirus-updates-and-guidance
- **A11Y-f4e46ee1** `wcag:wcag221|dark` (axe) — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/coronavirus-updates-and-guidance
- **A11Y-9ebc25fb** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/coronavirus-updates-and-guidance
- **A11Y-6fac6177** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/coronavirus-updates-and-guidance
- **A11Y-d047f324** `rule:missing-key-landmark|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/coronavirus-updates-and-guidance
- **A11Y-1322bcbc** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery
- **A11Y-2c0045ee** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery
- **A11Y-842b6d95** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery
- **A11Y-c31aa6ea** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery
- **A11Y-c4538a69** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery
- **A11Y-f5d2026f** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery
- **A11Y-392df0cd** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery
- **A11Y-8b6b4798** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery
- **A11Y-19c63871** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery
- **A11Y-aab40271** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery
- **A11Y-87bbbe71** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery
- **A11Y-777790a9** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery
- **A11Y-9d61a58b** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery
- **A11Y-5ea1cfc6** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery
- **A11Y-a3b121a9** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery
- **A11Y-a47ba49b** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery
- **A11Y-428a0bf0** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery
- **A11Y-ee376ad4** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery
- **A11Y-09bfcce1** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery
- **A11Y-bf765a9e** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery
- **A11Y-235031f7** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery
- **A11Y-d8eea5e1** `wcag:wcag221|light` (axe) — https://london.gov.uk/programmes-strategies/arts-and-culture/find-out-whats-useful-culture-websites
- **A11Y-d02a4d91** `wcag:wcag221|dark` (axe) — https://london.gov.uk/programmes-strategies/arts-and-culture/find-out-whats-useful-culture-websites
- **A11Y-5133177a** `rule:aria-landmarks|light` (semantica11y) — https://london.gov.uk/programmes-strategies/arts-and-culture/find-out-whats-useful-culture-websites
- **A11Y-ccd9be2e** `rule:aria-landmarks|light` (semantica11y) — https://london.gov.uk/programmes-strategies/arts-and-culture/find-out-whats-useful-culture-websites
- **A11Y-a8b44bbf** `rule:missing-key-landmark|light` (semantica11y) — https://london.gov.uk/programmes-strategies/arts-and-culture/find-out-whats-useful-culture-websites
- **A11Y-2c0c5450** `wcag:wcag221|light` (axe) — https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-businesses
- **A11Y-8d6a347f** `wcag:wcag221|dark` (axe) — https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-businesses
- **A11Y-124b6067** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-businesses
- **A11Y-07d06581** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-businesses
- **A11Y-8218bba6** `rule:missing-key-landmark|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-businesses
- **A11Y-1fbcd5d7** `wcag:wcag221|light` (axe) — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards
- **A11Y-a6c2b407** `wcag:wcag221|dark` (axe) — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards
- **A11Y-7e23048e** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards
- **A11Y-b0656e65** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards
- **A11Y-b720c709** `rule:missing-key-landmark|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards
- **A11Y-dadb7037** `wcag:wcag221|light` (axe) — https://www.london.gov.uk/programmes-strategies/jobs-and-skills/mayors-construction-academy/register-interest
- **A11Y-98d7690e** `wcag:wcag221|dark` (axe) — https://www.london.gov.uk/programmes-strategies/jobs-and-skills/mayors-construction-academy/register-interest
- **A11Y-08fb6c5c** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/jobs-and-skills/mayors-construction-academy/register-interest
- **A11Y-8a210f4a** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/jobs-and-skills/mayors-construction-academy/register-interest
- **A11Y-b2f3dc16** `rule:missing-key-landmark|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/jobs-and-skills/mayors-construction-academy/register-interest
- **A11Y-ff58acb6** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards
- **A11Y-9b0caeb7** `wcag:wcag221|light` (axe) — https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-schools
- **A11Y-ddc3735d** `wcag:wcag221|dark` (axe) — https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-schools
- **A11Y-6be00a30** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-schools
- **A11Y-27c47bd2** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-schools
- **A11Y-d8b8da48** `rule:missing-key-landmark|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-schools
- **A11Y-012726b3** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0
- **A11Y-525e32dd** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0
- **A11Y-886ace45** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0
- **A11Y-3c0bbbbc** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0
- **A11Y-84a21325** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0
- **A11Y-a42cd146** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0
- **A11Y-4c6f0f31** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0
- **A11Y-91deb09e** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0
- **A11Y-03a3783c** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0
- **A11Y-ab9c3a51** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0
- **A11Y-3860721c** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0
- **A11Y-6318d737** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0
- **A11Y-594760b2** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0
- **A11Y-d8569afa** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0
- **A11Y-9090fe34** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0
- **A11Y-a7d66ef7** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0
- **A11Y-13851248** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0
- **A11Y-96868fda** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0
- **A11Y-8125b034** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0
- **A11Y-121ae9b6** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/report-landlord-or-agent
- **A11Y-67a7c3ec** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/report-landlord-or-agent
- **A11Y-2d0329eb** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/report-landlord-or-agent
- **A11Y-b7d4d95e** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/report-landlord-or-agent
- **A11Y-fc220b67** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/report-landlord-or-agent
- **A11Y-9c868799** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/report-landlord-or-agent
- **A11Y-807ee573** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/report-landlord-or-agent
- **A11Y-9dcd168a** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/report-landlord-or-agent
- **A11Y-00d9cbdd** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/report-landlord-or-agent
- **A11Y-34693d54** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/report-landlord-or-agent
- **A11Y-c87403b5** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/report-landlord-or-agent
- **A11Y-263ca216** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/report-landlord-or-agent
- **A11Y-f1dccf5b** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/report-landlord-or-agent
- **A11Y-d96c6c83** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/report-landlord-or-agent
- **A11Y-41e03b50** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/report-landlord-or-agent
- **A11Y-22d08026** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/report-landlord-or-agent
- **A11Y-f934bb20** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/report-landlord-or-agent
- **A11Y-023a1f41** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/report-landlord-or-agent
- **A11Y-69926ff6** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/report-landlord-or-agent
- **A11Y-f6e4bab0** `wcag:wcag221|light` (axe) — https://www.london.gov.uk/programmes-strategies/mayors-office-policing-and-crime-mopac/mopac-guidance-and-resources/reporting-hate-crime
- **A11Y-207576df** `wcag:wcag221|dark` (axe) — https://www.london.gov.uk/programmes-strategies/mayors-office-policing-and-crime-mopac/mopac-guidance-and-resources/reporting-hate-crime
- **A11Y-34308f54** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/mayors-office-policing-and-crime-mopac/mopac-guidance-and-resources/reporting-hate-crime
- **A11Y-27e405fb** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/mayors-office-policing-and-crime-mopac/mopac-guidance-and-resources/reporting-hate-crime
- **A11Y-10d7898a** `rule:missing-key-landmark|light` (semantica11y) — https://www.london.gov.uk/programmes-strategies/mayors-office-policing-and-crime-mopac/mopac-guidance-and-resources/reporting-hate-crime
- **A11Y-50a84c4a** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/publications/reports-toolkits-and-best-practice-guides
- **A11Y-d17579b5** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/publications/reports-toolkits-and-best-practice-guides
- **A11Y-dd646ab7** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/publications/reports-toolkits-and-best-practice-guides
- **A11Y-86b03f28** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/publications/reports-toolkits-and-best-practice-guides
- **A11Y-a1243458** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/publications/reports-toolkits-and-best-practice-guides
- **A11Y-43e97025** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/publications/reports-toolkits-and-best-practice-guides
- **A11Y-069e377f** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/publications/reports-toolkits-and-best-practice-guides
- **A11Y-6e964d36** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/publications/reports-toolkits-and-best-practice-guides
- **A11Y-55a30f32** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/publications/reports-toolkits-and-best-practice-guides
- **A11Y-4c93ac7a** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/publications/reports-toolkits-and-best-practice-guides
- **A11Y-eaedf5a2** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/publications/reports-toolkits-and-best-practice-guides
- **A11Y-21b4a52f** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/publications/reports-toolkits-and-best-practice-guides
- **A11Y-26c29a02** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/publications/reports-toolkits-and-best-practice-guides
- **A11Y-d1ba59d3** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/publications/reports-toolkits-and-best-practice-guides
- **A11Y-ae5b46d3** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/publications/reports-toolkits-and-best-practice-guides
- **A11Y-2bc93888** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/publications/reports-toolkits-and-best-practice-guides
- **A11Y-ee36bcbc** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/publications/reports-toolkits-and-best-practice-guides
- **A11Y-beb9a784** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/publications/reports-toolkits-and-best-practice-guides
- **A11Y-f4e2e616** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/publications/reports-toolkits-and-best-practice-guides
- **A11Y-98ec3562** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley
- **A11Y-daa57987** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley
- **A11Y-c9718990** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley
- **A11Y-0b04b475** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley
- **A11Y-76db73f1** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley
- **A11Y-357dac64** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley
- **A11Y-e74d0383** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley
- **A11Y-f5073478** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley
- **A11Y-2ab09dd7** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley
- **A11Y-0a403b2a** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley
- **A11Y-53805780** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley
- **A11Y-361e0a69** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley
- **A11Y-4ee48a28** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley
- **A11Y-49be20a8** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley
- **A11Y-583939d3** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley
- **A11Y-32bc874b** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley
- **A11Y-e35a0449** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley
- **A11Y-23fe0e0d** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley
- **A11Y-872ef5a9** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley
- **A11Y-8a86e507** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/request-increase-frequency-481-bus
- **A11Y-ef95738d** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/request-increase-frequency-481-bus
- **A11Y-aab6a8be** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/request-increase-frequency-481-bus
- **A11Y-94584e46** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/request-increase-frequency-481-bus
- **A11Y-c0a9189b** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/request-increase-frequency-481-bus
- **A11Y-bfb92430** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/request-increase-frequency-481-bus
- **A11Y-75bb435e** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/request-increase-frequency-481-bus
- **A11Y-c0cf370c** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/request-increase-frequency-481-bus
- **A11Y-0b1b87da** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/request-increase-frequency-481-bus
- **A11Y-6d8ad2c0** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-increase-frequency-481-bus
- **A11Y-4c3561d4** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-increase-frequency-481-bus
- **A11Y-59f0ec14** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-increase-frequency-481-bus
- **A11Y-008fe506** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-increase-frequency-481-bus
- **A11Y-4edbc883** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/request-increase-frequency-481-bus
- **A11Y-40d1dd1a** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/request-increase-frequency-481-bus
- **A11Y-3a553bd1** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/request-increase-frequency-481-bus
- **A11Y-5a9531f4** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-increase-frequency-481-bus
- **A11Y-7f1ce4ae** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-increase-frequency-481-bus
- **A11Y-9848a0f2** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-increase-frequency-481-bus
- **A11Y-c37b1909** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale
- **A11Y-a8c43055** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale
- **A11Y-2c544650** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale
- **A11Y-246185c9** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale
- **A11Y-9ddb268e** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale
- **A11Y-290e1ebf** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale
- **A11Y-fec501cb** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale
- **A11Y-47bf91fb** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale
- **A11Y-865c81d2** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale
- **A11Y-18073f8d** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale
- **A11Y-7162eee1** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale
- **A11Y-ded42b92** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale
- **A11Y-2ed215fa** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale
- **A11Y-8ef5e6bc** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale
- **A11Y-cbca34e7** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale
- **A11Y-b7d4b4af** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale
- **A11Y-24e97d75** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale
- **A11Y-5d133f44** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale
- **A11Y-c97f5781** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale
- **A11Y-90e0af88** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams
- **A11Y-30391957** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams
- **A11Y-80455cbf** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams
- **A11Y-c88e164e** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams
- **A11Y-7dcf4675** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams
- **A11Y-3054951c** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams
- **A11Y-0ebf2ea6** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams
- **A11Y-118f45c3** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams
- **A11Y-b8933880** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams
- **A11Y-4561576c** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams
- **A11Y-d0a6774f** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams
- **A11Y-7948d5f6** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams
- **A11Y-5c735582** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams
- **A11Y-2e434bd8** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams
- **A11Y-048ed250** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams
- **A11Y-5db0bbe5** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams
- **A11Y-531bc0a3** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams
- **A11Y-181ff94b** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams
- **A11Y-a30e0b23** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams
- **A11Y-1a0135ac** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams
- **A11Y-828e5e46** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction
- **A11Y-3035d1d0** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction
- **A11Y-5f268e95** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction
- **A11Y-12a1efbb** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction
- **A11Y-9d58a7ac** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction
- **A11Y-45c2a4fb** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction
- **A11Y-39ec942f** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction
- **A11Y-c61a8c16** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction
- **A11Y-e633fd4a** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction
- **A11Y-dc4f285a** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction
- **A11Y-682245dd** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction
- **A11Y-12015f2e** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction
- **A11Y-6187f28b** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction
- **A11Y-a062b0ce** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction
- **A11Y-d1ab3020** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction
- **A11Y-2411ea7c** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction
- **A11Y-26070787** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction
- **A11Y-96dc7e1a** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction
- **A11Y-46b61a00** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction
- **A11Y-6712aeff** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale
- **A11Y-1eda568b** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale
- **A11Y-0721a16a** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale
- **A11Y-32931aef** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale
- **A11Y-ab025025** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale
- **A11Y-ac89e0d3** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale
- **A11Y-24fdaaa9** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale
- **A11Y-d33e9dd1** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale
- **A11Y-18037f8f** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale
- **A11Y-28d83eb9** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale
- **A11Y-0678113c** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale
- **A11Y-3c1f3a6f** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale
- **A11Y-971e979b** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale
- **A11Y-296e1218** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale
- **A11Y-9bc0ecf6** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale
- **A11Y-b1de0aab** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale
- **A11Y-59521c97** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale
- **A11Y-40e0710a** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale
- **A11Y-f55b32f1** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale
- **A11Y-72cad6de** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale
- **A11Y-f4789b6f** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0
- **A11Y-5452edd8** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0
- **A11Y-5766c468** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0
- **A11Y-17cdc108** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0
- **A11Y-bad736e4** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0
- **A11Y-1e0b57bd** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0
- **A11Y-46390936** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0
- **A11Y-0ad865e6** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0
- **A11Y-b1604010** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0
- **A11Y-cc717d18** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0
- **A11Y-b813ce3d** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0
- **A11Y-0d1feb7d** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0
- **A11Y-90812dc0** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0
- **A11Y-241393fe** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0
- **A11Y-0e0b8b7d** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0
- **A11Y-9782e964** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0
- **A11Y-7b9fabf3** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0
- **A11Y-9c042689** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0
- **A11Y-bb683740** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0
- **A11Y-12f85106** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0
- **A11Y-42615acc** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/request-replacement-bus-shelter-highbury-grange
- **A11Y-8c7642f0** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/request-replacement-bus-shelter-highbury-grange
- **A11Y-6259c795** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/request-replacement-bus-shelter-highbury-grange
- **A11Y-266ea1db** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/request-replacement-bus-shelter-highbury-grange
- **A11Y-ab9362d9** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/request-replacement-bus-shelter-highbury-grange
- **A11Y-5b687ab4** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/request-replacement-bus-shelter-highbury-grange
- **A11Y-950c7b30** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/request-replacement-bus-shelter-highbury-grange
- **A11Y-f299054c** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/request-replacement-bus-shelter-highbury-grange
- **A11Y-df270eb7** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/request-replacement-bus-shelter-highbury-grange
- **A11Y-e884871b** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-replacement-bus-shelter-highbury-grange
- **A11Y-52e3e530** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-replacement-bus-shelter-highbury-grange
- **A11Y-1c50e59c** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-replacement-bus-shelter-highbury-grange
- **A11Y-d682f2ee** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-replacement-bus-shelter-highbury-grange
- **A11Y-aca801b2** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/request-replacement-bus-shelter-highbury-grange
- **A11Y-10a4a9b1** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/request-replacement-bus-shelter-highbury-grange
- **A11Y-b2592a52** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/request-replacement-bus-shelter-highbury-grange
- **A11Y-934741ef** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-replacement-bus-shelter-highbury-grange
- **A11Y-a780b780** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-replacement-bus-shelter-highbury-grange
- **A11Y-fcd4c20c** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-replacement-bus-shelter-highbury-grange
- **A11Y-3f2f68f5** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/request-restore-lost-southwark-police-officers
- **A11Y-e55137be** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/request-restore-lost-southwark-police-officers
- **A11Y-ad306ec4** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/request-restore-lost-southwark-police-officers
- **A11Y-9f8ff425** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/request-restore-lost-southwark-police-officers
- **A11Y-d8c2124e** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/request-restore-lost-southwark-police-officers
- **A11Y-3ef9fc04** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/request-restore-lost-southwark-police-officers
- **A11Y-67741d26** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/request-restore-lost-southwark-police-officers
- **A11Y-d67d4848** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/request-restore-lost-southwark-police-officers
- **A11Y-9c64d096** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/request-restore-lost-southwark-police-officers
- **A11Y-b98b637f** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-restore-lost-southwark-police-officers
- **A11Y-61bc9786** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-restore-lost-southwark-police-officers
- **A11Y-78cd7ef1** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-restore-lost-southwark-police-officers
- **A11Y-23bf47c6** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-restore-lost-southwark-police-officers
- **A11Y-337f76da** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/request-restore-lost-southwark-police-officers
- **A11Y-d88cca40** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/request-restore-lost-southwark-police-officers
- **A11Y-ce207802** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/request-restore-lost-southwark-police-officers
- **A11Y-50a278ed** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-restore-lost-southwark-police-officers
- **A11Y-17a3d7f1** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-restore-lost-southwark-police-officers
- **A11Y-4a80e948** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-restore-lost-southwark-police-officers
- **A11Y-ba5d79b7** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area
- **A11Y-47c36d3b** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area
- **A11Y-104178a1** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area
- **A11Y-781fff88** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area
- **A11Y-a56a53ae** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area
- **A11Y-e40b17e6** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area
- **A11Y-9b391e33** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area
- **A11Y-40870fc7** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area
- **A11Y-5929e9df** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area
- **A11Y-8969d4ca** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area
- **A11Y-68098d40** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area
- **A11Y-b1a7fbab** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area
- **A11Y-ed715da5** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area
- **A11Y-7ed8ae57** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area
- **A11Y-abd48cf2** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area
- **A11Y-d3b4f2ac** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area
- **A11Y-73b90375** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area
- **A11Y-90dd4a8c** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area
- **A11Y-8bf3b646** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area
- **A11Y-157d0cd7** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/request-stop-conversion-premier-house
- **A11Y-c1562a93** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/request-stop-conversion-premier-house
- **A11Y-b0f9e071** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/request-stop-conversion-premier-house
- **A11Y-e9a9cf95** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/request-stop-conversion-premier-house
- **A11Y-b6982f43** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/request-stop-conversion-premier-house
- **A11Y-5ee1ee1b** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/request-stop-conversion-premier-house
- **A11Y-5c3a04f5** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/request-stop-conversion-premier-house
- **A11Y-cf9cf502** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/request-stop-conversion-premier-house
- **A11Y-a1aae0f3** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/request-stop-conversion-premier-house
- **A11Y-6b5e2377** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-stop-conversion-premier-house
- **A11Y-1f805f3d** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-stop-conversion-premier-house
- **A11Y-fffea192** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-stop-conversion-premier-house
- **A11Y-729a8956** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-stop-conversion-premier-house
- **A11Y-46217337** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/request-stop-conversion-premier-house
- **A11Y-9271722e** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/request-stop-conversion-premier-house
- **A11Y-2e28c6a2** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/request-stop-conversion-premier-house
- **A11Y-698439bb** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-stop-conversion-premier-house
- **A11Y-9dbd1b50** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-stop-conversion-premier-house
- **A11Y-8d683678** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-stop-conversion-premier-house
- **A11Y-ed283562** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction
- **A11Y-ae449896** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction
- **A11Y-4db5e026** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction
- **A11Y-20089836** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction
- **A11Y-c20d8b10** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction
- **A11Y-4a19ffd2** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction
- **A11Y-966c6f4a** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction
- **A11Y-8bb316c5** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction
- **A11Y-e61ce9f5** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction
- **A11Y-067d81b8** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction
- **A11Y-5bebd371** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction
- **A11Y-84db7ca3** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction
- **A11Y-da3ff5ce** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction
- **A11Y-da35cdff** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction
- **A11Y-d4688808** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction
- **A11Y-94a391f1** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction
- **A11Y-b901d9b6** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction
- **A11Y-9bf77e71** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction
- **A11Y-cb5ee2fd** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction
- **A11Y-90996194** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction
- **A11Y-712f7a38** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout
- **A11Y-4b4ba595** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout
- **A11Y-6cf5ec55** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout
- **A11Y-f0b6ba33** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout
- **A11Y-b25e6527** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout
- **A11Y-52ec9549** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout
- **A11Y-baae07f8** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout
- **A11Y-d9b27579** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout
- **A11Y-332c9677** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout
- **A11Y-c08e1ed0** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout
- **A11Y-6184cdb2** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout
- **A11Y-b9d18378** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout
- **A11Y-181a2769** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout
- **A11Y-9959fadc** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout
- **A11Y-de33d0dc** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout
- **A11Y-8a49ef77** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout
- **A11Y-0385f402** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout
- **A11Y-2afc4ee2** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout
- **A11Y-32bfc6ed** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout
- **A11Y-0a5ef4b4** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/safer-roads-request-chiswick
- **A11Y-e1b1af75** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/safer-roads-request-chiswick
- **A11Y-71dc308e** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/safer-roads-request-chiswick
- **A11Y-a22ff255** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/safer-roads-request-chiswick
- **A11Y-ca9c8ad9** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/safer-roads-request-chiswick
- **A11Y-0793a66b** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/safer-roads-request-chiswick
- **A11Y-9673026f** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/safer-roads-request-chiswick
- **A11Y-b2b40df7** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/safer-roads-request-chiswick
- **A11Y-a3324008** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/safer-roads-request-chiswick
- **A11Y-62d8ea70** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/safer-roads-request-chiswick
- **A11Y-746dd631** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/safer-roads-request-chiswick
- **A11Y-cad0a46c** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/safer-roads-request-chiswick
- **A11Y-1b4ec973** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/safer-roads-request-chiswick
- **A11Y-739b9a5d** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/safer-roads-request-chiswick
- **A11Y-0fba3eba** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/safer-roads-request-chiswick
- **A11Y-2db20e96** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/safer-roads-request-chiswick
- **A11Y-0d35b402** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/safer-roads-request-chiswick
- **A11Y-bb975e23** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/safer-roads-request-chiswick
- **A11Y-0a9ee13f** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/safer-roads-request-chiswick
- **A11Y-2209064f** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/step-free-access-rayners-lane-tube-station-request
- **A11Y-4c541415** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/step-free-access-rayners-lane-tube-station-request
- **A11Y-829a7073** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/step-free-access-rayners-lane-tube-station-request
- **A11Y-a60dfa87** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/step-free-access-rayners-lane-tube-station-request
- **A11Y-f2daee93** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/step-free-access-rayners-lane-tube-station-request
- **A11Y-9a01a43a** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/step-free-access-rayners-lane-tube-station-request
- **A11Y-80260d9a** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/step-free-access-rayners-lane-tube-station-request
- **A11Y-5e9aca5b** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/step-free-access-rayners-lane-tube-station-request
- **A11Y-28c2a356** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/step-free-access-rayners-lane-tube-station-request
- **A11Y-122617d3** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/step-free-access-rayners-lane-tube-station-request
- **A11Y-a4bb1799** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/step-free-access-rayners-lane-tube-station-request
- **A11Y-05c5f96a** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/step-free-access-rayners-lane-tube-station-request
- **A11Y-307c6879** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/step-free-access-rayners-lane-tube-station-request
- **A11Y-67d29cd9** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/step-free-access-rayners-lane-tube-station-request
- **A11Y-3525fc47** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/step-free-access-rayners-lane-tube-station-request
- **A11Y-395d3acd** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/step-free-access-rayners-lane-tube-station-request
- **A11Y-62d62170** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/step-free-access-rayners-lane-tube-station-request
- **A11Y-9e2f3db4** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/step-free-access-rayners-lane-tube-station-request
- **A11Y-67c6b5a6** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/step-free-access-rayners-lane-tube-station-request
- **A11Y-08497c17** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion
- **A11Y-19532d95** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion
- **A11Y-50910370** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion
- **A11Y-3463dce1** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion
- **A11Y-320f31ed** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion
- **A11Y-403b4e47** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion
- **A11Y-18531435** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion
- **A11Y-fad6bf29** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion
- **A11Y-044b1985** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion
- **A11Y-d3853a42** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion
- **A11Y-11af09c6** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion
- **A11Y-20cd878a** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion
- **A11Y-4da36423** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion
- **A11Y-fde40fa8** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion
- **A11Y-f5001851** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion
- **A11Y-fd9e1213** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion
- **A11Y-c58484b8** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion
- **A11Y-16d34ba6** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion
- **A11Y-70f5e332** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion
- **A11Y-ceb3a11a** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion
- **A11Y-ead7c2bf** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion
- **A11Y-240d34ac** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns
- **A11Y-8465df88** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns
- **A11Y-e94e6060** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns
- **A11Y-0923ca3d** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns
- **A11Y-4b6c434f** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns
- **A11Y-1369d5be** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns
- **A11Y-1b622f0a** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns
- **A11Y-66fdef3b** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns
- **A11Y-2ea233e6** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns
- **A11Y-368d4b08** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns
- **A11Y-30aebe70** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns
- **A11Y-18f64fc1** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns
- **A11Y-c86a8d20** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns
- **A11Y-9eeecedf** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns
- **A11Y-05bd924c** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns
- **A11Y-6e399193** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns
- **A11Y-dfab50e9** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns
- **A11Y-d2098814** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns
- **A11Y-38248e98** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns
- **A11Y-7db66737** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall
- **A11Y-93d22e65** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall
- **A11Y-2d6036f3** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall
- **A11Y-e7a4cd8b** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall
- **A11Y-a7fcbb72** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall
- **A11Y-d5e10900** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall
- **A11Y-0bffee90** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall
- **A11Y-03644e29** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall
- **A11Y-7758f5bf** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall
- **A11Y-b37d3f1c** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall
- **A11Y-55059a22** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall
- **A11Y-7fb17fa7** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall
- **A11Y-da87f525** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall
- **A11Y-5b15db88** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall
- **A11Y-8c5d5e95** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall
- **A11Y-5ae07c57** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall
- **A11Y-1f00c5a1** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall
- **A11Y-9bd9b08f** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall
- **A11Y-faf5d310** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall
- **A11Y-dd8b91e7** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall
- **A11Y-a9636596** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall
- **A11Y-f9396f0b** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall
- **A11Y-a72c5c09** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall
- **A11Y-66a48364** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall
- **A11Y-7c2b1832** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/boris-johnson/register-of-interests
- **A11Y-63edf238** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/boris-johnson/register-of-interests
- **A11Y-8a52d6bc** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/boris-johnson/register-of-interests
- **A11Y-d16c1b5f** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/boris-johnson/register-of-interests
- **A11Y-9f6a9a32** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/boris-johnson/register-of-interests
- **A11Y-2b14cb88** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/boris-johnson/register-of-interests
- **A11Y-a9342355** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/boris-johnson/register-of-interests
- **A11Y-afea882e** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/boris-johnson/register-of-interests
- **A11Y-551d4886** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/boris-johnson/register-of-interests
- **A11Y-b6b7f9b7** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/boris-johnson/register-of-interests
- **A11Y-3103e3a3** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/boris-johnson/register-of-interests
- **A11Y-aad09ce0** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/boris-johnson/register-of-interests
- **A11Y-9c1d95c4** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/boris-johnson/register-of-interests
- **A11Y-98b8716b** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/boris-johnson/register-of-interests
- **A11Y-801ebb00** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/boris-johnson/register-of-interests
- **A11Y-8b3424f3** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/boris-johnson/register-of-interests
- **A11Y-fe2db284** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/boris-johnson/register-of-interests
- **A11Y-24a6f1ed** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/boris-johnson/register-of-interests
- **A11Y-0c693f8e** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/boris-johnson/register-of-interests
- **A11Y-69a20d20** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs
- **A11Y-c4f48b2e** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs
- **A11Y-886d59c6** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs
- **A11Y-d8491612** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs
- **A11Y-7f4e37ef** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs
- **A11Y-44eb2a08** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs
- **A11Y-f9e0108b** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs
- **A11Y-e19a312e** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs
- **A11Y-c40a8ca2** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs
- **A11Y-1da75e9b** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs
- **A11Y-14fd533d** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs
- **A11Y-489380a2** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs
- **A11Y-8a85fe6d** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs
- **A11Y-649fa98d** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs
- **A11Y-a28b6273** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs
- **A11Y-4f77b311** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs
- **A11Y-0101bd8a** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs
- **A11Y-4cdfcd0c** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs
- **A11Y-7cbef3ab** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs
- **A11Y-b66f9bf2** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs
- **A11Y-d9c3cfdd** `rule:heading-order|light` (axe) — https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government
- **A11Y-5f196bf2** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government
- **A11Y-5675352f** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government
- **A11Y-9d3cfdb7** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government
- **A11Y-03ead29d** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government
- **A11Y-6263a961** `rule:navigable/heading-order|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government
- **A11Y-60b411ee** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government
- **A11Y-90604a87** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government
- **A11Y-f518da76** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government
- **A11Y-beeb1a78** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government
- **A11Y-0da43e1d** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government
- **A11Y-27d6b806** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government
- **A11Y-3ab2328f** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government
- **A11Y-0944fc30** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government
- **A11Y-58136fc9** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government
- **A11Y-f4c91e67** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government
- **A11Y-7a745205** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government
- **A11Y-f3518289** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government
- **A11Y-6afe1991** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government
- **A11Y-0ed9d06d** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government
- **A11Y-8122a2fb** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government
- **A11Y-39e68084** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government
- **A11Y-64a509f1** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service
- **A11Y-226ab622** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service
- **A11Y-26296612** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service
- **A11Y-31f07ea3** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service
- **A11Y-b74ca3df** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service
- **A11Y-3e90f90d** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service
- **A11Y-a94fd67c** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service
- **A11Y-8a975f46** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service
- **A11Y-2262f86c** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service
- **A11Y-c9575f9d** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service
- **A11Y-d3dc0840** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service
- **A11Y-2fe31456** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service
- **A11Y-104a55a9** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service
- **A11Y-b708ce85** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service
- **A11Y-d1dbba79** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service
- **A11Y-b15d3d4a** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service
- **A11Y-6db5e321** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service
- **A11Y-b2f73785** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service
- **A11Y-98665b25** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service
- **A11Y-c98fcfab** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service
- **A11Y-5b5a416b** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund
- **A11Y-b416a80b** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund
- **A11Y-275e0493** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund
- **A11Y-7ca315e4** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund
- **A11Y-d326212d** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund
- **A11Y-657d1b4a** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund
- **A11Y-2fe369a7** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund
- **A11Y-b4c7d8be** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund
- **A11Y-70b360e0** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund
- **A11Y-e90f1b3d** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund
- **A11Y-3faf3f8d** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund
- **A11Y-5295e6c3** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund
- **A11Y-5ba0153c** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund
- **A11Y-9efaa9bd** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund
- **A11Y-e1646c33** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund
- **A11Y-66966998** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund
- **A11Y-0ef11b51** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund
- **A11Y-b906c3e1** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund
- **A11Y-08f22f60** `rule:aria-structure|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund
- **A11Y-6c21bd16** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund
- **A11Y-5f747079** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund
- **A11Y-f9a92483** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund
- **A11Y-bcbb5ee3** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund
- **A11Y-6da39943** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund
- **A11Y-bab4f78c** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london
- **A11Y-7a9c5b6d** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london
- **A11Y-8c80f097** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london
- **A11Y-bbc55875** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london
- **A11Y-66a72302** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london
- **A11Y-94234a77** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london
- **A11Y-85f63e1c** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london
- **A11Y-08a1b72d** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london
- **A11Y-d2f7883d** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london
- **A11Y-ce440204** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london
- **A11Y-5e887edd** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london
- **A11Y-5b74019e** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london
- **A11Y-9b633e84** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london
- **A11Y-39ae18cb** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london
- **A11Y-b7a28193** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london
- **A11Y-401740cf** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london
- **A11Y-9fdaa1c3** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london
- **A11Y-b7a679ba** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london
- **A11Y-3f46c2a6** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london
- **A11Y-668b690c** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london
- **A11Y-94606533** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/content/london-accessible-housing-register
- **A11Y-d45b9430** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/content/london-accessible-housing-register
- **A11Y-fd4ffd1d** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/content/london-accessible-housing-register
- **A11Y-8e822894** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/content/london-accessible-housing-register
- **A11Y-10fd9d96** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/content/london-accessible-housing-register
- **A11Y-68bd59f6** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/content/london-accessible-housing-register
- **A11Y-a261d2ba** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/content/london-accessible-housing-register
- **A11Y-f9b09f64** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/content/london-accessible-housing-register
- **A11Y-1258be5e** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/content/london-accessible-housing-register
- **A11Y-1c08acc6** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/content/london-accessible-housing-register
- **A11Y-1c892ded** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/content/london-accessible-housing-register
- **A11Y-9f857b87** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/content/london-accessible-housing-register
- **A11Y-ae48df63** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/content/london-accessible-housing-register
- **A11Y-4ec612f2** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/content/london-accessible-housing-register
- **A11Y-1ac5ee27** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/content/london-accessible-housing-register
- **A11Y-8b8f06dc** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/content/london-accessible-housing-register
- **A11Y-fde70604** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/content/london-accessible-housing-register
- **A11Y-ac7330a5** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/content/london-accessible-housing-register
- **A11Y-fdd42d06** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/content/london-accessible-housing-register
- **A11Y-65faa335** `rule:landmark-unique|light` (axe) — https://www.london.gov.uk/events/77-memorial-service-2023
- **A11Y-e3181722** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/events/77-memorial-service-2023
- **A11Y-eae2b7d2** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/events/77-memorial-service-2023
- **A11Y-43be501a** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/events/77-memorial-service-2023
- **A11Y-bb377b8e** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/events/77-memorial-service-2023
- **A11Y-03bed0dc** `rule:landmarks/landmark-unique|light` (accesslint) — https://www.london.gov.uk/events/77-memorial-service-2023
- **A11Y-46e64042** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/events/77-memorial-service-2023
- **A11Y-13cbb4a7** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/events/77-memorial-service-2023
- **A11Y-b1680c56** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/events/77-memorial-service-2023
- **A11Y-1420c326** `rule:labels-and-names/duplicate-id-aria|light` (accesslint) — https://www.london.gov.uk/events/77-memorial-service-2023
- **A11Y-db9eaef0** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/events/77-memorial-service-2023
- **A11Y-93242459** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/events/77-memorial-service-2023
- **A11Y-639b0fa9** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/events/77-memorial-service-2023
- **A11Y-59bde7b9** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/events/77-memorial-service-2023
- **A11Y-f109c7ba** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/events/77-memorial-service-2023
- **A11Y-8b1991b1** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/events/77-memorial-service-2023
- **A11Y-4e75d978** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/events/77-memorial-service-2023
- **A11Y-a35b2ede** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/events/77-memorial-service-2023
- **A11Y-a20f9229** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/events/77-memorial-service-2023
- **A11Y-2ea50747** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/events/77-memorial-service-2023
- **A11Y-94a9cf27** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/events/77-memorial-service-2023
- **A11Y-9d83f10b** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/events/77-memorial-service-2023
- **A11Y-0754c68a** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/events/77-memorial-service-2023
- **A11Y-1d007e86** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/events/77-memorial-service-2023
- **A11Y-c6d3d3e9** `rule:landmark-unique|light` (axe) — https://www.london.gov.uk/events/77-memorial-service-2024
- **A11Y-40b6a1b5** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/events/77-memorial-service-2024
- **A11Y-ed1ff3a9** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/events/77-memorial-service-2024
- **A11Y-b26ecfc2** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/events/77-memorial-service-2024
- **A11Y-6a137beb** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/events/77-memorial-service-2024
- **A11Y-3c47bff6** `rule:landmarks/landmark-unique|light` (accesslint) — https://www.london.gov.uk/events/77-memorial-service-2024
- **A11Y-acf3edac** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/events/77-memorial-service-2024
- **A11Y-138b282c** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/events/77-memorial-service-2024
- **A11Y-9b263469** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/events/77-memorial-service-2024
- **A11Y-03d0a28a** `rule:labels-and-names/duplicate-id-aria|light` (accesslint) — https://www.london.gov.uk/events/77-memorial-service-2024
- **A11Y-13cea57c** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/events/77-memorial-service-2024
- **A11Y-8f718284** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/events/77-memorial-service-2024
- **A11Y-737b96b8** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/events/77-memorial-service-2024
- **A11Y-63620f84** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/events/77-memorial-service-2024
- **A11Y-8cd61b1f** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/events/77-memorial-service-2024
- **A11Y-e1361486** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/events/77-memorial-service-2024
- **A11Y-c627ed1a** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/events/77-memorial-service-2024
- **A11Y-14a75adc** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/events/77-memorial-service-2024
- **A11Y-8a16d405** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/events/77-memorial-service-2024
- **A11Y-37171685** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/events/77-memorial-service-2024
- **A11Y-869360e1** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/events/77-memorial-service-2024
- **A11Y-33d6e0e8** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/events/77-memorial-service-2024
- **A11Y-3b7a8d94** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/events/77-memorial-service-2024
- **A11Y-3f99d42d** `rule:landmark-unique|light` (axe) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2023
- **A11Y-7b053081** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2023
- **A11Y-24401646** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2023
- **A11Y-a2a17c64** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2023
- **A11Y-257fb098** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2023
- **A11Y-a7d67cf6** `rule:landmarks/landmark-unique|light` (accesslint) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2023
- **A11Y-b681bf66** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2023
- **A11Y-bac962a3** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2023
- **A11Y-896cfabf** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2023
- **A11Y-258280c7** `rule:labels-and-names/duplicate-id-aria|light` (accesslint) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2023
- **A11Y-a665c5d0** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2023
- **A11Y-d50e3fde** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2023
- **A11Y-0a7ed0a2** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2023
- **A11Y-7f708315** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2023
- **A11Y-b5abf7bf** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2023
- **A11Y-2418e939** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2023
- **A11Y-6b580065** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2023
- **A11Y-4ab1c07e** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2023
- **A11Y-ea6af666** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2023
- **A11Y-d12fe295** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2023
- **A11Y-82b492b2** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2023
- **A11Y-c9c83ec0** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2023
- **A11Y-fa2572c3** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2023
- **A11Y-3621c059** `rule:landmark-unique|light` (axe) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2024
- **A11Y-14d22378** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2024
- **A11Y-04b569b0** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2024
- **A11Y-c248e2ef** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2024
- **A11Y-ae8c2f0e** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2024
- **A11Y-65a1f755** `rule:landmarks/landmark-unique|light` (accesslint) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2024
- **A11Y-92c6d7ce** `rule:landmarks/landmark-unique|light` (accesslint) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2024
- **A11Y-e36a73e9** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2024
- **A11Y-8ba42326** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2024
- **A11Y-bbf9dc2a** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2024
- **A11Y-f7323a42** `rule:labels-and-names/duplicate-id-aria|light` (accesslint) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2024
- **A11Y-5ee0b33f** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2024
- **A11Y-eba6d3ce** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2024
- **A11Y-64c5019f** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2024
- **A11Y-72e820af** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2024
- **A11Y-6f3ac0cb** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2024
- **A11Y-e38293bf** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2024
- **A11Y-6af220c8** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2024
- **A11Y-088e0733** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2024
- **A11Y-75f6c31f** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2024
- **A11Y-387a59a1** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2024
- **A11Y-ec397d04** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2024
- **A11Y-85debb4e** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2024
- **A11Y-146e0aaf** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2024
- **A11Y-7f744661** `rule:landmark-unique|light` (axe) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2025
- **A11Y-6964e02c** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2025
- **A11Y-4c0e828f** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2025
- **A11Y-6accd312** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2025
- **A11Y-9d107e2a** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2025
- **A11Y-03b5cb78** `rule:landmarks/landmark-unique|light` (accesslint) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2025
- **A11Y-73dc0401** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2025
- **A11Y-4848d7ba** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2025
- **A11Y-7fe1f07f** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2025
- **A11Y-58916147** `rule:labels-and-names/duplicate-id-aria|light` (accesslint) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2025
- **A11Y-931ca2d4** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2025
- **A11Y-2f5fa049** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2025
- **A11Y-b4cc1a65** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2025
- **A11Y-5416646a** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2025
- **A11Y-d2261d5d** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2025
- **A11Y-37b709d7** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2025
- **A11Y-ac4785b7** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2025
- **A11Y-23e171c4** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2025
- **A11Y-00cd9b36** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2025
- **A11Y-766566bd** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2025
- **A11Y-61196763** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2025
- **A11Y-aa7850ae** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2025
- **A11Y-0cf541e1** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/events/mayors-christmas-carol-service-2025
- **A11Y-f37b2fbf** `rule:landmark-unique|light` (axe) — https://www.london.gov.uk/events/remembrance-day-service-2023
- **A11Y-c78de978** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/events/remembrance-day-service-2023
- **A11Y-dccbcc23** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/events/remembrance-day-service-2023
- **A11Y-e05cb982** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/events/remembrance-day-service-2023
- **A11Y-ff86b4de** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/events/remembrance-day-service-2023
- **A11Y-80f4e9b1** `rule:landmarks/landmark-unique|light` (accesslint) — https://www.london.gov.uk/events/remembrance-day-service-2023
- **A11Y-e4097986** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/events/remembrance-day-service-2023
- **A11Y-be70f43a** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/events/remembrance-day-service-2023
- **A11Y-3945f552** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/events/remembrance-day-service-2023
- **A11Y-bcd06a07** `rule:labels-and-names/duplicate-id-aria|light` (accesslint) — https://www.london.gov.uk/events/remembrance-day-service-2023
- **A11Y-36acdcb4** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-day-service-2023
- **A11Y-ff6f41a7** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-day-service-2023
- **A11Y-32fd5879** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-day-service-2023
- **A11Y-e4269ae7** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-day-service-2023
- **A11Y-823d279b** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-day-service-2023
- **A11Y-0c0dccfc** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-day-service-2023
- **A11Y-2da80aa8** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-day-service-2023
- **A11Y-82599c20** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-day-service-2023
- **A11Y-0311885e** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-day-service-2023
- **A11Y-88c8904e** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-day-service-2023
- **A11Y-0405c735** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-day-service-2023
- **A11Y-97246cb2** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-day-service-2023
- **A11Y-25ca9853** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-day-service-2023
- **A11Y-6ea7a2aa** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/events/remembrance-day-service-2023
- **A11Y-75a281e2** `rule:landmark-unique|light` (axe) — https://www.london.gov.uk/events/remembrance-day-service-2024
- **A11Y-20aad57c** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/events/remembrance-day-service-2024
- **A11Y-72ebd77a** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/events/remembrance-day-service-2024
- **A11Y-3fc9759d** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/events/remembrance-day-service-2024
- **A11Y-34ea8f96** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/events/remembrance-day-service-2024
- **A11Y-ee3f95b8** `rule:landmarks/landmark-unique|light` (accesslint) — https://www.london.gov.uk/events/remembrance-day-service-2024
- **A11Y-d4fb6cc8** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/events/remembrance-day-service-2024
- **A11Y-44980ee7** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/events/remembrance-day-service-2024
- **A11Y-f6c87748** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/events/remembrance-day-service-2024
- **A11Y-492f7b12** `rule:labels-and-names/duplicate-id-aria|light` (accesslint) — https://www.london.gov.uk/events/remembrance-day-service-2024
- **A11Y-7075bca0** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-day-service-2024
- **A11Y-ac6e783a** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-day-service-2024
- **A11Y-34e5f5c0** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-day-service-2024
- **A11Y-47ecff30** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-day-service-2024
- **A11Y-7e256c38** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-day-service-2024
- **A11Y-93ee09cb** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-day-service-2024
- **A11Y-f062d5e3** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-day-service-2024
- **A11Y-018bfd25** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-day-service-2024
- **A11Y-40b45472** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-day-service-2024
- **A11Y-39fbadeb** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-day-service-2024
- **A11Y-87810e45** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-day-service-2024
- **A11Y-2a6b8f8c** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-day-service-2024
- **A11Y-e25f8fc2** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-day-service-2024
- **A11Y-0281eff0** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/events/remembrance-day-service-2024
- **A11Y-3a20d73a** `rule:landmark-unique|light` (axe) — https://www.london.gov.uk/events/remembrance-service-2025
- **A11Y-4157927a** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/events/remembrance-service-2025
- **A11Y-f4bfdc93** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/events/remembrance-service-2025
- **A11Y-d960a497** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/events/remembrance-service-2025
- **A11Y-72b1a6da** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/events/remembrance-service-2025
- **A11Y-67109912** `rule:landmarks/landmark-unique|light` (accesslint) — https://www.london.gov.uk/events/remembrance-service-2025
- **A11Y-016de858** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/events/remembrance-service-2025
- **A11Y-47b72dd2** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/events/remembrance-service-2025
- **A11Y-7cb1b227** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/events/remembrance-service-2025
- **A11Y-58b5ec36** `rule:labels-and-names/duplicate-id-aria|light` (accesslint) — https://www.london.gov.uk/events/remembrance-service-2025
- **A11Y-13a06bf0** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-service-2025
- **A11Y-0036d753** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-service-2025
- **A11Y-0b735490** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-service-2025
- **A11Y-bc0952b5** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-service-2025
- **A11Y-6b9fb9b0** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-service-2025
- **A11Y-3ed038e9** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-service-2025
- **A11Y-bb529c38** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-service-2025
- **A11Y-2a625335** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-service-2025
- **A11Y-ec7ea293** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-service-2025
- **A11Y-6bde2f35** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-service-2025
- **A11Y-7f53d8c1** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-service-2025
- **A11Y-acb22cba** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-service-2025
- **A11Y-3c5a6c4f** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/events/remembrance-service-2025
- **A11Y-abc9d1a3** `rule:reflow-risk|light` (reflowRisk) — https://www.london.gov.uk/events/remembrance-service-2025
- **A11Y-dd766db5** `wcag:wcag111|light` (axe) — https://www.london.gov.uk/heidi-alexander/register-of-interests
- **A11Y-cb6b5040** `rule:text-alternatives/svg-img-alt|light` (accesslint) — https://www.london.gov.uk/heidi-alexander/register-of-interests
- **A11Y-de19354b** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/heidi-alexander/register-of-interests
- **A11Y-254aa28b** `rule:distinguishable/color-contrast|light` (accesslint) — https://www.london.gov.uk/heidi-alexander/register-of-interests
- **A11Y-4cc6b273** `rule:landmarks/region|light` (accesslint) — https://www.london.gov.uk/heidi-alexander/register-of-interests
- **A11Y-96cbb722** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/heidi-alexander/register-of-interests
- **A11Y-8a52926d** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/heidi-alexander/register-of-interests
- **A11Y-cadced20** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/heidi-alexander/register-of-interests
- **A11Y-909a6b1f** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/heidi-alexander/register-of-interests
- **A11Y-b2d39c06** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/heidi-alexander/register-of-interests
- **A11Y-5f77c5af** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/heidi-alexander/register-of-interests
- **A11Y-41b7ae15** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/heidi-alexander/register-of-interests
- **A11Y-68d9ef4d** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/heidi-alexander/register-of-interests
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
- **A11Y-338db119** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/julia-slay/register-of-interests
- **A11Y-fe08a492** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/julia-slay/register-of-interests
- **A11Y-a9fd47ba** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/julia-slay/register-of-interests
- **A11Y-2e7464c0** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/julia-slay/register-of-interests
- **A11Y-977a740d** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/julia-slay/register-of-interests
- **A11Y-4404e4ca** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/julia-slay/register-of-interests
- **A11Y-3b94fa38** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/julia-slay/register-of-interests
- **A11Y-4cf9405e** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/julia-slay/register-of-interests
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
- **A11Y-88f7cec0** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-c5171b0a** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-8b8ddf32** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-47a51a08** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-f2333eef** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-5475c05a** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-ddac9b22** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-0672db49** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-5d4f7df5** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-1613980a** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-2b7abebb** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-40c44e6a** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-9d92b56f** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-c3b4f1d2** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-9679a895** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-41338577** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-9cd10607** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-ae2e51b5** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-e9095ccc** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-e9109883** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-1ef193f6** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-3e8901bf** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-93b9a5c5** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/mayor-london/mayors-annual-report
- **A11Y-d2fb9638** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/mayor-london/mayors-annual-report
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
- **A11Y-2fd342ed** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/motions/70th-anniversary-national-health-service
- **A11Y-b99397f6** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/motions/70th-anniversary-national-health-service
- **A11Y-fb260fd7** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/motions/70th-anniversary-national-health-service
- **A11Y-7af3319a** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/motions/70th-anniversary-national-health-service
- **A11Y-52af471c** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/motions/70th-anniversary-national-health-service
- **A11Y-d6e4b8bb** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/motions/70th-anniversary-national-health-service
- **A11Y-b96842cb** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/motions/70th-anniversary-national-health-service
- **A11Y-e46e0f86** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/motions/70th-anniversary-national-health-service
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
- **A11Y-7091c84a** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment
- **A11Y-3704adb4** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment
- **A11Y-f894b203** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment
- **A11Y-99c415d3** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment
- **A11Y-8e6c250d** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment
- **A11Y-07d51d7f** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment
- **A11Y-95f6a360** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment
- **A11Y-86011e63** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment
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
- **A11Y-1b40bb10** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/motions/banking-services
- **A11Y-c4ff68e6** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/motions/banking-services
- **A11Y-16286586** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/motions/banking-services
- **A11Y-858bbb38** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/motions/banking-services
- **A11Y-667bc617** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/motions/banking-services
- **A11Y-d895fb11** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/motions/banking-services
- **A11Y-a23c3e4e** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/motions/banking-services
- **A11Y-9777f190** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/motions/banking-services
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
- **A11Y-c36b993b** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/motions/blair-peach-and-cass-report
- **A11Y-01ee8f4a** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/motions/blair-peach-and-cass-report
- **A11Y-57046706** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/motions/blair-peach-and-cass-report
- **A11Y-50707085** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/motions/blair-peach-and-cass-report
- **A11Y-901fd113** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/motions/blair-peach-and-cass-report
- **A11Y-eac08d03** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/motions/blair-peach-and-cass-report
- **A11Y-0089a62c** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/motions/blair-peach-and-cass-report
- **A11Y-229fc139** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/motions/blair-peach-and-cass-report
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
- **A11Y-25f67f9e** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs
- **A11Y-c43ca3f1** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs
- **A11Y-101075ca** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs
- **A11Y-080ce680** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs
- **A11Y-67369a44** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs
- **A11Y-ef932254** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs
- **A11Y-9b656407** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs
- **A11Y-5ab05340** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs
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
- **A11Y-1bf2e802** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities
- **A11Y-a3fa1f6d** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities
- **A11Y-622f98f4** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities
- **A11Y-9707d64a** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities
- **A11Y-24f79f03** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities
- **A11Y-ffbb2c2a** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities
- **A11Y-e51a7cd0** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities
- **A11Y-a838007d** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities
- **A11Y-231fc170** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities
- **A11Y-b36e27a4** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities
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
- **A11Y-7d47624c** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0
- **A11Y-4d9be312** `rule:readable/valid-lang|light` (accesslint) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0
- **A11Y-d327d3d9** `rule:aria-landmarks|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0
- **A11Y-5fe645ea** `rule:missing-form-labels|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0
- **A11Y-d319d463** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0
- **A11Y-dfa340f3** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0
- **A11Y-ccb21380** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0
- **A11Y-9e2cacf3** `rule:aria-expanded|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0
- **A11Y-7913c4b5** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0
- **A11Y-a7c7a2df** `rule:aria-modal|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0
- **A11Y-031ed81f** `rule:missing-role-action|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0
- **A11Y-480529af** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0
- **A11Y-a6e998a6** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0
- **A11Y-7dc6128d** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0
- **A11Y-dd5ab9d5** `rule:native-label|light` (semantica11y) — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0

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
| [View Page](https://www.london.gov.uk/publications/festival-ideas-workshop-findings) | 10 | 15 | **25** | Festival of Ideas Workshop Findings \| London City Hall |
| [View Page](https://homes.london.gov.uk/) | 15 | 6 | **21** | Home - Homes for Londoners |
| [View Page](https://www.london.gov.uk/defending-londons-postal-service) | 4 | 11 | **15** | Defending London&#039;s Postal Service \| London City Hall |
| [View Page](https://www.london.gov.uk/media-centre) | 3 | 8 | **11** | Media centre \| London City Hall |
| [View Page](https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already) | 3 | 8 | **11** | Could you please confirm if we need to apply for a MAP Quality Mark for Construction provision if it is already under the Mayor’s Construction Academy? Or does the Mayor’s Construction Academy provide the same status as the MAP Quality Mark? \| London City Hall |
| [View Page](https://www.london.gov.uk/events/mayors-christmas-carol-service-2024) | 2 | 9 | **11** | The Mayor&#039;s Christmas Carol Service 2024 \| London City Hall |
| [View Page](https://consultations.tfl.gov.uk/buses/436-452) | 5 | 5 | **10** | Error - Transport for London |
| [View Page](https://www.london.gov.uk/covid-19-resources-and-services-your-language) | 2 | 8 | **10** | COVID-19 resources and services in your language \| London City Hall |
| [View Page](https://www.london.gov.uk/events/77-memorial-service-2023) | 2 | 8 | **10** | 7/7 Memorial Service 2023 \| London City Hall |
| [View Page](https://www.london.gov.uk/events/77-memorial-service-2024) | 2 | 8 | **10** | 7/7 Memorial Service 2024 \| London City Hall |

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
| [View Page](https://www.facebook.com/OldOakParkRoyal/) | 2 | 16 | 1 | - | Old Oak and Park Royal Development Corporation \| London |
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

✅ No ALFA failed rules detected!

## 🔧 Most Common Issues (axe)

These axe accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| svg-img-alt | **65** of 100 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/svg-img-alt) |
| meta-refresh | **26** of 100 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/meta-refresh) |
| landmark-unique | **10** of 100 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/landmark-unique) |
| region | **5** of 100 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/region) |
| heading-order | **4** of 100 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/heading-order) |
| aria-dialog-name | **1** of 100 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/aria-dialog-name) |
| meta-viewport-large | **1** of 100 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/meta-viewport-large) |
| color-contrast | **1** of 100 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/color-contrast) |
| label-content-name-mismatch | **1** of 100 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/label-content-name-mismatch) |
| empty-table-header | **1** of 100 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/empty-table-header) |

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

**259 unique patterns** across 96 page(s) and 3677 occurrence(s). Container categories are selector-derived candidates, not component ownership.

Locator coverage: 147 pattern(s) with selectors, 0 mixed, 111 HTML-only, 1 with no locator.

| Category | Unique patterns | Occurrences | Pages |
|---|---:|---:|---:|
| Header/banner | 1 | 1 | 1 |
| Buttons | 83 | 2192 | 70 |
| Footer | 2 | 26 | 24 |
| Dialogs | 7 | 203 | 69 |
| Document/page-level | 13 | 156 | 93 |
| Form controls | 13 | 79 | 71 |
| Frames and embeds | 1 | 1 | 1 |
| Headings | 13 | 21 | 15 |
| Images | 5 | 137 | 68 |
| Links | 35 | 462 | 70 |
| Lists | 1 | 1 | 1 |
| Live regions | 1 | 1 | 1 |
| Main content | 28 | 28 | 25 |
| Navigation | 2 | 2 | 2 |
| Unassigned | 54 | 367 | 72 |

### Patterns by container

| Container | Rule | Engine | Occurrences | Pages | Pattern ID |
|---|---|---|---:|---:|---|
| Buttons (button) | aria-expanded | Semantica11y | 1950 | 65 | A11Y-PAT-358C46A5BC14 |
| Images (image) | missing-role-action | Semantica11y | 132 | 66 | A11Y-PAT-E627BBD5B00F |
| Dialogs (dialog) | aria-expanded | Semantica11y | 66 | 66 | A11Y-PAT-380F6E7214B4 |
| Unassigned | aria-landmarks | Semantica11y | 66 | 66 | A11Y-PAT-5654C845162E |
| Dialogs (dialog) | aria-modal | Semantica11y | 66 | 66 | A11Y-PAT-B42FE2969C58 |
| Dialogs (dialog) | aria-modal | Semantica11y | 66 | 66 | A11Y-PAT-BF1CBC997EDD |
| Document/page-level (document) | landmarks/region | AccessLint | 66 | 66 | A11Y-PAT-C0E652290BAA |
| Links (link) | distinguishable/color-contrast | AccessLint | 65 | 65 | A11Y-PAT-155AD1F35A41 |
| Links (link) | distinguishable/color-contrast | AccessLint | 65 | 65 | A11Y-PAT-592205C6BC00 |
| Unassigned | readable/valid-lang | AccessLint | 65 | 65 | A11Y-PAT-5D8CE19A1FE4 |
| Links (link) | native-label | Semantica11y | 65 | 65 | A11Y-PAT-7B3833541872 |
| Buttons (button) | aria-expanded | Semantica11y | 65 | 65 | A11Y-PAT-84AC02D90962 |
| Links (link) | native-label | Semantica11y | 65 | 65 | A11Y-PAT-92C90F835BA6 |
| Links (link) | native-label | Semantica11y | 65 | 65 | A11Y-PAT-95EDAFB8EA0C |
| Unassigned | svg-img-alt | axe-core | 65 | 65 | A11Y-PAT-98A5895161C8 |
| Form controls (form-control) | missing-form-labels | Semantica11y | 65 | 65 | A11Y-PAT-C1CC3BC5FF03 |
| Links (link) | text-alternatives/svg-img-alt | AccessLint | 65 | 65 | A11Y-PAT-EFFD8FE28C15 |
| Unassigned | readable/valid-lang | AccessLint | 65 | 65 | A11Y-PAT-FAFE863A7B3D |
| Buttons (button) | aria-expanded | Semantica11y | 65 | 65 | A11Y-PAT-FB7EC01E86CC |
| Links (link) | native-label | Semantica11y | 37 | 37 | A11Y-PAT-135A72D04C0E |

_Showing the first 20 of 259 patterns; see `patterns.csv` for all rows._

## 📊 Detailed Results

Complete scan results for all tested pages:

| Submitted URL | Final URL | Status | HTTP | Redirected | Time (ms) | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Duplicates | Notes |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| https://london.gov.uk/ | https://www.london.gov.uk/ | OK | 200 | yes | 21581 | 1 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, distinguishable/line-height, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/find-us-facebook | https://www.facebook.com/OldOakParkRoyal/ | OK | 200 | yes | 25895 | 4 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-dialog-name, meta-viewport-large |
| https://london.gov.uk/find-advice-and-support | https://www.london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services | FAIL | 403 | yes | 52153 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/warmer-homes-faqs/i-received-support-under-first-phase-warmer-homes-can-i-re-apply-phase-warmer-homes | https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant | FAIL | 403 | yes | 56117 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/programmes-strategies/accessibility | https://london.gov.uk/programmes-strategies/accessibility | FAIL | 403 | no | 55776 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/programmes-strategies/accessibility-statement-talk-london | https://london.gov.uk/programmes-strategies/accessibility-statement-talk-london | FAIL | 403 | no | 55836 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/finding-building-or-land | https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/finding-building-or-land | FAIL | 403 | no | 55745 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/find-affordable-home | https://homes.london.gov.uk/ | OK | 200 | yes | 39069 | 15 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: color-contrast, label-content-name-mismatch, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: adaptable/list-children, distinguishable/color-contrast |
| https://london.gov.uk/find-course-london | https://www.london.gov.uk/programmes-strategies/jobs-and-skills/find-adult-learning-providers-near-me | FAIL | 403 | yes | 56458 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/find-healthy-school | https://www.london.gov.uk/programmes-strategies/education-and-youth/schools-success/schools-success-mapped | FAIL | 403 | yes | 56234 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/find-opportunities | https://www.london.gov.uk/programmes-strategies/volunteering/search/ | FAIL | 403 | yes | 55971 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/find-your-london-festival | https://www.london.gov.uk/events/2016-03-18/find-your-london/find-your-london-festival-map | FAIL | 404 | yes | 32875 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/programmes-strategies/accessibility/accessible-comms-policy | https://london.gov.uk/programmes-strategies/accessibility/accessible-comms-policy | FAIL | 403 | no | 55549 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services | https://london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services | FAIL | 403 | no | 55717 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/programmes-strategies/communities-and-social-justice/help-cost-living/income-and-budgeting/debt-help/where-find-debt-advice | https://london.gov.uk/programmes-strategies/communities-and-social-justice/help-cost-living/income-and-budgeting/debt-help/where-find-debt-advice | FAIL | 403 | no | 55786 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/programmes-strategies/education-and-youth/young-londoners/new-deal-young-people/find-resources-mentoring-programmes/mentoring-and-mental-health-support-programme-funding-2026-27 | https://london.gov.uk/programmes-strategies/education-and-youth/young-londoners/new-deal-young-people/find-resources-mentoring-programmes/mentoring-and-mental-health-support-programme-funding-2026-27 | FAIL | 403 | no | 55779 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/programmes-strategies/mayors-office-policing-and-crime/services-we-fund/supporting-victims-and-witnesses | https://london.gov.uk/programmes-strategies/mayors-office-policing-and-crime/services-we-fund/supporting-victims-and-witnesses | FAIL | 403 | no | 55704 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/what-affordable-home-and-how-can-i-find-one | https://www.london.gov.uk/programmes-strategies/housing-and-land | FAIL | 403 | yes | 56244 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall | https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall | OK | 200 | yes | 33691 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/workshop-findings | https://www.london.gov.uk/publications/festival-ideas-workshop-findings | OK | 200 | yes | 36962 | 10 | 0 | 0 | 15 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: empty-table-header, svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: adaptable/empty-table-header, distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here | https://www.london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here | OK | 200 | yes | 33545 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners | https://www.london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners | OK | 200 | yes | 34595 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there | https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there | OK | 200 | yes | 33642 | 2 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, navigable/heading-order, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring | https://www.london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring | OK | 200 | yes | 34431 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/city-hall-blog/where-find-best-londons-culture-online | https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online | OK | 200 | yes | 39252 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support | https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support | OK | 200 | yes | 34270 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/space-register | https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/space-register | FAIL | 403 | no | 55658 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/programmes-strategies/education-and-youth/healthy-early-years-london-and-healthy-schools-london/accessibility-statement-healthy-early-years-london-and-healthy-schools-london | https://london.gov.uk/programmes-strategies/education-and-youth/healthy-early-years-london-and-healthy-schools-london/accessibility-statement-healthy-early-years-london-and-healthy-schools-london | FAIL | 403 | no | 55733 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/warmer-homes-faqs/where-can-i-find-out-more-about-different-kinds-improvements | https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant | FAIL | 403 | yes | 56015 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting | https://www.london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting | OK | 200 | yes | 33050 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time | https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time | OK | 200 | yes | 33297 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/apply-access | https://www.london.gov.uk/media-centre | OK | 200 | yes | 32321 | 3 | 0 | 0 | 8 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, labels-and-names/duplicate-id-aria, landmarks/landmark-unique, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/apply-settled-status | https://www.gov.uk/settled-status-eu-citizens-families/applying-for-settled-status | OK | 200 | yes | 28384 | 3 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
| https://london.gov.uk/bookshop-sales-assistant | https://www.london.gov.uk/programmes-strategies/volunteering/resources-organisations-social-enterprises-and-charities/changes-team-london-volunteering-website-faqs | FAIL | 403 | yes | 56798 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/bus-services-436-and-452 | https://consultations.tfl.gov.uk/buses/436-452 | FAIL | 530 | yes | 28163 | 5 | 0 | 0 | 5 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: image-alt, landmark-one-main, meta-viewport, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/meta-viewport, landmarks/landmark-main, landmarks/region, text-alternatives/img-alt |
| https://london.gov.uk/contact-renew | https://www.london.gov.uk/user/login?destination=/programmes-and-strategies/environment-and-climate-change/energy/renew-0/contact-renew | OK | 200 | yes | 35324 | 1 | 0 | 0 | 1 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/region |
| https://london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already | https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already | OK | 200 | yes | 33809 | 3 | 0 | 0 | 8 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, navigable/heading-order, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/covid-19-resources-and-services-your-language | https://www.london.gov.uk/covid-19-resources-and-services-your-language | OK | 200 | yes | 40183 | 2 | 0 | 0 | 8 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, navigable/heading-order, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/defending-londons-postal-service | https://www.london.gov.uk/defending-londons-postal-service | OK | 200 | yes | 33909 | 4 | 0 | 0 | 11 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: link-in-text-block, svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, distinguishable/link-in-text-block, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/download-full-report | https://www.london.gov.uk/sites/default/files/gla_smartlondon_report_web_3.pdf | OK | 200 | yes | 1259 | 0 | 0 | 0 | 0 | 0 | Skipped (not requested) |
| https://london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students | https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students | OK | 200 | yes | 32649 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/lfb-reporting | https://data.london.gov.uk/dataset/lfb-financial-and-performance-reporting-201920-e7xqq | OK | 200 | yes | 34893 | 2 | 0 | 0 | 1 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, region |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: labels-and-names/label-content-mismatch |
| https://london.gov.uk/log-or-register | https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/non-road-mobile-machinery-register/login | FAIL | 404 | yes | 33185 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/national-careers-service | https://nationalcareers.service.gov.uk/ | OK | 200 | yes | 34091 | 3 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-allowed-attr, aria-prohibited-attr, button-name |
| https://london.gov.uk/pay-it-forward | https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/coronavirus-updates-and-guidance | FAIL | 403 | yes | 56547 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery | https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery | OK | 200 | yes | 33813 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/programmes-strategies/arts-and-culture/find-out-whats-useful-culture-websites | https://london.gov.uk/programmes-strategies/arts-and-culture/find-out-whats-useful-culture-websites | FAIL | 403 | no | 55655 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/register | https://london.gov.uk/register | FAIL | - | no | 393 | 0 | 0 | 0 | 0 | 0 | fetch failed |
| https://london.gov.uk/register-your-business | https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-businesses | FAIL | 403 | yes | 55876 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/register-your-interest | https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards | FAIL | 403 | yes | 56237 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/register-your-interest-1 | https://www.london.gov.uk/programmes-strategies/jobs-and-skills/mayors-construction-academy/register-interest | FAIL | 403 | yes | 55974 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/register-your-interest-2 | https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards | FAIL | 403 | yes | 55961 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/register-your-school | https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-schools | FAIL | 403 | yes | 56337 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/renew-programme | https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0 | FAIL | 404 | yes | 33455 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/report-landlord-or-agent | https://www.london.gov.uk/report-landlord-or-agent | FAIL | 404 | yes | 33140 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/reporting-hate-crime | https://www.london.gov.uk/programmes-strategies/mayors-office-policing-and-crime-mopac/mopac-guidance-and-resources/reporting-hate-crime | FAIL | 403 | yes | 56085 | 2 | 0 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
| https://london.gov.uk/reports-and-toolkits | https://www.london.gov.uk/publications/reports-toolkits-and-best-practice-guides | FAIL | 404 | yes | 33098 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley | https://www.london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley | OK | 200 | yes | 33052 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/request-increase-frequency-481-bus | https://www.london.gov.uk/request-increase-frequency-481-bus | OK | 200 | yes | 32622 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale | https://www.london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale | OK | 200 | yes | 33111 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams | https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams | OK | 200 | yes | 34477 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction | https://www.london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction | OK | 200 | yes | 32645 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/request-reduce-speed-limit-roehampton-vale | https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale | OK | 200 | yes | 35095 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/request-reduce-speed-limit-roehampton-vale-0 | https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0 | OK | 200 | yes | 32433 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/request-replacement-bus-shelter-highbury-grange | https://www.london.gov.uk/request-replacement-bus-shelter-highbury-grange | OK | 200 | yes | 32598 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/request-restore-lost-southwark-police-officers | https://www.london.gov.uk/request-restore-lost-southwark-police-officers | OK | 200 | yes | 32536 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area | https://www.london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area | OK | 200 | yes | 32447 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/request-stop-conversion-premier-house | https://www.london.gov.uk/request-stop-conversion-premier-house | OK | 200 | yes | 32752 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/request-traffic-lights-charterhouse-street-junction | https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction | OK | 200 | yes | 32648 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout | https://www.london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout | OK | 200 | yes | 32466 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/safer-roads-request-chiswick | https://www.london.gov.uk/safer-roads-request-chiswick | OK | 200 | yes | 32493 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/step-free-access-rayners-lane-tube-station-request | https://www.london.gov.uk/step-free-access-rayners-lane-tube-station-request | OK | 200 | yes | 32698 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/traffic-congestion-report | https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion | OK | 200 | yes | 35768 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns | https://www.london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns | OK | 200 | yes | 32564 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall | https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall | OK | 200 | yes | 34899 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/boris-johnson/register-of-interests | https://www.london.gov.uk/boris-johnson/register-of-interests | OK | 200 | yes | 33469 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs | https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs | OK | 200 | yes | 39220 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/city-hall-blog/digital-service-standard-local-government | https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government | OK | 200 | yes | 33360 | 2 | 0 | 0 | 7 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, navigable/heading-order, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service | https://www.london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service | OK | 200 | yes | 35435 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund | https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund | OK | 200 | yes | 33967 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london | https://www.london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london | OK | 200 | yes | 34739 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/content/london-accessible-housing-register | https://www.london.gov.uk/content/london-accessible-housing-register | FAIL | 404 | yes | 32352 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/events/77-memorial-service-2023 | https://www.london.gov.uk/events/77-memorial-service-2023 | OK | 200 | yes | 33472 | 2 | 0 | 0 | 8 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, labels-and-names/duplicate-id-aria, landmarks/landmark-unique, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/events/77-memorial-service-2024 | https://www.london.gov.uk/events/77-memorial-service-2024 | OK | 200 | yes | 32742 | 2 | 0 | 0 | 8 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, labels-and-names/duplicate-id-aria, landmarks/landmark-unique, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/events/mayors-christmas-carol-service-2023 | https://www.london.gov.uk/events/mayors-christmas-carol-service-2023 | OK | 200 | yes | 33548 | 2 | 0 | 0 | 8 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, labels-and-names/duplicate-id-aria, landmarks/landmark-unique, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/events/mayors-christmas-carol-service-2024 | https://www.london.gov.uk/events/mayors-christmas-carol-service-2024 | OK | 200 | yes | 34407 | 2 | 0 | 0 | 9 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, labels-and-names/duplicate-id-aria, landmarks/landmark-unique, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/events/mayors-christmas-carol-service-2025 | https://www.london.gov.uk/events/mayors-christmas-carol-service-2025 | OK | 200 | yes | 33143 | 2 | 0 | 0 | 8 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, labels-and-names/duplicate-id-aria, landmarks/landmark-unique, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/events/remembrance-day-service-2023 | https://www.london.gov.uk/events/remembrance-day-service-2023 | OK | 200 | yes | 33923 | 2 | 0 | 0 | 8 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, labels-and-names/duplicate-id-aria, landmarks/landmark-unique, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/events/remembrance-day-service-2024 | https://www.london.gov.uk/events/remembrance-day-service-2024 | OK | 200 | yes | 33475 | 2 | 0 | 0 | 8 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, labels-and-names/duplicate-id-aria, landmarks/landmark-unique, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/events/remembrance-service-2025 | https://www.london.gov.uk/events/remembrance-service-2025 | OK | 200 | yes | 33572 | 2 | 0 | 0 | 8 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, labels-and-names/duplicate-id-aria, landmarks/landmark-unique, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/heidi-alexander/register-of-interests | https://www.london.gov.uk/heidi-alexander/register-of-interests | OK | 200 | yes | 32709 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/julia-slay/register-of-interests | https://www.london.gov.uk/julia-slay/register-of-interests | OK | 200 | yes | 33079 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/mayor-london/mayors-annual-report | https://www.london.gov.uk/mayor-london/mayors-annual-report | OK | 200 | yes | 34811 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/motions/70th-anniversary-national-health-service | https://www.london.gov.uk/motions/70th-anniversary-national-health-service | OK | 200 | yes | 32771 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment | https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment | OK | 200 | yes | 33016 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/motions/banking-services | https://www.london.gov.uk/motions/banking-services | OK | 200 | yes | 32859 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/motions/blair-peach-and-cass-report | https://www.london.gov.uk/motions/blair-peach-and-cass-report | OK | 200 | yes | 33099 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs | https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs | OK | 200 | yes | 33121 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/motions/coroner-report-cycling-fatalities | https://www.london.gov.uk/motions/coroner-report-cycling-fatalities | OK | 200 | yes | 33012 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |
| https://london.gov.uk/motions/coroner-report-cycling-fatalities-0 | https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0 | OK | 200 | yes | 33045 | 1 | 0 | 0 | 6 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: svg-img-alt |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/region, readable/valid-lang, text-alternatives/svg-img-alt |

## Detailed Failure Information (ALFA)

## Detailed Failure Information (axe)

### https://london.gov.uk/

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/find-us-facebook

#### Rule: [aria-dialog-name](https://dequeuniversity.com/rules/axe/4.14/aria-dialog-name?application=playwright)
**Impact**: serious

**Failure 1:**
- First identified: 2026-12-05
- Message: ARIA dialog and alertdialog nodes should have an accessible name
- HTML: `<div aria-modal="true" role="dialog" class="x1n2onr6 x1ja2u2z x1afcbsf x78zum5 xdt5ytf x1a2a7pz x6ikm8r x10wlt62 x71s49j x1jx94hy xw5cjc7 x1dmpuos x1vsv7so xau1kf4 x104qc98 x15o3w11 xogydr4 x1vmz7ll x1yyrj1m x193iq5w">`
- XPath: `.x1afcbsf`

**Failure 2:**
- First identified: 2026-12-05
- Message: ARIA dialog and alertdialog nodes should have an accessible name
- HTML: `<div aria-modal="true" role="dialog" class="x1n2onr6 x1ja2u2z x1afcbsf x78zum5 xdt5ytf x1a2a7pz x6ikm8r x10wlt62 x71s49j x1jx94hy xw5cjc7 x1dmpuos x1vsv7so xau1kf4 x104qc98 x15o3w11 xogydr4 x1vmz7ll x1yyrj1m x193iq5w">`
- XPath: `.x1afcbsf`

#### Rule: [meta-viewport-large](https://dequeuniversity.com/rules/axe/4.14/meta-viewport-large?application=playwright)
**Impact**: minor

**Failure 1:**
- First identified: 2026-12-05
- Message: Users should be able to zoom and scale the text up to 500%
- HTML: `<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=2,shrink-to-fit=no">`
- XPath: `meta[name="viewport"]`

**Failure 2:**
- First identified: 2026-12-05
- Message: Users should be able to zoom and scale the text up to 500%
- HTML: `<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=2,shrink-to-fit=no">`
- XPath: `meta[name="viewport"]`

### https://london.gov.uk/find-advice-and-support

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://london.gov.uk/warmer-homes-faqs/i-received-support-under-first-phase-warmer-homes-can-i-re-apply-phase-warmer-homes

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://london.gov.uk/programmes-strategies/accessibility

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://london.gov.uk/programmes-strategies/accessibility-statement-talk-london

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/finding-building-or-land

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://london.gov.uk/find-affordable-home

#### Rule: [color-contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-05
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<p>We use some essential cookies to make this website work.</p>`
- XPath: `p > p:nth-child(1)`

**Failure 2:**
- First identified: 2026-12-05
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<p>We'd like to set additional cookies to understand how you use london.gov.uk, remember your settings and improve government services.</p>`
- XPath: `p > p:nth-child(2)`

**Failure 3:**
- First identified: 2026-12-05
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<p>We also use cookies set by other sites to help us deliver content from their services.</p>`
- XPath: `p:nth-child(3)`

#### Rule: [label-content-name-mismatch](https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="/properties/782650/" aria-label="View property details for 'Available' property at 51 Glengall Road, SE15 6RZ">`
- XPath: `.property-images > a[href="/properties/782650/"]`

**Failure 2:**
- First identified: 2026-12-05
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="/properties/796535/" aria-label="View property details for 'Available' property at 51 Glengall Road, SE15 6RZ">`
- XPath: `.property-images > a[href="/properties/796535/"]`

**Failure 3:**
- First identified: 2026-12-05
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="/properties/796534/" aria-label="View property details for 'Available' property at 51 Glengall Road, SE15 6RZ">`
- XPath: `.property-images > a[href="/properties/796534/"]`

**Failure 4:**
- First identified: 2026-12-05
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="/properties/787098/" aria-label="View property details for 'Available' property at 51 Glengall Road, SE15 6RZ">`
- XPath: `.property-images > a[href="/properties/787098/"]`

**Failure 5:**
- First identified: 2026-12-05
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="/properties/788726/" aria-label="View property details for 'Available' property at 51 Glengall Road, SE15 6RG">`
- XPath: `.property-images > a[href="/properties/788726/"]`

*... and 4 more failures for this rule*

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-05
- Message: All page content should be contained by landmarks
- HTML: `<div class="footer-locations-grid slide-toggle__child">`
- XPath: `.footer-locations-grid`

**Failure 2:**
- First identified: 2026-12-05
- Message: All page content should be contained by landmarks
- HTML: `<a href="https://www.sharetobuy.com/" aria-label="Share to Buy">`
- XPath: `a[aria-label="Share to Buy"]`

**Failure 3:**
- First identified: 2026-12-05
- Message: All page content should be contained by landmarks
- HTML: `<div class="footer-inline-nav inline-nav">`
- XPath: `.footer-inline-nav`

### https://london.gov.uk/find-course-london

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://london.gov.uk/find-healthy-school

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://london.gov.uk/find-opportunities

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://london.gov.uk/find-your-london-festival

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/programmes-strategies/accessibility/accessible-comms-policy

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://london.gov.uk/programmes-strategies/communities-and-social-justice/help-cost-living/income-and-budgeting/debt-help/where-find-debt-advice

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://london.gov.uk/programmes-strategies/education-and-youth/young-londoners/new-deal-young-people/find-resources-mentoring-programmes/mentoring-and-mental-health-support-programme-funding-2026-27

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://london.gov.uk/programmes-strategies/mayors-office-policing-and-crime/services-we-fund/supporting-victims-and-witnesses

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://london.gov.uk/what-affordable-home-and-how-can-i-find-one

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/workshop-findings

#### Rule: [empty-table-header](https://dequeuniversity.com/rules/axe/4.14/empty-table-header?application=playwright)
**Impact**: minor

**Failure 1:**
- First identified: 2026-12-05
- Message: Table header text should not be empty
- HTML: `<th>&nbsp;</th>`
- XPath: `tr:nth-child(2) > th`

**Failure 2:**
- First identified: 2026-12-05
- Message: Table header text should not be empty
- HTML: `<th>&nbsp;</th>`
- XPath: `tr:nth-child(3) > th`

**Failure 3:**
- First identified: 2026-12-05
- Message: Table header text should not be empty
- HTML: `<th>&nbsp;</th>`
- XPath: `tr:nth-child(5) > th`

**Failure 4:**
- First identified: 2026-12-05
- Message: Table header text should not be empty
- HTML: `<th>&nbsp;</th>`
- XPath: `tr:nth-child(6) > th`

**Failure 5:**
- First identified: 2026-12-05
- Message: Table header text should not be empty
- HTML: `<th>&nbsp;</th>`
- XPath: `tr:nth-child(7) > th`

*... and 4 more failures for this rule*

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-05
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Heading levels should only increase by one
- HTML: `<h4 id="by-karen-lawrence-commissioner-on-the-london-sustainable-development-commission">`
- XPath: `#by-karen-lawrence-commissioner-on-the-london-sustainable-development-commission`

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/city-hall-blog/where-find-best-londons-culture-online

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/space-register

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://london.gov.uk/programmes-strategies/education-and-youth/healthy-early-years-london-and-healthy-schools-london/accessibility-statement-healthy-early-years-london-and-healthy-schools-london

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://london.gov.uk/warmer-homes-faqs/where-can-i-find-out-more-about-different-kinds-improvements

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/apply-access

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-05
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<section class="u-space-y-6 u-p-6 sm:u-p-12 md:u-p-7 lg:u-p-8 xl:u-p-12 xl:u-p-11 xxl:u-p-10 u-bg-off-white has-light-bg" aria-labelledby="key-info-heading">`
- XPath: `.layout__region--first > .u-items-baseline.u-h-full > .layout__region.u-space-y-1.u-w-full > section`

**Failure 2:**
- First identified: 2026-12-05
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav>`
- XPath: `.layout__region--first > .u-items-baseline.u-h-full > .layout__region.u-space-y-1.u-w-full > section > nav`

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/apply-settled-status

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-05
- Message: All page content should be contained by landmarks
- HTML: `<a data-module="govuk-skip-link" class="gem-c-skip-link govuk-skip-link govuk-!-display-none-print" href="#content" data-govuk-skip-link-init="" data-govuk-skip-link-module-started="true">Skip to main content</a>`
- XPath: `body > .gem-c-skip-link.govuk-skip-link[data-module="govuk-skip-link"]`

**Failure 2:**
- First identified: 2026-12-05
- Message: All page content should be contained by landmarks
- HTML: `<div data-module="ga4-link-tracker" class="gem-c-step-nav-header" title="Stay in the UK ('settled status'): step by step" data-ga4-link-tracker-module-started="true">`
- XPath: `.gem-c-step-nav-header`

**Failure 3:**
- First identified: 2026-12-05
- Message: All page content should be contained by landmarks
- HTML: `<h2 class="gem-c-feedback__prompt-question">Is this page useful?</h2>`
- XPath: `.gem-c-feedback__prompt-question`

### https://london.gov.uk/bookshop-sales-assistant

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://london.gov.uk/bus-services-436-and-452

#### Rule: [image-alt](https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright)
**Impact**: critical
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: Images must have alternative text
- HTML: `<img src="data:image/svg+xml;b..." height="40">`
- XPath: `img`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-05
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Document should have one main landmark
- HTML: `<html lang="en" class="">`
- XPath: `html`

#### Rule: [meta-viewport](https://dequeuniversity.com/rules/axe/4.14/meta-viewport?application=playwright)
**Impact**: moderate
**WCAG**: [SC 1.4.4](https://www.w3.org/WAI/WCAG22/Understanding/resize-text) (Level AA)

**Failure 1:**
- First identified: 2026-12-05
- Message: Zooming and scaling must not be disabled
- HTML: `<meta name="viewport" content="width=device-width, initial-scale = 1.0, maximum-scale=1.0, user-scalable=no">`
- XPath: `meta[name="viewport"]`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-05
- Message: All page content should be contained by landmarks
- HTML: `<div class="top-row">`
- XPath: `.top-row`

**Failure 2:**
- First identified: 2026-12-05
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: All page content should be contained by landmarks
- HTML: `<div id="full-width-content">`
- XPath: `#full-width-content`

### https://london.gov.uk/contact-renew

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-05
- Message: All page content should be contained by landmarks
- HTML: `<div class="rc-anchor-invisible-text"><span>protected by <strong>reCAPTCHA</strong></span><div class="rc-anchor-pt"></div></div>`
- XPath: `iframe[title="reCAPTCHA"]`

### https://london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-05
- Message: Heading levels should only increase by one
- HTML: `<h3 class="h3">                     Related questions             </h3>`
- XPath: `.u-space-y-4 > h3`

**Failure 2:**
- First identified: 2026-12-05
- Message: Heading levels should only increase by one
- HTML: `<h5 class="h5">                     General             </h5>`
- XPath: `h5`

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/covid-19-resources-and-services-your-language

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-05
- Message: Heading levels should only increase by one
- HTML: `<h3 class="u-py-3 u-px-5 u-bg-off-white h5">                     Filter results             </h3>`
- XPath: `.h5.u-bg-off-white.u-px-5`

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/defending-londons-postal-service

#### Rule: [link-in-text-block](https://dequeuniversity.com/rules/axe/4.14/link-in-text-block?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: Links must be distinguishable without relying on color
- HTML: `<a href="https://www.london.g..." name="_ftnref3" style="margin: 0px; padding..." title="">`
- XPath: `a[name="_ftnref3"]`

**Failure 2:**
- First identified: 2026-12-05
- Message: Links must be distinguishable without relying on color
- HTML: `<a href="https://www.london.g..." name="_ftnref4" style="margin: 0px; padding..." title="">`
- XPath: `a[name="_ftnref4"]`

**Failure 3:**
- First identified: 2026-12-05
- Message: Links must be distinguishable without relying on color
- HTML: `<a href="https://www.london.g..." name="_ftn4" style="margin: 0px; padding..." title="">`
- XPath: `a[name="_ftn4"]`

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/lfb-reporting

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-05
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav data-slot="root" class="relative flex gap-1.5 [&>div]:min-w-0 justify-between items-stretch xl:-ml-[2px]" data-orientation="horizontal" dir="ltr" data-reka-navigation-menu="">`
- XPath: `.xl\:-ml-\[2px\]`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-05
- Message: All page content should be contained by landmarks
- HTML: `<a href="#skip-to-content" class="absolute -left-[9999px] top-0 z-100 opacity-0 py-2 px-4 bg-neutral-800 text-white focus:left-0 focus:opacity-100"> Skip to content </a>`
- XPath: `.-left-\[9999px\]`

### https://london.gov.uk/log-or-register

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/national-careers-service

#### Rule: [aria-allowed-attr](https://dequeuniversity.com/rules/axe/4.14/aria-allowed-attr?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: Elements must only use supported ARIA attributes
- HTML: `<a class="ytmVideoInfoVideoTitle" aria-level="2" href="https://www.youtube.com/watch?v=mjtvNFEtPQo"><span class="ytAttributedStringHost ytmVideoInfoLink ytAttributedStringWhiteSpaceNoWrap" style="">Market trader: Mattia's story</span></a>`
- XPath: `#homepagevideo`

#### Rule: [aria-prohibited-attr](https://dequeuniversity.com/rules/axe/4.14/aria-prohibited-attr?application=playwright)
**Impact**: serious
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: Elements must only use permitted ARIA attributes
- HTML: `<div class="html5-video-player ytp-hide-controls ytp-exp-bottom-control-flexbox ytp-modern-caption ytp-livebadge-color unstarted-mode ytp-large-width-mode" tabindex="" id="movie_player" data-version="/s/player/05692067/player_embed.vflset/en_US/base.js" aria-label="YouTube Video Player">`
- XPath: `#homepagevideo`

#### Rule: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: Buttons must have discernible text
- HTML: `<button class="ytmVideoInfoLink ytmVideoInfoChannelAvatar"><img class="ytCoreImageHost ytmVideoInfoChannelLogo ytCoreImageFillParentHeight ytCoreImageFillParentWidth ytCoreImageContentModeScaleAspectFill" alt="thumbnail-image" style="background-color: transparent;"></button>`
- XPath: `#homepagevideo`

### https://london.gov.uk/pay-it-forward

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/programmes-strategies/arts-and-culture/find-out-whats-useful-culture-websites

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://london.gov.uk/register-your-business

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://london.gov.uk/register-your-interest

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://london.gov.uk/register-your-interest-1

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://london.gov.uk/register-your-interest-2

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://london.gov.uk/register-your-school

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://london.gov.uk/renew-programme

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/report-landlord-or-agent

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/reporting-hate-crime

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-05
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://london.gov.uk/reports-and-toolkits

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/request-increase-frequency-481-bus

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/request-reduce-speed-limit-roehampton-vale

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/request-reduce-speed-limit-roehampton-vale-0

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/request-replacement-bus-shelter-highbury-grange

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/request-restore-lost-southwark-police-officers

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/request-stop-conversion-premier-house

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/request-traffic-lights-charterhouse-street-junction

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/safer-roads-request-chiswick

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/step-free-access-rayners-lane-tube-station-request

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/traffic-congestion-report

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/boris-johnson/register-of-interests

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/city-hall-blog/digital-service-standard-local-government

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-05
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Heading levels should only increase by one
- HTML: `<h3 id="digital-service-design-in-central-government">Digital Service Design in central government</h3>`
- XPath: `#digital-service-design-in-central-government`

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/content/london-accessible-housing-register

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/events/77-memorial-service-2023

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-05
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<section class="u-space-y-6 u-p-6 sm:u-p-12 md:u-p-7 lg:u-p-8 xl:u-p-12 xl:u-p-11 xxl:u-p-10 u-bg-off-white has-light-bg" aria-labelledby="key-info-heading">`
- XPath: `.jump_links > section`

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/events/77-memorial-service-2024

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-05
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<section class="node--event u-space-y-6 u-p-6 sm:u-p-12 md:u-p-7 lg:u-p-8 xl:u-p-12 xl:u-p-11 xxl:u-p-10 u-bg-off-white has-light-bg" aria-labelledby="key-info-heading">`
- XPath: `.lg\:u-col-span-4 > section`

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/events/mayors-christmas-carol-service-2023

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-05
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<section class="node--event u-space-y-6 u-p-6 sm:u-p-12 md:u-p-7 lg:u-p-8 xl:u-p-12 xl:u-p-11 xxl:u-p-10 u-bg-off-white has-light-bg" aria-labelledby="key-info-heading">`
- XPath: `.lg\:u-col-span-4 > section`

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/events/mayors-christmas-carol-service-2024

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-05
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<section class="node--event u-space-y-6 u-p-6 sm:u-p-12 md:u-p-7 lg:u-p-8 xl:u-p-12 xl:u-p-11 xxl:u-p-10 u-bg-off-white has-light-bg" aria-labelledby="key-info-heading">`
- XPath: `.lg\:u-col-span-4 > .node--event`

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/events/mayors-christmas-carol-service-2025

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-05
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<section class="u-space-y-6 u-p-6 sm:u-p-12 md:u-p-7 lg:u-p-8 xl:u-p-12 xl:u-p-11 xxl:u-p-10 u-bg-off-white has-light-bg" aria-labelledby="key-info-heading">`
- XPath: `.jump_links > section`

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/events/remembrance-day-service-2023

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-05
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<section class="u-space-y-6 u-p-6 sm:u-p-12 md:u-p-7 lg:u-p-8 xl:u-p-12 xl:u-p-11 xxl:u-p-10 u-bg-off-white has-light-bg" aria-labelledby="key-info-heading">`
- XPath: `.jump_links > section`

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/events/remembrance-day-service-2024

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-05
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<section class="u-space-y-6 u-p-6 sm:u-p-12 md:u-p-7 lg:u-p-8 xl:u-p-12 xl:u-p-11 xxl:u-p-10 u-bg-off-white has-light-bg" aria-labelledby="key-info-heading">`
- XPath: `.jump_links > section`

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/events/remembrance-service-2025

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-05
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<section class="u-space-y-6 u-p-6 sm:u-p-12 md:u-p-7 lg:u-p-8 xl:u-p-12 xl:u-p-11 xxl:u-p-10 u-bg-off-white has-light-bg" aria-labelledby="key-info-heading">`
- XPath: `.jump_links > section`

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/heidi-alexander/register-of-interests

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/julia-slay/register-of-interests

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/mayor-london/mayors-annual-report

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/motions/70th-anniversary-national-health-service

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/motions/banking-services

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/motions/blair-peach-and-cass-report

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/motions/coroner-report-cycling-fatalities

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`

### https://london.gov.uk/motions/coroner-report-cycling-fatalities-0

#### Rule: [svg-img-alt](https://dequeuniversity.com/rules/axe/4.14/svg-img-alt?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-05
- Message: <svg> elements with an img or image role must have alternative text
- HTML: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="simple-icons-icon simple-icons-icon__linkedin" focusable="false">`
- XPath: `.simple-icons-icon__linkedin`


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

- axe failed on 2 page(s); its results are partial.
- AccessLint failed on 31 page(s); its results are partial.
- Frame and shadow-root coverage is bounded by each engine's own traversal. Findings inside frames may be attributed to the frame element in the top document.
- Every accepted page was scanned.

See the HTML report for the per-criterion coverage table and the manual assessment workspace.

## 🔗 Multi-engine evidence

Raw observations are never merged by this section. A correlated issue needs the same resolved target and a compatible failure mechanism.

- Raw engine observations: 620
- Correlated issues (2+ engines, same resolved target): 67
- Verified cross-engine equivalents: 0
- Equivalent but version-mismatched mappings: 67
- Inferred equivalents (no ACT mapping): 0
- Single-engine findings: 196
- Related but distinct findings: 0
- Target disagreements: 69
- Not comparable (different test conditions): 0
- Insufficient evidence (unresolved target or unmapped rule): 289

### Observations per page and engine

| Page | accesslint | axe |
|:---|---:---:|---:|
| https://www.london.gov.uk/publications/festival-ideas-workshop-findings | 15 | 10 |
| https://homes.london.gov.uk/ | 6 | 15 |
| https://www.london.gov.uk/defending-londons-postal-service | 11 | 4 |
| https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already | 8 | 3 |
| https://www.london.gov.uk/events/mayors-christmas-carol-service-2024 | 9 | 2 |
| https://www.london.gov.uk/media-centre | 8 | 3 |
| https://consultations.tfl.gov.uk/buses/436-452 | 5 | 5 |
| https://www.london.gov.uk/covid-19-resources-and-services-your-language | 8 | 2 |
| https://www.london.gov.uk/events/77-memorial-service-2023 | 8 | 2 |
| https://www.london.gov.uk/events/77-memorial-service-2024 | 8 | 2 |
| https://www.london.gov.uk/events/mayors-christmas-carol-service-2023 | 8 | 2 |
| https://www.london.gov.uk/events/mayors-christmas-carol-service-2025 | 8 | 2 |
| https://www.london.gov.uk/events/remembrance-day-service-2023 | 8 | 2 |
| https://www.london.gov.uk/events/remembrance-day-service-2024 | 8 | 2 |
| https://www.london.gov.uk/events/remembrance-service-2025 | 8 | 2 |
| https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government | 7 | 2 |
| https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there | 7 | 2 |
| https://www.london.gov.uk/ | 7 | 1 |
| https://www.london.gov.uk/boris-johnson/register-of-interests | 6 | 1 |
| https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs | 6 | 1 |
| https://www.london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here | 6 | 1 |
| https://www.london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners | 6 | 1 |
| https://www.london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service | 6 | 1 |
| https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund | 6 | 1 |
| https://www.london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london | 6 | 1 |

### Correlated findings

#### Non-text content lacks a text alternative — https://consultations.tfl.gov.uk/buses/436-452

- Target: `dom:v1:de8cc552b9599760a419f765b9b8e1ea0412764bff58ba5738d52cf1201bea7b:/html[1]/body[1]/div[1]/div[1]/img[1]` (resolved)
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

- Target: `dom:v1:de8cc552b9599760a419f765b9b8e1ea0412764bff58ba5738d52cf1201bea7b:/html[1]/head[1]/meta[2]` (resolved)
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

- Target: `dom:v1:b0260bf08d7b55c294b8ae1f85849e9283b629b1cef3c3d9fcd2da1e9e9a5617:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:7460196a48e005356e05dadebcbceee46f51efacf6a0bdcf648e575ce7523106:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:34ebc7d72d2baf6c3955ee525872b32044b09c945f3f57346de270f1d5c9685b:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:b463eda1f7fda38d9f7b1c63b4bae69f26f5244fad082447031190d0ca631af0:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:a852eb5f642a9d28e575e5bb4d8cc9e28007630d9f8c47b2453414fd4ffb2953:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:e42b0b51c0d2f30646252e438afb3f3f9041e0cdad6319c61cfcd8858ca9c9af:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:193f7ca74347c551c0c7ead02ad3861305fa1482d8a748eaafee1d7b88e9bf93:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:acc791dbf1832a8129e2d466205412a5eb8241af1c103dea10e926a17bda49ce:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:4ce3407cf6d63211c9bf318b6ad6d7b53c6452d0bd6513d8fb888e4593dd128d:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:56ad19d748a9b5eae347f81699d862a79eb4ff1d5d2b8c85bce1a6e582fdb985:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:066b90fdb1bf327cfabf5abbf007a00dc606573f97c6ceece5861d4407db1a77:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:9dba10fb22cc9adb2db5ade32449c34d073c401c6a8adc0f79b522d75ff1aa7d:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:3d6aed1746e6d222284ef096f68d3f37e693b88fa75b6f847beb2c08a47ab571:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:7bc70dd46ba15f290efa776bf498b4421026c861536f7e1c63973b14337de239:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:144e4f7f387d45741e8b56857aac815bd79564989ff39eba8fc3792b9c851de6:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:b79a32e953b1a5d16229e0a9f9a3c60c819a417e0e496b44b2cb7390f4bc2dc9:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:bcf51e3843a93488f899400d8cdcb864886f379be6331478ca6a3991fea2cfcd:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:0c4c32d0a9bab1f2c704a10e53d4fa0cd6234f87e5cbb338d8ad62d794190375:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:b58a0160015c1cdbab2c5fef2ac0559e47c65c8ca44d77dd09b4838432c2308c:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:d28f4448e54e1cc859e1329d719f699a6edd7b77870afcbbe544a5692dd82e4f:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:91c4e463803b1fd0052db1aaed1b0c3ac38e0ea3a68b5341a76c20cb1e223320:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:16976465ea99495fc6882e4cd5ee9709ae13b585a0803ee0984c343d614da760:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:1de376bf284dadeeeae69128e7a359084c08b9be4a9411279bbeaeecede48cf2:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:cb94b257ef1849b0594c0a405f37ff6e95b87ca642a9902f77ddfc7d046346d4:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:74009de8ede9424f387a9b77bcff48250d6efe9a3c4c71c272a066dcc6347f4c:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:01afe1a9cdc73f40d09f569c317e9ba8e6fe688beaf5a57f0102dc3d171884ce:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:7993d84dabb8efdc908e298b1cc54ea6ee7ea476f9347930fa52e8f45a3ec30b:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:2b4e3f46d7c779fea160b39bd25f497fb7ed609da4a883af95228e08f82e926a:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:6d8956d529a41996b54149f4b59266397aa960b3550f994c908134903a793145:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:c675bc5593bc24b4405a0a0a9defcb06e9558b11df6e0e2c74994f6be6f6af58:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:480b17d6c8901119b2e0f5fa605782e81fb0f9df97f1d06b2f43f1437b6b7e8f:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:d1f0c9129572ceef14c9cefb0c26e767fde6069a22bca45437c5afff31e928bf:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:e609d6ba97c4de29a1dd94a06b82b886770d4c20ec9f7df917df04f9a97afce4:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:6435b6263cf9dc0c8b58000dafcb20df365a674474374b73a5ebe488c3bae12c:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:080fcbce871dccad592ad76c754e3b699c1b2bf0fdf2ecee707af437502f62de:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:c2b8f3ee2071d812cf7c4343834bcc52864d858e4248345f24cc19747e700a03:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:436ab744c6ec7d816b9735c610f979c9f7e358bcb3ccff943802c9e063462608:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:fb1adc0b105a7c952fb3632d1da5758e1fb67bd1634c09a30df4fb3bab422c54:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:a2b41520370d77ba96c44318d6a44b2251b61a1f34dc76556ade08feb46b7a51:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:73532c9ed6cb2a0e697e9ac5cd5eae84e3482c6d62d1e6bee207bad95be048b8:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:876e2e2f281cdcc215be8a60387861cbd72492292fd3783ebbb52a4ed36dfba9:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:b5ef5b4577b65831e1c6e6e9d6d01e3b07963b6661f5956dbcba13c482d459c0:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:73532c9ed6cb2a0e697e9ac5cd5eae84e3482c6d62d1e6bee207bad95be048b8:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:1fb6632ad54c565a91497cd1e5cf6cabc2cba8ee42ced43703ebcd8f8a8520a6:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:36417b17e14e49d8720a5bf76752882a92057e85d8d08565195e5b6d20b921ee:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:00f2250a11bdaaf6e7d4de6355be9fcb26da38a741d323c8dfddf83f48edccf3:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:36da2e687c12db25e8833db69bbad74b86fd2219d3247b16830b908d059a7561:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:5cbda306c031ab56e0b82cf22131d32b618d2a7d8babe08b6fda11e8c1c6ca5e:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:3c40f3c5c8afd11abf6a0db716b9e8779d334315200e0234281183b9fd9d2044:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:0d9853eea1bcc661f21ed77a3eee0a1919e0735c10a635f6cce0c0537f3eafe6:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:3d8eea01934d78713e62bb1cc139484b4f9687eeb54c59ee5f2ca0ac228eba1c:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:ab389414e6704dbb4edea97fef4d8d0763e44fb9dede24cfeff0f14e378ae16b:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:b4962cfb4006bf88507d91f15bc8ecf305698f1f1a45273e5e12bb662fc6232f:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:0a6163eff6ddedd9f11a0b7b46ef78dd7f281ef9ab19b9caaa240eea4e0d3838:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:63b901e5c2fe45b490a7d70a851caca31686e833a4d48bed8add9270b33bf0d1:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:4da997846903701bf2668f2547203069361335fa7e50c609d982bd313404e269:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:9382564c6bac057544f9a757497222f3b52a1e9842650edee1123b057f222c6a:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:ee2f977a428745b362a4d23d6432b863ea3d940a161c1fe726a8a9e3e6dff71d:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:9dc42f6b0ca632dc91f7f0dfef37abab2d622781951e1fc46b7da4c8703d4937:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:9a262f618ce507cb4969ae6d900976b6b142c07037c79078c9de402e48fd7e95:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:2cc2406cbffeeec19c591712db4dfa6f4b98473aa2fc2ae9d709249f74d25908:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:09e15de6604a234cf6ec0e77efb91bff580fd1dbb6676533f88d3de9f7edc43e:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:9c447e53de271217b4ee416bd35ae0f525d4c56793142daf6168fab5f652c2d7:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:aacebcd49e60f3e5599e9d6445d56246128792b4827f9ab4b9d5c78c9f2e3ce8:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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

- Target: `dom:v1:3ffd98caeefc853087b80a757dc662f68023dbca7b56dc14453bf154d759aa8e:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[4]/a[1]/div[1]/svg[1]` (resolved)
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
  - Target: `dom:v1:cb94b257ef1849b0594c0a405f37ff6e95b87ca642a9902f77ddfc7d046346d4:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs
  - Target: `dom:v1:080fcbce871dccad592ad76c754e3b699c1b2bf0fdf2ecee707af437502f62de:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/space-register
  - Target: `dom:v1:480a25f950e1ec50c5bf772bb00952cf73b3ae493f7eea188a88c8fa48ec2b8c:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/covid-19-resources-and-services-your-language
  - Target: `dom:v1:144e4f7f387d45741e8b56857aac815bd79564989ff39eba8fc3792b9c851de6:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/events/mayors-christmas-carol-service-2023
  - Target: `dom:v1:d28f4448e54e1cc859e1329d719f699a6edd7b77870afcbbe544a5692dd82e4f:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/education-and-youth/schools-success/schools-success-mapped
  - Target: `dom:v1:84e396c522364a95a56489c2c9bf9c0560dccb5ca8380c972af195774590d7e8:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0
  - Target: `dom:v1:0d9853eea1bcc661f21ed77a3eee0a1919e0735c10a635f6cce0c0537f3eafe6:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://london.gov.uk/programmes-strategies/accessibility/accessible-comms-policy
  - Target: `dom:v1:86ba7c7dc0bec8f0158e79d4b521723913e849c7fa0c6c524fa82ed8298433f0:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/content/london-accessible-housing-register
  - Target: `dom:v1:3d6aed1746e6d222284ef096f68d3f37e693b88fa75b6f847beb2c08a47ab571:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment
  - Target: `dom:v1:d1f0c9129572ceef14c9cefb0c26e767fde6069a22bca45437c5afff31e928bf:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/events/mayors-christmas-carol-service-2024
  - Target: `dom:v1:91c4e463803b1fd0052db1aaed1b0c3ac38e0ea3a68b5341a76c20cb1e223320:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://london.gov.uk/programmes-strategies/education-and-youth/young-londoners/new-deal-young-people/find-resources-mentoring-programmes/mentoring-and-mental-health-support-programme-funding-2026-27
  - Target: `dom:v1:17e059f594d6f16b7033d446984e8bb60f131b9c42ecdbe97b422b5303b176f6:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns
  - Target: `dom:v1:9a262f618ce507cb4969ae6d900976b6b142c07037c79078c9de402e48fd7e95:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs
  - Target: `dom:v1:34ebc7d72d2baf6c3955ee525872b32044b09c945f3f57346de270f1d5c9685b:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/events/remembrance-day-service-2024
  - Target: `dom:v1:cb94b257ef1849b0594c0a405f37ff6e95b87ca642a9902f77ddfc7d046346d4:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-businesses
  - Target: `dom:v1:d7589c6f2fef6f1a4153e4ba0ca7f219b203e7a99ee823e95c8887d29c62f999:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT 2ee8b8 — https://homes.london.gov.uk/
  - Target: `dom:v1:69a4f54e1e3dcab6354918a132ec71ab19d491d8c758881ddc1a302a9f398586:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[4]/div[1]/div[1]/a[1]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.london.gov.uk/events/2016-03-18/find-your-london/find-your-london-festival-map
  - Target: `dom:v1:bcf51e3843a93488f899400d8cdcb864886f379be6331478ca6a3991fea2cfcd:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/julia-slay/register-of-interests
  - Target: `dom:v1:2b4e3f46d7c779fea160b39bd25f497fb7ed609da4a883af95228e08f82e926a:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time
  - Target: `dom:v1:3ffd98caeefc853087b80a757dc662f68023dbca7b56dc14453bf154d759aa8e:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant
  - Target: `dom:v1:ec552080e017c8093d7a2d36377312fbc559010ebd93b38cf4861c19b94d8f43:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there
  - Target: `dom:v1:193f7ca74347c551c0c7ead02ad3861305fa1482d8a748eaafee1d7b88e9bf93:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/
  - Target: `dom:v1:b0260bf08d7b55c294b8ae1f85849e9283b629b1cef3c3d9fcd2da1e9e9a5617:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/events/2016-03-18/find-your-london/find-your-london-festival-map
  - Target: `dom:v1:bcf51e3843a93488f899400d8cdcb864886f379be6331478ca6a3991fea2cfcd:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale
  - Target: `dom:v1:3d8eea01934d78713e62bb1cc139484b4f9687eeb54c59ee5f2ca0ac228eba1c:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
  - Target: `dom:v1:b5ef5b4577b65831e1c6e6e9d6d01e3b07963b6661f5956dbcba13c482d459c0:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities
  - Target: `dom:v1:436ab744c6ec7d816b9735c610f979c9f7e358bcb3ccff943802c9e063462608:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2ee8b8 — https://homes.london.gov.uk/
  - Target: `dom:v1:69a4f54e1e3dcab6354918a132ec71ab19d491d8c758881ddc1a302a9f398586:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[8]/div[1]/div[1]/a[1]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns
  - Target: `dom:v1:9a262f618ce507cb4969ae6d900976b6b142c07037c79078c9de402e48fd7e95:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/motions/blair-peach-and-cass-report
  - Target: `dom:v1:6435b6263cf9dc0c8b58000dafcb20df365a674474374b73a5ebe488c3bae12c:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-schools
  - Target: `dom:v1:fb4dbf69311eafb6072406b73e4e898e88d54bce59786527c34029809ef20a6f:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/events/mayors-christmas-carol-service-2024
  - Target: `dom:v1:91c4e463803b1fd0052db1aaed1b0c3ac38e0ea3a68b5341a76c20cb1e223320:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/mayors-office-policing-and-crime-mopac/mopac-guidance-and-resources/reporting-hate-crime
  - Target: `dom:v1:440f80a8876e14d984dbaa76bef7ad529d9a740e5472a93a03a60669bc946709:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/media-centre
  - Target: `dom:v1:c675bc5593bc24b4405a0a0a9defcb06e9558b11df6e0e2c74994f6be6f6af58:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://london.gov.uk/programmes-strategies/accessibility/accessible-comms-policy
  - Target: `dom:v1:86ba7c7dc0bec8f0158e79d4b521723913e849c7fa0c6c524fa82ed8298433f0:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/request-stop-conversion-premier-house
  - Target: `dom:v1:63b901e5c2fe45b490a7d70a851caca31686e833a4d48bed8add9270b33bf0d1:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time
  - Target: `dom:v1:3ffd98caeefc853087b80a757dc662f68023dbca7b56dc14453bf154d759aa8e:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-replacement-bus-shelter-highbury-grange
  - Target: `dom:v1:ab389414e6704dbb4edea97fef4d8d0763e44fb9dede24cfeff0f14e378ae16b:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/report-landlord-or-agent
  - Target: `dom:v1:1fb6632ad54c565a91497cd1e5cf6cabc2cba8ee42ced43703ebcd8f8a8520a6:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction
  - Target: `dom:v1:3c40f3c5c8afd11abf6a0db716b9e8779d334315200e0234281183b9fd9d2044:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/mayor-london/mayors-annual-report
  - Target: `dom:v1:6d8956d529a41996b54149f4b59266397aa960b3550f994c908134903a793145:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/publications/festival-ideas-workshop-findings
  - Target: `dom:v1:b5ef5b4577b65831e1c6e6e9d6d01e3b07963b6661f5956dbcba13c482d459c0:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall
  - Target: `dom:v1:09e15de6604a234cf6ec0e77efb91bff580fd1dbb6676533f88d3de9f7edc43e:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT 5c01ea — https://nationalcareers.service.gov.uk/
  - Target: `dom:v1:2c7ba3774c25eae5b061bfb2b039e9af66572e3a1f9d8844ca1e1e07635ddd7f:/html[1]/body[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/iframe[1]`
  - Only engine: axe (aria-allowed-attr)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
  - Frame-scoped: reported inside a nested document (#homepagevideo &gt; .ytmVideoInfoVideoTitle). Other engines may not scan frames, so their silence is not a missed detection.
- ACT afw4f7 — https://www.london.gov.uk/events/77-memorial-service-2023
  - Target: `dom:v1:0c4c32d0a9bab1f2c704a10e53d4fa0cd6234f87e5cbb338d8ad62d794190375:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/events/remembrance-day-service-2023
  - Target: `dom:v1:1de376bf284dadeeeae69128e7a359084c08b9be4a9411279bbeaeecede48cf2:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/report-landlord-or-agent
  - Target: `dom:v1:1fb6632ad54c565a91497cd1e5cf6cabc2cba8ee42ced43703ebcd8f8a8520a6:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/publications/reports-toolkits-and-best-practice-guides
  - Target: `dom:v1:73532c9ed6cb2a0e697e9ac5cd5eae84e3482c6d62d1e6bee207bad95be048b8:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support
  - Target: `dom:v1:fb1adc0b105a7c952fb3632d1da5758e1fb67bd1634c09a30df4fb3bab422c54:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs
  - Target: `dom:v1:080fcbce871dccad592ad76c754e3b699c1b2bf0fdf2ecee707af437502f62de:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting
  - Target: `dom:v1:9c447e53de271217b4ee416bd35ae0f525d4c56793142daf6168fab5f652c2d7:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT 97a4e1 — https://nationalcareers.service.gov.uk/
  - Target: `dom:v1:2c7ba3774c25eae5b061bfb2b039e9af66572e3a1f9d8844ca1e1e07635ddd7f:/html[1]/body[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/iframe[1]`
  - Only engine: axe (button-name)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
  - Frame-scoped: reported inside a nested document (#homepagevideo &gt; .ytmVideoInfoChannelAvatar). Other engines may not scan frames, so their silence is not a missed detection.
- ACT bc659a — https://london.gov.uk/programmes-strategies/arts-and-culture/find-out-whats-useful-culture-websites
  - Target: `dom:v1:6787c62eb757832753f243366557ada719192ec8c81b477ee36a5b016ac057ed:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/events/remembrance-service-2025
  - Target: `dom:v1:74009de8ede9424f387a9b77bcff48250d6efe9a3c4c71c272a066dcc6347f4c:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government
  - Target: `dom:v1:b463eda1f7fda38d9f7b1c63b4bae69f26f5244fad082447031190d0ca631af0:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/jobs-and-skills/find-adult-learning-providers-near-me
  - Target: `dom:v1:1945d1dd483a0139d5e6111c3077b5ad19444b6eac4f27f2d9263a05d200a77f:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT bc659a — https://london.gov.uk/programmes-strategies/mayors-office-policing-and-crime/services-we-fund/supporting-victims-and-witnesses
  - Target: `dom:v1:da87def536112bafd4870fde77b7e3e19faf7c9f8f15ad38c63ac83a23d689c5:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/step-free-access-rayners-lane-tube-station-request
  - Target: `dom:v1:9dc42f6b0ca632dc91f7f0dfef37abab2d622781951e1fc46b7da4c8703d4937:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities
  - Target: `dom:v1:436ab744c6ec7d816b9735c610f979c9f7e358bcb3ccff943802c9e063462608:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area
  - Target: `dom:v1:0a6163eff6ddedd9f11a0b7b46ef78dd7f281ef9ab19b9caaa240eea4e0d3838:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/non-road-mobile-machinery-register/login
  - Target: `dom:v1:73532c9ed6cb2a0e697e9ac5cd5eae84e3482c6d62d1e6bee207bad95be048b8:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/housing-and-land
  - Target: `dom:v1:8a2d7fbc6d1fb8b7b56ae5e299510fb4193ddbffe44d724c8b31c80694698f48:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/motions/banking-services
  - Target: `dom:v1:e609d6ba97c4de29a1dd94a06b82b886770d4c20ec9f7df917df04f9a97afce4:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://london.gov.uk/programmes-strategies/accessibility
  - Target: `dom:v1:373124caa6cf279c16898f4d53b3e0e923e8e0c5503d46cbf4de573d229acdff:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant
  - Target: `dom:v1:42e6aac77ace4b4c78de566b70440b08fa2f42d59854f840ae1d231ba72843b2:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/motions/banking-services
  - Target: `dom:v1:e609d6ba97c4de29a1dd94a06b82b886770d4c20ec9f7df917df04f9a97afce4:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale
  - Target: `dom:v1:3d8eea01934d78713e62bb1cc139484b4f9687eeb54c59ee5f2ca0ac228eba1c:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students
  - Target: `dom:v1:7993d84dabb8efdc908e298b1cc54ea6ee7ea476f9347930fa52e8f45a3ec30b:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service
  - Target: `dom:v1:acc791dbf1832a8129e2d466205412a5eb8241af1c103dea10e926a17bda49ce:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/motions/70th-anniversary-national-health-service
  - Target: `dom:v1:480b17d6c8901119b2e0f5fa605782e81fb0f9df97f1d06b2f43f1437b6b7e8f:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-restore-lost-southwark-police-officers
  - Target: `dom:v1:b4962cfb4006bf88507d91f15bc8ecf305698f1f1a45273e5e12bb662fc6232f:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london
  - Target: `dom:v1:56ad19d748a9b5eae347f81699d862a79eb4ff1d5d2b8c85bce1a6e582fdb985:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://london.gov.uk/programmes-strategies/accessibility
  - Target: `dom:v1:373124caa6cf279c16898f4d53b3e0e923e8e0c5503d46cbf4de573d229acdff:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/jobs-and-skills/mayors-construction-academy/register-interest
  - Target: `dom:v1:7ba3d96fb9e6a097aa3b5ed373ee293d2837c02ecb0e7f3ab7c93159c719e666:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here
  - Target: `dom:v1:a852eb5f642a9d28e575e5bb4d8cc9e28007630d9f8c47b2453414fd4ffb2953:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards
  - Target: `dom:v1:6d2a34b41e082ffea12ef557f7867df33c450b5318f96386b3c21d5cb6139813:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://homes.london.gov.uk/
  - Target: `dom:v1:69a4f54e1e3dcab6354918a132ec71ab19d491d8c758881ddc1a302a9f398586:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[2]/div[2]/ul[1]/li[3]/a[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/space-register
  - Target: `dom:v1:480a25f950e1ec50c5bf772bb00952cf73b3ae493f7eea188a88c8fa48ec2b8c:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners
  - Target: `dom:v1:e42b0b51c0d2f30646252e438afb3f3f9041e0cdad6319c61cfcd8858ca9c9af:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/content/london-accessible-housing-register
  - Target: `dom:v1:3d6aed1746e6d222284ef096f68d3f37e693b88fa75b6f847beb2c08a47ab571:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-increase-frequency-481-bus
  - Target: `dom:v1:00f2250a11bdaaf6e7d4de6355be9fcb26da38a741d323c8dfddf83f48edccf3:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction
  - Target: `dom:v1:4da997846903701bf2668f2547203069361335fa7e50c609d982bd313404e269:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0
  - Target: `dom:v1:a2b41520370d77ba96c44318d6a44b2251b61a1f34dc76556ade08feb46b7a51:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2ee8b8 — https://homes.london.gov.uk/
  - Target: `dom:v1:69a4f54e1e3dcab6354918a132ec71ab19d491d8c758881ddc1a302a9f398586:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[3]/div[1]/div[1]/a[1]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale
  - Target: `dom:v1:36da2e687c12db25e8833db69bbad74b86fd2219d3247b16830b908d059a7561:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting
  - Target: `dom:v1:9c447e53de271217b4ee416bd35ae0f525d4c56793142daf6168fab5f652c2d7:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley
  - Target: `dom:v1:36417b17e14e49d8720a5bf76752882a92057e85d8d08565195e5b6d20b921ee:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area
  - Target: `dom:v1:0a6163eff6ddedd9f11a0b7b46ef78dd7f281ef9ab19b9caaa240eea4e0d3838:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards
  - Target: `dom:v1:1ed866c59b0d28470ec236203802699c7ac83c066b1935ca901d6b1ac033fc8b:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT 2ee8b8 — https://homes.london.gov.uk/
  - Target: `dom:v1:69a4f54e1e3dcab6354918a132ec71ab19d491d8c758881ddc1a302a9f398586:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[9]/div[1]/div[1]/a[1]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT 2ee8b8 — https://homes.london.gov.uk/
  - Target: `dom:v1:69a4f54e1e3dcab6354918a132ec71ab19d491d8c758881ddc1a302a9f398586:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[5]/div[1]/div[1]/a[1]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0
  - Target: `dom:v1:c2b8f3ee2071d812cf7c4343834bcc52864d858e4248345f24cc19747e700a03:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-stop-conversion-premier-house
  - Target: `dom:v1:63b901e5c2fe45b490a7d70a851caca31686e833a4d48bed8add9270b33bf0d1:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services
  - Target: `dom:v1:dfe968735cc3fb610fa79afbbaf1aaf6bccc3e0e4594d2062f66879812fc3bab:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring
  - Target: `dom:v1:066b90fdb1bf327cfabf5abbf007a00dc606573f97c6ceece5861d4407db1a77:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://london.gov.uk/programmes-strategies/education-and-youth/healthy-early-years-london-and-healthy-schools-london/accessibility-statement-healthy-early-years-london-and-healthy-schools-london
  - Target: `dom:v1:eaf6ae52f381861436160d6d29c91db89e7b0f3165ea876a53987edc86895431:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT bc659a — https://london.gov.uk/programmes-strategies/education-and-youth/young-londoners/new-deal-young-people/find-resources-mentoring-programmes/mentoring-and-mental-health-support-programme-funding-2026-27
  - Target: `dom:v1:17e059f594d6f16b7033d446984e8bb60f131b9c42ecdbe97b422b5303b176f6:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/events/mayors-christmas-carol-service-2025
  - Target: `dom:v1:16976465ea99495fc6882e4cd5ee9709ae13b585a0803ee0984c343d614da760:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/boris-johnson/register-of-interests
  - Target: `dom:v1:7460196a48e005356e05dadebcbceee46f51efacf6a0bdcf648e575ce7523106:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already
  - Target: `dom:v1:7bc70dd46ba15f290efa776bf498b4421026c861536f7e1c63973b14337de239:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services
  - Target: `dom:v1:dfe968735cc3fb610fa79afbbaf1aaf6bccc3e0e4594d2062f66879812fc3bab:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/events/remembrance-service-2025
  - Target: `dom:v1:74009de8ede9424f387a9b77bcff48250d6efe9a3c4c71c272a066dcc6347f4c:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout
  - Target: `dom:v1:9382564c6bac057544f9a757497222f3b52a1e9842650edee1123b057f222c6a:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall
  - Target: `dom:v1:09e15de6604a234cf6ec0e77efb91bff580fd1dbb6676533f88d3de9f7edc43e:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support
  - Target: `dom:v1:fb1adc0b105a7c952fb3632d1da5758e1fb67bd1634c09a30df4fb3bab422c54:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/mayor-london/mayors-annual-report
  - Target: `dom:v1:6d8956d529a41996b54149f4b59266397aa960b3550f994c908134903a793145:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online
  - Target: `dom:v1:9dba10fb22cc9adb2db5ade32449c34d073c401c6a8adc0f79b522d75ff1aa7d:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/jobs-and-skills/find-adult-learning-providers-near-me
  - Target: `dom:v1:1945d1dd483a0139d5e6111c3077b5ad19444b6eac4f27f2d9263a05d200a77f:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/motions/70th-anniversary-national-health-service
  - Target: `dom:v1:480b17d6c8901119b2e0f5fa605782e81fb0f9df97f1d06b2f43f1437b6b7e8f:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-increase-frequency-481-bus
  - Target: `dom:v1:00f2250a11bdaaf6e7d4de6355be9fcb26da38a741d323c8dfddf83f48edccf3:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/housing-and-land
  - Target: `dom:v1:8a2d7fbc6d1fb8b7b56ae5e299510fb4193ddbffe44d724c8b31c80694698f48:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant
  - Target: `dom:v1:42e6aac77ace4b4c78de566b70440b08fa2f42d59854f840ae1d231ba72843b2:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT 2ee8b8 — https://homes.london.gov.uk/
  - Target: `dom:v1:69a4f54e1e3dcab6354918a132ec71ab19d491d8c758881ddc1a302a9f398586:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[7]/div[1]/div[1]/a[1]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.london.gov.uk/motions/blair-peach-and-cass-report
  - Target: `dom:v1:6435b6263cf9dc0c8b58000dafcb20df365a674474374b73a5ebe488c3bae12c:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall
  - Target: `dom:v1:2cc2406cbffeeec19c591712db4dfa6f4b98473aa2fc2ae9d709249f74d25908:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards
  - Target: `dom:v1:1ed866c59b0d28470ec236203802699c7ac83c066b1935ca901d6b1ac033fc8b:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT bc659a — https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/finding-building-or-land
  - Target: `dom:v1:eb94a853a5fb384703a835570214219dfcdc1a95f88c9f3b356f3ef6ebf617af:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/publications/reports-toolkits-and-best-practice-guides
  - Target: `dom:v1:73532c9ed6cb2a0e697e9ac5cd5eae84e3482c6d62d1e6bee207bad95be048b8:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale
  - Target: `dom:v1:36da2e687c12db25e8833db69bbad74b86fd2219d3247b16830b908d059a7561:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion
  - Target: `dom:v1:aacebcd49e60f3e5599e9d6445d56246128792b4827f9ab4b9d5c78c9f2e3ce8:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/heidi-alexander/register-of-interests
  - Target: `dom:v1:01afe1a9cdc73f40d09f569c317e9ba8e6fe688beaf5a57f0102dc3d171884ce:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0
  - Target: `dom:v1:0d9853eea1bcc661f21ed77a3eee0a1919e0735c10a635f6cce0c0537f3eafe6:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout
  - Target: `dom:v1:9382564c6bac057544f9a757497222f3b52a1e9842650edee1123b057f222c6a:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/events/mayors-christmas-carol-service-2023
  - Target: `dom:v1:d28f4448e54e1cc859e1329d719f699a6edd7b77870afcbbe544a5692dd82e4f:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/events/mayors-christmas-carol-service-2025
  - Target: `dom:v1:16976465ea99495fc6882e4cd5ee9709ae13b585a0803ee0984c343d614da760:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/events/77-memorial-service-2024
  - Target: `dom:v1:b58a0160015c1cdbab2c5fef2ac0559e47c65c8ca44d77dd09b4838432c2308c:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/volunteering/search/
  - Target: `dom:v1:a1783f16489da589dc90055aab49d658971eaac698395b852678ec4d1bf4fa0c:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT 5c01ea — https://nationalcareers.service.gov.uk/
  - Target: `dom:v1:2c7ba3774c25eae5b061bfb2b039e9af66572e3a1f9d8844ca1e1e07635ddd7f:/html[1]/body[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/div[1]/iframe[1]`
  - Only engine: axe (aria-prohibited-attr)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
  - Frame-scoped: reported inside a nested document (#homepagevideo &gt; #movie_player). Other engines may not scan frames, so their silence is not a missed detection.
- ACT afw4f7 — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/non-road-mobile-machinery-register/login
  - Target: `dom:v1:73532c9ed6cb2a0e697e9ac5cd5eae84e3482c6d62d1e6bee207bad95be048b8:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs
  - Target: `dom:v1:34ebc7d72d2baf6c3955ee525872b32044b09c945f3f57346de270f1d5c9685b:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards
  - Target: `dom:v1:6d2a34b41e082ffea12ef557f7867df33c450b5318f96386b3c21d5cb6139813:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT bc659a — https://london.gov.uk/programmes-strategies/mayors-office-policing-and-crime/services-we-fund/supporting-victims-and-witnesses
  - Target: `dom:v1:da87def536112bafd4870fde77b7e3e19faf7c9f8f15ad38c63ac83a23d689c5:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant
  - Target: `dom:v1:ec552080e017c8093d7a2d36377312fbc559010ebd93b38cf4861c19b94d8f43:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/events/remembrance-day-service-2023
  - Target: `dom:v1:1de376bf284dadeeeae69128e7a359084c08b9be4a9411279bbeaeecede48cf2:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-businesses
  - Target: `dom:v1:d7589c6f2fef6f1a4153e4ba0ca7f219b203e7a99ee823e95c8887d29c62f999:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall
  - Target: `dom:v1:2cc2406cbffeeec19c591712db4dfa6f4b98473aa2fc2ae9d709249f74d25908:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/events/77-memorial-service-2024
  - Target: `dom:v1:b58a0160015c1cdbab2c5fef2ac0559e47c65c8ca44d77dd09b4838432c2308c:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service
  - Target: `dom:v1:acc791dbf1832a8129e2d466205412a5eb8241af1c103dea10e926a17bda49ce:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT 2ee8b8 — https://homes.london.gov.uk/
  - Target: `dom:v1:69a4f54e1e3dcab6354918a132ec71ab19d491d8c758881ddc1a302a9f398586:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/a[1]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.london.gov.uk/julia-slay/register-of-interests
  - Target: `dom:v1:2b4e3f46d7c779fea160b39bd25f497fb7ed609da4a883af95228e08f82e926a:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/volunteering/search/
  - Target: `dom:v1:a1783f16489da589dc90055aab49d658971eaac698395b852678ec4d1bf4fa0c:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams
  - Target: `dom:v1:5cbda306c031ab56e0b82cf22131d32b618d2a7d8babe08b6fda11e8c1c6ca5e:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery
  - Target: `dom:v1:876e2e2f281cdcc215be8a60387861cbd72492292fd3783ebbb52a4ed36dfba9:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services
  - Target: `dom:v1:451d64f5065d8b4f0014820aec47f6ab51382f4c4499389fc3336528f005606b:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there
  - Target: `dom:v1:193f7ca74347c551c0c7ead02ad3861305fa1482d8a748eaafee1d7b88e9bf93:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/heidi-alexander/register-of-interests
  - Target: `dom:v1:01afe1a9cdc73f40d09f569c317e9ba8e6fe688beaf5a57f0102dc3d171884ce:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners
  - Target: `dom:v1:e42b0b51c0d2f30646252e438afb3f3f9041e0cdad6319c61cfcd8858ca9c9af:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/finding-building-or-land
  - Target: `dom:v1:eb94a853a5fb384703a835570214219dfcdc1a95f88c9f3b356f3ef6ebf617af:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0
  - Target: `dom:v1:c2b8f3ee2071d812cf7c4343834bcc52864d858e4248345f24cc19747e700a03:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://london.gov.uk/programmes-strategies/arts-and-culture/find-out-whats-useful-culture-websites
  - Target: `dom:v1:6787c62eb757832753f243366557ada719192ec8c81b477ee36a5b016ac057ed:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT 2ee8b8 — https://homes.london.gov.uk/
  - Target: `dom:v1:69a4f54e1e3dcab6354918a132ec71ab19d491d8c758881ddc1a302a9f398586:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[2]/div[1]/div[1]/a[1]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund
  - Target: `dom:v1:4ce3407cf6d63211c9bf318b6ad6d7b53c6452d0bd6513d8fb888e4593dd128d:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/events/77-memorial-service-2023
  - Target: `dom:v1:0c4c32d0a9bab1f2c704a10e53d4fa0cd6234f87e5cbb338d8ad62d794190375:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://london.gov.uk/programmes-strategies/accessibility-statement-talk-london
  - Target: `dom:v1:093c6441990be30af6fc63077d67ef1e0be41d7538f43a5290e25df25eb155db:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/boris-johnson/register-of-interests
  - Target: `dom:v1:7460196a48e005356e05dadebcbceee46f51efacf6a0bdcf648e575ce7523106:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online
  - Target: `dom:v1:9dba10fb22cc9adb2db5ade32449c34d073c401c6a8adc0f79b522d75ff1aa7d:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/volunteering/resources-organisations-social-enterprises-and-charities/changes-team-london-volunteering-website-faqs
  - Target: `dom:v1:2eed8205a9a1145950e6989e90a73f70627ea3d29dd05aa94aa7eb47fb93f620:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/step-free-access-rayners-lane-tube-station-request
  - Target: `dom:v1:9dc42f6b0ca632dc91f7f0dfef37abab2d622781951e1fc46b7da4c8703d4937:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction
  - Target: `dom:v1:4da997846903701bf2668f2547203069361335fa7e50c609d982bd313404e269:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams
  - Target: `dom:v1:5cbda306c031ab56e0b82cf22131d32b618d2a7d8babe08b6fda11e8c1c6ca5e:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://london.gov.uk/programmes-strategies/accessibility-statement-talk-london
  - Target: `dom:v1:093c6441990be30af6fc63077d67ef1e0be41d7538f43a5290e25df25eb155db:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery
  - Target: `dom:v1:876e2e2f281cdcc215be8a60387861cbd72492292fd3783ebbb52a4ed36dfba9:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/education-and-youth/schools-success/schools-success-mapped
  - Target: `dom:v1:84e396c522364a95a56489c2c9bf9c0560dccb5ca8380c972af195774590d7e8:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley
  - Target: `dom:v1:36417b17e14e49d8720a5bf76752882a92057e85d8d08565195e5b6d20b921ee:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government
  - Target: `dom:v1:b463eda1f7fda38d9f7b1c63b4bae69f26f5244fad082447031190d0ca631af0:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here
  - Target: `dom:v1:a852eb5f642a9d28e575e5bb4d8cc9e28007630d9f8c47b2453414fd4ffb2953:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/covid-19-resources-and-services-your-language
  - Target: `dom:v1:144e4f7f387d45741e8b56857aac815bd79564989ff39eba8fc3792b9c851de6:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://london.gov.uk/programmes-strategies/communities-and-social-justice/help-cost-living/income-and-budgeting/debt-help/where-find-debt-advice
  - Target: `dom:v1:f459e605bb6cb7f5b00577152605b47d4e073e1c8c25219119e3a1e2b6937101:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT bc659a — https://london.gov.uk/programmes-strategies/communities-and-social-justice/help-cost-living/income-and-budgeting/debt-help/where-find-debt-advice
  - Target: `dom:v1:f459e605bb6cb7f5b00577152605b47d4e073e1c8c25219119e3a1e2b6937101:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://homes.london.gov.uk/
  - Target: `dom:v1:69a4f54e1e3dcab6354918a132ec71ab19d491d8c758881ddc1a302a9f398586:/html[1]/body[1]/div[3]/footer[1]/div[1]/div[1]/div[2]/div[2]/ul[1]/li[2]/a[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund
  - Target: `dom:v1:4ce3407cf6d63211c9bf318b6ad6d7b53c6452d0bd6513d8fb888e4593dd128d:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-replacement-bus-shelter-highbury-grange
  - Target: `dom:v1:ab389414e6704dbb4edea97fef4d8d0763e44fb9dede24cfeff0f14e378ae16b:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://london.gov.uk/programmes-strategies/education-and-youth/healthy-early-years-london-and-healthy-schools-london/accessibility-statement-healthy-early-years-london-and-healthy-schools-london
  - Target: `dom:v1:eaf6ae52f381861436160d6d29c91db89e7b0f3165ea876a53987edc86895431:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already
  - Target: `dom:v1:7bc70dd46ba15f290efa776bf498b4421026c861536f7e1c63973b14337de239:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/mayors-office-policing-and-crime-mopac/mopac-guidance-and-resources/reporting-hate-crime
  - Target: `dom:v1:440f80a8876e14d984dbaa76bef7ad529d9a740e5472a93a03a60669bc946709:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT 2ee8b8 — https://homes.london.gov.uk/
  - Target: `dom:v1:69a4f54e1e3dcab6354918a132ec71ab19d491d8c758881ddc1a302a9f398586:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[6]/div[1]/div[1]/a[1]`
  - Only engine: axe (label-content-name-mismatch)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access — a candidate for review.
  - No comparable rule: AccessLint.
- ACT afw4f7 — https://www.london.gov.uk/safer-roads-request-chiswick
  - Target: `dom:v1:ee2f977a428745b362a4d23d6432b863ea3d940a161c1fe726a8a9e3e6dff71d:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-schools
  - Target: `dom:v1:fb4dbf69311eafb6072406b73e4e898e88d54bce59786527c34029809ef20a6f:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0
  - Target: `dom:v1:a2b41520370d77ba96c44318d6a44b2251b61a1f34dc76556ade08feb46b7a51:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services
  - Target: `dom:v1:451d64f5065d8b4f0014820aec47f6ab51382f4c4499389fc3336528f005606b:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/
  - Target: `dom:v1:b0260bf08d7b55c294b8ae1f85849e9283b629b1cef3c3d9fcd2da1e9e9a5617:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/jobs-and-skills/mayors-construction-academy/register-interest
  - Target: `dom:v1:7ba3d96fb9e6a097aa3b5ed373ee293d2837c02ecb0e7f3ab7c93159c719e666:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/defending-londons-postal-service
  - Target: `dom:v1:b79a32e953b1a5d16229e0a9f9a3c60c819a417e0e496b44b2cb7390f4bc2dc9:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion
  - Target: `dom:v1:aacebcd49e60f3e5599e9d6445d56246128792b4827f9ab4b9d5c78c9f2e3ce8:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring
  - Target: `dom:v1:066b90fdb1bf327cfabf5abbf007a00dc606573f97c6ceece5861d4407db1a77:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/request-restore-lost-southwark-police-officers
  - Target: `dom:v1:b4962cfb4006bf88507d91f15bc8ecf305698f1f1a45273e5e12bb662fc6232f:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students
  - Target: `dom:v1:7993d84dabb8efdc908e298b1cc54ea6ee7ea476f9347930fa52e8f45a3ec30b:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/volunteering/resources-organisations-social-enterprises-and-charities/changes-team-london-volunteering-website-faqs
  - Target: `dom:v1:2eed8205a9a1145950e6989e90a73f70627ea3d29dd05aa94aa7eb47fb93f620:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/coronavirus-updates-and-guidance
  - Target: `dom:v1:9daded3ef7cf1d48395c32508699d87a35dd331ac3f98d9491aca4e7309a2f59:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction
  - Target: `dom:v1:3c40f3c5c8afd11abf6a0db716b9e8779d334315200e0234281183b9fd9d2044:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT bc659a — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/coronavirus-updates-and-guidance
  - Target: `dom:v1:9daded3ef7cf1d48395c32508699d87a35dd331ac3f98d9491aca4e7309a2f59:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: ALFA, Equal Access, AccessLint — a candidate for review.
- ACT afw4f7 — https://www.london.gov.uk/safer-roads-request-chiswick
  - Target: `dom:v1:ee2f977a428745b362a4d23d6432b863ea3d940a161c1fe726a8a9e3e6dff71d:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment
  - Target: `dom:v1:d1f0c9129572ceef14c9cefb0c26e767fde6069a22bca45437c5afff31e928bf:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london
  - Target: `dom:v1:56ad19d748a9b5eae347f81699d862a79eb4ff1d5d2b8c85bce1a6e582fdb985:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/media-centre
  - Target: `dom:v1:c675bc5593bc24b4405a0a0a9defcb06e9558b11df6e0e2c74994f6be6f6af58:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://www.london.gov.uk/defending-londons-postal-service
  - Target: `dom:v1:b79a32e953b1a5d16229e0a9f9a3c60c819a417e0e496b44b2cb7390f4bc2dc9:/html[1]/body[1]/div[4]/div[1]/footer[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[3]/a[1]/div[1]/svg[1]/title[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA.

### Native rules without an ACT mapping

These rules cannot be compared across engines yet. An engine that stays silent on an unmapped rule is not evidence that it passed.

| Engine | Native rule | Observations |
|---|---|---:|
| AccessLint | `landmarks/region` | 68 |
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
| axe | `aria-dialog-name` | 2 |
| axe | `meta-viewport-large` | 2 |
| AccessLint | `adaptable/list-children` | 1 |
| AccessLint | `labels-and-names/label-content-mismatch` | 1 |
| … | 2 more engine/rule pairs | |

### Target disagreements

- act:afw4f7 on https://www.london.gov.uk/events/remembrance-day-service-2024: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/covid-19-resources-and-services-your-language: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/events/mayors-christmas-carol-service-2023: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/content/london-accessible-housing-register: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/events/mayors-christmas-carol-service-2024: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:2ee8b8 on https://homes.london.gov.uk/: 9 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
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
- Findings: 138 across 130 resolved target(s)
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
- Findings: 130 across 64 resolved target(s)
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
- Findings: 9 across 9 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `label-content-name-mismatch` (verified) | 9 |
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

- Previous correlated issues: 101
- Current correlated issues: 67
- Persisting: 0
- Changed evidence (same page element, document changed): 67
- Newly observed: 0
- Not observed in this run: 34 (this is not the same as fixed)

### Comparison conditions that changed

- mapping-data-change: ACT registry 2026-11-20T19:19:10.807Z -> 2026-11-23T14:04:19.263Z

### Not observed in this run

These findings were correlated previously and are absent now. Absence can come from a page change, an engine change, a mapping change or an execution-condition change; it does not by itself mean the problem was fixed.

- act:2ee8b8 — https://homes.london.gov.uk/ (`dom:v1:ae50b7c2fb899e888b5e4331beefbb23e6a185d13fa66d1005002b6ad17679c8:/html[1]/body[1]/main[1]/div[3]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]`)
- act:2ee8b8 — https://homes.london.gov.uk/ (`dom:v1:ae50b7c2fb899e888b5e4331beefbb23e6a185d13fa66d1005002b6ad17679c8:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/a[1]`)
- act:2ee8b8 — https://homes.london.gov.uk/ (`dom:v1:ae50b7c2fb899e888b5e4331beefbb23e6a185d13fa66d1005002b6ad17679c8:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[2]/div[1]/div[1]/a[1]`)
- act:2ee8b8 — https://homes.london.gov.uk/ (`dom:v1:ae50b7c2fb899e888b5e4331beefbb23e6a185d13fa66d1005002b6ad17679c8:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[3]/div[1]/div[1]/a[1]`)
- act:2ee8b8 — https://homes.london.gov.uk/ (`dom:v1:ae50b7c2fb899e888b5e4331beefbb23e6a185d13fa66d1005002b6ad17679c8:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[4]/div[1]/div[1]/a[1]`)
- act:2ee8b8 — https://homes.london.gov.uk/ (`dom:v1:ae50b7c2fb899e888b5e4331beefbb23e6a185d13fa66d1005002b6ad17679c8:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[5]/div[1]/div[1]/a[1]`)
- act:2ee8b8 — https://homes.london.gov.uk/ (`dom:v1:ae50b7c2fb899e888b5e4331beefbb23e6a185d13fa66d1005002b6ad17679c8:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[6]/div[1]/div[1]/a[1]`)
- act:2ee8b8 — https://homes.london.gov.uk/ (`dom:v1:ae50b7c2fb899e888b5e4331beefbb23e6a185d13fa66d1005002b6ad17679c8:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[7]/div[1]/div[1]/a[1]`)
- act:2ee8b8 — https://homes.london.gov.uk/ (`dom:v1:ae50b7c2fb899e888b5e4331beefbb23e6a185d13fa66d1005002b6ad17679c8:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[8]/div[1]/div[1]/a[1]`)
- act:2ee8b8 — https://homes.london.gov.uk/ (`dom:v1:ae50b7c2fb899e888b5e4331beefbb23e6a185d13fa66d1005002b6ad17679c8:/html[1]/body[1]/main[1]/div[4]/div[1]/div[1]/div[2]/div[1]/div[9]/div[1]/div[1]/a[1]`)
- act:bc659a — https://london.gov.uk/programmes-strategies/accessibility-statement-talk-london (`dom:v1:4810c3cbf78a056141747bf0d471f91d2822fa04cf1bf2e802bce62df44bd469:/html[1]/head[1]/meta[6]`)
- act:bc659a — https://london.gov.uk/programmes-strategies/accessibility/accessible-comms-policy (`dom:v1:499d5ea83d95ac982f15aed526bf108dfd34e7e7652cc194a3bb55a4680c1967:/html[1]/head[1]/meta[6]`)
- act:bc659a — https://london.gov.uk/programmes-strategies/accessibility (`dom:v1:d00b7db5d0be9c46decc985c40b8b2da58be76856bbd0bde7b6f0ef299674bca:/html[1]/head[1]/meta[6]`)
- act:bc659a — https://london.gov.uk/programmes-strategies/arts-and-culture/find-out-whats-useful-culture-websites (`dom:v1:eb1b6df4f08fddeae53002fd3bfe623d5dbf2449cbce34c9eb9c610436926a34:/html[1]/head[1]/meta[6]`)
- act:bc659a — https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/finding-building-or-land (`dom:v1:831c3ee9fb76ec07c932018beb11f1ce24c4d7515d92abdc9eece7b95f8f593b:/html[1]/head[1]/meta[6]`)
- act:bc659a — https://london.gov.uk/programmes-strategies/arts-and-culture/space-culture/help-resources-and-guidance/space-register (`dom:v1:6126c546ba1708b0fe728f163964df0c581fa1419cd3765efe5ab58070a2fa3c:/html[1]/head[1]/meta[6]`)
- act:bc659a — https://london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services (`dom:v1:2cada0d3fc8d68fde3ddbe4a1cae67d28dbb481dd1aac3c26957875700ab8c35:/html[1]/head[1]/meta[6]`)
- act:bc659a — https://london.gov.uk/programmes-strategies/communities-and-social-justice/help-cost-living/income-and-budgeting/debt-help/where-find-debt-advice (`dom:v1:bf2c1a9d6156bf19dd3065d6845a8150ccd1bd9afbccccc7fa7864c50bb2ed66:/html[1]/head[1]/meta[6]`)
- act:bc659a — https://london.gov.uk/programmes-strategies/education-and-youth/healthy-early-years-london-and-healthy-schools-london/accessibility-statement-healthy-early-years-london-and-healthy-schools-london (`dom:v1:98c0f32bc4512d190ba6cd7afa21e52ca7a16c0577cb548ad0f4bb1892be093f:/html[1]/head[1]/meta[6]`)
- act:bc659a — https://london.gov.uk/programmes-strategies/education-and-youth/young-londoners/new-deal-young-people/find-resources-mentoring-programmes/mentoring-and-mental-health-support-programme-funding-2026-27 (`dom:v1:080594a344bdf5daf935068e352a742e3bf12a0fa32eec1571ee5e428748a515:/html[1]/head[1]/meta[6]`)
- act:bc659a — https://london.gov.uk/programmes-strategies/mayors-office-policing-and-crime/services-we-fund/supporting-victims-and-witnesses (`dom:v1:a9e606813e68e95e7315bd43dc8dc49bc43d712d834bb3e9b1f11d43126eb36c:/html[1]/head[1]/meta[6]`)
- act:bc659a — https://www.london.gov.uk/programmes-strategies/communities-and-social-justice/european-londoners-hub/advice-and-support-services (`dom:v1:a251c03f75b4f0987cfd1e72aed555a07a66e8e0dd10e810c4e7d5095f09df5e:/html[1]/head[1]/meta[6]`)
- act:bc659a — https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-businesses (`dom:v1:6ddd4d050d266280fd7c921a637cfbb405f065a2e3e1c98182b03b0670bc4c3a:/html[1]/head[1]/meta[6]`)
- act:bc659a — https://www.london.gov.uk/programmes-strategies/education-and-youth/preparing-young-people-workplace/register-your-interest-schools (`dom:v1:67f489ad569a821dc988cd6fc856f2be32eb38fa716b12f003bbb57221386b55:/html[1]/head[1]/meta[6]`)
- act:bc659a — https://www.london.gov.uk/programmes-strategies/education-and-youth/schools-success/schools-success-mapped (`dom:v1:5a2464351dc67781b6c04cb15223981bf15c5d08c498be5af3bca334e984be5f:/html[1]/head[1]/meta[6]`)
- act:bc659a — https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/net-zero-energy/warm-homes-local-grant (`dom:v1:fe3a3c162f50617a4188b12fd64ee9a8b99580d2f8c1200e8ff95b5a2e530a08:/html[1]/head[1]/meta[6]`)
- act:bc659a — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/coronavirus-updates-and-guidance (`dom:v1:9b7a6e5fc73e09f961b6708e98212e73028a99b1166fff1c5f3d4cc6d13faa72:/html[1]/head[1]/meta[6]`)
- act:bc659a — https://www.london.gov.uk/programmes-strategies/health-and-wellbeing/london-healthy-workplace-award/about-london-healthy-workplace-award/register-your-interest-london-healthy-workplace-awards (`dom:v1:f96db87133f5b2d8d1bd854715766d3f2a5e3783299a532b8fc9d4174d754b63:/html[1]/head[1]/meta[6]`)
- act:bc659a — https://www.london.gov.uk/programmes-strategies/housing-and-land (`dom:v1:cce39aaed799659bcf0fa9d24b55600ed158c33d5adfb0b59fecaa515ed85f14:/html[1]/head[1]/meta[6]`)
- act:bc659a — https://www.london.gov.uk/programmes-strategies/jobs-and-skills/find-adult-learning-providers-near-me (`dom:v1:d37a1502973496677dd4a4f0d723b02ae6b1c4ab0781da4a178bd974b7a66d34:/html[1]/head[1]/meta[6]`)
- act:bc659a — https://www.london.gov.uk/programmes-strategies/jobs-and-skills/mayors-construction-academy/register-interest (`dom:v1:76fa7647c03868a23a6daf89f12f4271ef2842f94bdc24755324d569afb4852e:/html[1]/head[1]/meta[6]`)
- act:bc659a — https://www.london.gov.uk/programmes-strategies/mayors-office-policing-and-crime-mopac/mopac-guidance-and-resources/reporting-hate-crime (`dom:v1:c3acbb70306ef9a88f1c3075c991f06914cb212228254562e9ae88aa4172f4a1:/html[1]/head[1]/meta[6]`)
- act:bc659a — https://www.london.gov.uk/programmes-strategies/volunteering/resources-organisations-social-enterprises-and-charities/changes-team-london-volunteering-website-faqs (`dom:v1:1f363165a3cd447a85177240073d30609bbaf0244f4ef81b69ad78ef3c49bbfa:/html[1]/head[1]/meta[6]`)
- act:bc659a — https://www.london.gov.uk/programmes-strategies/volunteering/search/ (`dom:v1:30d30440e75e38f020f11c00d787b4bfeab1e2e82f6873173435ed47a6aba772:/html[1]/head[1]/meta[6]`)

### Same element, changed evidence

- text-alternative — https://consultations.tfl.gov.uk/buses/436-452: source-page-change, mapping-data-change
- act:b4f0c3 — https://consultations.tfl.gov.uk/buses/436-452: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/boris-johnson/register-of-interests: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/city-hall-blog/applying-government-service-standard-london-boroughs: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/city-hall-blog/digital-service-standard-local-government: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/city-hall-blog/do-you-have-rogue-landlord-find-out-here: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/city-hall-blog/find-out-how-our-empty-land-being-used-benefit-londoners: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/city-hall-blog/finding-ways-get-more-women-cleantech-and-keep-them-there: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/city-hall-blog/grenfell-tower-national-memorial-service: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/city-hall-blog/how-register-covid-summer-food-fund: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/city-hall-blog/im-committed-improving-mental-health-services-london: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/city-hall-blog/step-outside-and-find-your-london-spring: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/city-hall-blog/where-find-best-londons-culture-online: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/content/london-accessible-housing-register: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/could-you-please-confirm-if-we-need-apply-map-quality-mark-construction-provision-if-it-already: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/covid-19-resources-and-services-your-language: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/defending-londons-postal-service: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/events/2016-03-18/find-your-london/find-your-london-festival-map: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/events/77-memorial-service-2023: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/events/77-memorial-service-2024: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/events/mayors-christmas-carol-service-2023: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/events/mayors-christmas-carol-service-2024: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/events/mayors-christmas-carol-service-2025: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/events/remembrance-day-service-2023: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/events/remembrance-day-service-2024: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/events/remembrance-service-2025: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/heidi-alexander/register-of-interests: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/investigation-request-metropolitan-police-actions-against-university-london-students: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/julia-slay/register-of-interests: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/mayor-london/mayors-annual-report: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/media-centre: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/motions/70th-anniversary-national-health-service: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/motions/backing-age-uks-campaign-fully-reinstate-winter-fuel-payment: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/motions/banking-services: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/motions/blair-peach-and-cass-report: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/motions/child-and-adolescent-mental-health-services-camhs: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities-0: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/motions/coroner-report-cycling-fatalities: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0/renew-support: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/energy/renew-0: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/non-road-mobile-machinery-register/login: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/programmes-and-strategies/environment-and-climate-change/pollution-and-air-quality/nrmm/accessibility-statement-non-road-mobile-machinery: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/publications/festival-ideas-workshop-findings: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/publications/reports-toolkits-and-best-practice-guides: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/report-landlord-or-agent: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/request-halt-tfl-consultation-bus-stops-bromley: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/request-increase-frequency-481-bus: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/request-increase-number-bus-countdown-indicators-greyhound-lane-and-streatham-vale: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/request-increased-police-numbers-and-local-safer-neighbourhood-teams: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/request-pedestrian-crossing-tulse-hill-and-brixton-water-junction: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale-0: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/request-reduce-speed-limit-roehampton-vale: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/request-replacement-bus-shelter-highbury-grange: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/request-restore-lost-southwark-police-officers: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/request-review-how-control-vehicle-speeds-clapham-common-area: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/request-stop-conversion-premier-house: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/request-traffic-lights-charterhouse-street-junction: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/request-traffic-safety-measures-and-around-redbridge-roundabout: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/safer-roads-request-chiswick: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/step-free-access-rayners-lane-tube-station-request: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/traffic-review-request-junction-a20-and-a205-following-safety-concerns: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/accessibility-city-hall: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/how-find-city-hall: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/who-we-are/what-london-assembly-does/assembly-members/publications-tom-copley/centre-stage-report-supporting: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/who-we-are/what-london-assembly-does/london-assembly-publications/london-stalling-reducing-traffic-congestion: source-page-change, mapping-data-change
- act:7d6734 — https://www.london.gov.uk/who-we-are/what-london-assembly-does/questions-mayor/accessibility-statement-mayors-question-time: source-page-change, mapping-data-change
