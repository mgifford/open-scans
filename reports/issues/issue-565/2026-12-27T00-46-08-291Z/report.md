# Scan Report: https://www.hamilton.ca/

- Issue: https://github.com/mgifford/open-scans/issues/565
- Submitted by: mgifford
- Scanned at: 2026-12-27T00:44:38.545Z
- Engines requested: axe, Equal Access
- Engines executed: axe, Equal Access
- Observed engine versions: axe 4.14.1, Equal Access 4.0.36
## What these findings are

Automated findings are potential accessibility issues, not a complete assessment of WCAG conformance.
More reported findings do not necessarily indicate better testing. Some findings require human review,
and some may be advisories or incorrect results.

- Engine observations: 323
- Unique reported occurrences: 323
- Unique remediation opportunities: 19
- Reported potential failures: 323
- Advisories: 0
- Findings needing review: 0
- Unresolved observations: 315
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

- Scan duration: 16.6 minutes
- Total URLs submitted: 50
- Accepted public URLs: 50
- Rejected URLs: 0
- 🎨 **Accessibility personalization (CSS media queries):**
  - 🌙 Dark mode: None of the scanned URLs support `prefers-color-scheme: dark`
  - ⚡ **Reduced motion:** 50 of 50 URLs (100%) support `prefers-reduced-motion: reduce`
  - 🔍 High contrast: None of the scanned URLs support `prefers-contrast: more`
  - 🖥️ Forced colors: None of the scanned URLs support `forced-colors: active`
  - 🪟 Reduced transparency: None of the scanned URLs support `prefers-reduced-transparency: reduce`
- ALFA outcomes: 0 passed, 0 failed, 0 cantTell, 0 inapplicable
- axe outcomes: 25758 passed, 72 failed, 123 cantTell, 2401 inapplicable
- Equal Access outcomes: 67985 passed, 251 failed (251 unique, 0 duplicate), 1989 cantTell, 0 inapplicable
- Equal Access items to review (not failures): 1581 across 15 rule(s): style_focus_visible (1126), text_block_heading (191), element_tabbable_unobscured (60), style_color_misuse (50), style_highcontrast_visible (50), …
- AccessLint outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- Sa11y outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 warnings, 0 cantTell, 0 inapplicable
- Reflow risk outcomes (WCAG 1.4.10, indicator only — not a conformance verdict): 3 failed, 0 potential, 47 passed, 0 cantTell, 0 not executed
- Semantica11y outcomes (semantic HTML/ARIA suggestions, kept separate from WCAG violation counts): 109 errors, 43 warnings, 0 suggestions, 0 not executed
- Repeated observations within one engine: 0 (never merged across engines)
- Raw engine observations retained: 323
- Observations with unresolved or ambiguous targets: 0
- Correlated issues (2+ engines, same resolved target): 2 (0 ACT-verified, 0 inferred)
- Single-engine findings: 4; target disagreements: 1
- Related but distinct: 0; not comparable: 0

## 🔄 Changes Since Last Scan

- 🆕 **460 new unique issue(s)** detected for the first time in this scan

### 🆕 New Issues

