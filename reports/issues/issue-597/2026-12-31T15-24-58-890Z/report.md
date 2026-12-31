# Scan Report: https://paidleave.maryland.gov/

- Issue: https://github.com/mgifford/open-scans/issues/597
- Submitted by: mgifford
- Scanned at: 2026-12-31T15:23:35.802Z
- Engines requested: axe, Equal Access
- Engines executed: axe, Equal Access
- Observed engine versions: axe 4.14.1, Equal Access 4.0.36
## What these findings are

Automated findings are potential accessibility issues, not a complete assessment of WCAG conformance.
More reported findings do not necessarily indicate better testing. Some findings require human review,
and some may be advisories or incorrect results.

- Engine observations: 169
- Unique reported occurrences: 169
- Unique remediation opportunities: 6
- Reported potential failures: 169
- Advisories: 0
- Findings needing review: 0
- Unresolved observations: 117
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

- Scan duration: 8.2 minutes
- Total URLs submitted: 27
- Accepted public URLs: 27
- Rejected URLs: 0
- 🎨 **Accessibility personalization (CSS media queries):**
  - 🌙 **Dark mode:** 26 of 27 URLs (96%) support `prefers-color-scheme: dark`
  - ⚡ **Reduced motion:** 26 of 27 URLs (96%) support `prefers-reduced-motion: reduce`
  - 🔍 High contrast: None of the scanned URLs support `prefers-contrast: more`
  - 🖥️ Forced colors: None of the scanned URLs support `forced-colors: active`
  - 🪟 Reduced transparency: None of the scanned URLs support `prefers-reduced-transparency: reduce`
- ALFA outcomes: 0 passed, 0 failed, 0 cantTell, 0 inapplicable
- axe outcomes: 3760 passed, 57 failed, 1 cantTell, 3191 inapplicable
- Equal Access outcomes: 4511 passed, 112 failed (112 unique, 0 duplicate), 81 cantTell, 0 inapplicable
- Equal Access items to review (not failures): 81 across 4 rule(s): style_color_misuse (27), style_highcontrast_visible (27), meta_refresh_delay (26), style_focus_visible (1)
- AccessLint outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- Sa11y outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 warnings, 0 cantTell, 0 inapplicable
- Reflow risk outcomes (WCAG 1.4.10, indicator only — not a conformance verdict): 0 failed, 0 potential, 27 passed, 0 cantTell, 0 not executed
- Semantica11y outcomes (semantic HTML/ARIA suggestions, kept separate from WCAG violation counts): 0 errors, 52 warnings, 29 suggestions, 0 not executed
- Repeated observations within one engine: 0 (never merged across engines)
- Raw engine observations retained: 169
- Observations with unresolved or ambiguous targets: 0
- Correlated issues (2+ engines, same resolved target): 0 (0 ACT-verified, 0 inferred)
- Single-engine findings: 52; target disagreements: 0
- Related but distinct: 0; not comparable: 0

## 🔄 Changes Since Last Scan

- 🆕 **248 new unique issue(s)** detected for the first time in this scan

### 🆕 New Issues