- **A11Y-5e3592dd** `wcag:wcag253|light` (axe) — https://www.hamilton.ca/
- **A11Y-826e2b2b** `wcag:wcag253|light` (axe) — https://www.hamilton.ca/
- **A11Y-6c7a7711** `wcag:wcag253|light` (axe) — https://www.hamilton.ca/
- **A11Y-ac3f6f8d** `wcag:wcag253|light` (axe) — https://www.hamilton.ca/
- **A11Y-3359b0c2** `rule:region|light` (axe) — https://www.hamilton.ca/
- **A11Y-1e45879f** `wcag:wcag211+wcag213|light` (axe) — https://www.hamilton.ca/
- **A11Y-1e5b2a38** `wcag:wcag412|light` (axe) — https://www.hamilton.ca/
- **A11Y-58215ea5** `wcag:wcag258|light` (axe) — https://www.hamilton.ca/
- **A11Y-93861f3c** `wcag:wcag258|light` (axe) — https://www.hamilton.ca/
- **A11Y-00aa45c5** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/
- **A11Y-b35bbe8f** `rule:aria_form_label_unique|light` (equalAccess) — https://www.hamilton.ca/
- **A11Y-c83e9bd6** `rule:aria_landmark_name_unique|light` (equalAccess) — https://www.hamilton.ca/
- **A11Y-a5c8ae7f** `rule:svg_graphics_labelled|light` (equalAccess) — https://www.hamilton.ca/
- **A11Y-6d142622** `rule:aria_form_label_unique|light` (equalAccess) — https://www.hamilton.ca/
- **A11Y-d0c7a19c** `rule:aria_landmark_name_unique|light` (equalAccess) — https://www.hamilton.ca/
- **A11Y-d9e00665** `rule:input_label_exists|light` (equalAccess) — https://www.hamilton.ca/
- **A11Y-cb22f35e** `rule:element_tabbable_role_valid|light` (equalAccess) — https://www.hamilton.ca/
- **A11Y-16b1067c** `rule:label_name_visible|light` (equalAccess) — https://www.hamilton.ca/
- **A11Y-e0d81d83** `rule:label_name_visible|light` (equalAccess) — https://www.hamilton.ca/
- **A11Y-e0981438** `rule:label_name_visible|light` (equalAccess) — https://www.hamilton.ca/
- **A11Y-e1514490** `rule:label_name_visible|light` (equalAccess) — https://www.hamilton.ca/
- **A11Y-e6601ad7** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.hamilton.ca/
- **A11Y-29b2ace8** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.hamilton.ca/
- **A11Y-9e94dfbb** `rule:svg_graphics_labelled|light` (equalAccess) — https://www.hamilton.ca/
- **A11Y-db10ceac** `rule:html_lang_exists|light` (equalAccess) — https://www.hamilton.ca/
- **A11Y-f352e107** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/
- **A11Y-edbce5f8** `rule:aria_form_label_unique|light` (equalAccess) — https://www.hamilton.ca/
- **A11Y-22850909** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/
- **A11Y-e3dc359a** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/
- **A11Y-1e5b6a57** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/
- **A11Y-cf6e5623** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/
- **A11Y-5d8c824b** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/
- **A11Y-d17e8383** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/
- **A11Y-5bb4cff0** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/
- **A11Y-61decf3e** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/
- **A11Y-47327c80** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/
- **A11Y-3f43505f** `rule:aria-actions|light` (semantica11y) — https://www.hamilton.ca/
- **A11Y-3d2e1ae3** `rule:aria-actions|light` (semantica11y) — https://www.hamilton.ca/
- **A11Y-8c966225** `rule:missing-role-action|light` (semantica11y) — https://www.hamilton.ca/
- **A11Y-b27c46ce** `rule:native-label|light` (semantica11y) — https://www.hamilton.ca/
- **A11Y-25050eb8** `rule:native-label|light` (semantica11y) — https://www.hamilton.ca/
- **A11Y-f516f612** `rule:native-label|light` (semantica11y) — https://www.hamilton.ca/
- **A11Y-3748bede** `rule:native-label|light` (semantica11y) — https://www.hamilton.ca/
- **A11Y-d8ca0c1a** `rule:reflow-risk|light` (reflowRisk) — https://www.hamilton.ca/
- **A11Y-f042063d** `rule:region|light` (axe) — https://www.hamilton.ca/alert/risk-west-nile-virus-hamilton-low
- **A11Y-830eeb66** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/alert/risk-west-nile-virus-hamilton-low
- **A11Y-c0d326a0** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/alert/risk-west-nile-virus-hamilton-low
- **A11Y-9430e32b** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/risk-west-nile-virus-hamilton-low
- **A11Y-8ddfa28c** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/risk-west-nile-virus-hamilton-low
- **A11Y-a7e45f84** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/risk-west-nile-virus-hamilton-low
- **A11Y-db2eed2e** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/risk-west-nile-virus-hamilton-low
- **A11Y-1c3bf3f5** `rule:region|light` (axe) — https://www.hamilton.ca/alert/beach-water-quality-monitoring-has-ended-season
- **A11Y-9d96f6a0** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/alert/beach-water-quality-monitoring-has-ended-season
- **A11Y-608ae78b** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/alert/beach-water-quality-monitoring-has-ended-season
- **A11Y-220621c3** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/beach-water-quality-monitoring-has-ended-season
- **A11Y-1ee7a1e0** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/beach-water-quality-monitoring-has-ended-season
- **A11Y-92ace6ab** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/beach-water-quality-monitoring-has-ended-season
- **A11Y-ebbe0609** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/beach-water-quality-monitoring-has-ended-season
- **A11Y-8775d1aa** `rule:region|light` (axe) — https://www.hamilton.ca/alert/griffin-house-closed-capital-project-works
- **A11Y-e679b0a3** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/alert/griffin-house-closed-capital-project-works
- **A11Y-6b078302** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/alert/griffin-house-closed-capital-project-works
- **A11Y-36bf00cb** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/griffin-house-closed-capital-project-works
- **A11Y-cf248cf9** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/griffin-house-closed-capital-project-works
- **A11Y-d467880a** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/griffin-house-closed-capital-project-works
- **A11Y-4321e480** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/griffin-house-closed-capital-project-works
- **A11Y-45a2d95f** `rule:region|light` (axe) — https://www.hamilton.ca/alert/park-closures-list-park-construction-redevelopment-projects
- **A11Y-39e67f91** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/alert/park-closures-list-park-construction-redevelopment-projects
- **A11Y-4e819db9** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/alert/park-closures-list-park-construction-redevelopment-projects
- **A11Y-c10e6bd5** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/park-closures-list-park-construction-redevelopment-projects
- **A11Y-132bc2d8** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/park-closures-list-park-construction-redevelopment-projects
- **A11Y-7c5c37be** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/park-closures-list-park-construction-redevelopment-projects
- **A11Y-883af6c2** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/park-closures-list-park-construction-redevelopment-projects
- **A11Y-358c552c** `rule:heading-order|light` (axe) — https://www.hamilton.ca/alert/dog-park-and-free-running-area-closures
- **A11Y-72779e0f** `rule:region|light` (axe) — https://www.hamilton.ca/alert/dog-park-and-free-running-area-closures
- **A11Y-7962f498** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/alert/dog-park-and-free-running-area-closures
- **A11Y-59c1bc27** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/alert/dog-park-and-free-running-area-closures
- **A11Y-b1fe0b26** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/dog-park-and-free-running-area-closures
- **A11Y-35f73e3c** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/dog-park-and-free-running-area-closures
- **A11Y-0f0248a3** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/dog-park-and-free-running-area-closures
- **A11Y-3d375d41** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/dog-park-and-free-running-area-closures
- **A11Y-3b26a850** `rule:heading-hierarchy|light` (semantica11y) — https://www.hamilton.ca/alert/dog-park-and-free-running-area-closures
- **A11Y-d7af7504** `rule:heading-order|light` (axe) — https://www.hamilton.ca/alert/trail-closures
- **A11Y-10ae47f0** `rule:region|light` (axe) — https://www.hamilton.ca/alert/trail-closures
- **A11Y-9695381b** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/alert/trail-closures
- **A11Y-2b19f08c** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/alert/trail-closures
- **A11Y-0cc06cd7** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/trail-closures
- **A11Y-b205bc5c** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/trail-closures
- **A11Y-e634e6e6** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/trail-closures
- **A11Y-f0cf1a17** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/trail-closures
- **A11Y-018d553d** `rule:heading-hierarchy|light` (semantica11y) — https://www.hamilton.ca/alert/trail-closures
- **A11Y-16d43088** `rule:region|light` (axe) — https://www.hamilton.ca/alert/dental-health-bus-closed-due-ongoing-mechanical-issues
- **A11Y-0b66d392** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/alert/dental-health-bus-closed-due-ongoing-mechanical-issues
- **A11Y-1dfeaa1a** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/alert/dental-health-bus-closed-due-ongoing-mechanical-issues
- **A11Y-79f42082** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/dental-health-bus-closed-due-ongoing-mechanical-issues
- **A11Y-47d2f00d** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/dental-health-bus-closed-due-ongoing-mechanical-issues
- **A11Y-f884d332** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/dental-health-bus-closed-due-ongoing-mechanical-issues
- **A11Y-f0d55d2a** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/dental-health-bus-closed-due-ongoing-mechanical-issues
- **A11Y-6f0dab13** `rule:region|light` (axe) — https://www.hamilton.ca/alert/notice-application-larvicides-west-nile-virus-control
- **A11Y-b987705e** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/alert/notice-application-larvicides-west-nile-virus-control
- **A11Y-dfba35a0** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/alert/notice-application-larvicides-west-nile-virus-control
- **A11Y-74d1ec6b** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/notice-application-larvicides-west-nile-virus-control
- **A11Y-30171fc8** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/notice-application-larvicides-west-nile-virus-control
- **A11Y-6708fcdb** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/notice-application-larvicides-west-nile-virus-control
- **A11Y-a9e19363** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/notice-application-larvicides-west-nile-virus-control
- **A11Y-411692e8** `rule:region|light` (axe) — https://www.hamilton.ca/alert/no-active-heat-warning
- **A11Y-7aff9a2c** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/alert/no-active-heat-warning
- **A11Y-0800aa01** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/alert/no-active-heat-warning
- **A11Y-66e37929** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/no-active-heat-warning
- **A11Y-ca8c423a** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/no-active-heat-warning
- **A11Y-3753b31c** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/no-active-heat-warning
- **A11Y-839d1368** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/no-active-heat-warning
- **A11Y-51355fa6** `rule:region|light` (axe) — https://www.hamilton.ca/alert/escarpment-stairs-safety-security-improvements
- **A11Y-2c860bcf** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/alert/escarpment-stairs-safety-security-improvements
- **A11Y-dce70c1a** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/alert/escarpment-stairs-safety-security-improvements
- **A11Y-14afd3c0** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/escarpment-stairs-safety-security-improvements
- **A11Y-33d7e372** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/escarpment-stairs-safety-security-improvements
- **A11Y-573c028f** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/escarpment-stairs-safety-security-improvements
- **A11Y-c9bae89b** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/escarpment-stairs-safety-security-improvements
- **A11Y-c8e6c9ca** `rule:region|light` (axe) — https://www.hamilton.ca/alert/planning-application-digital-file-naming-conventions
- **A11Y-cad4d408** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/alert/planning-application-digital-file-naming-conventions
- **A11Y-c32eba16** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/alert/planning-application-digital-file-naming-conventions
- **A11Y-7bbe78b6** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/planning-application-digital-file-naming-conventions
- **A11Y-f0856ed9** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/planning-application-digital-file-naming-conventions
- **A11Y-11ec1a79** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/planning-application-digital-file-naming-conventions
- **A11Y-e9aa28ed** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/planning-application-digital-file-naming-conventions
- **A11Y-dd304abb** `rule:region|light` (axe) — https://www.hamilton.ca/alert/coyotes-sighted-valley-park-area
- **A11Y-7cf1f118** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/alert/coyotes-sighted-valley-park-area
- **A11Y-27ffd4d8** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/alert/coyotes-sighted-valley-park-area
- **A11Y-6c20f85c** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/coyotes-sighted-valley-park-area
- **A11Y-a78a322f** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/coyotes-sighted-valley-park-area
- **A11Y-86a57b0b** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/coyotes-sighted-valley-park-area
- **A11Y-43ec27bc** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/coyotes-sighted-valley-park-area
- **A11Y-4bd2c9eb** `rule:region|light` (axe) — https://www.hamilton.ca/alert/coyotes-sighted-valley-park-area-0
- **A11Y-8ee71470** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/alert/coyotes-sighted-valley-park-area-0
- **A11Y-0725d542** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/alert/coyotes-sighted-valley-park-area-0
- **A11Y-5fb5dfdd** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/coyotes-sighted-valley-park-area-0
- **A11Y-fcd68ebe** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/coyotes-sighted-valley-park-area-0
- **A11Y-b40c8366** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/coyotes-sighted-valley-park-area-0
- **A11Y-c982b48a** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/coyotes-sighted-valley-park-area-0
- **A11Y-fe709a28** `rule:region|light` (axe) — https://www.hamilton.ca/alert/happy-holidays-whats-open-closed
- **A11Y-bb1c0792** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/alert/happy-holidays-whats-open-closed
- **A11Y-52d068f4** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/alert/happy-holidays-whats-open-closed
- **A11Y-c5b7e4d7** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/happy-holidays-whats-open-closed
- **A11Y-6a981bb2** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/happy-holidays-whats-open-closed
- **A11Y-73ad174d** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/happy-holidays-whats-open-closed
- **A11Y-e3d2b724** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/happy-holidays-whats-open-closed
- **A11Y-90969eef** `rule:region|light` (axe) — https://www.hamilton.ca/alert/tax-scam-alert
- **A11Y-96c2c586** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/alert/tax-scam-alert
- **A11Y-f34b0719** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/alert/tax-scam-alert
- **A11Y-f23eb62c** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/tax-scam-alert
- **A11Y-2ba7c216** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/tax-scam-alert
- **A11Y-9b163def** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/tax-scam-alert
- **A11Y-18faf18a** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/tax-scam-alert
- **A11Y-2fa509c4** `rule:region|light` (axe) — https://www.hamilton.ca/alert/fraud-alert-ped-planning-application-invoice-scam
- **A11Y-49a05efb** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/alert/fraud-alert-ped-planning-application-invoice-scam
- **A11Y-985388be** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/alert/fraud-alert-ped-planning-application-invoice-scam
- **A11Y-e055db94** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/fraud-alert-ped-planning-application-invoice-scam
- **A11Y-4108de0b** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/fraud-alert-ped-planning-application-invoice-scam
- **A11Y-bc3103d5** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/fraud-alert-ped-planning-application-invoice-scam
- **A11Y-f845a235** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/fraud-alert-ped-planning-application-invoice-scam
- **A11Y-3a75b333** `rule:reflow-risk|light` (reflowRisk) — https://www.hamilton.ca/alert/fraud-alert-ped-planning-application-invoice-scam
- **A11Y-a2f90e80** `rule:region|light` (axe) — https://www.hamilton.ca/alert/dundurn-castle-will-temporarily-close-beginning-monday-january-4-2027
- **A11Y-9856245a** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/alert/dundurn-castle-will-temporarily-close-beginning-monday-january-4-2027
- **A11Y-4037e9d3** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/alert/dundurn-castle-will-temporarily-close-beginning-monday-january-4-2027
- **A11Y-5b52c3d1** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/dundurn-castle-will-temporarily-close-beginning-monday-january-4-2027
- **A11Y-2f1e54a9** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/dundurn-castle-will-temporarily-close-beginning-monday-january-4-2027
- **A11Y-32a734dd** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/dundurn-castle-will-temporarily-close-beginning-monday-january-4-2027
- **A11Y-4dbd39a4** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/dundurn-castle-will-temporarily-close-beginning-monday-january-4-2027
- **A11Y-abd4fc03** `rule:region|light` (axe) — https://www.hamilton.ca/alert/phone-payments-currently-unavailable
- **A11Y-e90b2236** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/alert/phone-payments-currently-unavailable
- **A11Y-abb2afd7** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/alert/phone-payments-currently-unavailable
- **A11Y-fde5629d** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/phone-payments-currently-unavailable
- **A11Y-77590ab3** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/phone-payments-currently-unavailable
- **A11Y-67bf210c** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/phone-payments-currently-unavailable
- **A11Y-415eec0c** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/phone-payments-currently-unavailable
- **A11Y-3196b116** `rule:region|light` (axe) — https://www.hamilton.ca/alert/parking-permit-renewal-update
- **A11Y-17710f1d** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/alert/parking-permit-renewal-update
- **A11Y-48907bda** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/alert/parking-permit-renewal-update
- **A11Y-939b04cf** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/parking-permit-renewal-update
- **A11Y-9257efa4** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/alert/parking-permit-renewal-update
- **A11Y-e4710dd2** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/parking-permit-renewal-update
- **A11Y-c6102b34** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/alert/parking-permit-renewal-update
- **A11Y-8a39e9ec** `rule:region|light` (axe) — https://www.hamilton.ca/environmental-assessments/valley-inn-bridge
- **A11Y-2b831448** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/valley-inn-bridge
- **A11Y-823df4f0** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/valley-inn-bridge
- **A11Y-affac6e5** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/valley-inn-bridge
- **A11Y-6d4123b0** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/valley-inn-bridge
- **A11Y-0648c917** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/valley-inn-bridge
- **A11Y-688441dd** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/valley-inn-bridge
- **A11Y-5d438301** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/valley-inn-bridge
- **A11Y-df8c0611** `rule:region|light` (axe) — https://www.hamilton.ca/environmental-assessments/garner-road-wilson-st-hwy-403-ramp
- **A11Y-ab91e28e** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/garner-road-wilson-st-hwy-403-ramp
- **A11Y-c0ddc961** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/garner-road-wilson-st-hwy-403-ramp
- **A11Y-2eb4e4b6** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/garner-road-wilson-st-hwy-403-ramp
- **A11Y-226d8011** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/garner-road-wilson-st-hwy-403-ramp
- **A11Y-369d4f17** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/garner-road-wilson-st-hwy-403-ramp
- **A11Y-7eddedf1** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/garner-road-wilson-st-hwy-403-ramp
- **A11Y-876d9597** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/garner-road-wilson-st-hwy-403-ramp
- **A11Y-fb6931a4** `rule:aria-structure|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/garner-road-wilson-st-hwy-403-ramp
- **A11Y-f1feac82** `rule:aria-structure|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/garner-road-wilson-st-hwy-403-ramp
- **A11Y-c2e1131a** `rule:region|light` (axe) — https://www.hamilton.ca/environmental-assessments/43-highway-5-west-park-lot-24-concession-3-flamborough
- **A11Y-c109bbd6** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/43-highway-5-west-park-lot-24-concession-3-flamborough
- **A11Y-522a6ef5** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/43-highway-5-west-park-lot-24-concession-3-flamborough
- **A11Y-d63ef572** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/43-highway-5-west-park-lot-24-concession-3-flamborough
- **A11Y-57b84d5b** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/43-highway-5-west-park-lot-24-concession-3-flamborough
- **A11Y-2bdebec5** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/43-highway-5-west-park-lot-24-concession-3-flamborough
- **A11Y-4c935e81** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/43-highway-5-west-park-lot-24-concession-3-flamborough
- **A11Y-a9f97157** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/43-highway-5-west-park-lot-24-concession-3-flamborough
- **A11Y-6fa94f11** `rule:region|light` (axe) — https://www.hamilton.ca/environmental-assessments/ainslie-wood-neighbourhood-traffic-management-study
- **A11Y-11cd0090** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/ainslie-wood-neighbourhood-traffic-management-study
- **A11Y-b9cc0ead** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/ainslie-wood-neighbourhood-traffic-management-study
- **A11Y-4ef3fcb1** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/ainslie-wood-neighbourhood-traffic-management-study
- **A11Y-d4b4488f** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/ainslie-wood-neighbourhood-traffic-management-study
- **A11Y-7518fb92** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/ainslie-wood-neighbourhood-traffic-management-study
- **A11Y-e19a8672** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/ainslie-wood-neighbourhood-traffic-management-study
- **A11Y-e6e9c9fd** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/ainslie-wood-neighbourhood-traffic-management-study
- **A11Y-ea2dcc79** `rule:region|light` (axe) — https://www.hamilton.ca/environmental-assessments/westdale-neighbourhood-neighbourhood-traffic-management-study
- **A11Y-b425c614** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/westdale-neighbourhood-neighbourhood-traffic-management-study
- **A11Y-9703a767** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/westdale-neighbourhood-neighbourhood-traffic-management-study
- **A11Y-6790aa7f** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/westdale-neighbourhood-neighbourhood-traffic-management-study
- **A11Y-5c3b3f51** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/westdale-neighbourhood-neighbourhood-traffic-management-study
- **A11Y-ee21b671** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/westdale-neighbourhood-neighbourhood-traffic-management-study
- **A11Y-48de180a** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/westdale-neighbourhood-neighbourhood-traffic-management-study
- **A11Y-ac6fbd6f** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/westdale-neighbourhood-neighbourhood-traffic-management-study
- **A11Y-30e4a264** `rule:region|light` (axe) — https://www.hamilton.ca/environmental-assessments/ancaster-elevated-water-reservoir
- **A11Y-655bb886** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/ancaster-elevated-water-reservoir
- **A11Y-24b88f3f** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/ancaster-elevated-water-reservoir
- **A11Y-c339c8de** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/ancaster-elevated-water-reservoir
- **A11Y-2ec8b46c** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/ancaster-elevated-water-reservoir
- **A11Y-3e6f6492** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/ancaster-elevated-water-reservoir
- **A11Y-1edcdffe** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/ancaster-elevated-water-reservoir
- **A11Y-ca11df94** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/ancaster-elevated-water-reservoir
- **A11Y-30c93db3** `rule:region|light` (axe) — https://www.hamilton.ca/environmental-assessments/barton-street-and-fifty-road-improvements
- **A11Y-0f50f615** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/barton-street-and-fifty-road-improvements
- **A11Y-e295fc80** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/barton-street-and-fifty-road-improvements
- **A11Y-6c42682a** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/barton-street-and-fifty-road-improvements
- **A11Y-34767e2b** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/barton-street-and-fifty-road-improvements
- **A11Y-34cc0927** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/barton-street-and-fifty-road-improvements
- **A11Y-64826523** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/barton-street-and-fifty-road-improvements
- **A11Y-bdfdf4b1** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/barton-street-and-fifty-road-improvements
- **A11Y-2d029217** `rule:aria-structure|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/barton-street-and-fifty-road-improvements
- **A11Y-5dbde406** `rule:aria-structure|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/barton-street-and-fifty-road-improvements
- **A11Y-a93ee57d** `wcag:wcag412|light` (axe) — https://www.hamilton.ca/environmental-assessments/beach-boulevard-community-flood-remediation-study
- **A11Y-45a276dc** `wcag:wcag412|light` (axe) — https://www.hamilton.ca/environmental-assessments/beach-boulevard-community-flood-remediation-study
- **A11Y-42570b05** `rule:region|light` (axe) — https://www.hamilton.ca/environmental-assessments/beach-boulevard-community-flood-remediation-study
- **A11Y-185f7dfc** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/beach-boulevard-community-flood-remediation-study
- **A11Y-a9d020b5** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/beach-boulevard-community-flood-remediation-study
- **A11Y-0630680f** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/beach-boulevard-community-flood-remediation-study
- **A11Y-65e7378b** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/beach-boulevard-community-flood-remediation-study
- **A11Y-869ddd82** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/beach-boulevard-community-flood-remediation-study
- **A11Y-5fb97de9** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/beach-boulevard-community-flood-remediation-study
- **A11Y-f82c4862** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/beach-boulevard-community-flood-remediation-study
- **A11Y-343c11ca** `rule:aria-structure|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/beach-boulevard-community-flood-remediation-study
- **A11Y-0cd02f8e** `rule:aria-structure|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/beach-boulevard-community-flood-remediation-study
- **A11Y-63b6661c** `rule:region|light` (axe) — https://www.hamilton.ca/environmental-assessments/birch-avenue-barton-street-burlington-street
- **A11Y-61f60bd0** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/birch-avenue-barton-street-burlington-street
- **A11Y-4f6e33e7** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/birch-avenue-barton-street-burlington-street
- **A11Y-a2329254** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/birch-avenue-barton-street-burlington-street
- **A11Y-bc717529** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/birch-avenue-barton-street-burlington-street
- **A11Y-e226df64** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/birch-avenue-barton-street-burlington-street
- **A11Y-77282296** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/birch-avenue-barton-street-burlington-street
- **A11Y-369429f4** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/birch-avenue-barton-street-burlington-street
- **A11Y-1a58751d** `rule:aria-structure|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/birch-avenue-barton-street-burlington-street
- **A11Y-42b95a63** `rule:aria-structure|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/birch-avenue-barton-street-burlington-street
- **A11Y-5de158a6** `wcag:wcag412|light` (axe) — https://www.hamilton.ca/environmental-assessments/dickenson-road-upper-james-st-glancaster-rd
- **A11Y-e552e8d9** `rule:region|light` (axe) — https://www.hamilton.ca/environmental-assessments/dickenson-road-upper-james-st-glancaster-rd
- **A11Y-7c9d66dc** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/dickenson-road-upper-james-st-glancaster-rd
- **A11Y-15b3a493** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/dickenson-road-upper-james-st-glancaster-rd
- **A11Y-5457795c** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/dickenson-road-upper-james-st-glancaster-rd
- **A11Y-fcbf6919** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/dickenson-road-upper-james-st-glancaster-rd
- **A11Y-9d400a6f** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/dickenson-road-upper-james-st-glancaster-rd
- **A11Y-5fa53759** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/dickenson-road-upper-james-st-glancaster-rd
- **A11Y-e4679ccf** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/dickenson-road-upper-james-st-glancaster-rd
- **A11Y-c56e00dc** `rule:aria-structure|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/dickenson-road-upper-james-st-glancaster-rd
- **A11Y-a6f46463** `rule:aria-structure|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/dickenson-road-upper-james-st-glancaster-rd
- **A11Y-aed5de05** `rule:region|light` (axe) — https://www.hamilton.ca/environmental-assessments/elevated-water-storage-facility-and-pumping-station-pressure-district-7
- **A11Y-38fe5244** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/elevated-water-storage-facility-and-pumping-station-pressure-district-7
- **A11Y-729c1bdf** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/elevated-water-storage-facility-and-pumping-station-pressure-district-7
- **A11Y-69323e12** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/elevated-water-storage-facility-and-pumping-station-pressure-district-7
- **A11Y-91f2bd45** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/elevated-water-storage-facility-and-pumping-station-pressure-district-7
- **A11Y-bb5305f7** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/elevated-water-storage-facility-and-pumping-station-pressure-district-7
- **A11Y-cab6e64e** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/elevated-water-storage-facility-and-pumping-station-pressure-district-7
- **A11Y-ace60efc** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/elevated-water-storage-facility-and-pumping-station-pressure-district-7
- **A11Y-4be7c2da** `rule:region|light` (axe) — https://www.hamilton.ca/environmental-assessments/glancaster-road-improvements-dickenson-rd-garner-rd
- **A11Y-54adc1e8** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/glancaster-road-improvements-dickenson-rd-garner-rd
- **A11Y-8e495bd2** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/glancaster-road-improvements-dickenson-rd-garner-rd
- **A11Y-2b0b6b44** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/glancaster-road-improvements-dickenson-rd-garner-rd
- **A11Y-bc4a76ce** `rule:svg_graphics_labelled|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/glancaster-road-improvements-dickenson-rd-garner-rd
- **A11Y-4717e628** `rule:html_lang_exists|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/glancaster-road-improvements-dickenson-rd-garner-rd
- **A11Y-5a8e896c** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/glancaster-road-improvements-dickenson-rd-garner-rd
- **A11Y-c13b3ac0** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/glancaster-road-improvements-dickenson-rd-garner-rd
- **A11Y-9afc0d81** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/glancaster-road-improvements-dickenson-rd-garner-rd
- **A11Y-b3866eb5** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/glancaster-road-improvements-dickenson-rd-garner-rd
- **A11Y-39c75d99** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/glancaster-road-improvements-dickenson-rd-garner-rd
- **A11Y-1ea9ef47** `rule:aria-structure|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/glancaster-road-improvements-dickenson-rd-garner-rd
- **A11Y-5ada4a05** `rule:aria-structure|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/glancaster-road-improvements-dickenson-rd-garner-rd
- **A11Y-86bb26e0** `rule:region|light` (axe) — https://www.hamilton.ca/environmental-assessments/highway-8-dewitt-road-fifty-road-improvements
- **A11Y-183fb280** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/highway-8-dewitt-road-fifty-road-improvements
- **A11Y-78d00d84** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/highway-8-dewitt-road-fifty-road-improvements
- **A11Y-013d8a2a** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/highway-8-dewitt-road-fifty-road-improvements
- **A11Y-fc11b5b3** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/highway-8-dewitt-road-fifty-road-improvements
- **A11Y-06e59e66** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/highway-8-dewitt-road-fifty-road-improvements
- **A11Y-72ec5997** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/highway-8-dewitt-road-fifty-road-improvements
- **A11Y-e97c7779** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/highway-8-dewitt-road-fifty-road-improvements
- **A11Y-ea594278** `rule:aria-structure|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/highway-8-dewitt-road-fifty-road-improvements
- **A11Y-aaaa6f1d** `rule:aria-structure|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/highway-8-dewitt-road-fifty-road-improvements
- **A11Y-316aefaf** `rule:region|light` (axe) — https://www.hamilton.ca/environmental-assessments/regional-road-56-dalgleish-trail-cemetery-road
- **A11Y-10fd909c** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/regional-road-56-dalgleish-trail-cemetery-road
- **A11Y-bb120169** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/regional-road-56-dalgleish-trail-cemetery-road
- **A11Y-ffc1f83a** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/regional-road-56-dalgleish-trail-cemetery-road
- **A11Y-98f97dba** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/regional-road-56-dalgleish-trail-cemetery-road
- **A11Y-74327877** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/regional-road-56-dalgleish-trail-cemetery-road
- **A11Y-5da5c23e** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/regional-road-56-dalgleish-trail-cemetery-road
- **A11Y-093fff53** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/regional-road-56-dalgleish-trail-cemetery-road
- **A11Y-4dfed4d3** `rule:region|light` (axe) — https://www.hamilton.ca/environmental-assessments/king-street-west-dundas-bridge
- **A11Y-e6d3fd48** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/king-street-west-dundas-bridge
- **A11Y-e5dd0fdd** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/king-street-west-dundas-bridge
- **A11Y-527fb92c** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/king-street-west-dundas-bridge
- **A11Y-6d9f5010** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/king-street-west-dundas-bridge
- **A11Y-c27fead2** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/king-street-west-dundas-bridge
- **A11Y-6f0b7fbb** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/king-street-west-dundas-bridge
- **A11Y-3a7bad0d** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/king-street-west-dundas-bridge
- **A11Y-f40f0241** `rule:region|light` (axe) — https://www.hamilton.ca/environmental-assessments/lynden-communal-water-supply
- **A11Y-2383b173** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/lynden-communal-water-supply
- **A11Y-b7ef709a** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/lynden-communal-water-supply
- **A11Y-887fe331** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/lynden-communal-water-supply
- **A11Y-e0295bf7** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/lynden-communal-water-supply
- **A11Y-271d251a** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/lynden-communal-water-supply
- **A11Y-426511a8** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/lynden-communal-water-supply
- **A11Y-40778ee3** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/lynden-communal-water-supply
- **A11Y-4e725722** `rule:region|light` (axe) — https://www.hamilton.ca/environmental-assessments/highway-5-grindstone-creek-utility-relocation
- **A11Y-f99dd4b1** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/highway-5-grindstone-creek-utility-relocation
- **A11Y-a57252be** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/highway-5-grindstone-creek-utility-relocation
- **A11Y-71eb502b** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/highway-5-grindstone-creek-utility-relocation
- **A11Y-8fbb4982** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/highway-5-grindstone-creek-utility-relocation
- **A11Y-e8ebb523** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/highway-5-grindstone-creek-utility-relocation
- **A11Y-5531bf3d** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/highway-5-grindstone-creek-utility-relocation
- **A11Y-c4b25415** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/highway-5-grindstone-creek-utility-relocation
- **A11Y-2d57278c** `rule:region|light` (axe) — https://www.hamilton.ca/environmental-assessments/main-whitney-hd17a-water-pumping-station
- **A11Y-9732811c** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/main-whitney-hd17a-water-pumping-station
- **A11Y-eb7d5f56** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/main-whitney-hd17a-water-pumping-station
- **A11Y-3e15ea0b** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/main-whitney-hd17a-water-pumping-station
- **A11Y-d08d3d38** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/main-whitney-hd17a-water-pumping-station
- **A11Y-d922b1ea** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/main-whitney-hd17a-water-pumping-station
- **A11Y-28101d55** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/main-whitney-hd17a-water-pumping-station
- **A11Y-d5717356** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/main-whitney-hd17a-water-pumping-station
- **A11Y-e193f5d5** `rule:aria-structure|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/main-whitney-hd17a-water-pumping-station
- **A11Y-eac6bc1b** `rule:aria-structure|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/main-whitney-hd17a-water-pumping-station
- **A11Y-c903e259** `rule:region|light` (axe) — https://www.hamilton.ca/environmental-assessments/mohawk-road-mcniven-road-hwy-403
- **A11Y-a85d7d13** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/mohawk-road-mcniven-road-hwy-403
- **A11Y-bc5fc20f** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/mohawk-road-mcniven-road-hwy-403
- **A11Y-f5120124** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/mohawk-road-mcniven-road-hwy-403
- **A11Y-60940289** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/mohawk-road-mcniven-road-hwy-403
- **A11Y-f869ea85** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/mohawk-road-mcniven-road-hwy-403
- **A11Y-9b383b7d** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/mohawk-road-mcniven-road-hwy-403
- **A11Y-aa546005** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/mohawk-road-mcniven-road-hwy-403
- **A11Y-487268c3** `rule:region|light` (axe) — https://www.hamilton.ca/environmental-assessments/mohawk-road-ramp
- **A11Y-68e837aa** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/mohawk-road-ramp
- **A11Y-ecaaab91** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/mohawk-road-ramp
- **A11Y-8bebea0f** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/mohawk-road-ramp
- **A11Y-2d3cbffe** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/mohawk-road-ramp
- **A11Y-dcaf249d** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/mohawk-road-ramp
- **A11Y-619d0a2f** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/mohawk-road-ramp
- **A11Y-7f7dc0bd** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/mohawk-road-ramp
- **A11Y-b234a9cc** `rule:aria-structure|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/mohawk-road-ramp
- **A11Y-aea4db5b** `rule:aria-structure|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/mohawk-road-ramp
- **A11Y-2c4e5d12** `rule:region|light` (axe) — https://www.hamilton.ca/environmental-assessments/new-septage-waste-haulage-receiving-station
- **A11Y-8326b2e3** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/new-septage-waste-haulage-receiving-station
- **A11Y-14b356e7** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/new-septage-waste-haulage-receiving-station
- **A11Y-3f471987** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/new-septage-waste-haulage-receiving-station
- **A11Y-6591f9af** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/new-septage-waste-haulage-receiving-station
- **A11Y-9d5e469c** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/new-septage-waste-haulage-receiving-station
- **A11Y-c74882ef** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/new-septage-waste-haulage-receiving-station
- **A11Y-1ad60c4f** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/new-septage-waste-haulage-receiving-station
- **A11Y-098656e0** `rule:aria-structure|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/new-septage-waste-haulage-receiving-station
- **A11Y-13982193** `rule:aria-structure|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/new-septage-waste-haulage-receiving-station
- **A11Y-0f42499d** `rule:region|light` (axe) — https://www.hamilton.ca/environmental-assessments/rymal-road-upper-james-street-dartnall-road
- **A11Y-a9a4103a** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/rymal-road-upper-james-street-dartnall-road
- **A11Y-e68a86e7** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/rymal-road-upper-james-street-dartnall-road
- **A11Y-cc30999d** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/rymal-road-upper-james-street-dartnall-road
- **A11Y-ded846f5** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/rymal-road-upper-james-street-dartnall-road
- **A11Y-34d573db** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/rymal-road-upper-james-street-dartnall-road
- **A11Y-63f65562** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/rymal-road-upper-james-street-dartnall-road
- **A11Y-e8eebea1** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/rymal-road-upper-james-street-dartnall-road
- **A11Y-cb478cd2** `rule:aria-structure|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/rymal-road-upper-james-street-dartnall-road
- **A11Y-03094bde** `rule:aria-structure|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/rymal-road-upper-james-street-dartnall-road
- **A11Y-64eb97fe** `rule:region|light` (axe) — https://www.hamilton.ca/environmental-assessments/southcote-road-garner-road-golf-links-road
- **A11Y-e9f9f76d** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/southcote-road-garner-road-golf-links-road
- **A11Y-42bda2e4** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/southcote-road-garner-road-golf-links-road
- **A11Y-6608b94d** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/southcote-road-garner-road-golf-links-road
- **A11Y-7f4f7cb5** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/southcote-road-garner-road-golf-links-road
- **A11Y-8c11b2be** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/southcote-road-garner-road-golf-links-road
- **A11Y-f71a7407** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/southcote-road-garner-road-golf-links-road
- **A11Y-256d0559** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/southcote-road-garner-road-golf-links-road
- **A11Y-3841cb38** `rule:region|light` (axe) — https://www.hamilton.ca/environmental-assessments/street-c-leavette-blvd-southeast-quadrant-highway-56-interchange
- **A11Y-5adbe0c5** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/street-c-leavette-blvd-southeast-quadrant-highway-56-interchange
- **A11Y-b09e4c80** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/street-c-leavette-blvd-southeast-quadrant-highway-56-interchange
- **A11Y-ae47df0f** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/street-c-leavette-blvd-southeast-quadrant-highway-56-interchange
- **A11Y-35edd3d4** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/street-c-leavette-blvd-southeast-quadrant-highway-56-interchange
- **A11Y-05ceec7d** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/street-c-leavette-blvd-southeast-quadrant-highway-56-interchange
- **A11Y-db6600df** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/street-c-leavette-blvd-southeast-quadrant-highway-56-interchange
- **A11Y-ad35c11d** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/street-c-leavette-blvd-southeast-quadrant-highway-56-interchange
- **A11Y-7ab56cfd** `wcag:wcag412|light` (axe) — https://www.hamilton.ca/environmental-assessments/twenty-road-east-upper-red-hill-valley-parkway-extensions
- **A11Y-242bbc97** `rule:region|light` (axe) — https://www.hamilton.ca/environmental-assessments/twenty-road-east-upper-red-hill-valley-parkway-extensions
- **A11Y-a82c97f2** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/twenty-road-east-upper-red-hill-valley-parkway-extensions
- **A11Y-427b01c5** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/twenty-road-east-upper-red-hill-valley-parkway-extensions
- **A11Y-cf20c82b** `rule:svg_graphics_labelled|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/twenty-road-east-upper-red-hill-valley-parkway-extensions
- **A11Y-33b8f973** `rule:html_lang_exists|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/twenty-road-east-upper-red-hill-valley-parkway-extensions
- **A11Y-7da39a13** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/twenty-road-east-upper-red-hill-valley-parkway-extensions
- **A11Y-88745132** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/twenty-road-east-upper-red-hill-valley-parkway-extensions
- **A11Y-d121938a** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/twenty-road-east-upper-red-hill-valley-parkway-extensions
- **A11Y-98f9ed9b** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/twenty-road-east-upper-red-hill-valley-parkway-extensions
- **A11Y-dc8adc08** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/twenty-road-east-upper-red-hill-valley-parkway-extensions
- **A11Y-77cc3953** `rule:aria-structure|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/twenty-road-east-upper-red-hill-valley-parkway-extensions
- **A11Y-19a81f2f** `rule:aria-structure|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/twenty-road-east-upper-red-hill-valley-parkway-extensions
- **A11Y-140b5ce7** `rule:region|light` (axe) — https://www.hamilton.ca/environmental-assessments/upper-wellington-street-limeridge-road-east-stone-church-road-east
- **A11Y-29e334a1** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/upper-wellington-street-limeridge-road-east-stone-church-road-east
- **A11Y-db9486c3** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/upper-wellington-street-limeridge-road-east-stone-church-road-east
- **A11Y-9a3ee194** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/upper-wellington-street-limeridge-road-east-stone-church-road-east
- **A11Y-3afa78ad** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/upper-wellington-street-limeridge-road-east-stone-church-road-east
- **A11Y-21573082** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/upper-wellington-street-limeridge-road-east-stone-church-road-east
- **A11Y-fb073cea** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/upper-wellington-street-limeridge-road-east-stone-church-road-east
- **A11Y-9009f6da** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/upper-wellington-street-limeridge-road-east-stone-church-road-east
- **A11Y-56a57494** `rule:aria-structure|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/upper-wellington-street-limeridge-road-east-stone-church-road-east
- **A11Y-8f60bb1d** `rule:aria-structure|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/upper-wellington-street-limeridge-road-east-stone-church-road-east
- **A11Y-ac5e2617** `rule:region|light` (axe) — https://www.hamilton.ca/environmental-assessments/waterdown-community-node-transportation-management-plan
- **A11Y-01b2f213** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/waterdown-community-node-transportation-management-plan
- **A11Y-7b952d5c** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/waterdown-community-node-transportation-management-plan
- **A11Y-f1bd53ca** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/waterdown-community-node-transportation-management-plan
- **A11Y-724c38a2** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/waterdown-community-node-transportation-management-plan
- **A11Y-7b37f859** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/waterdown-community-node-transportation-management-plan
- **A11Y-84d40e15** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/waterdown-community-node-transportation-management-plan
- **A11Y-40cd7eef** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/waterdown-community-node-transportation-management-plan
- **A11Y-c8f2c85b** `rule:region|light` (axe) — https://www.hamilton.ca/environmental-assessments/waterdownaldershot-transportation-master-plan
- **A11Y-4f8d8914** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/waterdownaldershot-transportation-master-plan
- **A11Y-815da1ba** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/waterdownaldershot-transportation-master-plan
- **A11Y-ed1d980b** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/waterdownaldershot-transportation-master-plan
- **A11Y-260e7373** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/waterdownaldershot-transportation-master-plan
- **A11Y-ef4a33aa** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/waterdownaldershot-transportation-master-plan
- **A11Y-a7fab12b** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/waterdownaldershot-transportation-master-plan
- **A11Y-2ed1dc24** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/waterdownaldershot-transportation-master-plan
- **A11Y-08c58454** `rule:reflow-risk|light` (reflowRisk) — https://www.hamilton.ca/environmental-assessments/waterdownaldershot-transportation-master-plan
- **A11Y-2dd16a8b** `rule:region|light` (axe) — https://www.hamilton.ca/environmental-assessments/waterdown-trunk-watermain-twinning-class
- **A11Y-082383d4** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/waterdown-trunk-watermain-twinning-class
- **A11Y-4074cd5c** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/waterdown-trunk-watermain-twinning-class
- **A11Y-7bcced36** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/waterdown-trunk-watermain-twinning-class
- **A11Y-144bd662** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/waterdown-trunk-watermain-twinning-class
- **A11Y-553e04aa** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/waterdown-trunk-watermain-twinning-class
- **A11Y-82129ec6** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/waterdown-trunk-watermain-twinning-class
- **A11Y-1d886562** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/waterdown-trunk-watermain-twinning-class
- **A11Y-213fe656** `rule:aria-structure|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/waterdown-trunk-watermain-twinning-class
- **A11Y-6f4b57af** `rule:aria-structure|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/waterdown-trunk-watermain-twinning-class
- **A11Y-59416bed** `rule:region|light` (axe) — https://www.hamilton.ca/environmental-assessments/york-valley-road-hd016-booster-pumping-station-capacity-upgrades
- **A11Y-08b1abf5** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/york-valley-road-hd016-booster-pumping-station-capacity-upgrades
- **A11Y-01f4c5cc** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/york-valley-road-hd016-booster-pumping-station-capacity-upgrades
- **A11Y-35fd8208** `rule:aria_complementary_labelled|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/york-valley-road-hd016-booster-pumping-station-capacity-upgrades
- **A11Y-a7928374** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/york-valley-road-hd016-booster-pumping-station-capacity-upgrades
- **A11Y-6aebd3f7** `rule:aria_role_redundant|light` (equalAccess) — https://www.hamilton.ca/environmental-assessments/york-valley-road-hd016-booster-pumping-station-capacity-upgrades
- **A11Y-70afd1b3** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/york-valley-road-hd016-booster-pumping-station-capacity-upgrades
- **A11Y-d2ef86ba** `rule:missing-form-labels|light` (semantica11y) — https://www.hamilton.ca/environmental-assessments/york-valley-road-hd016-booster-pumping-station-capacity-upgrades

## 📝 Duplicate Page Titles

Pages should have a descriptive, unique `<title>` so users can tell them apart in browser tabs, history, and bookmarks ([WCAG 2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html)).

- **"Coyotes sighted in Valley Park area | City of Hamilton"** — 2 pages:
  - https://www.hamilton.ca/alert/coyotes-sighted-valley-park-area
  - https://www.hamilton.ca/alert/coyotes-sighted-valley-park-area-0

## 🎯 Pages with Most Errors

Focus your efforts on these pages to make the biggest impact. Scanner columns show raw failures; the Total column remains unique across the active scanners.

| Page | axe Errors | Equal Access Errors | Total Unique | Page Title |
|---|---:|---:|---:|---|
| [View Page](https://www.hamilton.ca/) | 9 | 20 | **29** | Home page \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/beach-boulevard-community-flood-remediation-study) | 7 | 5 | **12** | Beach Boulevard Community Flood Remediation Study \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/twenty-road-east-upper-red-hill-valley-parkway-extensions) | 4 | 7 | **11** | Twenty Road East &amp; Upper Red Hill Valley Parkway Extensions \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/dickenson-road-upper-james-st-glancaster-rd) | 4 | 5 | **9** | Dickenson Road (Upper James St to Glancaster Rd) \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/glancaster-road-improvements-dickenson-rd-garner-rd) | 1 | 8 | **9** | Glancaster Road Improvements (Dickenson Rd to Garner Rd) \| City of Hamilton |
| [View Page](https://www.hamilton.ca/alert/dog-park-and-free-running-area-closures) | 2 | 4 | **6** | Dog Park and Free Running Area Closures \| City of Hamilton |
| [View Page](https://www.hamilton.ca/alert/trail-closures) | 2 | 4 | **6** | Trail Closures \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/valley-inn-bridge) | 1 | 5 | **6** | Valley Inn Bridge \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/garner-road-wilson-st-hwy-403-ramp) | 1 | 5 | **6** | Garner Road (Wilson St to Hwy 403 Off Ramp) \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/43-highway-5-west-park-lot-24-concession-3-flamborough) | 1 | 5 | **6** | 43 Highway 5 West, Park of Lot 24, Concession 3, Flamborough \| City of Hamilton |

## 🧭 Reflow Risk (WCAG 1.4.10)

Page-level indicator: resizes to 320 CSS pixels wide and checks for horizontal overflow. This is a risk indicator, not a conformance verdict — see [Behavioral Accessibility Automation](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md) for what it can and cannot detect.

| Page | Result | Details | Page Title |
|---|---|---|---|
| [View Page](https://www.hamilton.ca/) | failed | Horizontal overflow detected: 16px of content overflowed the viewport at 320px width | Home page \| City of Hamilton |
| [View Page](https://www.hamilton.ca/alert/fraud-alert-ped-planning-application-invoice-scam) | failed | Horizontal overflow detected: 32px of content overflowed the viewport at 320px width | Fraud Alert! Application Invoice Scam \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/waterdownaldershot-transportation-master-plan) | failed | Horizontal overflow detected: 36px of content overflowed the viewport at 320px width | Waterdown/Aldershot Transportation Master Plan \| City of Hamilton |

## 🏷️ Semantic HTML & ARIA (Semantica11y)

Checks for non-semantic HTML and ARIA usage with suggestions for semantic improvements. These are suggestions, not WCAG conformance failures — see [semantica11y](https://npm.im/semantica11y) for the rule set.

| Page | Errors | Warnings | Suggestions | Corroborated | Page Title |
|---|---|---|---|---|---|
| [View Page](https://www.hamilton.ca/) | 11 | 3 | 0 | - | Home page \| City of Hamilton |
| [View Page](https://www.hamilton.ca/alert/risk-west-nile-virus-hamilton-low) | 2 | 0 | 0 | - | The risk of West Nile virus in Hamilton is low \| City of Hamilton |
| [View Page](https://www.hamilton.ca/alert/beach-water-quality-monitoring-has-ended-season) | 2 | 0 | 0 | - | Beach water quality monitoring has ended for the season \| City of Hamilton |
| [View Page](https://www.hamilton.ca/alert/griffin-house-closed-capital-project-works) | 2 | 0 | 0 | - | Griffin House closed for capital project works \| City of Hamilton |
| [View Page](https://www.hamilton.ca/alert/park-closures-list-park-construction-redevelopment-projects) | 2 | 0 | 0 | - | Park Closures - List of Park Construction &amp; Redevelopment Projects \| City of Hamilton |
| [View Page](https://www.hamilton.ca/alert/dog-park-and-free-running-area-closures) | 2 | 1 | 0 | - | Dog Park and Free Running Area Closures \| City of Hamilton |
| [View Page](https://www.hamilton.ca/alert/trail-closures) | 2 | 1 | 0 | - | Trail Closures \| City of Hamilton |
| [View Page](https://www.hamilton.ca/alert/dental-health-bus-closed-due-ongoing-mechanical-issues) | 2 | 0 | 0 | - | The Dental Health Bus is closed due to ongoing mechanical issues \| City of Hamilton |
| [View Page](https://www.hamilton.ca/alert/notice-application-larvicides-west-nile-virus-control) | 2 | 0 | 0 | - | Notice of application of larvicides for West Nile Virus control \| City of Hamilton |
| [View Page](https://www.hamilton.ca/alert/no-active-heat-warning) | 2 | 0 | 0 | - | No Active Heat Warning \| City of Hamilton |
| [View Page](https://www.hamilton.ca/alert/escarpment-stairs-safety-security-improvements) | 2 | 0 | 0 | - | Escarpment Stairs Safety &amp; Security Improvements \| City of Hamilton |
| [View Page](https://www.hamilton.ca/alert/planning-application-digital-file-naming-conventions) | 2 | 0 | 0 | - | Planning Application Digital File Naming Conventions \| City of Hamilton |
| [View Page](https://www.hamilton.ca/alert/coyotes-sighted-valley-park-area) | 2 | 0 | 0 | - | Coyotes sighted in Valley Park area \| City of Hamilton |
| [View Page](https://www.hamilton.ca/alert/coyotes-sighted-valley-park-area-0) | 2 | 0 | 0 | - | Coyotes sighted in Valley Park area \| City of Hamilton |
| [View Page](https://www.hamilton.ca/alert/happy-holidays-whats-open-closed) | 2 | 0 | 0 | - | Happy Holidays: What&#039;s Open &amp; Closed \| City of Hamilton |
| [View Page](https://www.hamilton.ca/alert/tax-scam-alert) | 2 | 0 | 0 | - | Tax Scam Alert \| City of Hamilton |
| [View Page](https://www.hamilton.ca/alert/fraud-alert-ped-planning-application-invoice-scam) | 2 | 0 | 0 | - | Fraud Alert! Application Invoice Scam \| City of Hamilton |
| [View Page](https://www.hamilton.ca/alert/dundurn-castle-will-temporarily-close-beginning-monday-january-4-2027) | 2 | 0 | 0 | - | Dundurn Castle will temporarily close beginning Monday, January 4, 2027 \| City of Hamilton |
| [View Page](https://www.hamilton.ca/alert/phone-payments-currently-unavailable) | 2 | 0 | 0 | - | Phone payments currently unavailable \| City of Hamilton |
| [View Page](https://www.hamilton.ca/alert/parking-permit-renewal-update) | 2 | 0 | 0 | - | Parking Permit Renewal Update \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/valley-inn-bridge) | 2 | 0 | 0 | - | Valley Inn Bridge \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/garner-road-wilson-st-hwy-403-ramp) | 2 | 3 | 0 | - | Garner Road (Wilson St to Hwy 403 Off Ramp) \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/43-highway-5-west-park-lot-24-concession-3-flamborough) | 2 | 0 | 0 | - | 43 Highway 5 West, Park of Lot 24, Concession 3, Flamborough \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/ainslie-wood-neighbourhood-traffic-management-study) | 2 | 0 | 0 | - | Ainslie Wood Neighbourhood Traffic Management Study \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/westdale-neighbourhood-neighbourhood-traffic-management-study) | 2 | 0 | 0 | - | Westdale Neighbourhood Neighbourhood Traffic Management Study \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/ancaster-elevated-water-reservoir) | 2 | 0 | 0 | - | Ancaster Elevated Water Reservoir \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/barton-street-and-fifty-road-improvements) | 2 | 4 | 0 | - | Barton Street and Fifty Road Improvements \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/beach-boulevard-community-flood-remediation-study) | 2 | 3 | 0 | - | Beach Boulevard Community Flood Remediation Study \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/birch-avenue-barton-street-burlington-street) | 2 | 3 | 0 | - | Birch Avenue (Barton Street to Burlington Street) \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/dickenson-road-upper-james-st-glancaster-rd) | 2 | 2 | 0 | - | Dickenson Road (Upper James St to Glancaster Rd) \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/elevated-water-storage-facility-and-pumping-station-pressure-district-7) | 2 | 0 | 0 | - | Elevated Water Storage Facility and Pumping Station for Pressure District 7 \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/glancaster-road-improvements-dickenson-rd-garner-rd) | 2 | 3 | 0 | - | Glancaster Road Improvements (Dickenson Rd to Garner Rd) \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/highway-8-dewitt-road-fifty-road-improvements) | 2 | 2 | 0 | - | Highway 8 (Dewitt Road to Fifty Road) Improvements \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/regional-road-56-dalgleish-trail-cemetery-road) | 2 | 0 | 0 | - | Regional Road 56 (Dalgleish Trail to Cemetery Road) \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/king-street-west-dundas-bridge) | 2 | 0 | 0 | - | King Street West (Dundas) Bridge \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/lynden-communal-water-supply) | 2 | 0 | 0 | - | Lynden Communal Water Supply \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/highway-5-grindstone-creek-utility-relocation) | 2 | 0 | 0 | - | Highway 5 Grindstone Creek Utility Relocation \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/main-whitney-hd17a-water-pumping-station) | 2 | 2 | 0 | - | Main &amp; Whitney (HD17A) Water Pumping Station \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/mohawk-road-mcniven-road-hwy-403) | 2 | 0 | 0 | - | Mohawk Road (McNiven Road to Hwy 403) \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/mohawk-road-ramp) | 2 | 3 | 0 | - | Mohawk Road Ramp \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/new-septage-waste-haulage-receiving-station) | 2 | 4 | 0 | - | New Septage Waste Haulage Receiving Station \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/rymal-road-upper-james-street-dartnall-road) | 2 | 2 | 0 | - | Rymal Road (Upper James Street to Dartnall Road) \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/southcote-road-garner-road-golf-links-road) | 2 | 0 | 0 | - | Southcote Road (Garner Road to Golf Links Road) \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/street-c-leavette-blvd-southeast-quadrant-highway-56-interchange) | 2 | 0 | 0 | - | Street C (Leavette Blvd) in Southeast Quadrant of Highway 5/6 Interchange \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/twenty-road-east-upper-red-hill-valley-parkway-extensions) | 2 | 3 | 0 | - | Twenty Road East &amp; Upper Red Hill Valley Parkway Extensions \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/upper-wellington-street-limeridge-road-east-stone-church-road-east) | 2 | 2 | 0 | - | Upper Wellington Street (Limeridge Road East to Stone Church Road East) \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/waterdown-community-node-transportation-management-plan) | 2 | 0 | 0 | - | Waterdown Community Node Transportation Management Plan \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/waterdownaldershot-transportation-master-plan) | 2 | 0 | 0 | - | Waterdown/Aldershot Transportation Master Plan \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/waterdown-trunk-watermain-twinning-class) | 2 | 2 | 0 | - | Waterdown Trunk Watermain Twinning Class \| City of Hamilton |
| [View Page](https://www.hamilton.ca/environmental-assessments/york-valley-road-hd016-booster-pumping-station-capacity-upgrades) | 2 | 0 | 0 | - | York &amp; Valley Road (HD016) Booster Pumping Station Capacity Upgrades \| City of Hamilton |

## 🔧 Most Common Issues (ALFA)

These ALFA accessibility issues appear most frequently across your pages:

✅ No ALFA failed rules detected!

## 🔧 Most Common Issues (axe)

These axe accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| region | **50** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/region) |
| aria-allowed-attr | **3** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/aria-allowed-attr) |
| aria-prohibited-attr | **3** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/aria-prohibited-attr) |
| button-name | **3** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/button-name) |
| heading-order | **2** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/heading-order) |
| label-content-name-mismatch | **1** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/label-content-name-mismatch) |
| scrollable-region-focusable | **1** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/scrollable-region-focusable) |
| select-name | **1** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/select-name) |
| target-size | **1** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/target-size) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue. Consider fixing the most common issues first for maximum impact.

> 🤖 **Future Enhancement**: This report will soon include AI-powered fix suggestions for authenticated GitHub users (opt-in only, no auto-run AI).

## 🔍 Cross-Page Patterns: Common HTML Issues

These HTML patterns cause the same accessibility errors across multiple pages. **Fix the pattern once in your codebase to fix it everywhere!**

### 🎯 Top Patterns to Fix (Highest Impact)

#### Pattern 1: Affects 50 page(s) - 50 occurrence(s)

**Scanner**: axe
**Rule**: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate
**Issue**: All page content should be contained by landmarks

**HTML Pattern**:
```html
<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">
```

**XPath** (use in browser DevTools):
```
#edit-title-container
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('#edit-title-container')`
5. The element will be highlighted

**Affected Pages**:
- https://www.hamilton.ca/
- https://www.hamilton.ca/alert/risk-west-nile-virus-hamilton-low
- https://www.hamilton.ca/alert/beach-water-quality-monitoring-has-ended-season
- https://www.hamilton.ca/alert/griffin-house-closed-capital-project-works
- https://www.hamilton.ca/alert/park-closures-list-park-construction-redevelopment-projects
- *...and 45 more page(s)*

---

#### Pattern 2: Affects 3 page(s) - 4 occurrence(s)

**Scanner**: axe
**Rule**: [aria-prohibited-attr](https://dequeuniversity.com/rules/axe/4.14/aria-prohibited-attr?application=playwright)
**Impact**: serious
**Issue**: Elements must only use permitted ARIA attributes

**HTML Pattern**:
```html
<div class="html5-video-player ytp-hide-controls ytp-exp-bottom-control-flexbox ytp-modern-caption ytp-livebadge-color unstarted-mode ytp-small-mode" tabindex="" id="movie_player" data-version="/s/player/e03ac44d/player_embed_tcl.vflset/en_US/base.js" aria-label="YouTube Video Player">
```

**XPath** (use in browser DevTools):
```
#\36 52565279
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('#\36 52565279')`
5. The element will be highlighted

**Affected Pages**:
- https://www.hamilton.ca/environmental-assessments/beach-boulevard-community-flood-remediation-study
- https://www.hamilton.ca/environmental-assessments/dickenson-road-upper-james-st-glancaster-rd
- https://www.hamilton.ca/environmental-assessments/twenty-road-east-upper-red-hill-valley-parkway-extensions

---

#### Pattern 3: Affects 3 page(s) - 4 occurrence(s)

**Scanner**: axe
**Rule**: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**Issue**: Buttons must have discernible text

**HTML Pattern**:
```html
<button class="ytmVideoInfoLink ytmVideoInfoChannelAvatar"><img class="ytCoreImageHost ytmVideoInfoChannelLogo ytCoreImageFillParentHeight ytCoreImageFillParentWidth ytCoreImageContentModeScaleAspectFill" alt="thumbnail-image" style="background-color: transparent;"></button>
```

**XPath** (use in browser DevTools):
```
#\36 52565279
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('#\36 52565279')`
5. The element will be highlighted

**Affected Pages**:
- https://www.hamilton.ca/environmental-assessments/beach-boulevard-community-flood-remediation-study
- https://www.hamilton.ca/environmental-assessments/dickenson-road-upper-james-st-glancaster-rd
- https://www.hamilton.ca/environmental-assessments/twenty-road-east-upper-red-hill-valley-parkway-extensions

---

> 💡 **Pro Tip**: These patterns likely come from shared components or templates in your codebase. Fix them in the component/template source, and the fix will propagate to all affected pages.

## 🧭 Pattern and Container Inventory

**69 unique patterns** across 50 page(s) and 478 occurrence(s). Container categories are selector-derived candidates, not component ownership.

Locator coverage: 57 pattern(s) with selectors, 0 mixed, 11 HTML-only, 1 with no locator.

| Category | Unique patterns | Occurrences | Pages |
|---|---:|---:|---:|
| Buttons | 6 | 6 | 4 |
| Complementary content | 2 | 51 | 50 |
| Form controls | 9 | 106 | 50 |
| Headings | 1 | 2 | 2 |
| Links | 15 | 64 | 50 |
| Lists | 1 | 1 | 1 |
| Main content | 20 | 20 | 3 |
| Navigation | 4 | 130 | 50 |
| Unassigned | 11 | 98 | 50 |

### Patterns by container

| Container | Rule | Engine | Occurrences | Pages | Pattern ID |
|---|---|---|---:|---:|---|
| Links (link) | aria_content_in_landmark | IBM Equal Access | 50 | 50 | A11Y-PAT-17C4A2B597A4 |
| Form controls (form-control) | missing-form-labels | Semantica11y | 50 | 50 | A11Y-PAT-5886DC37F8BC |
| Navigation (navigation) | aria_role_redundant | IBM Equal Access | 50 | 50 | A11Y-PAT-8511F400FD20 |
| Navigation (navigation) | aria_role_redundant | IBM Equal Access | 50 | 50 | A11Y-PAT-B413FF4539FA |
| Complementary content (complementary) | aria_complementary_labelled | IBM Equal Access | 50 | 50 | A11Y-PAT-EBD50B588FAD |
| Unassigned | region | axe-core | 50 | 50 | A11Y-PAT-F7DB933D94A6 |
| Form controls (form-control) | missing-form-labels | Semantica11y | 49 | 49 | A11Y-PAT-497A0E61AF6A |
| Navigation (navigation) | aria_role_redundant | IBM Equal Access | 27 | 27 | A11Y-PAT-0458E2C7AFA5 |
| Unassigned | aria-structure | Semantica11y | 24 | 14 | A11Y-PAT-88B78329929C |
| Unassigned | aria-structure | Semantica11y | 14 | 14 | A11Y-PAT-7EFFB85C8C47 |
| Navigation (navigation) | aria_role_redundant | IBM Equal Access | 3 | 3 | A11Y-PAT-3844D48BF09C |
| Unassigned | reflow-risk | Reflow risk indicator | 3 | 3 | A11Y-PAT-7B1DF284B882 |
| Headings (heading) | heading-order | axe-core | 2 | 2 | A11Y-PAT-4A8B5455F77A |
| Main content (main) | aria_landmark_name_unique | IBM Equal Access | 1 | 1 | A11Y-PAT-05129348575D |
| Form controls (form-control) | missing-form-labels | Semantica11y | 1 | 1 | A11Y-PAT-066525448D42 |
| Buttons (button) | button-name | axe-core | 1 | 1 | A11Y-PAT-11C51C4289E8 |
| Main content (main) | html_lang_exists | IBM Equal Access | 1 | 1 | A11Y-PAT-141D67875E87 |
| Complementary content (complementary) | aria_form_label_unique | IBM Equal Access | 1 | 1 | A11Y-PAT-17B2CBCFF1EA |
| Links (link) | native-label | Semantica11y | 1 | 1 | A11Y-PAT-1A25061669EF |
| Links (link) | aria-allowed-attr | axe-core | 1 | 1 | A11Y-PAT-206E389783C8 |

_Showing the first 20 of 69 patterns; see `patterns.csv` for all rows._

## 📊 Detailed Results

Complete scan results for all tested pages:

| Submitted URL | Final URL | Status | HTTP | Redirected | Time (ms) | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Duplicates | Notes |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| https://www.hamilton.ca/ | https://www.hamilton.ca/ | OK | 200 | no | 20792 | 9 | 0 | 20 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch, region, scrollable-region-focusable, select-name, target-size |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_form_label_unique, aria_landmark_name_unique, aria_role_redundant, element_attribute_deprecated, element_tabbable_role_valid, html_lang_exists, input_label_exists, label_name_visible, svg_graphics_labelled |
| https://www.hamilton.ca/alert/risk-west-nile-virus-hamilton-low | https://www.hamilton.ca/alert/risk-west-nile-virus-hamilton-low | OK | 200 | no | 17117 | 1 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/alert/beach-water-quality-monitoring-has-ended-season | https://www.hamilton.ca/alert/beach-water-quality-monitoring-has-ended-season | OK | 200 | no | 17510 | 1 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/alert/griffin-house-closed-capital-project-works | https://www.hamilton.ca/alert/griffin-house-closed-capital-project-works | OK | 200 | no | 20629 | 1 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/alert/park-closures-list-park-construction-redevelopment-projects | https://www.hamilton.ca/alert/park-closures-list-park-construction-redevelopment-projects | OK | 200 | no | 20660 | 1 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/alert/dog-park-and-free-running-area-closures | https://www.hamilton.ca/alert/dog-park-and-free-running-area-closures | OK | 200 | no | 18409 | 2 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/alert/trail-closures | https://www.hamilton.ca/alert/trail-closures | OK | 200 | no | 18644 | 2 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/alert/dental-health-bus-closed-due-ongoing-mechanical-issues | https://www.hamilton.ca/alert/dental-health-bus-closed-due-ongoing-mechanical-issues | OK | 200 | no | 18935 | 1 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/alert/notice-application-larvicides-west-nile-virus-control | https://www.hamilton.ca/alert/notice-application-larvicides-west-nile-virus-control | OK | 200 | no | 19065 | 1 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/alert/no-active-heat-warning | https://www.hamilton.ca/alert/no-active-heat-warning | OK | 200 | no | 19529 | 1 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/alert/escarpment-stairs-safety-security-improvements | https://www.hamilton.ca/alert/escarpment-stairs-safety-security-improvements | OK | 200 | no | 19465 | 1 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/alert/planning-application-digital-file-naming-conventions | https://www.hamilton.ca/alert/planning-application-digital-file-naming-conventions | OK | 200 | no | 19648 | 1 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/alert/coyotes-sighted-valley-park-area | https://www.hamilton.ca/alert/coyotes-sighted-valley-park-area | OK | 200 | no | 19476 | 1 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/alert/coyotes-sighted-valley-park-area-0 | https://www.hamilton.ca/alert/coyotes-sighted-valley-park-area-0 | OK | 200 | no | 19706 | 1 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/alert/happy-holidays-whats-open-closed | https://www.hamilton.ca/alert/happy-holidays-whats-open-closed | OK | 200 | no | 20453 | 1 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/alert/tax-scam-alert | https://www.hamilton.ca/alert/tax-scam-alert | OK | 200 | no | 19514 | 1 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/alert/fraud-alert-ped-planning-application-invoice-scam | https://www.hamilton.ca/alert/fraud-alert-ped-planning-application-invoice-scam | OK | 200 | no | 19905 | 1 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/alert/dundurn-castle-will-temporarily-close-beginning-monday-january-4-2027 | https://www.hamilton.ca/alert/dundurn-castle-will-temporarily-close-beginning-monday-january-4-2027 | OK | 200 | no | 19545 | 1 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/alert/phone-payments-currently-unavailable | https://www.hamilton.ca/alert/phone-payments-currently-unavailable | OK | 200 | no | 19295 | 1 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/alert/parking-permit-renewal-update | https://www.hamilton.ca/alert/parking-permit-renewal-update | OK | 200 | no | 19420 | 1 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/environmental-assessments/valley-inn-bridge | https://www.hamilton.ca/environmental-assessments/valley-inn-bridge | OK | 200 | no | 19684 | 1 | 0 | 5 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/environmental-assessments/garner-road-wilson-st-hwy-403-ramp | https://www.hamilton.ca/environmental-assessments/garner-road-wilson-st-hwy-403-ramp | OK | 200 | no | 20620 | 1 | 0 | 5 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/environmental-assessments/43-highway-5-west-park-lot-24-concession-3-flamborough | https://www.hamilton.ca/environmental-assessments/43-highway-5-west-park-lot-24-concession-3-flamborough | OK | 200 | no | 19716 | 1 | 0 | 5 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/environmental-assessments/ainslie-wood-neighbourhood-traffic-management-study | https://www.hamilton.ca/environmental-assessments/ainslie-wood-neighbourhood-traffic-management-study | OK | 200 | no | 20192 | 1 | 0 | 5 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/environmental-assessments/westdale-neighbourhood-neighbourhood-traffic-management-study | https://www.hamilton.ca/environmental-assessments/westdale-neighbourhood-neighbourhood-traffic-management-study | OK | 200 | no | 19824 | 1 | 0 | 5 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/environmental-assessments/ancaster-elevated-water-reservoir | https://www.hamilton.ca/environmental-assessments/ancaster-elevated-water-reservoir | OK | 200 | no | 19637 | 1 | 0 | 5 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/environmental-assessments/barton-street-and-fifty-road-improvements | https://www.hamilton.ca/environmental-assessments/barton-street-and-fifty-road-improvements | OK | 200 | no | 21809 | 1 | 0 | 5 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/environmental-assessments/beach-boulevard-community-flood-remediation-study | https://www.hamilton.ca/environmental-assessments/beach-boulevard-community-flood-remediation-study | OK | 200 | no | 23049 | 7 | 0 | 5 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-allowed-attr, aria-prohibited-attr, button-name, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/environmental-assessments/birch-avenue-barton-street-burlington-street | https://www.hamilton.ca/environmental-assessments/birch-avenue-barton-street-burlington-street | OK | 200 | no | 20002 | 1 | 0 | 5 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/environmental-assessments/dickenson-road-upper-james-st-glancaster-rd | https://www.hamilton.ca/environmental-assessments/dickenson-road-upper-james-st-glancaster-rd | OK | 200 | no | 21458 | 4 | 0 | 5 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-allowed-attr, aria-prohibited-attr, button-name, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/environmental-assessments/elevated-water-storage-facility-and-pumping-station-pressure-district-7 | https://www.hamilton.ca/environmental-assessments/elevated-water-storage-facility-and-pumping-station-pressure-district-7 | OK | 200 | no | 19946 | 1 | 0 | 5 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/environmental-assessments/glancaster-road-improvements-dickenson-rd-garner-rd | https://www.hamilton.ca/environmental-assessments/glancaster-road-improvements-dickenson-rd-garner-rd | OK | 200 | no | 20709 | 1 | 0 | 8 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant, element_attribute_deprecated, html_lang_exists, svg_graphics_labelled |
| https://www.hamilton.ca/environmental-assessments/highway-8-dewitt-road-fifty-road-improvements | https://www.hamilton.ca/environmental-assessments/highway-8-dewitt-road-fifty-road-improvements | OK | 200 | no | 19741 | 1 | 0 | 5 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/environmental-assessments/regional-road-56-dalgleish-trail-cemetery-road | https://www.hamilton.ca/environmental-assessments/regional-road-56-dalgleish-trail-cemetery-road | OK | 200 | no | 19888 | 1 | 0 | 5 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/environmental-assessments/king-street-west-dundas-bridge | https://www.hamilton.ca/environmental-assessments/king-street-west-dundas-bridge | OK | 200 | no | 19688 | 1 | 0 | 5 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/environmental-assessments/lynden-communal-water-supply | https://www.hamilton.ca/environmental-assessments/lynden-communal-water-supply | OK | 200 | no | 19858 | 1 | 0 | 5 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/environmental-assessments/highway-5-grindstone-creek-utility-relocation | https://www.hamilton.ca/environmental-assessments/highway-5-grindstone-creek-utility-relocation | OK | 200 | no | 20027 | 1 | 0 | 5 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/environmental-assessments/main-whitney-hd17a-water-pumping-station | https://www.hamilton.ca/environmental-assessments/main-whitney-hd17a-water-pumping-station | OK | 200 | no | 20574 | 1 | 0 | 5 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/environmental-assessments/mohawk-road-mcniven-road-hwy-403 | https://www.hamilton.ca/environmental-assessments/mohawk-road-mcniven-road-hwy-403 | OK | 200 | no | 19958 | 1 | 0 | 5 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/environmental-assessments/mohawk-road-ramp | https://www.hamilton.ca/environmental-assessments/mohawk-road-ramp | OK | 200 | no | 20150 | 1 | 0 | 5 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/environmental-assessments/new-septage-waste-haulage-receiving-station | https://www.hamilton.ca/environmental-assessments/new-septage-waste-haulage-receiving-station | OK | 200 | no | 19652 | 1 | 0 | 5 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/environmental-assessments/rymal-road-upper-james-street-dartnall-road | https://www.hamilton.ca/environmental-assessments/rymal-road-upper-james-street-dartnall-road | OK | 200 | no | 20224 | 1 | 0 | 5 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/environmental-assessments/southcote-road-garner-road-golf-links-road | https://www.hamilton.ca/environmental-assessments/southcote-road-garner-road-golf-links-road | OK | 200 | no | 19947 | 1 | 0 | 5 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/environmental-assessments/street-c-leavette-blvd-southeast-quadrant-highway-56-interchange | https://www.hamilton.ca/environmental-assessments/street-c-leavette-blvd-southeast-quadrant-highway-56-interchange | OK | 200 | no | 19612 | 1 | 0 | 5 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/environmental-assessments/twenty-road-east-upper-red-hill-valley-parkway-extensions | https://www.hamilton.ca/environmental-assessments/twenty-road-east-upper-red-hill-valley-parkway-extensions | OK | 200 | no | 21708 | 4 | 0 | 7 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-allowed-attr, aria-prohibited-attr, button-name, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant, html_lang_exists, svg_graphics_labelled |
| https://www.hamilton.ca/environmental-assessments/upper-wellington-street-limeridge-road-east-stone-church-road-east | https://www.hamilton.ca/environmental-assessments/upper-wellington-street-limeridge-road-east-stone-church-road-east | OK | 200 | no | 20220 | 1 | 0 | 5 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/environmental-assessments/waterdown-community-node-transportation-management-plan | https://www.hamilton.ca/environmental-assessments/waterdown-community-node-transportation-management-plan | OK | 200 | no | 19655 | 1 | 0 | 5 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/environmental-assessments/waterdownaldershot-transportation-master-plan | https://www.hamilton.ca/environmental-assessments/waterdownaldershot-transportation-master-plan | OK | 200 | no | 21146 | 1 | 0 | 5 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/environmental-assessments/waterdown-trunk-watermain-twinning-class | https://www.hamilton.ca/environmental-assessments/waterdown-trunk-watermain-twinning-class | OK | 200 | no | 21581 | 1 | 0 | 5 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |
| https://www.hamilton.ca/environmental-assessments/york-valley-road-hd016-booster-pumping-station-capacity-upgrades | https://www.hamilton.ca/environmental-assessments/york-valley-road-hd016-booster-pumping-station-capacity-upgrades | OK | 200 | no | 19795 | 1 | 0 | 5 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant |

## Detailed Failure Information (ALFA)

## Detailed Failure Information (axe)

### https://www.hamilton.ca/

#### Rule: [label-content-name-mismatch](https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-27
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="/city-council/council-committee" aria-label="Link to City Council" data-once="external-links">`
- XPath: `a[aria-label="Link to City Council"]`

**Failure 2:**
- First identified: 2026-12-27
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="https://engage.hamilton.ca/" aria-label="Link to Public Consultation" data-once="external-links" class="link--external" target="_blank" rel="noopener noreferrel">`
- XPath: `a[href$="engage.hamilton.ca/"]`

**Failure 3:**
- First identified: 2026-12-27
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="https://city-dashboard-spatialsolutions.hub.arcgis.com/" aria-label="Link to City Dashboard" data-once="external-links" class="link--external" target="_blank" rel="noopener noreferrel">`
- XPath: `a[aria-label="Link to City Dashboard"]`

**Failure 4:**
- First identified: 2026-12-27
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a href="/city-council/plans-strategies/strategies/digital-strategy/myhamiltonca-portal" aria-label="Link to my.hamilton.ca Portal" data-once="external-links">`
- XPath: `a[aria-label="Link to my.hamilton.ca Portal"]`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

#### Rule: [scrollable-region-focusable](https://dequeuniversity.com/rules/axe/4.14/scrollable-region-focusable?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.1.1](https://www.w3.org/WAI/WCAG22/Understanding/keyboard), [SC 2.1.3](https://www.w3.org/WAI/WCAG22/Understanding/keyboard-no-exception) (Level A)

**Failure 1:**
- First identified: 2026-12-27
- Message: Scrollable region must have keyboard access
- HTML: `<ul class="list">`
- XPath: `.list`

#### Rule: [select-name](https://dequeuniversity.com/rules/axe/4.14/select-name?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-27
- Message: Select element must have an accessible name
- HTML: `<select class="simpler-select form-element form-element--type-select required form-select hidden initialized" id="edit-menu-item--level-0" data-once="simpler-selects" style="display: none;">`
- XPath: `#edit-menu-item--level-0`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-27
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="https://x.com/intent..." dir="auto" rel="noopener noreferrer ..." target="_blank" role="link" class="css-4rbku5 css-18t94..." style="color: rgb(0, 111, 2...">`
- XPath: `#twitter-widget-0`