- **A11Y-d0e4d2e3** `wcag:wcag221|light` (axe) — https://paidleave.maryland.gov/
- **A11Y-68c0eb12** `wcag:wcag221|dark` (axe) — https://paidleave.maryland.gov/
- **A11Y-d24caa34** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/
- **A11Y-4352a0bd** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/
- **A11Y-7bfde4a5** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/
- **A11Y-155cbbd7** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/
- **A11Y-3b42a3e2** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/
- **A11Y-a1203aca** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/
- **A11Y-0ee8669f** `rule:missing-key-landmark|light` (semantica11y) — https://paidleave.maryland.gov/
- **A11Y-87d1359d** `wcag:wcag221|light` (axe) — https://paidleave.maryland.gov/search/
- **A11Y-e5d75679** `wcag:wcag221|dark` (axe) — https://paidleave.maryland.gov/search/
- **A11Y-0f490bf6** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/search/
- **A11Y-c7f37125** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/search/
- **A11Y-fb1a1b01** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/search/
- **A11Y-ad7e0325** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/search/
- **A11Y-d64d423c** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/search/
- **A11Y-a3be0429** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/search/
- **A11Y-3841924e** `rule:missing-key-landmark|light` (semantica11y) — https://paidleave.maryland.gov/search/
- **A11Y-aeea0f1e** `wcag:wcag221|light` (axe) — https://paidleave.maryland.gov/employees/find-your-ein/
- **A11Y-b0d98150** `wcag:wcag221|dark` (axe) — https://paidleave.maryland.gov/employees/find-your-ein/
- **A11Y-4dabff47** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employees/find-your-ein/
- **A11Y-0751922f** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employees/find-your-ein/
- **A11Y-d823a39b** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employees/find-your-ein/
- **A11Y-43de6c78** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employees/find-your-ein/
- **A11Y-955eb91e** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/employees/find-your-ein/
- **A11Y-7a38e5b1** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/employees/find-your-ein/
- **A11Y-a5d33039** `rule:missing-key-landmark|light` (semantica11y) — https://paidleave.maryland.gov/employees/find-your-ein/
- **A11Y-e040a15f** `wcag:wcag221|light` (axe) — https://paidleave.maryland.gov/register/
- **A11Y-c54a6d02** `wcag:wcag221|dark` (axe) — https://paidleave.maryland.gov/register/
- **A11Y-b4b9c8f4** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/register/
- **A11Y-57fbcb2f** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/register/
- **A11Y-c1d505b9** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/register/
- **A11Y-0250800e** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/register/
- **A11Y-6f6ad3c3** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/register/
- **A11Y-82efdff0** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/register/
- **A11Y-688804a6** `rule:missing-key-landmark|light` (semantica11y) — https://paidleave.maryland.gov/register/
- **A11Y-3ca8e078** `wcag:wcag221|light` (axe) — https://paidleave.maryland.gov/employers/submit-quarterly-reports/
- **A11Y-f55f71c1** `wcag:wcag221|dark` (axe) — https://paidleave.maryland.gov/employers/submit-quarterly-reports/
- **A11Y-0cbe2892** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/submit-quarterly-reports/
- **A11Y-b7294e37** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/submit-quarterly-reports/
- **A11Y-a12da13a** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/submit-quarterly-reports/
- **A11Y-dd622b5f** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/submit-quarterly-reports/
- **A11Y-3a87e8b3** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/employers/submit-quarterly-reports/
- **A11Y-d16ffbdd** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/employers/submit-quarterly-reports/
- **A11Y-09db3b3c** `rule:missing-key-landmark|light` (semantica11y) — https://paidleave.maryland.gov/employers/submit-quarterly-reports/
- **A11Y-acbc8ba8** `wcag:wcag221|light` (axe) — https://paidleave.maryland.gov/about-the-program/
- **A11Y-1bbe85ca** `wcag:wcag221|dark` (axe) — https://paidleave.maryland.gov/about-the-program/
- **A11Y-4b70ec04** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/about-the-program/
- **A11Y-54431401** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/about-the-program/
- **A11Y-3f30b24a** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/about-the-program/
- **A11Y-8cb54135** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/about-the-program/
- **A11Y-1dbb006e** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/about-the-program/
- **A11Y-8dbafa52** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/about-the-program/
- **A11Y-aa89886b** `rule:missing-key-landmark|light` (semantica11y) — https://paidleave.maryland.gov/about-the-program/
- **A11Y-d524c582** `wcag:wcag221|light` (axe) — https://paidleave.maryland.gov/awareness-toolkit/
- **A11Y-947a08ff** `wcag:wcag221|dark` (axe) — https://paidleave.maryland.gov/awareness-toolkit/
- **A11Y-1793b931** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/awareness-toolkit/
- **A11Y-f6d2212a** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/awareness-toolkit/
- **A11Y-f84569cf** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/awareness-toolkit/
- **A11Y-9c95a152** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/awareness-toolkit/
- **A11Y-e20ddb38** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/awareness-toolkit/
- **A11Y-4c3a2afe** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/awareness-toolkit/
- **A11Y-301a6cbb** `rule:missing-key-landmark|light` (semantica11y) — https://paidleave.maryland.gov/awareness-toolkit/
- **A11Y-8c1a7829** `wcag:wcag221|light` (axe) — https://paidleave.maryland.gov/connect-with-us/
- **A11Y-de783f14** `wcag:wcag221|dark` (axe) — https://paidleave.maryland.gov/connect-with-us/
- **A11Y-048f77b0** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/connect-with-us/
- **A11Y-68412adf** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/connect-with-us/
- **A11Y-b08906c8** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/connect-with-us/
- **A11Y-6af3ea26** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/connect-with-us/
- **A11Y-ed2f6071** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/connect-with-us/
- **A11Y-05887dc7** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/connect-with-us/
- **A11Y-789ca2c1** `rule:missing-key-landmark|light` (semantica11y) — https://paidleave.maryland.gov/connect-with-us/
- **A11Y-ee3bb3e7** `wcag:wcag221|light` (axe) — https://paidleave.maryland.gov/employees/
- **A11Y-8e61b176** `wcag:wcag221|dark` (axe) — https://paidleave.maryland.gov/employees/
- **A11Y-03fc57b5** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employees/
- **A11Y-8f485a27** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employees/
- **A11Y-5200f62e** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employees/
- **A11Y-d409158c** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employees/
- **A11Y-bd4998ef** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/employees/
- **A11Y-8fcda9bf** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/employees/
- **A11Y-6e40ede6** `rule:missing-key-landmark|light` (semantica11y) — https://paidleave.maryland.gov/employees/
- **A11Y-f4b36986** `wcag:wcag221|light` (axe) — https://paidleave.maryland.gov/employers/
- **A11Y-afd3c79e** `wcag:wcag221|dark` (axe) — https://paidleave.maryland.gov/employers/
- **A11Y-4162a6f4** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/
- **A11Y-b0dcf26b** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/
- **A11Y-2e86fc09** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/
- **A11Y-95fac75e** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/
- **A11Y-3c3e707d** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/employers/
- **A11Y-c8201823** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/employers/
- **A11Y-fca089ec** `rule:missing-key-landmark|light` (semantica11y) — https://paidleave.maryland.gov/employers/
- **A11Y-ff2f4a7b** `wcag:wcag221|light` (axe) — https://paidleave.maryland.gov/events/
- **A11Y-e919fadc** `wcag:wcag221|dark` (axe) — https://paidleave.maryland.gov/events/
- **A11Y-7d98277e** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/events/
- **A11Y-884180b2** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/events/
- **A11Y-8dee636e** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/events/
- **A11Y-4729dc98** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/events/
- **A11Y-ae6bf82e** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/events/
- **A11Y-7e2d85c1** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/events/
- **A11Y-e8174ea4** `rule:missing-key-landmark|light` (semantica11y) — https://paidleave.maryland.gov/events/
- **A11Y-78d88e9d** `wcag:wcag221|light` (axe) — https://paidleave.maryland.gov/about-the-program/law-and-regulations/
- **A11Y-5d5a8bf9** `wcag:wcag221|dark` (axe) — https://paidleave.maryland.gov/about-the-program/law-and-regulations/
- **A11Y-cfec09d3** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/about-the-program/law-and-regulations/
- **A11Y-660f583a** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/about-the-program/law-and-regulations/
- **A11Y-7c39b5c7** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/about-the-program/law-and-regulations/
- **A11Y-4927ba59** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/about-the-program/law-and-regulations/
- **A11Y-0ee3fbb2** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/about-the-program/law-and-regulations/
- **A11Y-a1fbac84** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/about-the-program/law-and-regulations/
- **A11Y-da18969f** `rule:missing-key-landmark|light` (semantica11y) — https://paidleave.maryland.gov/about-the-program/law-and-regulations/
- **A11Y-b26c3b4a** `wcag:wcag221|light` (axe) — https://paidleave.maryland.gov/employers/leave-management/
- **A11Y-a8ebddbc** `wcag:wcag221|dark` (axe) — https://paidleave.maryland.gov/employers/leave-management/
- **A11Y-32f4981d** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/leave-management/
- **A11Y-fc65b53b** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/leave-management/
- **A11Y-3f85f5d2** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/leave-management/
- **A11Y-a9b98d56** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/leave-management/
- **A11Y-83f4c520** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/employers/leave-management/
- **A11Y-17ee3da0** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/employers/leave-management/
- **A11Y-27eedfd3** `rule:missing-key-landmark|light` (semantica11y) — https://paidleave.maryland.gov/employers/leave-management/
- **A11Y-0f0c8e24** `wcag:wcag221|light` (axe) — https://paidleave.maryland.gov/employers/make-contributions/
- **A11Y-280d0548** `wcag:wcag221|dark` (axe) — https://paidleave.maryland.gov/employers/make-contributions/
- **A11Y-0d2791e2** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/make-contributions/
- **A11Y-77a264de** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/make-contributions/
- **A11Y-1b573586** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/make-contributions/
- **A11Y-d6b88047** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/make-contributions/
- **A11Y-25b68521** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/employers/make-contributions/
- **A11Y-403a1e88** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/employers/make-contributions/
- **A11Y-8d957df0** `rule:missing-key-landmark|light` (semantica11y) — https://paidleave.maryland.gov/employers/make-contributions/
- **A11Y-52810834** `wcag:wcag221|light` (axe) — https://paidleave.maryland.gov/employers/manage-famli-for-clients/
- **A11Y-ef504bc6** `wcag:wcag221|dark` (axe) — https://paidleave.maryland.gov/employers/manage-famli-for-clients/
- **A11Y-f0dc33ca** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/manage-famli-for-clients/
- **A11Y-4ff677d8** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/manage-famli-for-clients/
- **A11Y-7c6c7848** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/manage-famli-for-clients/
- **A11Y-71e9ae06** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/manage-famli-for-clients/
- **A11Y-a2024954** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/employers/manage-famli-for-clients/
- **A11Y-8f4f2cef** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/employers/manage-famli-for-clients/
- **A11Y-4cb968c7** `rule:missing-key-landmark|light` (semantica11y) — https://paidleave.maryland.gov/employers/manage-famli-for-clients/
- **A11Y-6808ab7b** `wcag:wcag221|light` (axe) — https://paidleave.maryland.gov/employers/registration-guide/
- **A11Y-8fbfd11b** `wcag:wcag221|dark` (axe) — https://paidleave.maryland.gov/employers/registration-guide/
- **A11Y-6e8e48f8** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/registration-guide/
- **A11Y-b7f4220f** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/registration-guide/
- **A11Y-bb2d57d9** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/registration-guide/
- **A11Y-3221cbed** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/registration-guide/
- **A11Y-1f5f57c6** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/employers/registration-guide/
- **A11Y-948d6cd1** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/employers/registration-guide/
- **A11Y-152397a4** `rule:missing-key-landmark|light` (semantica11y) — https://paidleave.maryland.gov/employers/registration-guide/
- **A11Y-9f323209** `wcag:wcag221|light` (axe) — https://paidleave.maryland.gov/employers/tpa-registration-guide/
- **A11Y-b1a133f8** `wcag:wcag221|dark` (axe) — https://paidleave.maryland.gov/employers/tpa-registration-guide/
- **A11Y-2df5d69d** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/tpa-registration-guide/
- **A11Y-0c1a8292** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/tpa-registration-guide/
- **A11Y-0ea3f6eb** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/tpa-registration-guide/
- **A11Y-3d42ff69** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/tpa-registration-guide/
- **A11Y-3e108f51** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/employers/tpa-registration-guide/
- **A11Y-2bc5c4b6** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/employers/tpa-registration-guide/
- **A11Y-6987af51** `rule:missing-key-landmark|light` (semantica11y) — https://paidleave.maryland.gov/employers/tpa-registration-guide/
- **A11Y-1bbfc218** `wcag:wcag221|light` (axe) — https://paidleave.maryland.gov/employers/understand-employer-registration/
- **A11Y-7895c581** `wcag:wcag221|dark` (axe) — https://paidleave.maryland.gov/employers/understand-employer-registration/
- **A11Y-091945d8** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/understand-employer-registration/
- **A11Y-bdcb466e** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/understand-employer-registration/
- **A11Y-a8addb43** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/understand-employer-registration/
- **A11Y-78798d70** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/understand-employer-registration/
- **A11Y-163e6d4c** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/employers/understand-employer-registration/
- **A11Y-b2ad2116** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/employers/understand-employer-registration/
- **A11Y-bd3abf51** `rule:missing-key-landmark|light` (semantica11y) — https://paidleave.maryland.gov/employers/understand-employer-registration/
- **A11Y-8af6742c** `wcag:wcag221|light` (axe) — https://paidleave.maryland.gov/employers/understand-your-plan/
- **A11Y-682f4e7c** `wcag:wcag221|dark` (axe) — https://paidleave.maryland.gov/employers/understand-your-plan/
- **A11Y-28b3ae11** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/understand-your-plan/
- **A11Y-9d09d35e** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/understand-your-plan/
- **A11Y-c4e52798** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/understand-your-plan/
- **A11Y-e92bf179** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/understand-your-plan/
- **A11Y-28571073** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/employers/understand-your-plan/
- **A11Y-a55eacee** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/employers/understand-your-plan/
- **A11Y-a1f51d39** `rule:missing-key-landmark|light` (semantica11y) — https://paidleave.maryland.gov/employers/understand-your-plan/
- **A11Y-7a7626d3** `wcag:wcag221|light` (axe) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/claims/
- **A11Y-0f9a5503** `wcag:wcag221|dark` (axe) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/claims/
- **A11Y-ee0a4635** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/claims/
- **A11Y-d7af9bd1** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/claims/
- **A11Y-63b22d35** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/claims/
- **A11Y-07373393** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/claims/
- **A11Y-c7110066** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/claims/
- **A11Y-ccd43a16** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/claims/
- **A11Y-4e061e34** `rule:missing-key-landmark|light` (semantica11y) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/claims/
- **A11Y-896617bb** `wcag:wcag221|light` (axe) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/contributions/
- **A11Y-5f561d33** `wcag:wcag221|dark` (axe) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/contributions/
- **A11Y-2673c813** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/contributions/
- **A11Y-0763ca8e** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/contributions/
- **A11Y-d529dc46** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/contributions/
- **A11Y-2e6a0b1e** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/contributions/
- **A11Y-5e456504** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/contributions/
- **A11Y-c2a249a6** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/contributions/
- **A11Y-501da4de** `rule:missing-key-landmark|light` (semantica11y) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/contributions/
- **A11Y-12b0139d** `wcag:wcag221|light` (axe) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/employer-registration/
- **A11Y-d9dacbba** `wcag:wcag221|dark` (axe) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/employer-registration/
- **A11Y-b196b93f** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/employer-registration/
- **A11Y-2102e95d** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/employer-registration/
- **A11Y-627a1913** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/employer-registration/
- **A11Y-c5f6cc91** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/employer-registration/
- **A11Y-f81aa79e** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/employer-registration/
- **A11Y-9884e558** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/employer-registration/
- **A11Y-6d0fc53a** `rule:missing-key-landmark|light` (semantica11y) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/employer-registration/
- **A11Y-6ccc8beb** `wcag:wcag221|light` (axe) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/general-information/
- **A11Y-70ae7b62** `wcag:wcag221|dark` (axe) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/general-information/
- **A11Y-c79520ba** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/general-information/
- **A11Y-0c2b0625** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/general-information/
- **A11Y-ad42c75c** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/general-information/
- **A11Y-36148b45** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/general-information/
- **A11Y-ab2fe74e** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/general-information/
- **A11Y-036e611d** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/general-information/
- **A11Y-325f5d2f** `rule:missing-key-landmark|light` (semantica11y) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/general-information/
- **A11Y-03733a89** `wcag:wcag221|light` (axe) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/private-plans/
- **A11Y-07c30b36** `wcag:wcag221|dark` (axe) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/private-plans/
- **A11Y-602d312d** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/private-plans/
- **A11Y-2c96dfae** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/private-plans/
- **A11Y-bab769fb** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/private-plans/
- **A11Y-82c4332b** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/private-plans/
- **A11Y-eba27afe** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/private-plans/
- **A11Y-53369f97** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/private-plans/
- **A11Y-9a8c45a7** `rule:missing-key-landmark|light` (semantica11y) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/private-plans/
- **A11Y-3f9b07da** `wcag:wcag221|light` (axe) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/
- **A11Y-efa3cf4e** `wcag:wcag221|dark` (axe) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/
- **A11Y-e33892a2** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/
- **A11Y-99dc2065** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/
- **A11Y-f5a8ed15** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/
- **A11Y-5d576576** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/
- **A11Y-f210a64f** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/
- **A11Y-bfc2cbec** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/
- **A11Y-e564ec6a** `rule:missing-key-landmark|light` (semantica11y) — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/
- **A11Y-525232ee** `wcag:wcag221|light` (axe) — https://paidleave.maryland.gov/employers/contributions/
- **A11Y-81592f5d** `wcag:wcag221|dark` (axe) — https://paidleave.maryland.gov/employers/contributions/
- **A11Y-d60669be** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/contributions/
- **A11Y-0d05f758** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/contributions/
- **A11Y-416b68bb** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/contributions/
- **A11Y-fc1db11f** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/employers/contributions/
- **A11Y-65b48360** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/employers/contributions/
- **A11Y-dc83b694** `rule:aria-landmarks|light` (semantica11y) — https://paidleave.maryland.gov/employers/contributions/
- **A11Y-dabbdbb9** `rule:missing-key-landmark|light` (semantica11y) — https://paidleave.maryland.gov/employers/contributions/
- **A11Y-9a0b695c** `rule:landmark-one-main|light` (axe) — https://paidleave.maryland.gov/cdn-cgi/l/email-protection
- **A11Y-bbf84699** `wcag:wcag141|light` (axe) — https://paidleave.maryland.gov/cdn-cgi/l/email-protection
- **A11Y-067a1032** `rule:region|light` (axe) — https://paidleave.maryland.gov/cdn-cgi/l/email-protection
- **A11Y-08f5d416** `rule:region|light` (axe) — https://paidleave.maryland.gov/cdn-cgi/l/email-protection
- **A11Y-c4755b7f** `rule:region|light` (axe) — https://paidleave.maryland.gov/cdn-cgi/l/email-protection
- **A11Y-69f011b4** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/cdn-cgi/l/email-protection
- **A11Y-d3ce5d45** `rule:element_attribute_deprecated|light` (equalAccess) — https://paidleave.maryland.gov/cdn-cgi/l/email-protection
- **A11Y-71c47a0a** `rule:skip_main_exists|light` (equalAccess) — https://paidleave.maryland.gov/cdn-cgi/l/email-protection
- **A11Y-ff3c31f3** `rule:aria_content_in_landmark|light` (equalAccess) — https://paidleave.maryland.gov/cdn-cgi/l/email-protection
- **A11Y-bf82470b** `rule:aria_content_in_landmark|light` (equalAccess) — https://paidleave.maryland.gov/cdn-cgi/l/email-protection
- **A11Y-538a8fa9** `rule:aria_content_in_landmark|light` (equalAccess) — https://paidleave.maryland.gov/cdn-cgi/l/email-protection
- **A11Y-dd959223** `rule:aria_content_in_landmark|light` (equalAccess) — https://paidleave.maryland.gov/cdn-cgi/l/email-protection
- **A11Y-6ffb461f** `rule:aria_content_in_landmark|light` (equalAccess) — https://paidleave.maryland.gov/cdn-cgi/l/email-protection
- **A11Y-10d5a46a** `rule:missing-key-landmark|light` (semantica11y) — https://paidleave.maryland.gov/cdn-cgi/l/email-protection