**Failure 2:**
- First identified: 2026-12-27
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="https://x.com/intent..." dir="auto" rel="noopener noreferrer ..." target="_blank" role="link" class="css-4rbku5 css-18t94..." style="color: rgb(0, 111, 2...">`
- XPath: `#twitter-widget-1`

### https://www.hamilton.ca/alert/risk-west-nile-virus-hamilton-low

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/alert/beach-water-quality-monitoring-has-ended-season

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/alert/griffin-house-closed-capital-project-works

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/alert/park-closures-list-park-construction-redevelopment-projects

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/alert/dog-park-and-free-running-area-closures

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: Heading levels should only increase by one
- HTML: `<h3>Birch Avenue Leash Free Dog Park</h3>`
- XPath: `h3`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/alert/trail-closures

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: Heading levels should only increase by one
- HTML: `<h3>Village Green Park – Pathway Behind Tennis Club</h3>`
- XPath: `h3`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/alert/dental-health-bus-closed-due-ongoing-mechanical-issues

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/alert/notice-application-larvicides-west-nile-virus-control

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/alert/no-active-heat-warning

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/alert/escarpment-stairs-safety-security-improvements

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/alert/planning-application-digital-file-naming-conventions

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/alert/coyotes-sighted-valley-park-area

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/alert/coyotes-sighted-valley-park-area-0

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/alert/happy-holidays-whats-open-closed

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/alert/tax-scam-alert

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/alert/fraud-alert-ped-planning-application-invoice-scam

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/alert/dundurn-castle-will-temporarily-close-beginning-monday-january-4-2027

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/alert/phone-payments-currently-unavailable

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/alert/parking-permit-renewal-update

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/environmental-assessments/valley-inn-bridge

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/environmental-assessments/garner-road-wilson-st-hwy-403-ramp

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/environmental-assessments/43-highway-5-west-park-lot-24-concession-3-flamborough

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/environmental-assessments/ainslie-wood-neighbourhood-traffic-management-study

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/environmental-assessments/westdale-neighbourhood-neighbourhood-traffic-management-study

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/environmental-assessments/ancaster-elevated-water-reservoir

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/environmental-assessments/barton-street-and-fifty-road-improvements

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/environmental-assessments/beach-boulevard-community-flood-remediation-study

#### Rule: [aria-allowed-attr](https://dequeuniversity.com/rules/axe/4.14/aria-allowed-attr?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-27
- Message: Elements must only use supported ARIA attributes
- HTML: `<a class="ytmVideoInfoVideoTitle" aria-level="2" href="https://www.youtube.com/watch?v=C4oa5oJ5Bxk">`
- XPath: `#\36 52565279`

**Failure 2:**
- First identified: 2026-12-27
- Message: Elements must only use supported ARIA attributes
- HTML: `<a class="ytmVideoInfoVideoTitle" aria-level="2" href="https://www.youtube.com/watch?v=TH0dlmsbWkU"><span class="ytAttributedStringHost ytmVideoInfoLink ytAttributedStringWhiteSpaceNoWrap" style="">Beach Boulevard Community Flood Remediation Study Virtual PIC #1</span></a>`
- XPath: `#\34 1919166`

#### Rule: [aria-prohibited-attr](https://dequeuniversity.com/rules/axe/4.14/aria-prohibited-attr?application=playwright)
**Impact**: serious
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-27
- Message: Elements must only use permitted ARIA attributes
- HTML: `<div class="html5-video-player ytp-hide-controls ytp-exp-bottom-control-flexbox ytp-modern-caption ytp-livebadge-color unstarted-mode ytp-small-mode" tabindex="" id="movie_player" data-version="/s/player/e03ac44d/player_embed_tcl.vflset/en_US/base.js" aria-label="YouTube Video Player">`
- XPath: `#\36 52565279`