## 🎯 Pages with Most Errors

Focus your efforts on these pages to make the biggest impact. Scanner columns show raw failures; the Total column remains unique across the active scanners.

| Page | axe Errors | Equal Access Errors | Total Unique | Page Title |
|---|---:|---:|---:|---|
| [View Page](https://paidleave.maryland.gov/cdn-cgi/l/email-protection) | 5 | 8 | **13** | Email Protection \| Cloudflare |
| [View Page](https://paidleave.maryland.gov/) | 2 | 4 | **6** | Paid family and medical leave is coming to Maryland \| Maryland FAMLI |
| [View Page](https://paidleave.maryland.gov/search/) | 2 | 4 | **6** | Search \| Maryland FAMLI |
| [View Page](https://paidleave.maryland.gov/employees/find-your-ein/) | 2 | 4 | **6** | Find your employer's Employer Identification Number (EIN) \| Maryland FAMLI |
| [View Page](https://paidleave.maryland.gov/register/) | 2 | 4 | **6** | Register with Maryland Family and Medical Leave Insurance \| Maryland FAMLI |
| [View Page](https://paidleave.maryland.gov/employers/submit-quarterly-reports/) | 2 | 4 | **6** | Submit quarterly reports \| Maryland FAMLI |
| [View Page](https://paidleave.maryland.gov/about-the-program/) | 2 | 4 | **6** | About the program \| Maryland FAMLI |
| [View Page](https://paidleave.maryland.gov/awareness-toolkit/) | 2 | 4 | **6** | Spread the word about FAMLI \| Maryland FAMLI |
| [View Page](https://paidleave.maryland.gov/connect-with-us/) | 2 | 4 | **6** | Connect with us \| Maryland FAMLI |
| [View Page](https://paidleave.maryland.gov/employees/) | 2 | 4 | **6** | For employees \| Maryland FAMLI |

## 🧭 Reflow Risk (WCAG 1.4.10)

Page-level indicator: resizes to 320 CSS pixels wide and checks for horizontal overflow. This is a risk indicator, not a conformance verdict — see [Behavioral Accessibility Automation](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md) for what it can and cannot detect.

✅ No horizontal overflow detected at 320px width on any scanned page!

## 🏷️ Semantic HTML & ARIA (Semantica11y)

Checks for non-semantic HTML and ARIA usage with suggestions for semantic improvements. These are suggestions, not WCAG conformance failures — see [semantica11y](https://npm.im/semantica11y) for the rule set.

| Page | Errors | Warnings | Suggestions | Corroborated | Page Title |
|---|---|---|---|---|---|
| [View Page](https://paidleave.maryland.gov/) | 0 | 2 | 1 | - | Paid family and medical leave is coming to Maryland \| Maryland FAMLI |
| [View Page](https://paidleave.maryland.gov/search/) | 0 | 2 | 1 | - | Search \| Maryland FAMLI |
| [View Page](https://paidleave.maryland.gov/employees/find-your-ein/) | 0 | 2 | 1 | - | Find your employer's Employer Identification Number (EIN) \| Maryland FAMLI |
| [View Page](https://paidleave.maryland.gov/register/) | 0 | 2 | 1 | - | Register with Maryland Family and Medical Leave Insurance \| Maryland FAMLI |
| [View Page](https://paidleave.maryland.gov/employers/submit-quarterly-reports/) | 0 | 2 | 1 | - | Submit quarterly reports \| Maryland FAMLI |
| [View Page](https://paidleave.maryland.gov/about-the-program/) | 0 | 2 | 1 | - | About the program \| Maryland FAMLI |
| [View Page](https://paidleave.maryland.gov/awareness-toolkit/) | 0 | 2 | 1 | - | Spread the word about FAMLI \| Maryland FAMLI |
| [View Page](https://paidleave.maryland.gov/connect-with-us/) | 0 | 2 | 1 | - | Connect with us \| Maryland FAMLI |
| [View Page](https://paidleave.maryland.gov/employees/) | 0 | 2 | 1 | - | For employees \| Maryland FAMLI |
| [View Page](https://paidleave.maryland.gov/employers/) | 0 | 2 | 1 | - | For employers \| Maryland FAMLI |
| [View Page](https://paidleave.maryland.gov/events/) | 0 | 2 | 1 | - | Events \| Maryland FAMLI |
| [View Page](https://paidleave.maryland.gov/about-the-program/law-and-regulations/) | 0 | 2 | 1 | - | Law and regulations \| Maryland FAMLI |
| [View Page](https://paidleave.maryland.gov/employers/leave-management/) | 0 | 2 | 1 | - | Leave management \| Maryland FAMLI |
| [View Page](https://paidleave.maryland.gov/employers/make-contributions/) | 0 | 2 | 1 | - | Make contributions \| Maryland FAMLI |
| [View Page](https://paidleave.maryland.gov/employers/manage-famli-for-clients/) | 0 | 2 | 1 | - | Manage FAMLI for clients \| Maryland FAMLI |
| [View Page](https://paidleave.maryland.gov/employers/registration-guide/) | 0 | 2 | 1 | - | How to Register as an Employer with Maryland FAMLI \| Maryland FAMLI |
| [View Page](https://paidleave.maryland.gov/employers/tpa-registration-guide/) | 0 | 2 | 1 | - | How to Register as a Third-Party Agent with Maryland FAMLI \| Maryland FAMLI |
| [View Page](https://paidleave.maryland.gov/employers/understand-employer-registration/) | 0 | 2 | 1 | - | Understand employer registration \| Maryland FAMLI |
| [View Page](https://paidleave.maryland.gov/employers/understand-your-plan/) | 0 | 2 | 1 | - | Understand your plan \| Maryland FAMLI |
| [View Page](https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/claims/) | 0 | 2 | 1 | - | Claims \| Maryland FAMLI |
| [View Page](https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/contributions/) | 0 | 2 | 1 | - | Contributions \| Maryland FAMLI |
| [View Page](https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/employer-registration/) | 0 | 2 | 1 | - | Employer registration \| Maryland FAMLI |
| [View Page](https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/general-information/) | 0 | 2 | 1 | - | General information \| Maryland FAMLI |
| [View Page](https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/private-plans/) | 0 | 2 | 1 | - | Private plans \| Maryland FAMLI |
| [View Page](https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/) | 0 | 2 | 1 | - | Frequently asked questions \| Maryland FAMLI |
| [View Page](https://paidleave.maryland.gov/employers/contributions/) | 0 | 2 | 1 | - | Redirecting&hellip; |

## 🔧 Most Common Issues (ALFA)

These ALFA accessibility issues appear most frequently across your pages:

✅ No ALFA failed rules detected!

## 🔧 Most Common Issues (axe)

These axe accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| meta-refresh | **26** of 27 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/meta-refresh) |
| landmark-one-main | **1** of 27 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/landmark-one-main) |
| link-in-text-block | **1** of 27 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/link-in-text-block) |
| region | **1** of 27 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/region) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue. Consider fixing the most common issues first for maximum impact.

> 🤖 **Future Enhancement**: This report will soon include AI-powered fix suggestions for authenticated GitHub users (opt-in only, no auto-run AI).

## 🔍 Cross-Page Patterns: Common HTML Issues

These HTML patterns cause the same accessibility errors across multiple pages. **Fix the pattern once in your codebase to fix it everywhere!**

### 🎯 Top Patterns to Fix (Highest Impact)

#### Pattern 1: Affects 26 page(s) - 52 occurrence(s)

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
- https://paidleave.maryland.gov/
- https://paidleave.maryland.gov/search/
- https://paidleave.maryland.gov/employees/find-your-ein/
- https://paidleave.maryland.gov/register/
- https://paidleave.maryland.gov/employers/submit-quarterly-reports/
- *...and 21 more page(s)*

---

> 💡 **Pro Tip**: These patterns likely come from shared components or templates in your codebase. Fix them in the component/template source, and the fix will propagate to all affected pages.

## 🧭 Pattern and Container Inventory

**45 unique patterns** across 27 page(s) and 250 occurrence(s). Container categories are selector-derived candidates, not component ownership.

Locator coverage: 17 pattern(s) with selectors, 0 mixed, 28 HTML-only, 0 with no locator.

| Category | Unique patterns | Occurrences | Pages |
|---|---:|---:|---:|
| Footer | 1 | 26 | 26 |
| Document/page-level | 11 | 191 | 27 |
| Headings | 1 | 1 | 1 |
| Links | 2 | 2 | 1 |
| Lists | 1 | 1 | 1 |
| Main content | 26 | 26 | 26 |
| Unassigned | 3 | 3 | 1 |

### Patterns by container

| Container | Rule | Engine | Occurrences | Pages | Pattern ID |
|---|---|---|---:|---:|---|
| Document/page-level (document) | meta-refresh | axe-core | 52 | 26 | A11Y-PAT-79113BDDB361 |
| Document/page-level (document) | missing-key-landmark | Semantica11y | 29 | 27 | A11Y-PAT-F4885DC33DA7 |
| Document/page-level (document) | element_attribute_deprecated | IBM Equal Access | 27 | 27 | A11Y-PAT-8B8F723397E3 |
| Document/page-level (document) | element_attribute_deprecated | IBM Equal Access | 26 | 26 | A11Y-PAT-09EEBBE83CF7 |
| Document/page-level (document) | element_attribute_deprecated | IBM Equal Access | 26 | 26 | A11Y-PAT-503F11B4A668 |
| Footer (contentinfo) | aria-landmarks | Semantica11y | 26 | 26 | A11Y-PAT-7474389C9142 |
| Document/page-level (document) | element_attribute_deprecated | IBM Equal Access | 26 | 26 | A11Y-PAT-EC2C31052756 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-052B840221B1 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-0DF0665C4084 |
| Links (link) | link-in-text-block | axe-core | 1 | 1 | A11Y-PAT-122D5956868F |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-14665B683120 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-1B5C56703D79 |
| Lists (list) | aria_content_in_landmark | IBM Equal Access | 1 | 1 | A11Y-PAT-244535E24D73 |
| Document/page-level (document) | skip_main_exists | IBM Equal Access | 1 | 1 | A11Y-PAT-28B559E2F45F |
| Document/page-level (document) | element_attribute_deprecated | IBM Equal Access | 1 | 1 | A11Y-PAT-29763DB1742A |
| Document/page-level (document) | aria_content_in_landmark | IBM Equal Access | 1 | 1 | A11Y-PAT-2B0724C44492 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-2C433E1045FD |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-353B179ECE77 |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-417E9A86B7DF |
| Main content (main) | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-43B4F2042B71 |

_Showing the first 20 of 45 patterns; see `patterns.csv` for all rows._

## 📊 Detailed Results

Complete scan results for all tested pages:

| Submitted URL | Final URL | Status | HTTP | Redirected | Time (ms) | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Duplicates | Notes |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| https://paidleave.maryland.gov/ | https://paidleave.maryland.gov/ | OK | 200 | no | 13726 | 2 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://paidleave.maryland.gov/search/ | https://paidleave.maryland.gov/search/ | OK | 200 | no | 16160 | 2 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://paidleave.maryland.gov/employees/find-your-ein/ | https://paidleave.maryland.gov/employees/find-your-ein/ | OK | 200 | no | 18309 | 2 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://paidleave.maryland.gov/register/ | https://paidleave.maryland.gov/register/ | OK | 200 | no | 17767 | 2 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://paidleave.maryland.gov/employers/submit-quarterly-reports/ | https://paidleave.maryland.gov/employers/submit-quarterly-reports/ | OK | 200 | no | 19338 | 2 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://paidleave.maryland.gov/about-the-program/ | https://paidleave.maryland.gov/about-the-program/ | OK | 200 | no | 18451 | 2 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://paidleave.maryland.gov/awareness-toolkit/ | https://paidleave.maryland.gov/awareness-toolkit/ | OK | 200 | no | 18803 | 2 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://paidleave.maryland.gov/connect-with-us/ | https://paidleave.maryland.gov/connect-with-us/ | OK | 200 | no | 18025 | 2 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://paidleave.maryland.gov/employees/ | https://paidleave.maryland.gov/employees/ | OK | 200 | no | 18676 | 2 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://paidleave.maryland.gov/employers/ | https://paidleave.maryland.gov/employers/ | OK | 200 | no | 17506 | 2 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://paidleave.maryland.gov/events/ | https://paidleave.maryland.gov/events/ | OK | 200 | no | 18618 | 2 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://paidleave.maryland.gov/about-the-program/law-and-regulations/ | https://paidleave.maryland.gov/about-the-program/law-and-regulations/ | OK | 200 | no | 18603 | 2 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://paidleave.maryland.gov/employers/leave-management/ | https://paidleave.maryland.gov/employers/leave-management/ | OK | 200 | no | 18519 | 2 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://paidleave.maryland.gov/employers/make-contributions/ | https://paidleave.maryland.gov/employers/make-contributions/ | OK | 200 | no | 17834 | 2 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://paidleave.maryland.gov/employers/manage-famli-for-clients/ | https://paidleave.maryland.gov/employers/manage-famli-for-clients/ | OK | 200 | no | 18966 | 2 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://paidleave.maryland.gov/employers/registration-guide/ | https://paidleave.maryland.gov/employers/registration-guide/ | OK | 200 | no | 18996 | 2 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://paidleave.maryland.gov/employers/tpa-registration-guide/ | https://paidleave.maryland.gov/employers/tpa-registration-guide/ | OK | 200 | no | 18896 | 2 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://paidleave.maryland.gov/employers/understand-employer-registration/ | https://paidleave.maryland.gov/employers/understand-employer-registration/ | OK | 200 | no | 17952 | 2 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://paidleave.maryland.gov/employers/understand-your-plan/ | https://paidleave.maryland.gov/employers/understand-your-plan/ | OK | 200 | no | 18642 | 2 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/claims/ | https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/claims/ | OK | 200 | no | 19544 | 2 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/contributions/ | https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/contributions/ | OK | 200 | no | 18855 | 2 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/employer-registration/ | https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/employer-registration/ | OK | 200 | no | 18987 | 2 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/general-information/ | https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/general-information/ | OK | 200 | no | 18384 | 2 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/private-plans/ | https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/private-plans/ | OK | 200 | no | 19262 | 2 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/ | https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/ | OK | 200 | no | 18997 | 2 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://paidleave.maryland.gov/employers/contributions/ | https://paidleave.maryland.gov/employers/contributions/ | OK | 200 | no | 18213 | 2 | 0 | 4 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: meta-refresh |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated |
| https://paidleave.maryland.gov/cdn-cgi/l/email-protection | https://paidleave.maryland.gov/cdn-cgi/l/email-protection | FAIL | 404 | no | 14519 | 5 | 0 | 8 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-one-main, link-in-text-block, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, skip_main_exists |

## Detailed Failure Information (ALFA)

## Detailed Failure Information (axe)

### https://paidleave.maryland.gov/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://paidleave.maryland.gov/search/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://paidleave.maryland.gov/employees/find-your-ein/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://paidleave.maryland.gov/register/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://paidleave.maryland.gov/employers/submit-quarterly-reports/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://paidleave.maryland.gov/about-the-program/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://paidleave.maryland.gov/awareness-toolkit/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://paidleave.maryland.gov/connect-with-us/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://paidleave.maryland.gov/employees/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://paidleave.maryland.gov/employers/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://paidleave.maryland.gov/events/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://paidleave.maryland.gov/about-the-program/law-and-regulations/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://paidleave.maryland.gov/employers/leave-management/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://paidleave.maryland.gov/employers/make-contributions/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://paidleave.maryland.gov/employers/manage-famli-for-clients/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://paidleave.maryland.gov/employers/registration-guide/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://paidleave.maryland.gov/employers/tpa-registration-guide/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://paidleave.maryland.gov/employers/understand-employer-registration/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://paidleave.maryland.gov/employers/understand-your-plan/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/claims/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/contributions/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/employer-registration/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/general-information/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/private-plans/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://paidleave.maryland.gov/employers/contributions/

#### Rule: [meta-refresh](https://dequeuniversity.com/rules/axe/4.14/meta-refresh?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) (Level A)

**Failure 1:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

**Failure 2:**
- First identified: 2026-12-31
- Message: Delayed refresh under 20 hours must not be used
- HTML: `<meta http-equiv="refresh" content="360">`
- XPath: `meta[http-equiv="refresh"]`

### https://paidleave.maryland.gov/cdn-cgi/l/email-protection

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-31
- Message: Document should have one main landmark
- HTML: `<html class="no-js" lang="en-US">`
- XPath: `html`

#### Rule: [link-in-text-block](https://dequeuniversity.com/rules/axe/4.14/link-in-text-block?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color) (Level A)

**Failure 1:**
- First identified: 2026-12-31
- Message: Links must be distinguishable without relying on color
- HTML: `<a rel="noopener noreferrer" href="https://www.cloudflare.com/sign-up?utm_source=email_protection">sign up for Cloudflare</a>`
- XPath: `p:nth-child(2) > a`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-31
- Message: All page content should be contained by landmarks
- HTML: `<div class="cf-wrapper cf-header cf-error-overview">         <h1 data-translate="block_headline">Email Protection</h1>         <h2 class="cf-subheadline"><span data-translate="unable_to_access">You are unable to access this email address</span> maryland.gov</h2>       </div>`
- XPath: `.cf-header`

**Failure 2:**
- First identified: 2026-12-31
- Message: All page content should be contained by landmarks
- HTML: `<div class="cf-section cf-wrapper">`
- XPath: `.cf-section`

**Failure 3:**
- First identified: 2026-12-31
- Message: All page content should be contained by landmarks
- HTML: `<p class="text-13">`
- XPath: `.text-13`


## Accessibility assessment coverage

**Automated accessibility findings are evidence, not proof of conformance.** Automated rules evaluate specific conditions and do not establish that a WCAG success criterion is met.

- Catalogue: `wcag-spine-2.2-2026-11-26`
- Conformance target: WCAG 2.2, Level AA
- Criteria with a mapped automated rule: 48 of 86
- Criteria where a rule produced a result: 15 of 86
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

- Raw engine observations: 169
- Correlated issues (2+ engines, same resolved target): 0
- Verified cross-engine equivalents: 0
- Equivalent but version-mismatched mappings: 0
- Inferred equivalents (no ACT mapping): 0
- Single-engine findings: 52
- Related but distinct findings: 0
- Target disagreements: 0
- Not comparable (different test conditions): 0
- Insufficient evidence (unresolved target or unmapped rule): 117

### Observations per page and engine

| Page | axe | equalAccess |
|:---|---:---:|---:|
| https://paidleave.maryland.gov/cdn-cgi/l/email-protection | 5 | 8 |
| https://paidleave.maryland.gov/ | 2 | 4 |
| https://paidleave.maryland.gov/about-the-program/ | 2 | 4 |
| https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/ | 2 | 4 |
| https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/claims/ | 2 | 4 |
| https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/contributions/ | 2 | 4 |
| https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/employer-registration/ | 2 | 4 |
| https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/general-information/ | 2 | 4 |
| https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/private-plans/ | 2 | 4 |
| https://paidleave.maryland.gov/about-the-program/law-and-regulations/ | 2 | 4 |
| https://paidleave.maryland.gov/awareness-toolkit/ | 2 | 4 |
| https://paidleave.maryland.gov/connect-with-us/ | 2 | 4 |
| https://paidleave.maryland.gov/employees/ | 2 | 4 |
| https://paidleave.maryland.gov/employees/find-your-ein/ | 2 | 4 |
| https://paidleave.maryland.gov/employers/ | 2 | 4 |
| https://paidleave.maryland.gov/employers/contributions/ | 2 | 4 |
| https://paidleave.maryland.gov/employers/leave-management/ | 2 | 4 |
| https://paidleave.maryland.gov/employers/make-contributions/ | 2 | 4 |
| https://paidleave.maryland.gov/employers/manage-famli-for-clients/ | 2 | 4 |
| https://paidleave.maryland.gov/employers/registration-guide/ | 2 | 4 |
| https://paidleave.maryland.gov/employers/submit-quarterly-reports/ | 2 | 4 |
| https://paidleave.maryland.gov/employers/tpa-registration-guide/ | 2 | 4 |
| https://paidleave.maryland.gov/employers/understand-employer-registration/ | 2 | 4 |
| https://paidleave.maryland.gov/employers/understand-your-plan/ | 2 | 4 |
| https://paidleave.maryland.gov/events/ | 2 | 4 |

### Correlated findings

No two engines reported the same failure mechanism on the same resolved target in this scan.

### Single-engine findings

One engine reported each of these on a target no other engine reported at the same time. Silence is not a pass; these are review candidates, not confirmed misses.

- ACT bc659a — https://paidleave.maryland.gov/about-the-program/
  - Target: `dom:v1:772138200357992c6ce182460e7111bd63e17cc56afdc723c684a464eed214ec:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/employers/manage-famli-for-clients/
  - Target: `dom:v1:3189e1e85e0e95111d97300ac6b2df72390b2060cd300b873e9ee171f1674ed3:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/employees/find-your-ein/
  - Target: `dom:v1:264ab296140c1025724eee3558d00e2b2c6c336fb9f252e33bb5d7a9a81d3418:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/employers/understand-your-plan/
  - Target: `dom:v1:6561f12bec4ac35bdb619fce552a2df64d0ee099d67bb52128bc2c8c0a093e3c:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/employers/understand-employer-registration/
  - Target: `dom:v1:803c3fb94a117663b0c699dd697ff9b58ec04b2c3d09153ec1e8b85a92287a20:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/employers/submit-quarterly-reports/
  - Target: `dom:v1:ff671a8e574377c1b3e1ba15baed9d94b08d730e0d2b525a7cfaeb04fc296b32:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/events/
  - Target: `dom:v1:7abc507c14c8836fb42d743fb37768429e2757911a26ab42757f8872cca2487e:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/awareness-toolkit/
  - Target: `dom:v1:dcb6eeb0d590c6ce0533463ed8008d43327c6fdca83540bd955c8767656c503f:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/employers/understand-your-plan/
  - Target: `dom:v1:6561f12bec4ac35bdb619fce552a2df64d0ee099d67bb52128bc2c8c0a093e3c:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/employers/registration-guide/
  - Target: `dom:v1:97818d77494a83cb8faa8aaea017ad68da8757b1762ed403fa4b99c4324192e1:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/claims/
  - Target: `dom:v1:02663150e8da2b23964dd5cfeda7e14b0458cca856e9af85bae9e0657747c557:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/about-the-program/law-and-regulations/
  - Target: `dom:v1:8107e871888e5c042128cbc043c0b4220702b16fc423e02eac0a31f44ddefe9d:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/private-plans/
  - Target: `dom:v1:7cc2f228c4c35096d96baf1bef02698a30460ac4b1be34510d67ca195b8468fd:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/connect-with-us/
  - Target: `dom:v1:a8273bbc22bcb8fa5e9d8458aeb882b4e665e32774ba8a9e3eb395205602eb0d:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/register/
  - Target: `dom:v1:2818e6585a9af88722dd189eae7a68d991c44a5ec149895083ceaf6fff43dd28:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/
  - Target: `dom:v1:2e10cc96344b5492a7d69ab60bc41168e7a545e042b115ee28e7a441fa6569e3:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/
  - Target: `dom:v1:cef3e2e64f335fa8508730775e32f3e1fdb3f3aa43f7c08e8dcf46ea40aa6d75:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/
  - Target: `dom:v1:2e10cc96344b5492a7d69ab60bc41168e7a545e042b115ee28e7a441fa6569e3:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/awareness-toolkit/
  - Target: `dom:v1:dcb6eeb0d590c6ce0533463ed8008d43327c6fdca83540bd955c8767656c503f:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/employers/make-contributions/
  - Target: `dom:v1:e04a25042ef79f87b53f1222b95e97e3f77d3ff0a7107de26c069b5eab6c658b:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/employers/tpa-registration-guide/
  - Target: `dom:v1:e6169340e02c9f0b3f994522d842907bcfc3df8e405f3194e1c257c7898676e9:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/employer-registration/
  - Target: `dom:v1:5ad971b1bca2da75a5a27e60ec367d1269649319a9a6fd0755e834c20151c589:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/search/
  - Target: `dom:v1:ac4c849c566ce9cb9d7e56077194fc3150e3e6823559c1faa1cf42d119dcb2e0:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/employers/make-contributions/
  - Target: `dom:v1:e04a25042ef79f87b53f1222b95e97e3f77d3ff0a7107de26c069b5eab6c658b:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/employers/submit-quarterly-reports/
  - Target: `dom:v1:ff671a8e574377c1b3e1ba15baed9d94b08d730e0d2b525a7cfaeb04fc296b32:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/private-plans/
  - Target: `dom:v1:7cc2f228c4c35096d96baf1bef02698a30460ac4b1be34510d67ca195b8468fd:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/employers/understand-employer-registration/
  - Target: `dom:v1:803c3fb94a117663b0c699dd697ff9b58ec04b2c3d09153ec1e8b85a92287a20:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/contributions/
  - Target: `dom:v1:b9ccf73017b1e8531644408a668d4b87064c453420ed973b0f9fbcb537478eb3:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/employer-registration/
  - Target: `dom:v1:5ad971b1bca2da75a5a27e60ec367d1269649319a9a6fd0755e834c20151c589:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/employees/
  - Target: `dom:v1:8a75dea74057ea40bb489cc257abfb9c4a49d5e5db0b8c1be031060c9971eb11:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/employers/leave-management/
  - Target: `dom:v1:5cbe2fb11aa9b944b40a0c8869640cfb4738c12cfb6bdc9383afa7b4176ff9d6:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/register/
  - Target: `dom:v1:2818e6585a9af88722dd189eae7a68d991c44a5ec149895083ceaf6fff43dd28:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/claims/
  - Target: `dom:v1:02663150e8da2b23964dd5cfeda7e14b0458cca856e9af85bae9e0657747c557:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/employers/leave-management/
  - Target: `dom:v1:5cbe2fb11aa9b944b40a0c8869640cfb4738c12cfb6bdc9383afa7b4176ff9d6:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/employers/registration-guide/
  - Target: `dom:v1:97818d77494a83cb8faa8aaea017ad68da8757b1762ed403fa4b99c4324192e1:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/connect-with-us/
  - Target: `dom:v1:a8273bbc22bcb8fa5e9d8458aeb882b4e665e32774ba8a9e3eb395205602eb0d:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/general-information/
  - Target: `dom:v1:413cccf024912931729b02d73c8d8d3c8ba85d273e4923551ec3aca963a99d0e:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/employers/contributions/
  - Target: `dom:v1:d7ac05e6ff6d3e90b03d4e40d8a2fb907f863def63db210be6998f8450f59644:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/employers/tpa-registration-guide/
  - Target: `dom:v1:e6169340e02c9f0b3f994522d842907bcfc3df8e405f3194e1c257c7898676e9:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/about-the-program/law-and-regulations/
  - Target: `dom:v1:8107e871888e5c042128cbc043c0b4220702b16fc423e02eac0a31f44ddefe9d:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/contributions/
  - Target: `dom:v1:b9ccf73017b1e8531644408a668d4b87064c453420ed973b0f9fbcb537478eb3:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/
  - Target: `dom:v1:cef3e2e64f335fa8508730775e32f3e1fdb3f3aa43f7c08e8dcf46ea40aa6d75:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/employers/
  - Target: `dom:v1:685fbe985ca41d88c8ee8394efc92f4728b46299ab96b4e06b5183b77a43ffee:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/employers/contributions/
  - Target: `dom:v1:d7ac05e6ff6d3e90b03d4e40d8a2fb907f863def63db210be6998f8450f59644:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/employees/
  - Target: `dom:v1:8a75dea74057ea40bb489cc257abfb9c4a49d5e5db0b8c1be031060c9971eb11:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/search/
  - Target: `dom:v1:ac4c849c566ce9cb9d7e56077194fc3150e3e6823559c1faa1cf42d119dcb2e0:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/employers/
  - Target: `dom:v1:685fbe985ca41d88c8ee8394efc92f4728b46299ab96b4e06b5183b77a43ffee:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/employers/manage-famli-for-clients/
  - Target: `dom:v1:3189e1e85e0e95111d97300ac6b2df72390b2060cd300b873e9ee171f1674ed3:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/events/
  - Target: `dom:v1:7abc507c14c8836fb42d743fb37768429e2757911a26ab42757f8872cca2487e:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/about-the-program/frequently-asked-questions/general-information/
  - Target: `dom:v1:413cccf024912931729b02d73c8d8d3c8ba85d273e4923551ec3aca963a99d0e:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/employees/find-your-ein/
  - Target: `dom:v1:264ab296140c1025724eee3558d00e2b2c6c336fb9f252e33bb5d7a9a81d3418:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.
- ACT bc659a — https://paidleave.maryland.gov/about-the-program/
  - Target: `dom:v1:772138200357992c6ce182460e7111bd63e17cc56afdc723c684a464eed214ec:/html[1]/head[1]/meta[6]`
  - Only engine: axe (meta-refresh)
  - Mapped to the same ACT rule but silent here: Equal Access — a candidate for review.

### Native rules without an ACT mapping

These rules cannot be compared across engines yet. An engine that stays silent on an unmapped rule is not evidence that it passed.

| Engine | Native rule | Observations |
|---|---|---:|
| Equal Access | `element_attribute_deprecated` | 106 |
| Equal Access | `aria_content_in_landmark` | 5 |
| axe | `region` | 3 |
| axe | `landmark-one-main` | 1 |
| axe | `link-in-text-block` | 1 |
| Equal Access | `skip_main_exists` | 1 |

### Target disagreements

No engine reported the same failure mechanism on different targets.

### Related but distinct

No target had two different failure mechanisms reported.

## 🧪 ACT rule coverage

Grouped by W3C ACT rule, so engines can be compared on the same test. An engine that reports nothing is silent, not passing; single-engine findings are candidates for either a false positive or a missed detection and need review. Findings include observations whose target could not be resolved; the target count includes only resolved targets.

### [bc659a](https://www.w3.org/WAI/standards-guidelines/act/rules/bc659a/)

- W3C ACT rule: [bc659a](https://www.w3.org/WAI/standards-guidelines/act/rules/bc659a/)
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe
- Silent but executed: equalAccess (not a pass)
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