**Failure 2:**
- First identified: 2026-12-27
- Message: Elements must only use permitted ARIA attributes
- HTML: `<div class="html5-video-player ytp-hide-controls ytp-exp-bottom-control-flexbox ytp-modern-caption ytp-livebadge-color unstarted-mode ytp-small-mode" tabindex="" id="movie_player" data-version="/s/player/e03ac44d/player_embed_tcl.vflset/en_US/base.js" aria-label="YouTube Video Player">`
- XPath: `#\34 1919166`

#### Rule: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-27
- Message: Buttons must have discernible text
- HTML: `<button class="ytmVideoInfoLink ytmVideoInfoChannelAvatar"><img class="ytCoreImageHost ytmVideoInfoChannelLogo ytCoreImageFillParentHeight ytCoreImageFillParentWidth ytCoreImageContentModeScaleAspectFill" alt="thumbnail-image" style="background-color: transparent;"></button>`
- XPath: `#\36 52565279`

**Failure 2:**
- First identified: 2026-12-27
- Message: Buttons must have discernible text
- HTML: `<button class="ytmVideoInfoLink ytmVideoInfoChannelAvatar"><img class="ytCoreImageHost ytmVideoInfoChannelLogo ytCoreImageFillParentHeight ytCoreImageFillParentWidth ytCoreImageContentModeScaleAspectFill" alt="thumbnail-image" style="background-color: transparent;"></button>`
- XPath: `#\34 1919166`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/environmental-assessments/birch-avenue-barton-street-burlington-street

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/environmental-assessments/dickenson-road-upper-james-st-glancaster-rd

#### Rule: [aria-allowed-attr](https://dequeuniversity.com/rules/axe/4.14/aria-allowed-attr?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-27
- Message: Elements must only use supported ARIA attributes
- HTML: `<a class="ytmVideoInfoVideoTitle" aria-level="2" href="https://www.youtube.com/watch?v=fS3cYCX9510"><span class="ytAttributedStringHost ytmVideoInfoLink ytAttributedStringWhiteSpaceNoWrap" style="">Dickenson Road EA - PIC #2</span></a>`
- XPath: `#\35 81188214`

#### Rule: [aria-prohibited-attr](https://dequeuniversity.com/rules/axe/4.14/aria-prohibited-attr?application=playwright)
**Impact**: serious
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-27
- Message: Elements must only use permitted ARIA attributes
- HTML: `<div class="html5-video-player ytp-hide-controls ytp-exp-bottom-control-flexbox ytp-modern-caption ytp-livebadge-color unstarted-mode ytp-small-mode" tabindex="" id="movie_player" data-version="/s/player/e03ac44d/player_embed_tcl.vflset/en_US/base.js" aria-label="YouTube Video Player">`
- XPath: `#\35 81188214`

#### Rule: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-27
- Message: Buttons must have discernible text
- HTML: `<button class="ytmVideoInfoLink ytmVideoInfoChannelAvatar"><img class="ytCoreImageHost ytmVideoInfoChannelLogo ytCoreImageFillParentHeight ytCoreImageFillParentWidth ytCoreImageContentModeScaleAspectFill" alt="thumbnail-image" style="background-color: transparent;"></button>`
- XPath: `#\35 81188214`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/environmental-assessments/elevated-water-storage-facility-and-pumping-station-pressure-district-7

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/environmental-assessments/glancaster-road-improvements-dickenson-rd-garner-rd

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/environmental-assessments/highway-8-dewitt-road-fifty-road-improvements

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/environmental-assessments/regional-road-56-dalgleish-trail-cemetery-road

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/environmental-assessments/king-street-west-dundas-bridge

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/environmental-assessments/lynden-communal-water-supply

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/environmental-assessments/highway-5-grindstone-creek-utility-relocation

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/environmental-assessments/main-whitney-hd17a-water-pumping-station

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/environmental-assessments/mohawk-road-mcniven-road-hwy-403

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/environmental-assessments/mohawk-road-ramp

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/environmental-assessments/new-septage-waste-haulage-receiving-station

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/environmental-assessments/rymal-road-upper-james-street-dartnall-road

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/environmental-assessments/southcote-road-garner-road-golf-links-road

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/environmental-assessments/street-c-leavette-blvd-southeast-quadrant-highway-56-interchange

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/environmental-assessments/twenty-road-east-upper-red-hill-valley-parkway-extensions

#### Rule: [aria-allowed-attr](https://dequeuniversity.com/rules/axe/4.14/aria-allowed-attr?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-27
- Message: Elements must only use supported ARIA attributes
- HTML: `<a class="ytmVideoInfoVideoTitle" aria-level="2" href="https://www.youtube.com/watch?v=kG5XJtMC0aU"><span class="ytAttributedStringHost ytmVideoInfoLink ytAttributedStringWhiteSpaceNoWrap" style="">Twenty Road East and Upper Red Hill Valley Parkway Extension - Virtual PIC #1</span></a>`
- XPath: `#\32 32878105`

#### Rule: [aria-prohibited-attr](https://dequeuniversity.com/rules/axe/4.14/aria-prohibited-attr?application=playwright)
**Impact**: serious
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-27
- Message: Elements must only use permitted ARIA attributes
- HTML: `<div class="html5-video-player ytp-hide-controls ytp-exp-bottom-control-flexbox ytp-modern-caption ytp-livebadge-color unstarted-mode ytp-small-mode" tabindex="" id="movie_player" data-version="/s/player/e03ac44d/player_embed_tcl.vflset/en_US/base.js" aria-label="YouTube Video Player">`
- XPath: `#\32 32878105`

#### Rule: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-27
- Message: Buttons must have discernible text
- HTML: `<button class="ytmVideoInfoLink ytmVideoInfoChannelAvatar"><img class="ytCoreImageHost ytmVideoInfoChannelLogo ytCoreImageFillParentHeight ytCoreImageFillParentWidth ytCoreImageContentModeScaleAspectFill" alt="thumbnail-image" style="background-color: transparent;"></button>`
- XPath: `#\32 32878105`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/environmental-assessments/upper-wellington-street-limeridge-road-east-stone-church-road-east

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/environmental-assessments/waterdown-community-node-transportation-management-plan

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/environmental-assessments/waterdownaldershot-transportation-master-plan

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/environmental-assessments/waterdown-trunk-watermain-twinning-class

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`

### https://www.hamilton.ca/environmental-assessments/york-valley-road-hd016-booster-pumping-station-capacity-upgrades

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-27
- Message: All page content should be contained by landmarks
- HTML: `<div class="feedback--title-wrapper js-form-wrapper form-wrapper" data-drupal-selector="edit-title-container" id="edit-title-container">`
- XPath: `#edit-title-container`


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

- Frame and shadow-root coverage is bounded by each engine's own traversal. Findings inside frames may be attributed to the frame element in the top document.
- Every accepted page was scanned.

See the HTML report for the per-criterion coverage table and the manual assessment workspace.

## 🔗 Multi-engine evidence

Raw observations are never merged by this section. A correlated issue needs the same resolved target and a compatible failure mechanism.

- Raw engine observations: 323
- Correlated issues (2+ engines, same resolved target): 2
- Verified cross-engine equivalents: 0
- Equivalent but version-mismatched mappings: 2
- Inferred equivalents (no ACT mapping): 0
- Single-engine findings: 4
- Related but distinct findings: 0
- Target disagreements: 1
- Not comparable (different test conditions): 0
- Insufficient evidence (unresolved target or unmapped rule): 315

### Observations per page and engine

| Page | axe | equalAccess |
|:---|---:---:|---:|
| https://www.hamilton.ca/ | 9 | 20 |
| https://www.hamilton.ca/environmental-assessments/beach-boulevard-community-flood-remediation-study | 7 | 5 |
| https://www.hamilton.ca/environmental-assessments/twenty-road-east-upper-red-hill-valley-parkway-extensions | 4 | 7 |
| https://www.hamilton.ca/environmental-assessments/dickenson-road-upper-james-st-glancaster-rd | 4 | 5 |
| https://www.hamilton.ca/environmental-assessments/glancaster-road-improvements-dickenson-rd-garner-rd | 1 | 8 |
| https://www.hamilton.ca/alert/dog-park-and-free-running-area-closures | 2 | 4 |
| https://www.hamilton.ca/alert/trail-closures | 2 | 4 |
| https://www.hamilton.ca/environmental-assessments/43-highway-5-west-park-lot-24-concession-3-flamborough | 1 | 5 |
| https://www.hamilton.ca/environmental-assessments/ainslie-wood-neighbourhood-traffic-management-study | 1 | 5 |
| https://www.hamilton.ca/environmental-assessments/ancaster-elevated-water-reservoir | 1 | 5 |
| https://www.hamilton.ca/environmental-assessments/barton-street-and-fifty-road-improvements | 1 | 5 |
| https://www.hamilton.ca/environmental-assessments/birch-avenue-barton-street-burlington-street | 1 | 5 |
| https://www.hamilton.ca/environmental-assessments/elevated-water-storage-facility-and-pumping-station-pressure-district-7 | 1 | 5 |
| https://www.hamilton.ca/environmental-assessments/garner-road-wilson-st-hwy-403-ramp | 1 | 5 |
| https://www.hamilton.ca/environmental-assessments/highway-5-grindstone-creek-utility-relocation | 1 | 5 |
| https://www.hamilton.ca/environmental-assessments/highway-8-dewitt-road-fifty-road-improvements | 1 | 5 |
| https://www.hamilton.ca/environmental-assessments/king-street-west-dundas-bridge | 1 | 5 |
| https://www.hamilton.ca/environmental-assessments/lynden-communal-water-supply | 1 | 5 |
| https://www.hamilton.ca/environmental-assessments/main-whitney-hd17a-water-pumping-station | 1 | 5 |
| https://www.hamilton.ca/environmental-assessments/mohawk-road-mcniven-road-hwy-403 | 1 | 5 |
| https://www.hamilton.ca/environmental-assessments/mohawk-road-ramp | 1 | 5 |
| https://www.hamilton.ca/environmental-assessments/new-septage-waste-haulage-receiving-station | 1 | 5 |
| https://www.hamilton.ca/environmental-assessments/regional-road-56-dalgleish-trail-cemetery-road | 1 | 5 |
| https://www.hamilton.ca/environmental-assessments/rymal-road-upper-james-street-dartnall-road | 1 | 5 |
| https://www.hamilton.ca/environmental-assessments/southcote-road-garner-road-golf-links-road | 1 | 5 |

### Correlated findings

#### ACT 2ee8b8 — https://www.hamilton.ca/

- Target: `dom:v1:22bc2c1e64358f728d72b1d64aff201a1d192ff75dae9ef7fcb73e95bfc8c553:/html[1]/body[1]/div[1]/div[1]/main[1]/div[1]/section[1]/div[1]/div[1]/article[1]/div[1]/div[4]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/a[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `label-content-name-mismatch` | `a[href$="engage.hamilton.ca/"]` | css | `report.json#/results/0/axe/failures/1` |
| Equal Access | `label_name_visible` | `/html[1]/body[1]/div[1]/div[1]/main[1]/div[1]/section[1]/div[1]/div[1]/article[1]/div[1]/div[4]/div[1]/div[1]/div[1]/div[1]/div[1]/div[2]/div[1]/a[1]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/9` |

#### ACT e086e5 — https://www.hamilton.ca/

- Target: `dom:v1:22bc2c1e64358f728d72b1d64aff201a1d192ff75dae9ef7fcb73e95bfc8c553:/html[1]/body[1]/div[1]/div[1]/main[1]/div[1]/section[1]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/div[1]/select[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/div[1]/main[1]/div[1]/section[1]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/div[1]/select[1]` | xpath-absolute | `report.json#/results/0/equalAccess/failures/6` |
| axe | `select-name` | `#edit-menu-item--level-0` | css | `report.json#/results/0/axe/failures/6` |

### Single-engine findings

One engine reported each of these on a target no other engine reported at the same time. Silence is not a pass; these are review candidates, not confirmed misses.

- ACT 2ee8b8 — https://www.hamilton.ca/
  - Target: `dom:v1:22bc2c1e64358f728d72b1d64aff201a1d192ff75dae9ef7fcb73e95bfc8c553:/html[1]/body[1]/div[1]/div[1]/main[1]/div[1]/section[1]/div[1]/div[1]/article[1]/div[1]/div[4]/div[1]/div[1]/div[1]/div[1]/div[1]/div[4]/div[1]/a[1]`
  - Only engine: Equal Access (label_name_visible)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT 0ssw9k — https://www.hamilton.ca/
  - Target: `dom:v1:22bc2c1e64358f728d72b1d64aff201a1d192ff75dae9ef7fcb73e95bfc8c553:/html[1]/body[1]/div[1]/div[1]/main[1]/div[1]/section[1]/div[1]/div[1]/article[1]/div[1]/div[2]/div[1]/div[1]/form[1]/div[1]/div[1]/div[1]/div[1]/ul[1]`
  - Only engine: axe (scrollable-region-focusable)
  - No comparable rule: Equal Access.
- ACT 2ee8b8 — https://www.hamilton.ca/
  - Target: `dom:v1:22bc2c1e64358f728d72b1d64aff201a1d192ff75dae9ef7fcb73e95bfc8c553:/html[1]/body[1]/div[1]/div[1]/main[1]/div[1]/section[1]/div[1]/div[1]/article[1]/div[1]/div[4]/div[1]/div[1]/div[1]/div[1]/div[1]/div[3]/div[1]/a[1]`
  - Only engine: Equal Access (label_name_visible)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT 2ee8b8 — https://www.hamilton.ca/
  - Target: `dom:v1:22bc2c1e64358f728d72b1d64aff201a1d192ff75dae9ef7fcb73e95bfc8c553:/html[1]/body[1]/div[1]/div[1]/main[1]/div[1]/section[1]/div[1]/div[1]/article[1]/div[1]/div[4]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]`
  - Only engine: Equal Access (label_name_visible)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.

### Native rules without an ACT mapping

These rules cannot be compared across engines yet. An engine that stays silent on an unmapped rule is not evidence that it passed.

| Engine | Native rule | Observations |
|---|---|---:|
| Equal Access | `aria_role_redundant` | 130 |
| axe | `region` | 50 |
| Equal Access | `aria_complementary_labelled` | 50 |
| Equal Access | `aria_content_in_landmark` | 50 |
| Equal Access | `svg_graphics_labelled` | 4 |
| Equal Access | `aria_form_label_unique` | 3 |
| Equal Access | `element_attribute_deprecated` | 3 |
| axe | `heading-order` | 2 |
| axe | `target-size` | 2 |
| Equal Access | `aria_landmark_name_unique` | 2 |
| Equal Access | `element_tabbable_role_valid` | 1 |

### Target disagreements

- act:2ee8b8 on https://www.hamilton.ca/: 4 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.

### Related but distinct

No target had two different failure mechanisms reported.

## 🧪 ACT rule coverage

Grouped by W3C ACT rule, so engines can be compared on the same test. An engine that reports nothing is silent, not passing; single-engine findings are candidates for either a false positive or a missed detection and need review. Findings include observations whose target could not be resolved; the target count includes only resolved targets.

### [2ee8b8](https://www.w3.org/WAI/standards-guidelines/act/rules/2ee8b8/)

- W3C ACT rule: [2ee8b8](https://www.w3.org/WAI/standards-guidelines/act/rules/2ee8b8/)
- Engines mapped: axe, alfa, equalAccess
- Engines reporting: axe, equalAccess
- Findings: 8 across 4 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `label-content-name-mismatch` (verified) | 4 |
| alfa | `sia-r14` (verified) | 0 |
| equalAccess | `label_name_visible` (verified) | 4 |

### [5c01ea](https://www.w3.org/WAI/standards-guidelines/act/rules/5c01ea/)

- W3C ACT rule: [5c01ea](https://www.w3.org/WAI/standards-guidelines/act/rules/5c01ea/)
- Engines mapped: axe, alfa, equalAccess
- Engines reporting: axe
- Silent but executed: equalAccess (not a pass)
- Findings: 8 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-allowed-attr` (verified), `aria-prohibited-attr` (verified) | 8 |
| alfa | `sia-r18` (verified) | 0 |
| equalAccess | `aria_attribute_valid` (verified) | 0 |

### [97a4e1 — Button has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/97a4e1/)

- W3C ACT rule: [97a4e1](https://www.w3.org/WAI/standards-guidelines/act/rules/97a4e1/)
- WCAG: 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, equalAccess
- Findings: 5 across 1 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-command-name` (verified), `button-name` (verified) | 4 |
| alfa | `sia-r12` (verified) | 0 |
| equalAccess | `input_label_exists` (verified) | 1 |
| accesslint | `labels-and-names/button-name` (verified) | 0 |
| sa11y | `BTN_EMPTY` (verified), `BTN_EMPTY_LABELLEDBY` (verified) | 0 |

### [m6b1q3 — Menuitem has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/m6b1q3/)

- W3C ACT rule: [m6b1q3](https://www.w3.org/WAI/standards-guidelines/act/rules/m6b1q3/)
- WCAG: 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: axe
- Silent but executed: equalAccess (not a pass)
- Findings: 4 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `button-name` (verified) | 4 |
| alfa | `sia-r94` (verified) | 0 |
| equalAccess | `aria_widget_labelled` (verified) | 0 |
| accesslint | `labels-and-names/aria-command-name` (verified) | 0 |

### [b5c3f8](https://www.w3.org/WAI/standards-guidelines/act/rules/b5c3f8/)

- W3C ACT rule: [b5c3f8](https://www.w3.org/WAI/standards-guidelines/act/rules/b5c3f8/)
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: equalAccess
- Silent but executed: axe (not a pass)
- Findings: 3 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `html-has-lang` (verified) | 0 |
| alfa | `sia-r4` (verified) | 0 |
| equalAccess | `html_lang_exists` (verified) | 3 |
| accesslint | `readable/html-has-lang` (verified) | 0 |
| sa11y | `META_LANG` (verified) | 0 |

### [e086e5 — Form field has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/e086e5/)

- W3C ACT rule: [e086e5](https://www.w3.org/WAI/standards-guidelines/act/rules/e086e5/)
- WCAG: 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: axe, equalAccess
- Findings: 2 across 1 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-input-field-name` (verified), `label` (verified), `select-name` (verified) | 1 |
| alfa | `sia-r8` (verified) | 0 |
| equalAccess | `input_label_exists` (verified) | 1 |
| accesslint | `labels-and-names/form-label` (verified) | 0 |

### [0ssw9k](https://www.w3.org/WAI/standards-guidelines/act/rules/0ssw9k/)

- W3C ACT rule: [0ssw9k](https://www.w3.org/WAI/standards-guidelines/act/rules/0ssw9k/)
- Engines mapped: axe, accesslint
- Engines reporting: axe
- Findings: 1 across 1 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `scrollable-region-focusable` (verified) | 1 |
| accesslint | `keyboard-accessible/scrollable-region` (verified) | 0 |

Simulated screen reader transcript (optional): [screen-reader-transcript.txt](screen-reader-transcript.txt). 10 page(s) read, status: partial. For a person to review; not a finding or a WCAG result.
