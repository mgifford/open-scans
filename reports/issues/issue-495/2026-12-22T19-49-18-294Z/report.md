# Scan Report: Complete audit - Accessible University After

- Issue: https://github.com/mgifford/open-scans/issues/495
- Submitted by: scheduled-scan
- Scanned at: 2026-12-22T19:48:34.512Z
- Engines requested: all supported engines
- Engines executed: axe, ALFA, Equal Access, AccessLint, Sa11y
- ⚠️ axe failed on 1 page(s): URL scan timeout exceeded
- ⚠️ ALFA failed on 1 page(s): URL scan timeout exceeded
- ⚠️ Equal Access failed on 1 page(s): URL scan timeout exceeded
- ⚠️ AccessLint failed on 2 page(s): URL scan timeout exceeded
- ⚠️ Sa11y failed on 1 page(s): Sa11y bundle could not be loaded: page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'default-src 'none''. Either the 'unsafe-inline' keyword, a hash ('sha256-TXjx7A0SelHCBYCFNUiP5VtIAWSSr/IQaHkTLBoPv4Q='), or a nonce ('nonce-...') is required to enab
- Observed engine versions: axe 4.14.0, ALFA 0.84.2, Equal Access 4.0.30, AccessLint 0.17.0, Sa11y 5.1.0
## What these findings are

Automated findings are potential accessibility issues, not a complete assessment of WCAG conformance.
More reported findings do not necessarily indicate better testing. Some findings require human review,
and some may be advisories or incorrect results.

- Engine observations: 784
- Unique reported occurrences: 784
- Unique remediation opportunities: 74
- Reported potential failures: 784
- Advisories: 0
- Findings needing review: 0
- Unresolved observations: 605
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

- Scan duration: 7.2 minutes
- Total URLs submitted: 11
- Accepted public URLs: 11
- Rejected URLs: 0
- 🎨 **Accessibility personalization (CSS media queries):**
  - 🌙 Dark mode: None of the scanned URLs support `prefers-color-scheme: dark`
  - ⚡ **Reduced motion:** 3 of 11 URLs (27%) support `prefers-reduced-motion: reduce`
  - 🔍 High contrast: None of the scanned URLs support `prefers-contrast: more`
  - 🖥️ Forced colors: None of the scanned URLs support `forced-colors: active`
  - 🪟 Reduced transparency: None of the scanned URLs support `prefers-reduced-transparency: reduce`
- ALFA outcomes: 2302 passed, 309 failed, 64 cantTell, 621 inapplicable
- axe outcomes: 1962 passed, 125 failed, 21 cantTell, 657 inapplicable
- Equal Access outcomes: 4394 passed, 171 failed (171 unique, 0 duplicate), 69 cantTell, 0 inapplicable
- AccessLint outcomes: 760 passed, 86 failed (86 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- Sa11y outcomes: 16 passed, 93 failed (93 unique, 0 duplicate), 27 warnings, 0 cantTell, 0 inapplicable
- Native warnings (not counted as WCAG failures): LINK_IMAGE_ALT (11), CONTRAST_WARNING (6), LABELS_PLACEHOLDER (3), LINK_CLICK_HERE (3), SUS_ALT (2), HEADING_MISSING_ONE (1), LINK_IDENTICAL_NAME (1)
- Reflow risk outcomes (WCAG 1.4.10, indicator only — not a conformance verdict): 2 failed, 0 potential, 8 passed, 0 cantTell, 1 not executed
- Semantica11y outcomes (semantic HTML/ARIA suggestions, kept separate from WCAG violation counts): 23 errors, 11 warnings, 24 suggestions, 1 not executed
- Repeated observations within one engine: 0 (never merged across engines)
- Raw engine observations retained: 784
- Observations with unresolved or ambiguous targets: 3
- Correlated issues (2+ engines, same resolved target): 50 (0 ACT-verified, 0 inferred)
- Single-engine findings: 24; target disagreements: 8
- Related but distinct: 1; not comparable: 0

## 🔄 Changes Since Last Scan

- 🆕 **254 new unique issue(s)** detected for the first time in this scan
- ✅ **28 previously-tracked issue(s)** not detected in this scan (not necessarily resolved — see below)

### 🆕 New Issues

- **A11Y-c8e83b37** `rule:reflow-risk|light` (reflowRisk) — https://openassessittoolkit.github.io/accessible_u/before_u.html
- **A11Y-91121aaa** `wcag:wcag311|light` (axe) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%1
- **A11Y-9734653b** `rule:landmark-one-main|light` (axe) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%1
- **A11Y-9282e423** `wcag:wcag144|light` (axe) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%1
- **A11Y-5952a05d** `rule:region|light` (axe) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%1
- **A11Y-e24870f5** `rule:region|light` (axe) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%1
- **A11Y-138b92ca** `rule:https://alfa.siteimprove.com/rules/sia-r4|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%1
- **A11Y-e40f14b1** `rule:https://alfa.siteimprove.com/rules/sia-r47|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%1
- **A11Y-2e7d28db** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%1
- **A11Y-73f64b61** `rule:html_lang_exists|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%1
- **A11Y-a3f88501** `rule:skip_main_exists|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%1
- **A11Y-2ef8a4ce** `rule:aria_content_in_landmark|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%1
- **A11Y-6b3be438** `rule:aria_content_in_landmark|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%1
- **A11Y-05b5efa3** `rule:distinguishable/meta-viewport|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%1
- **A11Y-3bdbd01d** `rule:landmarks/landmark-main|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%1
- **A11Y-5248ba8e** `rule:landmarks/region|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%1
- **A11Y-8053dccb** `rule:landmarks/region|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%1
- **A11Y-797e09a7** `rule:readable/html-has-lang|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%1
- **A11Y-0c4b6108** `rule:meta_lang|light` (sa11y) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%1
- **A11Y-f42d1c63** `rule:meta_scalable|light` (sa11y) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%1
- **A11Y-26bd6744** `rule:missing-key-landmark|light` (semantica11y) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%1
- **A11Y-bbed91c6** `wcag:wcag311|light` (axe) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%2
- **A11Y-d67a9fae** `rule:landmark-one-main|light` (axe) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%2
- **A11Y-1e5be13d** `wcag:wcag144|light` (axe) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%2
- **A11Y-84b87a3c** `rule:region|light` (axe) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%2
- **A11Y-6c600144** `rule:region|light` (axe) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%2
- **A11Y-4e6b3c26** `rule:https://alfa.siteimprove.com/rules/sia-r4|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%2
- **A11Y-63e3f8d0** `rule:https://alfa.siteimprove.com/rules/sia-r47|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%2
- **A11Y-22f83e50** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%2
- **A11Y-3b1800b4** `rule:html_lang_exists|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%2
- **A11Y-c40f30a7** `rule:skip_main_exists|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%2
- **A11Y-4b83613c** `rule:aria_content_in_landmark|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%2
- **A11Y-29e4884e** `rule:aria_content_in_landmark|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%2
- **A11Y-ed94df75** `rule:distinguishable/meta-viewport|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%2
- **A11Y-ad0c3442** `rule:landmarks/landmark-main|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%2
- **A11Y-21815745** `rule:landmarks/region|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%2
- **A11Y-9dd6cee2** `rule:landmarks/region|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%2
- **A11Y-a1a1ad1c** `rule:readable/html-has-lang|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%2
- **A11Y-719fea77** `rule:meta_lang|light` (sa11y) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%2
- **A11Y-810f8aa8** `rule:meta_scalable|light` (sa11y) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%2
- **A11Y-f4887b84** `rule:missing-key-landmark|light` (semantica11y) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%2
- **A11Y-aeb46f89** `wcag:wcag311|light` (axe) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide3
- **A11Y-4df2bb38** `rule:landmark-one-main|light` (axe) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide3
- **A11Y-32a6ab4a** `wcag:wcag144|light` (axe) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide3
- **A11Y-337f5f8c** `rule:region|light` (axe) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide3
- **A11Y-9d43a69f** `rule:region|light` (axe) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide3
- **A11Y-0e225c80** `rule:https://alfa.siteimprove.com/rules/sia-r4|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide3
- **A11Y-08c5872f** `rule:https://alfa.siteimprove.com/rules/sia-r47|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide3
- **A11Y-b9d6b47b** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide3
- **A11Y-f6995f74** `rule:html_lang_exists|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide3
- **A11Y-92e98c18** `rule:skip_main_exists|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide3
- **A11Y-13c22366** `rule:aria_content_in_landmark|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide3
- **A11Y-51be3803** `rule:aria_content_in_landmark|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide3
- **A11Y-4cf2a78e** `rule:distinguishable/meta-viewport|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide3
- **A11Y-ca7e82ff** `rule:landmarks/landmark-main|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide3
- **A11Y-83d90804** `rule:landmarks/region|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide3
- **A11Y-75d023fb** `rule:landmarks/region|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide3
- **A11Y-25d8d381** `rule:readable/html-has-lang|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide3
- **A11Y-4ed13fa1** `rule:meta_lang|light` (sa11y) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide3
- **A11Y-163c9575** `rule:meta_scalable|light` (sa11y) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide3
- **A11Y-292475c7** `rule:missing-key-landmark|light` (semantica11y) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide3
- **A11Y-dc456232** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-8e10038c** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-bfeace94** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-e5d28bed** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-284f258e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-01fcd1dd** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-817ded86** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-f9f36372** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-c6348262** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-d006ca1c** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-36ff6d02** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-205b183e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-6d509507** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-1b9d571a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-532404f2** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-f843188f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-db39b5c9** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-ca01749c** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-6e5ff20c** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-9f77891e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-4b226c66** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-953a1028** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-dac80a8d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-526f790a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-5cf9e5ab** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-23628393** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-a43cdfea** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-38d5d241** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-65a0a5f3** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-6a62bb0a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-b6690a10** `rule:https://alfa.siteimprove.com/rules/sia-r74|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-a378d09a** `rule:https://alfa.siteimprove.com/rules/sia-r74|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-161a2f48** `rule:style_color_misuse|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-9a40aee1** `rule:style_highcontrast_visible|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-adfe896a** `rule:aria_content_in_landmark|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-a0a873de** `rule:element_tabbable_visible|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-72110a83** `rule:style_focus_visible|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-c11d47d3** `rule:input_label_visible|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-bfbe342d** `rule:aria_keyboard_handler_exists|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-1c844955** `rule:widget_tabbable_single|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-62b0d038** `rule:text_contrast_sufficient|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-c52b0f31** `rule:text_contrast_sufficient|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-0202e4c9** `rule:text_sensory_misuse|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-1c5e1784** `rule:aria_complementary_labelled|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-983ec57c** `rule:input_label_after|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-c23684f0** `rule:input_label_after|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-f0530335** `rule:input_label_after|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-4ac96a28** `rule:input_label_after|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-e92a5d69** `rule:input_label_after|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-e457c943** `rule:input_label_visible|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-4733cfef** `rule:element_tabbable_unobscured|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-93e842f8** `rule:element_tabbable_unobscured|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-ed128ac0** `rule:element_tabbable_unobscured|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-7a3b2294** `rule:qa_in_page_link|light` (sa11y) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-bd245541** `rule:qa_in_page_link|light` (sa11y) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-1e511381** `rule:contrast_error|light` (sa11y) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-4877d116** `rule:contrast_error|light` (sa11y) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-7247dbfe** `rule:contrast_input|light` (sa11y) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-5e71bf88** `rule:contrast_error|light` (sa11y) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-9f812c19** `rule:missing-form-labels|light` (semantica11y) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-91d3649b** `rule:aria-expanded|light` (semantica11y) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-24ef72f7** `rule:aria-expanded|light` (semantica11y) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-edb6c502** `rule:aria-modal|light` (semantica11y) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-8dfbec99** `rule:native-label|light` (semantica11y) — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
- **A11Y-4e9e482c** `wcag:wcag311|light` (axe) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%201
- **A11Y-01134d7d** `rule:landmark-one-main|light` (axe) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%201
- **A11Y-f5da1023** `wcag:wcag144|light` (axe) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%201
- **A11Y-047ef081** `rule:region|light` (axe) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%201
- **A11Y-8f959671** `rule:region|light` (axe) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%201
- **A11Y-ae524bfd** `rule:https://alfa.siteimprove.com/rules/sia-r4|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%201
- **A11Y-6002ab54** `rule:https://alfa.siteimprove.com/rules/sia-r47|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%201
- **A11Y-712ea1a4** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%201
- **A11Y-5269c981** `rule:html_lang_exists|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%201
- **A11Y-1fcc36bf** `rule:skip_main_exists|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%201
- **A11Y-9e8d468b** `rule:aria_content_in_landmark|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%201
- **A11Y-573d8512** `rule:aria_content_in_landmark|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%201
- **A11Y-00b98654** `rule:distinguishable/meta-viewport|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%201
- **A11Y-56209f0e** `rule:landmarks/landmark-main|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%201
- **A11Y-c16cc9fb** `rule:landmarks/region|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%201
- **A11Y-1599ac6e** `rule:landmarks/region|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%201
- **A11Y-a1638047** `rule:readable/html-has-lang|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%201
- **A11Y-59ce6c70** `rule:meta_lang|light` (sa11y) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%201
- **A11Y-b865528c** `rule:meta_scalable|light` (sa11y) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%201
- **A11Y-a057e378** `rule:missing-key-landmark|light` (semantica11y) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%201
- **A11Y-1f7123b4** `wcag:wcag311|light` (axe) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%202
- **A11Y-6657111b** `rule:landmark-one-main|light` (axe) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%202
- **A11Y-44b4c923** `wcag:wcag144|light` (axe) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%202
- **A11Y-074319b5** `rule:region|light` (axe) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%202
- **A11Y-20aa1ae9** `rule:region|light` (axe) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%202
- **A11Y-cece6a69** `rule:https://alfa.siteimprove.com/rules/sia-r4|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%202
- **A11Y-10818b46** `rule:https://alfa.siteimprove.com/rules/sia-r47|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%202
- **A11Y-0b89486a** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%202
- **A11Y-b82503f7** `rule:html_lang_exists|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%202
- **A11Y-0ebd0fb0** `rule:skip_main_exists|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%202
- **A11Y-5c273ec3** `rule:aria_content_in_landmark|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%202
- **A11Y-4bb1388f** `rule:aria_content_in_landmark|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%202
- **A11Y-528ef051** `rule:distinguishable/meta-viewport|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%202
- **A11Y-bff5dcfd** `rule:landmarks/landmark-main|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%202
- **A11Y-fdebfc85** `rule:landmarks/region|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%202
- **A11Y-7b208f75** `rule:landmarks/region|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%202
- **A11Y-3d0f8a18** `rule:readable/html-has-lang|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%202
- **A11Y-8684d1ae** `rule:meta_lang|light` (sa11y) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%202
- **A11Y-7a735ee1** `rule:meta_scalable|light` (sa11y) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%202
- **A11Y-21988e99** `rule:missing-key-landmark|light` (semantica11y) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%202
- **A11Y-67325c6f** `wcag:wcag311|light` (axe) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%203
- **A11Y-7de87ad6** `rule:landmark-one-main|light` (axe) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%203
- **A11Y-c0c705e0** `wcag:wcag144|light` (axe) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%203
- **A11Y-1de12bcd** `rule:region|light` (axe) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%203
- **A11Y-148a37cd** `rule:region|light` (axe) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%203
- **A11Y-8751d318** `rule:https://alfa.siteimprove.com/rules/sia-r4|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%203
- **A11Y-f4c28c43** `rule:https://alfa.siteimprove.com/rules/sia-r47|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%203
- **A11Y-1928c38b** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%203
- **A11Y-d1fb8784** `rule:html_lang_exists|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%203
- **A11Y-25472f5f** `rule:skip_main_exists|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%203
- **A11Y-7c770719** `rule:aria_content_in_landmark|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%203
- **A11Y-b5f5b8b0** `rule:aria_content_in_landmark|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%203
- **A11Y-383d59bf** `rule:distinguishable/meta-viewport|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%203
- **A11Y-a1e92bb4** `rule:landmarks/landmark-main|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%203
- **A11Y-4879790a** `rule:landmarks/region|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%203
- **A11Y-6f6feef2** `rule:landmarks/region|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%203
- **A11Y-85788bfb** `rule:readable/html-has-lang|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%203
- **A11Y-8e6346f2** `rule:meta_lang|light` (sa11y) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%203
- **A11Y-66a980f5** `rule:meta_scalable|light` (sa11y) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%203
- **A11Y-f9baafd3** `rule:missing-key-landmark|light` (semantica11y) — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%203
- **A11Y-bc5bf9cb** `wcag:wcag143|light` (axe) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-7b6f6a7a** `wcag:wcag143|light` (axe) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-efea8a36** `wcag:wcag143|light` (axe) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-466b4b18** `wcag:wcag143|light` (axe) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-a61fb857** `wcag:wcag143|light` (axe) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-872f70c4** `wcag:wcag143|light` (axe) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-8f79a63d** `wcag:wcag143|light` (axe) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-95ca3109** `wcag:wcag143|light` (axe) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-d2f5776d** `wcag:wcag311|light` (axe) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-04d317e7** `rule:landmark-one-main|light` (axe) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-d3fa6376** `wcag:wcag141|light` (axe) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-5753eac6** `wcag:wcag244+wcag412|light` (axe) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-27219ec2** `rule:region|light` (axe) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-4a90a385** `rule:region|light` (axe) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-764b6405** `rule:region|light` (axe) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-f4408090** `rule:region|light` (axe) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-b8d563a9** `rule:region|light` (axe) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-4495236f** `rule:region|light` (axe) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-b3257c48** `rule:https://alfa.siteimprove.com/rules/sia-r11|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-d5c09b38** `rule:https://alfa.siteimprove.com/rules/sia-r4|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-9e7b7316** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-926f59fd** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-84e677cc** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-f9c7c392** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-af57100b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-e5ae8b72** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-c62caac8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-ef43881c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-f22f0bbe** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-9e66eb94** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-ca5adfdd** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-37ae3997** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-f43a1148** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-f165f841** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-41d561ac** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-2a86e38c** `rule:https://alfa.siteimprove.com/rules/sia-r69|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-40ff450f** `rule:https://alfa.siteimprove.com/rules/sia-r69|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-c0801d4f** `rule:https://alfa.siteimprove.com/rules/sia-r69|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-1a385721** `rule:https://alfa.siteimprove.com/rules/sia-r69|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-c2d806ca** `rule:https://alfa.siteimprove.com/rules/sia-r69|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-9b8a128d** `rule:https://alfa.siteimprove.com/rules/sia-r69|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-b1bee728** `rule:https://alfa.siteimprove.com/rules/sia-r69|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-cc423b86** `rule:https://alfa.siteimprove.com/rules/sia-r69|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-b9be1588** `rule:https://alfa.siteimprove.com/rules/sia-r69|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-c40ae6b3** `rule:https://alfa.siteimprove.com/rules/sia-r69|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-8b69405d** `rule:https://alfa.siteimprove.com/rules/sia-r69|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-1a7e26ba** `rule:https://alfa.siteimprove.com/rules/sia-r69|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-4ba4e66d** `rule:https://alfa.siteimprove.com/rules/sia-r69|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-6ec9a830** `rule:html_lang_exists|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-95fcf3a0** `rule:element_attribute_deprecated|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-7bdf6e1f** `rule:element_attribute_deprecated|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-cae0ea96** `rule:style_color_misuse|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-2bcae9a4** `rule:style_highcontrast_visible|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-23483809** `rule:skip_main_exists|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-bc8e8a37** `rule:aria_content_in_landmark|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-9e6fa6cb** `rule:text_block_heading|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-94096716** `rule:text_contrast_sufficient|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-38227f17** `rule:text_contrast_sufficient|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-12309f94** `rule:text_contrast_sufficient|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-d45f71ec** `rule:text_contrast_sufficient|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-2a7421cc** `rule:text_contrast_sufficient|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-53d7e9a1** `rule:text_contrast_sufficient|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-3c274ac2** `rule:aria_content_in_landmark|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-0721828a** `rule:text_contrast_sufficient|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-cf2d4fe4** `rule:text_contrast_sufficient|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-5c188798** `rule:aria_content_in_landmark|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-4260def6** `rule:a_text_purpose|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-049ddaa6** `rule:missing-key-landmark|light` (semantica11y) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
- **A11Y-66f4717a** `rule:reflow-risk|light` (reflowRisk) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html

### ✅ Not Observed in This Scan

_Absence from this scan is not proof of resolution — the page may not have loaded, the rule may not have run, or the element may have moved. Retest and verify before closing the tracked issue._

- **A11Y-9bf7375a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://projects.accesscomputing.uw.edu/au/ — last seen 2026-12-16
- **A11Y-155f84f9** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://projects.accesscomputing.uw.edu/au/ — last seen 2026-12-16
- **A11Y-ca45cb95** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://projects.accesscomputing.uw.edu/au/ — last seen 2026-12-16
- **A11Y-372542e8** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://projects.accesscomputing.uw.edu/au/ — last seen 2026-12-16
- **A11Y-040eea7a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://projects.accesscomputing.uw.edu/au/ — last seen 2026-12-16
- **A11Y-b4b4266e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://projects.accesscomputing.uw.edu/au/ — last seen 2026-12-16
- **A11Y-79c94fd6** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://projects.accesscomputing.uw.edu/au/ — last seen 2026-12-16
- **A11Y-e222713b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://projects.accesscomputing.uw.edu/au/ — last seen 2026-12-16
- **A11Y-3732ec51** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://projects.accesscomputing.uw.edu/au/ — last seen 2026-12-16
- **A11Y-e0e64654** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://projects.accesscomputing.uw.edu/au/ — last seen 2026-12-16
- **A11Y-81159b7f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://projects.accesscomputing.uw.edu/au/ — last seen 2026-12-16
- **A11Y-59d013ee** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://projects.accesscomputing.uw.edu/au/ — last seen 2026-12-16
- **A11Y-474a0cba** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://projects.accesscomputing.uw.edu/au/ — last seen 2026-12-16
- **A11Y-0c7ef8e1** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://projects.accesscomputing.uw.edu/au/ — last seen 2026-12-16
- **A11Y-cb19fdb3** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://projects.accesscomputing.uw.edu/au/ — last seen 2026-12-16
- **A11Y-4f335f93** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://projects.accesscomputing.uw.edu/au/ — last seen 2026-12-16
- **A11Y-034a404f** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://projects.accesscomputing.uw.edu/au/ — last seen 2026-12-16
- **A11Y-116173b9** `https://alfa.siteimprove.com/rules/sia-r80` (alfa) — https://projects.accesscomputing.uw.edu/au/ — last seen 2026-12-16
- **A11Y-72179bbf** `style_color_misuse` (equalAccess) — https://projects.accesscomputing.uw.edu/au/ — last seen 2026-12-16
- **A11Y-0ffc24c1** `style_highcontrast_visible` (equalAccess) — https://projects.accesscomputing.uw.edu/au/ — last seen 2026-12-16
- **A11Y-6f12ab88** `style_focus_visible` (equalAccess) — https://projects.accesscomputing.uw.edu/au/ — last seen 2026-12-16
- **A11Y-d9752758** `style_focus_visible` (equalAccess) — https://projects.accesscomputing.uw.edu/au/ — last seen 2026-12-16
- **A11Y-6429f8ea** `style_focus_visible` (equalAccess) — https://projects.accesscomputing.uw.edu/au/ — last seen 2026-12-16
- **A11Y-719ccb7c** `style_focus_visible` (equalAccess) — https://projects.accesscomputing.uw.edu/au/ — last seen 2026-12-16
- **A11Y-66203945** `text_sensory_misuse` (equalAccess) — https://projects.accesscomputing.uw.edu/au/ — last seen 2026-12-16
- **A11Y-750f3d65** `element_tabbable_unobscured` (equalAccess) — https://projects.accesscomputing.uw.edu/au/ — last seen 2026-12-16
- **A11Y-45ecdd1c** `LINK_STOPWORD` (sa11y) — https://projects.accesscomputing.uw.edu/au/ — last seen 2026-12-16
- **A11Y-4fd0a2f9** `LINK_STOPWORD` (sa11y) — https://projects.accesscomputing.uw.edu/au/ — last seen 2026-12-16

## 📝 Duplicate Page Titles

Pages should have a descriptive, unique `<title>` so users can tell them apart in browser tabs, history, and bookmarks ([WCAG 2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html)).

- **"Empty test page"** — 6 pages:
  - https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%1
  - https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%2
  - https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide3
  - https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%201
  - https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%202
  - https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%203
- **"After - Accessible University Demo Site - Accessible Version"** — 2 pages:
  - https://openassessittoolkit.github.io/accessible_u/after_u.html
  - https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes

## 🎯 Pages with Most Errors

Focus your efforts on these pages to make the biggest impact. Scanner columns show raw failures; the Total column remains unique across the active scanners.

| Page | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Total Unique | Page Title |
|---|---:|---:|---:|---:|---:|---|
| [View Page](https://openassessittoolkit.github.io/accessible_u/before_u.html) | 77 | 197 | 86 | 56 | **416** | Before - Accessible University Demo Site - Inaccessible Version |
| [View Page](https://openassessittoolkit.github.io/accessible_u/cheatsheet.html) | 18 | 30 | 19 | 0 | **67** | Page not found &middot; GitHub Pages |
| [View Page](https://openassessittoolkit.github.io/accessible_u/after_u.html) | 0 | 32 | 21 | 0 | **53** | After - Accessible University Demo Site - Accessible Version |
| [View Page](https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes) | 0 | 32 | 21 | 0 | **53** | After - Accessible University Demo Site - Accessible Version |
| [View Page](https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%1) | 5 | 3 | 4 | 5 | **17** | Empty test page |
| [View Page](https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%2) | 5 | 3 | 4 | 5 | **17** | Empty test page |
| [View Page](https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide3) | 5 | 3 | 4 | 5 | **17** | Empty test page |
| [View Page](https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%201) | 5 | 3 | 4 | 5 | **17** | Empty test page |
| [View Page](https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%202) | 5 | 3 | 4 | 5 | **17** | Empty test page |
| [View Page](https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%203) | 5 | 3 | 4 | 5 | **17** | Empty test page |

## 🧭 Reflow Risk (WCAG 1.4.10)

Page-level indicator: resizes to 320 CSS pixels wide and checks for horizontal overflow. This is a risk indicator, not a conformance verdict — see [Behavioral Accessibility Automation](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md) for what it can and cannot detect.

| Page | Result | Details | Page Title |
|---|---|---|---|
| [View Page](https://openassessittoolkit.github.io/accessible_u/before_u.html) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | Before - Accessible University Demo Site - Inaccessible Version |
| [View Page](https://openassessittoolkit.github.io/accessible_u/cheatsheet.html) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | Page not found &middot; GitHub Pages |

## 🏷️ Semantic HTML & ARIA (Semantica11y)

Checks for non-semantic HTML and ARIA usage with suggestions for semantic improvements. These are suggestions, not WCAG conformance failures — see [semantica11y](https://npm.im/semantica11y) for the rule set.

| Page | Errors | Warnings | Suggestions | Corroborated | Page Title |
|---|---|---|---|---|---|
| [View Page](https://openassessittoolkit.github.io/accessible_u/after_u.html) | 2 | 5 | 0 | - | After - Accessible University Demo Site - Accessible Version |
| [View Page](https://openassessittoolkit.github.io/accessible_u/before_u.html) | 19 | 1 | 3 | - | Before - Accessible University Demo Site - Inaccessible Version |
| [View Page](https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes) | 2 | 5 | 0 | - | After - Accessible University Demo Site - Accessible Version |

## 🔧 Most Common Issues (ALFA)

These ALFA accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| [SIA-R4](https://alfa.siteimprove.com/rules/sia-r4): The html element has a non-empty lang attribute | **8** of 11 | [View Rule](https://alfa.siteimprove.com/rules/sia-r4) |
| [SIA-R47](https://alfa.siteimprove.com/rules/sia-r47) | **7** of 11 | [View Rule](https://alfa.siteimprove.com/rules/sia-r47) |
| [SIA-R73](https://alfa.siteimprove.com/rules/sia-r73): Paragraphs of text have a line height that is not too small | **7** of 11 | [View Rule](https://alfa.siteimprove.com/rules/sia-r73) |
| [SIA-R66](https://alfa.siteimprove.com/rules/sia-r66): Text has enhanced contrast with its background | **4** of 11 | [View Rule](https://alfa.siteimprove.com/rules/sia-r66) |
| [SIA-R111](https://alfa.siteimprove.com/rules/sia-r111): Interactive elements have a sufficient target size | **3** of 11 | [View Rule](https://alfa.siteimprove.com/rules/sia-r111) |
| [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74) | **3** of 11 | [View Rule](https://alfa.siteimprove.com/rules/sia-r74) |
| [SIA-R11](https://alfa.siteimprove.com/rules/sia-r11): Link elements have an accessible name | **2** of 11 | [View Rule](https://alfa.siteimprove.com/rules/sia-r11) |
| [SIA-R69](https://alfa.siteimprove.com/rules/sia-r69): Text has sufficient contrast with its background | **2** of 11 | [View Rule](https://alfa.siteimprove.com/rules/sia-r69) |
| [SIA-R110](https://alfa.siteimprove.com/rules/sia-r110) | **1** of 11 | [View Rule](https://alfa.siteimprove.com/rules/sia-r110) |
| [SIA-R2](https://alfa.siteimprove.com/rules/sia-r2): Images have an accessible name or are marked as decorative | **1** of 11 | [View Rule](https://alfa.siteimprove.com/rules/sia-r2) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue.


## 🔧 Most Common Issues (axe)

These axe accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| html-has-lang | **8** of 11 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/html-has-lang) |
| landmark-one-main | **8** of 11 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/landmark-one-main) |
| region | **8** of 11 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/region) |
| meta-viewport | **7** of 11 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/meta-viewport) |
| color-contrast | **2** of 11 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/color-contrast) |
| link-name | **2** of 11 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/link-name) |
| aria-roles | **1** of 11 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/aria-roles) |
| aria-valid-attr | **1** of 11 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/aria-valid-attr) |
| image-alt | **1** of 11 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/image-alt) |
| label | **1** of 11 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/label) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue. Consider fixing the most common issues first for maximum impact.

> 🤖 **Future Enhancement**: This report will soon include AI-powered fix suggestions for authenticated GitHub users (opt-in only, no auto-run AI).

## 🔍 Cross-Page Patterns: Common HTML Issues

These HTML patterns cause the same accessibility errors across multiple pages. **Fix the pattern once in your codebase to fix it everywhere!**

### 🎯 Top Patterns to Fix (Highest Impact)

#### Pattern 1: Affects 8 page(s) - 8 occurrence(s)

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
- https://openassessittoolkit.github.io/accessible_u/before_u.html
- https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%1
- https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%2
- https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide3
- https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%201
- *...and 3 more page(s)*

---

#### Pattern 2: Affects 8 page(s) - 8 occurrence(s)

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
- https://openassessittoolkit.github.io/accessible_u/before_u.html
- https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%1
- https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%2
- https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide3
- https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%201
- *...and 3 more page(s)*

---

#### Pattern 3: Affects 7 page(s) - 7 occurrence(s)

**Scanner**: axe
**Rule**: [meta-viewport](https://dequeuniversity.com/rules/axe/4.14/meta-viewport?application=playwright)
**Impact**: moderate
**Issue**: Zooming and scaling must not be disabled

**HTML Pattern**:
```html
<meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no">
```

**XPath** (use in browser DevTools):
```
meta[name="viewport"]
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('meta[name="viewport"]')`
5. The element will be highlighted

**Affected Pages**:
- https://openassessittoolkit.github.io/accessible_u/before_u.html
- https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%1
- https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%2
- https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide3
- https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%201
- *...and 2 more page(s)*

---

#### Pattern 4: Affects 6 page(s) - 6 occurrence(s)

**Scanner**: axe
**Rule**: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate
**Issue**: All page content should be contained by landmarks

**HTML Pattern**:
```html
<h1>This is an empty test page.</h1>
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
- https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%1
- https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%2
- https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide3
- https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%201
- https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%202
- *...and 1 more page(s)*

---

#### Pattern 5: Affects 6 page(s) - 6 occurrence(s)

**Scanner**: axe
**Rule**: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate
**Issue**: All page content should be contained by landmarks

**HTML Pattern**:
```html
<p>If you arrived here by clicking on a link on the <a href="/">Accessibility University Demo Site</a>, just use your browser's back button to return to the demo page.</p>
```

**XPath** (use in browser DevTools):
```
p
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('p')`
5. The element will be highlighted

**Affected Pages**:
- https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%1
- https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%2
- https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide3
- https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%201
- https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%202
- *...and 1 more page(s)*

---

> 💡 **Pro Tip**: These patterns likely come from shared components or templates in your codebase. Fix them in the component/template source, and the fix will propagate to all affected pages.

## 🧭 Pattern and Container Inventory

**623 unique patterns** across 10 page(s) and 844 occurrence(s). Container categories are selector-derived candidates, not component ownership.

Locator coverage: 612 pattern(s) with selectors, 0 mixed, 8 HTML-only, 3 with no locator.

| Category | Unique patterns | Occurrences | Pages |
|---|---:|---:|---:|
| Buttons | 8 | 16 | 3 |
| Complementary content | 14 | 28 | 2 |
| Footer | 6 | 12 | 2 |
| Dialogs | 1 | 2 | 2 |
| Document/page-level | 118 | 219 | 10 |
| Forms | 57 | 57 | 1 |
| Form controls | 24 | 33 | 3 |
| Headings | 28 | 44 | 8 |
| Images | 21 | 27 | 1 |
| Links | 119 | 126 | 10 |
| Lists | 58 | 58 | 1 |
| Main content | 18 | 36 | 2 |
| Navigation | 55 | 71 | 3 |
| Tables | 49 | 49 | 1 |
| Unassigned | 47 | 66 | 8 |

### Patterns by container

| Container | Rule | Engine | Occurrences | Pages | Pattern ID |
|---|---|---|---:|---:|---|
| Document/page-level (document) | missing-key-landmark | Semantica11y | 24 | 8 | A11Y-PAT-FE45128D1899 |
| Document/page-level (document) | https://alfa.siteimprove.com/rules/sia-r4 | Siteimprove ALFA | 8 | 8 | A11Y-PAT-23B9B9C4F7A8 |
| Document/page-level (document) | landmark-one-main | axe-core | 8 | 8 | A11Y-PAT-489AF67D1274 |
| Document/page-level (document) | html_lang_exists | IBM Equal Access | 8 | 8 | A11Y-PAT-52F202FAA67C |
| Document/page-level (document) | html-has-lang | axe-core | 8 | 8 | A11Y-PAT-C043069CB2C7 |
| Document/page-level (document) | readable/html-has-lang | AccessLint | 7 | 7 | A11Y-PAT-037A48EF2009 |
| Document/page-level (document) | skip_main_exists | IBM Equal Access | 7 | 7 | A11Y-PAT-283BADC1CB45 |
| Unassigned | META_SCALABLE | Sa11y | 7 | 7 | A11Y-PAT-6C028AF7AC3F |
| Document/page-level (document) | meta-viewport | axe-core | 7 | 7 | A11Y-PAT-A428DF08F1AE |
| Document/page-level (document) | https://alfa.siteimprove.com/rules/sia-r47 | Siteimprove ALFA | 7 | 7 | A11Y-PAT-A4D7FDB07B28 |
| Headings (heading) | region | axe-core | 7 | 7 | A11Y-PAT-A974DEEB669B |
| Document/page-level (document) | distinguishable/meta-viewport | AccessLint | 7 | 7 | A11Y-PAT-B58ECF46DE9B |
| Document/page-level (document) | landmarks/landmark-main | AccessLint | 7 | 7 | A11Y-PAT-EF56FE297340 |
| Unassigned | META_LANG | Sa11y | 7 | 7 | A11Y-PAT-F891E6489832 |
| Images (image) | image-alt | Semantica11y | 7 | 1 | A11Y-PAT-F452311169F6 |
| Unassigned | region | axe-core | 6 | 6 | A11Y-PAT-2DC2B59C364E |
| Document/page-level (document) | landmarks/region | AccessLint | 6 | 6 | A11Y-PAT-6DA1AC804CBF |
| Headings (heading) | landmarks/region | AccessLint | 6 | 6 | A11Y-PAT-79095520AE9E |
| Document/page-level (document) | https://alfa.siteimprove.com/rules/sia-r73 | Siteimprove ALFA | 6 | 6 | A11Y-PAT-87DAC391B36C |
| Links (link) | aria_content_in_landmark | IBM Equal Access | 6 | 6 | A11Y-PAT-9FA122B9403A |

_Showing the first 20 of 623 patterns; see `patterns.csv` for all rows._


## Editorial, semantic and usability advisories

Native engine warnings that need human judgment. They are not WCAG failures or remediation opportunities.

| Rule | Engine | Instances |
| --- | --- | ---: |
| LINK_IMAGE_ALT | Sa11y | 11 |
| CONTRAST_WARNING | Sa11y | 6 |
| LABELS_PLACEHOLDER | Sa11y | 3 |
## 📊 Detailed Results

Complete scan results for all tested pages:

| Submitted URL | Final URL | Status | HTTP | Redirected | Time (ms) | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Duplicates | Notes |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| https://openassessittoolkit.github.io/accessible_u/after_u.html | https://openassessittoolkit.github.io/accessible_u/after_u.html | OK | 200 | no | 22709 | 0 | 32 | 21 | 0 | 0 | After - Accessible University Demo Site - Accessible Version |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R74 |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_keyboard_handler_exists, element_tabbable_unobscured, element_tabbable_visible, input_label_after, input_label_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_contrast_sufficient, text_sensory_misuse, widget_tabbable_single |
| https://openassessittoolkit.github.io/accessible_u/before_u.html | https://openassessittoolkit.github.io/accessible_u/before_u.html | OK | 200 | no | 26079 | 77 | 197 | 86 | 56 | 0 | Before - Accessible University Demo Site - Inaccessible Version |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R11 (Link elements have an accessible name), SIA-R110, SIA-R111 (Interactive elements have a sufficient target size), SIA-R2 (Images have an accessible name or are marked as decorative), SIA-R20, SIA-R21, SIA-R4 (The html element has a non-empty lang attribute), SIA-R47, SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R69 (Text has sufficient contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R74, SIA-R8 (Form fields have an accessible name) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-roles, aria-valid-attr, color-contrast, html-has-lang, image-alt, label, landmark-one-main, link-name, list, meta-viewport, page-has-heading-one, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: a_text_purpose, aria_attribute_allowed, aria_child_valid, aria_content_in_landmark, aria_role_allowed, element_id_unique, element_tabbable_unobscured, element_tabbable_visible, html_lang_exists, html_skipnav_exists, img_alt_valid, input_checkboxes_grouped, input_label_exists, input_label_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, table_headers_exists, table_headers_related, text_block_heading, text_contrast_sufficient, text_sensory_misuse |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: adaptable/list-children, aria/aria-roles, aria/aria-valid-attr, distinguishable/color-contrast, distinguishable/link-in-text-block, distinguishable/meta-viewport, labels-and-names/form-label, labels-and-names/label-placeholder-only, landmarks/landmark-main, landmarks/region, navigable/link-name, navigable/page-has-heading-one, readable/html-has-lang, text-alternatives/img-alt |
| https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%1 | https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%1 | OK | 200 | no | 25916 | 5 | 3 | 4 | 5 | 0 | Empty test page |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R4 (The html element has a non-empty lang attribute), SIA-R47, SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, meta-viewport, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, html_lang_exists, skip_main_exists |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/meta-viewport, landmarks/landmark-main, landmarks/region, readable/html-has-lang |
| https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%2 | https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%2 | OK | 200 | no | 38696 | 5 | 3 | 4 | 5 | 0 | Empty test page |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R4 (The html element has a non-empty lang attribute), SIA-R47, SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, meta-viewport, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, html_lang_exists, skip_main_exists |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/meta-viewport, landmarks/landmark-main, landmarks/region, readable/html-has-lang |
| https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide3 | https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide3 | OK | 200 | no | 27445 | 5 | 3 | 4 | 5 | 0 | Empty test page |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R4 (The html element has a non-empty lang attribute), SIA-R47, SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, meta-viewport, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, html_lang_exists, skip_main_exists |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/meta-viewport, landmarks/landmark-main, landmarks/region, readable/html-has-lang |
| https://openassessittoolkit.github.io/accessible_u/issues.html | https://openassessittoolkit.github.io/accessible_u/issues.html | FAIL | - | no | 60000 | 0 | 0 | 0 | 0 | 0 | URL scan exceeded 60s timeout |
| https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes | https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes | OK | 200 | no | 33020 | 0 | 32 | 21 | 0 | 0 | After - Accessible University Demo Site - Accessible Version |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R74 |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_keyboard_handler_exists, element_tabbable_unobscured, element_tabbable_visible, input_label_after, input_label_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_contrast_sufficient, text_sensory_misuse, widget_tabbable_single |
| https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%201 | https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%201 | OK | 200 | no | 29045 | 5 | 3 | 4 | 5 | 0 | Empty test page |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R4 (The html element has a non-empty lang attribute), SIA-R47, SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, meta-viewport, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, html_lang_exists, skip_main_exists |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/meta-viewport, landmarks/landmark-main, landmarks/region, readable/html-has-lang |
| https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%202 | https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%202 | OK | 200 | no | 29596 | 5 | 3 | 4 | 5 | 0 | Empty test page |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R4 (The html element has a non-empty lang attribute), SIA-R47, SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, meta-viewport, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, html_lang_exists, skip_main_exists |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/meta-viewport, landmarks/landmark-main, landmarks/region, readable/html-has-lang |
| https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%203 | https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%203 | OK | 200 | no | 30329 | 5 | 3 | 4 | 5 | 0 | Empty test page |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R4 (The html element has a non-empty lang attribute), SIA-R47, SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, meta-viewport, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, html_lang_exists, skip_main_exists |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/meta-viewport, landmarks/landmark-main, landmarks/region, readable/html-has-lang |
| https://openassessittoolkit.github.io/accessible_u/cheatsheet.html | https://openassessittoolkit.github.io/accessible_u/cheatsheet.html | FAIL | 404 | no | 16385 | 18 | 30 | 19 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'default-src 'none''. Either the 'unsafe-inline' keyword, a hash ('sha256-KqJA1m/a7A+KctYBKJR75bChscDI9FIV+NeO58+zJmA='), or a nonce ('nonce-...') is required to enable inline execution. Note also that 'script-src' was not explicitly set, so 'default-src' is used as a fallback. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R11 (Link elements have an accessible name), SIA-R4 (The html element has a non-empty lang attribute), SIA-R66 (Text has enhanced contrast with its background), SIA-R69 (Text has sufficient contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: color-contrast, html-has-lang, landmark-one-main, link-in-text-block, link-name, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: a_text_purpose, aria_content_in_landmark, element_attribute_deprecated, html_lang_exists, skip_main_exists, style_color_misuse, style_highcontrast_visible, text_block_heading, text_contrast_sufficient |

## Detailed Failure Information (ALFA)

### https://openassessittoolkit.github.io/accessible_u/after_u.html

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-15
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/header[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-15
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/header[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-15
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/nav[1]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-15
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/nav[1]/div[1]/div[1]/ul[1]/li[2]/button[1]`

**Failure 5:**
- First identified: 2026-12-15
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/nav[1]/div[1]/div[1]/ul[1]/li[3]/button[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-15
- Message: The highest possible contrast of the text is 5.14:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/header[1]/nav[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-15
- Message: The highest possible contrast of the text is 5.14:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/header[1]/nav[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-15
- Message: The highest possible contrast of the text is 3.13:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/nav[1]/div[1]/div[1]/form[1]/button[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-15
- Message: The highest possible contrast of the text is 5.14:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/main[1]/div[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-15
- Message: The highest possible contrast of the text is 5.14:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/main[1]/div[1]/ul[1]/li[3]/a[1]/text()[1]`

*... and 6 more failures for this rule*

#### Rule: [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74)

**Failure 1:**
- First identified: 2026-12-15
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/aside[1]/section[1]/div[1]/ol[1]/li[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-15
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/aside[1]/section[1]/div[1]/ol[1]/li[2]/p[1]`

### https://openassessittoolkit.github.io/accessible_u/before_u.html

#### Rule: [SIA-R11: Link elements have an accessible name](https://alfa.siteimprove.com/rules/sia-r11)
**WCAG**: [SC 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context), [SC 2.4.9](https://www.w3.org/TR/WCAG22/), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The link does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/div[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The link does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The link does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The link does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/nav[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The link does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/nav[1]/ul[1]/a[1]`

*... and 1 more failures for this rule*

#### Rule: [SIA-R110](https://alfa.siteimprove.com/rules/sia-r110)

**Failure 1:**
- First identified: 2026-12-15
- Message: The element does not have a valid role
- XPath: `/html[1]/body[1]/div[4]/@role`

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by sa11y** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by sa11y** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by sa11y** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[3]/a[1]`

*... and 10 more failures for this rule*

#### Rule: [SIA-R2: Images have an accessible name or are marked as decorative](https://alfa.siteimprove.com/rules/sia-r2)
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The image does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/div[1]/a[1]/img[1]`

**Failure 2:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The image does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/a[1]/img[1]`

**Failure 3:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The image does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[2]/div[1]/img[1]`

**Failure 4:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The image does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[2]/div[2]/img[1]`

**Failure 5:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The image does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/p[2]/img[1]`

*... and 1 more failures for this rule*

#### Rule: [SIA-R20](https://alfa.siteimprove.com/rules/sia-r20)

**Failure 1:**
- First identified: 2026-12-15
- Message: The attribute is not defined
- XPath: `/html[1]/body[1]/div[4]/@aria-foo`

#### Rule: [SIA-R21](https://alfa.siteimprove.com/rules/sia-r21)

**Failure 1:**
- First identified: 2026-12-15
- Message: The element does not have at least one valid role
- XPath: `/html[1]/body[1]/div[4]/@role`

#### Rule: [SIA-R4: The html element has a non-empty lang attribute](https://alfa.siteimprove.com/rules/sia-r4)
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The `lang` attribute is either missing, empty, or only whitespace
- XPath: `/html[1]`

#### Rule: [SIA-R47](https://alfa.siteimprove.com/rules/sia-r47)

**Failure 1:**
- First identified: 2026-12-15
- Message: The `<meta>` element restricts the ability to zoom
- XPath: `/html[1]/head[1]/meta[2]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-15
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-15
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-15
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-15
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[4]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-15
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[5]/a[1]/text()[1]`

*... and 91 more failures for this rule*

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-15
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-15
- Message: The highest possible contrast of the text is 3.54:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-15
- Message: The highest possible contrast of the text is 3.54:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-15
- Message: The highest possible contrast of the text is 4.2:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-15
- Message: The highest possible contrast of the text is 4.2:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-15
- Message: The highest possible contrast of the text is 4.2:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[4]/a[1]/text()[1]`

*... and 19 more failures for this rule*

#### Rule: [SIA-R69: Text has sufficient contrast with its background](https://alfa.siteimprove.com/rules/sia-r69)
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum), [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AA)

**Failure 1:**
- First identified: 2026-12-15
- Message: The highest possible contrast of the text is 3.54:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-15
- Message: The highest possible contrast of the text is 3.54:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-15
- Message: The highest possible contrast of the text is 4.2:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-15
- Message: The highest possible contrast of the text is 4.2:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-15
- Message: The highest possible contrast of the text is 4.2:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[4]/a[1]/text()[1]`

*... and 18 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[2]/p[1]`

**Failure 2:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-15
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/p[2]`

**Failure 4:**
- First identified: 2026-12-15
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[1]/p[1]`

**Failure 5:**
- First identified: 2026-12-15
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[1]/p[2]`

*... and 5 more failures for this rule*

#### Rule: [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74)

**Failure 1:**
- First identified: 2026-12-15
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-15
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[1]/p[2]`

#### Rule: [SIA-R8: Form fields have an accessible name](https://alfa.siteimprove.com/rules/sia-r8)
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The form field does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[2]/input[1]`

**Failure 2:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The form field does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[3]/input[1]`

**Failure 3:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The form field does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[4]/input[1]`

**Failure 4:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The form field does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[5]/div[2]/div[1]/input[1]`

**Failure 5:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The form field does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[5]/div[2]/div[2]/input[1]`

*... and 4 more failures for this rule*

### https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%1

#### Rule: [SIA-R4: The html element has a non-empty lang attribute](https://alfa.siteimprove.com/rules/sia-r4)
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-22
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The `lang` attribute is either missing, empty, or only whitespace
- XPath: `/html[1]`

#### Rule: [SIA-R47](https://alfa.siteimprove.com/rules/sia-r47)

**Failure 1:**
- First identified: 2026-12-22
- Message: The `<meta>` element restricts the ability to zoom
- XPath: `/html[1]/head[1]/meta[2]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-22
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/p[1]`

### https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%2

#### Rule: [SIA-R4: The html element has a non-empty lang attribute](https://alfa.siteimprove.com/rules/sia-r4)
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-22
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The `lang` attribute is either missing, empty, or only whitespace
- XPath: `/html[1]`

#### Rule: [SIA-R47](https://alfa.siteimprove.com/rules/sia-r47)

**Failure 1:**
- First identified: 2026-12-22
- Message: The `<meta>` element restricts the ability to zoom
- XPath: `/html[1]/head[1]/meta[2]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-22
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/p[1]`

### https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide3

#### Rule: [SIA-R4: The html element has a non-empty lang attribute](https://alfa.siteimprove.com/rules/sia-r4)
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-22
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The `lang` attribute is either missing, empty, or only whitespace
- XPath: `/html[1]`

#### Rule: [SIA-R47](https://alfa.siteimprove.com/rules/sia-r47)

**Failure 1:**
- First identified: 2026-12-22
- Message: The `<meta>` element restricts the ability to zoom
- XPath: `/html[1]/head[1]/meta[2]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-22
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/p[1]`

### https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-22
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/header[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-22
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/header[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-22
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/nav[1]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-22
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/nav[1]/div[1]/div[1]/ul[1]/li[2]/button[1]`

**Failure 5:**
- First identified: 2026-12-22
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/nav[1]/div[1]/div[1]/ul[1]/li[3]/button[1]`

*... and 14 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-22
- Message: The highest possible contrast of the text is 5.14:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/header[1]/nav[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-22
- Message: The highest possible contrast of the text is 5.14:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/header[1]/nav[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-22
- Message: The highest possible contrast of the text is 3.13:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/nav[1]/div[1]/div[1]/form[1]/button[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-22
- Message: The highest possible contrast of the text is 5.14:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/main[1]/div[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-22
- Message: The highest possible contrast of the text is 5.14:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/main[1]/div[1]/ul[1]/li[3]/a[1]/text()[1]`

*... and 6 more failures for this rule*

#### Rule: [SIA-R74](https://alfa.siteimprove.com/rules/sia-r74)

**Failure 1:**
- First identified: 2026-12-22
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/aside[1]/section[1]/div[1]/ol[1]/li[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-22
- Message: The font size is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/aside[1]/section[1]/div[1]/ol[1]/li[2]/p[1]`

### https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%201

#### Rule: [SIA-R4: The html element has a non-empty lang attribute](https://alfa.siteimprove.com/rules/sia-r4)
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-22
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The `lang` attribute is either missing, empty, or only whitespace
- XPath: `/html[1]`

#### Rule: [SIA-R47](https://alfa.siteimprove.com/rules/sia-r47)

**Failure 1:**
- First identified: 2026-12-22
- Message: The `<meta>` element restricts the ability to zoom
- XPath: `/html[1]/head[1]/meta[2]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-22
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/p[1]`

### https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%202

#### Rule: [SIA-R4: The html element has a non-empty lang attribute](https://alfa.siteimprove.com/rules/sia-r4)
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-22
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The `lang` attribute is either missing, empty, or only whitespace
- XPath: `/html[1]`

#### Rule: [SIA-R47](https://alfa.siteimprove.com/rules/sia-r47)

**Failure 1:**
- First identified: 2026-12-22
- Message: The `<meta>` element restricts the ability to zoom
- XPath: `/html[1]/head[1]/meta[2]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-22
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/p[1]`

### https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%203

#### Rule: [SIA-R4: The html element has a non-empty lang attribute](https://alfa.siteimprove.com/rules/sia-r4)
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-22
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The `lang` attribute is either missing, empty, or only whitespace
- XPath: `/html[1]`

#### Rule: [SIA-R47](https://alfa.siteimprove.com/rules/sia-r47)

**Failure 1:**
- First identified: 2026-12-22
- Message: The `<meta>` element restricts the ability to zoom
- XPath: `/html[1]/head[1]/meta[2]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-22
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/p[1]`

### https://openassessittoolkit.github.io/accessible_u/cheatsheet.html

#### Rule: [SIA-R11: Link elements have an accessible name](https://alfa.siteimprove.com/rules/sia-r11)
**WCAG**: [SC 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context), [SC 2.4.9](https://www.w3.org/TR/WCAG22/), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-22
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The link does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/a[1]`

#### Rule: [SIA-R4: The html element has a non-empty lang attribute](https://alfa.siteimprove.com/rules/sia-r4)
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-22
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The `lang` attribute is either missing, empty, or only whitespace
- XPath: `/html[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-22
- Message: The highest possible contrast of the text is 3.88:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/p[1]/strong[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-22
- Message: The highest possible contrast of the text is 3.88:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/p[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-22
- Message: The highest possible contrast of the text is 3.88:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/p[3]/text()[1]`

**Failure 4:**
- First identified: 2026-12-22
- Message: The highest possible contrast of the text is 3.88:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/p[3]/text()[2]`

**Failure 5:**
- First identified: 2026-12-22
- Message: The highest possible contrast of the text is 3.88:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/p[3]/code[1]/text()[1]`

*... and 10 more failures for this rule*

#### Rule: [SIA-R69: Text has sufficient contrast with its background](https://alfa.siteimprove.com/rules/sia-r69)
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum), [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AA)

**Failure 1:**
- First identified: 2026-12-22
- Message: The highest possible contrast of the text is 3.88:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/p[1]/strong[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-22
- Message: The highest possible contrast of the text is 3.88:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/p[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-22
- Message: The highest possible contrast of the text is 3.88:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/p[3]/text()[1]`

**Failure 4:**
- First identified: 2026-12-22
- Message: The highest possible contrast of the text is 3.88:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/p[3]/text()[2]`

**Failure 5:**
- First identified: 2026-12-22
- Message: The highest possible contrast of the text is 3.88:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/p[3]/code[1]/text()[1]`

*... and 8 more failures for this rule*

## Detailed Failure Information (axe)

### https://openassessittoolkit.github.io/accessible_u/before_u.html

#### Rule: [aria-roles](https://dequeuniversity.com/rules/axe/4.14/aria-roles?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-15
- Message: ARIA roles used must conform to valid values
- HTML: `<div id="footer" role="bottom" aria-foo="yes"><span>.</span></div>`
- XPath: `div[role="bottom"]`

#### Rule: [aria-valid-attr](https://dequeuniversity.com/rules/axe/4.14/aria-valid-attr?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-15
- Message: ARIA attributes must conform to valid names
- HTML: `<div id="footer" role="bottom" aria-foo="yes"><span>.</span></div>`
- XPath: `div[role="bottom"]`

#### Rule: [color-contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-15
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<a href="before_u.html" aria-current="page" aria-label="before version with problems">Before</a>`
- XPath: `a[href$="before_u.html"]`

**Failure 2:**
- First identified: 2026-12-15
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<a href="after_u.html" aria-label="after version with fixes">After</a>`
- XPath: `a[aria-label="after version with fixes"]`

**Failure 3:**
- First identified: 2026-12-15
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<a class="nav-link dropdown-toggle" href="#" data-toggle="dropdown">                   About               </a>`
- XPath: `.dropdown.nav-item:nth-child(2) > .dropdown-toggle.nav-link[data-toggle="dropdown"]`

**Failure 4:**
- First identified: 2026-12-15
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<a class="nav-link dropdown-toggle" href="#" data-toggle="dropdown">                   Academics               </a>`
- XPath: `.dropdown.nav-item:nth-child(3) > .dropdown-toggle.nav-link[data-toggle="dropdown"]`

**Failure 5:**
- First identified: 2026-12-15
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<a class="nav-link dropdown-toggle" href="#" data-toggle="dropdown">                   Admissions               </a>`
- XPath: `.dropdown.nav-item:nth-child(4) > .dropdown-toggle.nav-link[data-toggle="dropdown"]`

*... and 16 more failures for this rule*

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: <html> element must have a lang attribute
- HTML: `<html>`
- XPath: `html`

#### Rule: [image-alt](https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright)
**Impact**: critical
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Images must have alternative text
- HTML: `<img id="logo" src="images/8675309-l-o-g-o-before.png">`
- XPath: `#logo`

**Failure 2:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Images must have alternative text
- HTML: `<img src="images/8675309-before_brass_band.jpg">`
- XPath: `a[href="somepage.html?ref=Slide%201"] > img`

**Failure 3:**
- First identified: 2026-12-15
- Message: Images must have alternative text
- HTML: `<img src="images/8675309-arrow-left.png">`
- XPath: `img[src$="8675309-arrow-left.png"]`

**Failure 4:**
- First identified: 2026-12-15
- Message: Images must have alternative text
- HTML: `<img src="images/8675309-arrow-right.png">`
- XPath: `img[src$="8675309-arrow-right.png"]`

**Failure 5:**
- First identified: 2026-12-15
- Message: Images must have alternative text
- HTML: `<img style="float:left;max-width:200px;margin-right:10px" src="images/8675309-block.jpg">`
- XPath: `img[src$="8675309-block.jpg"]`

*... and 1 more failures for this rule*

#### Rule: [label](https://dequeuniversity.com/rules/axe/4.14/label?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-15
- Message: Form elements must have labels
- HTML: `<input type="text" name="name" class="form-control">`
- XPath: `input[name="name"]`

**Failure 2:**
- First identified: 2026-12-15
- Message: Form elements must have labels
- HTML: `<input type="text" name="email" class="form-control">`
- XPath: `input[name="email"]`

**Failure 3:**
- First identified: 2026-12-15
- Message: Form elements must have labels
- HTML: `<input type="text" name="country" class="form-control">`
- XPath: `input[name="country"]`

**Failure 4:**
- First identified: 2026-12-15
- Message: Form elements must have labels
- HTML: `<input type="checkbox">`
- XPath: `.major:nth-child(1) > input[type="checkbox"]`

**Failure 5:**
- First identified: 2026-12-15
- Message: Form elements must have labels
- HTML: `<input type="checkbox">`
- XPath: `.major:nth-child(2) > input[type="checkbox"]`

*... and 4 more failures for this rule*

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Document should have one main landmark
- HTML: `<html>`
- XPath: `html`

#### Rule: [link-name](https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-15
- Message: Links must have discernible text
- HTML: `<a class="logo-link" href="/">         <img id="logo" src="images/8675309-l-o-g-o-before.png">       </a>`
- XPath: `.logo-link`

**Failure 2:**
- First identified: 2026-12-15
- Message: Links must have discernible text
- HTML: `<a href="somepage.html?ref=Slide%201">                       <img src="images/8675309-before_brass_band.jpg">                     </a>`
- XPath: `a[href="somepage.html?ref=Slide%201"]`

**Failure 3:**
- First identified: 2026-12-15
- Message: Links must have discernible text
- HTML: `<a href="https://twitter.com">           </a>`
- XPath: `.container:nth-child(1) > a[href$="twitter.com"]`

**Failure 4:**
- First identified: 2026-12-15
- Message: Links must have discernible text
- HTML: `<a href="https://twitter.com">             </a>`
- XPath: `nav > a[href$="twitter.com"]`

**Failure 5:**
- First identified: 2026-12-15
- Message: Links must have discernible text
- HTML: `<a href="https://twitter.com">               </a>`
- XPath: `.list-unstyled > a[href$="twitter.com"]`

*... and 1 more failures for this rule*

#### Rule: [list](https://dequeuniversity.com/rules/axe/4.14/list?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-15
- Message: <ul> and <ol> must only directly contain <li>, <script> or <template> elements
- HTML: `<ul class="list-unstyled"><a href="https://twitter.com">               </a><li><a href="https://twitter.com"></a><a href="#">Contact Us</a></li>               <li><a href="#">Directions</a></li>             </ul>`
- XPath: `.main-footer > .container:nth-child(1) > nav > .list-unstyled`

#### Rule: [meta-viewport](https://dequeuniversity.com/rules/axe/4.14/meta-viewport?application=playwright)
**Impact**: moderate
**WCAG**: [SC 1.4.4](https://www.w3.org/WAI/WCAG22/Understanding/resize-text) (Level AA)

**Failure 1:**
- First identified: 2026-12-15
- Message: Zooming and scaling must not be disabled
- HTML: `<meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no">`
- XPath: `meta[name="viewport"]`

#### Rule: [page-has-heading-one](https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-15
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Page should contain a level-one heading
- HTML: `<html>`
- XPath: `html`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-15
- Message: All page content should be contained by landmarks
- HTML: `<a class="logo-link" href="/">         <img id="logo" src="images/8675309-l-o-g-o-before.png">       </a>`
- XPath: `.logo-link`

**Failure 2:**
- First identified: 2026-12-15
- Message: All page content should be contained by landmarks
- HTML: `<li class="nav-item active">               <a class="nav-link" href="#">Home</a>             </li>`
- XPath: `.active.nav-item`

**Failure 3:**
- First identified: 2026-12-15
- Message: All page content should be contained by landmarks
- HTML: `<a class="nav-link dropdown-toggle" href="#" data-toggle="dropdown">                   About               </a>`
- XPath: `.dropdown.nav-item:nth-child(2) > .dropdown-toggle.nav-link[data-toggle="dropdown"]`

**Failure 4:**
- First identified: 2026-12-15
- Message: All page content should be contained by landmarks
- HTML: `<a class="nav-link dropdown-toggle" href="#" data-toggle="dropdown">                   Academics               </a>`
- XPath: `.dropdown.nav-item:nth-child(3) > .dropdown-toggle.nav-link[data-toggle="dropdown"]`

**Failure 5:**
- First identified: 2026-12-15
- Message: All page content should be contained by landmarks
- HTML: `<a class="nav-link dropdown-toggle" href="#" data-toggle="dropdown">                   Admissions               </a>`
- XPath: `.dropdown.nav-item:nth-child(4) > .dropdown-toggle.nav-link[data-toggle="dropdown"]`

*... and 23 more failures for this rule*

### https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%1

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-22
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: <html> element must have a lang attribute
- HTML: `<html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-22
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Document should have one main landmark
- HTML: `<html>`
- XPath: `html`

#### Rule: [meta-viewport](https://dequeuniversity.com/rules/axe/4.14/meta-viewport?application=playwright)
**Impact**: moderate
**WCAG**: [SC 1.4.4](https://www.w3.org/WAI/WCAG22/Understanding/resize-text) (Level AA)

**Failure 1:**
- First identified: 2026-12-22
- Message: Zooming and scaling must not be disabled
- HTML: `<meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no">`
- XPath: `meta[name="viewport"]`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-22
- Message: All page content should be contained by landmarks
- HTML: `<h1>This is an empty test page.</h1>`
- XPath: `h1`

**Failure 2:**
- First identified: 2026-12-22
- Message: All page content should be contained by landmarks
- HTML: `<p>If you arrived here by clicking on a link on the <a href="/">Accessibility University Demo Site</a>, just use your browser's back button to return to the demo page.</p>`
- XPath: `p`

### https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%2

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-22
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: <html> element must have a lang attribute
- HTML: `<html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-22
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Document should have one main landmark
- HTML: `<html>`
- XPath: `html`

#### Rule: [meta-viewport](https://dequeuniversity.com/rules/axe/4.14/meta-viewport?application=playwright)
**Impact**: moderate
**WCAG**: [SC 1.4.4](https://www.w3.org/WAI/WCAG22/Understanding/resize-text) (Level AA)

**Failure 1:**
- First identified: 2026-12-22
- Message: Zooming and scaling must not be disabled
- HTML: `<meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no">`
- XPath: `meta[name="viewport"]`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-22
- Message: All page content should be contained by landmarks
- HTML: `<h1>This is an empty test page.</h1>`
- XPath: `h1`

**Failure 2:**
- First identified: 2026-12-22
- Message: All page content should be contained by landmarks
- HTML: `<p>If you arrived here by clicking on a link on the <a href="/">Accessibility University Demo Site</a>, just use your browser's back button to return to the demo page.</p>`
- XPath: `p`

### https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide3

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-22
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: <html> element must have a lang attribute
- HTML: `<html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-22
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Document should have one main landmark
- HTML: `<html>`
- XPath: `html`

#### Rule: [meta-viewport](https://dequeuniversity.com/rules/axe/4.14/meta-viewport?application=playwright)
**Impact**: moderate
**WCAG**: [SC 1.4.4](https://www.w3.org/WAI/WCAG22/Understanding/resize-text) (Level AA)

**Failure 1:**
- First identified: 2026-12-22
- Message: Zooming and scaling must not be disabled
- HTML: `<meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no">`
- XPath: `meta[name="viewport"]`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-22
- Message: All page content should be contained by landmarks
- HTML: `<h1>This is an empty test page.</h1>`
- XPath: `h1`

**Failure 2:**
- First identified: 2026-12-22
- Message: All page content should be contained by landmarks
- HTML: `<p>If you arrived here by clicking on a link on the <a href="/">Accessibility University Demo Site</a>, just use your browser's back button to return to the demo page.</p>`
- XPath: `p`

### https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%201

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-22
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: <html> element must have a lang attribute
- HTML: `<html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-22
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Document should have one main landmark
- HTML: `<html>`
- XPath: `html`

#### Rule: [meta-viewport](https://dequeuniversity.com/rules/axe/4.14/meta-viewport?application=playwright)
**Impact**: moderate
**WCAG**: [SC 1.4.4](https://www.w3.org/WAI/WCAG22/Understanding/resize-text) (Level AA)

**Failure 1:**
- First identified: 2026-12-22
- Message: Zooming and scaling must not be disabled
- HTML: `<meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no">`
- XPath: `meta[name="viewport"]`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-22
- Message: All page content should be contained by landmarks
- HTML: `<h1>This is an empty test page.</h1>`
- XPath: `h1`

**Failure 2:**
- First identified: 2026-12-22
- Message: All page content should be contained by landmarks
- HTML: `<p>If you arrived here by clicking on a link on the <a href="/">Accessibility University Demo Site</a>, just use your browser's back button to return to the demo page.</p>`
- XPath: `p`

### https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%202

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-22
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: <html> element must have a lang attribute
- HTML: `<html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-22
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Document should have one main landmark
- HTML: `<html>`
- XPath: `html`

#### Rule: [meta-viewport](https://dequeuniversity.com/rules/axe/4.14/meta-viewport?application=playwright)
**Impact**: moderate
**WCAG**: [SC 1.4.4](https://www.w3.org/WAI/WCAG22/Understanding/resize-text) (Level AA)

**Failure 1:**
- First identified: 2026-12-22
- Message: Zooming and scaling must not be disabled
- HTML: `<meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no">`
- XPath: `meta[name="viewport"]`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-22
- Message: All page content should be contained by landmarks
- HTML: `<h1>This is an empty test page.</h1>`
- XPath: `h1`

**Failure 2:**
- First identified: 2026-12-22
- Message: All page content should be contained by landmarks
- HTML: `<p>If you arrived here by clicking on a link on the <a href="/">Accessibility University Demo Site</a>, just use your browser's back button to return to the demo page.</p>`
- XPath: `p`

### https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%203

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-22
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: <html> element must have a lang attribute
- HTML: `<html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-22
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Document should have one main landmark
- HTML: `<html>`
- XPath: `html`

#### Rule: [meta-viewport](https://dequeuniversity.com/rules/axe/4.14/meta-viewport?application=playwright)
**Impact**: moderate
**WCAG**: [SC 1.4.4](https://www.w3.org/WAI/WCAG22/Understanding/resize-text) (Level AA)

**Failure 1:**
- First identified: 2026-12-22
- Message: Zooming and scaling must not be disabled
- HTML: `<meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no">`
- XPath: `meta[name="viewport"]`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-22
- Message: All page content should be contained by landmarks
- HTML: `<h1>This is an empty test page.</h1>`
- XPath: `h1`

**Failure 2:**
- First identified: 2026-12-22
- Message: All page content should be contained by landmarks
- HTML: `<p>If you arrived here by clicking on a link on the <a href="/">Accessibility University Demo Site</a>, just use your browser's back button to return to the demo page.</p>`
- XPath: `p`

### https://openassessittoolkit.github.io/accessible_u/cheatsheet.html

#### Rule: [color-contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-22
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<strong>File not found</strong>`
- XPath: `p:nth-child(2) > strong`

**Failure 2:**
- First identified: 2026-12-22
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<p>         The site configured at this address does not         contain the requested file.       </p>`
- XPath: `p:nth-child(3)`

**Failure 3:**
- First identified: 2026-12-22
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<p>         If this is your site, make sure that the filename case matches the URL         as well as any file permissions.<br>         For root URLs (like <code>http://example.com/</code>) you must provide an         <code>index.html</code> file.       </p>`
- XPath: `p:nth-child(4)`

**Failure 4:**
- First identified: 2026-12-22
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<code>http://example.com/</code>`
- XPath: `code:nth-child(2)`

**Failure 5:**
- First identified: 2026-12-22
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<code>index.html</code>`
- XPath: `code:nth-child(3)`

*... and 3 more failures for this rule*

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-22
- Message: <html> element must have a lang attribute
- HTML: `<html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-22
- Message: Document should have one main landmark
- HTML: `<html>`
- XPath: `html`

#### Rule: [link-in-text-block](https://dequeuniversity.com/rules/axe/4.14/link-in-text-block?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color) (Level A)

**Failure 1:**
- First identified: 2026-12-22
- Message: Links must be distinguishable without relying on color
- HTML: `<a href="https://help.github.com/pages/">Read the full documentation</a>`
- XPath: `a[href$="pages/"]`

#### Rule: [link-name](https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-22
- Message: Links must have discernible text
- HTML: `<a href="/" class="logo logo-img-1x">`
- XPath: `.logo-img-1x`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-22
- Message: All page content should be contained by landmarks
- HTML: `<h1>404</h1>`
- XPath: `h1`

**Failure 2:**
- First identified: 2026-12-22
- Message: All page content should be contained by landmarks
- HTML: `<p><strong>File not found</strong></p>`
- XPath: `p:nth-child(2)`

**Failure 3:**
- First identified: 2026-12-22
- Message: All page content should be contained by landmarks
- HTML: `<p>         The site configured at this address does not         contain the requested file.       </p>`
- XPath: `p:nth-child(3)`

**Failure 4:**
- First identified: 2026-12-22
- Message: All page content should be contained by landmarks
- HTML: `<p>         If this is your site, make sure that the filename case matches the URL         as well as any file permissions.<br>         For root URLs (like <code>http://example.com/</code>) you must provide an         <code>index.html</code> file.       </p>`
- XPath: `p:nth-child(4)`

**Failure 5:**
- First identified: 2026-12-22
- Message: All page content should be contained by landmarks
- HTML: `<p>         <a href="https://help.github.com/pages/">Read the full documentation</a>         for more information about using <strong>GitHub Pages</strong>.       </p>`
- XPath: `p:nth-child(5)`

*... and 1 more failures for this rule*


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

- axe failed on 1 page(s); its results are partial.
- ALFA failed on 1 page(s); its results are partial.
- Equal Access failed on 1 page(s); its results are partial.
- AccessLint failed on 2 page(s); its results are partial.
- Sa11y failed on 1 page(s); its results are partial.
- Frame and shadow-root coverage is bounded by each engine's own traversal. Findings inside frames may be attributed to the frame element in the top document.

See the HTML report for the per-criterion coverage table and the manual assessment workspace.

## 🔗 Multi-engine evidence

Raw observations are never merged by this section. A correlated issue needs the same resolved target and a compatible failure mechanism.

- Raw engine observations: 784
- Correlated issues (2+ engines, same resolved target): 50
- Verified cross-engine equivalents: 0
- Equivalent but version-mismatched mappings: 50
- Inferred equivalents (no ACT mapping): 0
- Single-engine findings: 24
- Related but distinct findings: 1
- Target disagreements: 8
- Not comparable (different test conditions): 0
- Insufficient evidence (unresolved target or unmapped rule): 605

### Observations per page and engine

| Page | accesslint | alfa | axe | equalAccess | sa11y |
|:---|---:---:|---:|---:|---:|---:|
| https://openassessittoolkit.github.io/accessible_u/before_u.html | 56 | 197 | 77 | 86 | 69 |
| https://openassessittoolkit.github.io/accessible_u/cheatsheet.html | 0 | 30 | 18 | 19 | 0 |
| https://openassessittoolkit.github.io/accessible_u/after_u.html | 0 | 32 | 0 | 21 | 6 |
| https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes | 0 | 32 | 0 | 21 | 6 |
| https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%1 | 5 | 3 | 5 | 4 | 2 |
| https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%2 | 5 | 3 | 5 | 4 | 2 |
| https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%201 | 5 | 3 | 5 | 4 | 2 |
| https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%202 | 5 | 3 | 5 | 4 | 2 |
| https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%203 | 5 | 3 | 5 | 4 | 2 |
| https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide3 | 5 | 3 | 5 | 4 | 2 |

### Correlated findings

#### ACT 23a2a8 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[1]/a[1]/img[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access, Sa11y
- ACT rules: 23a2a8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r2` | `/html[1]/body[1]/div[1]/div[1]/a[1]/img[1]` | xpath-absolute | `report.json#/results/1/alfa/failures/22` |
| Sa11y | `MISSING_ALT_LINK` | `/html[1]/body[1]/div[1]/div[1]/a[1]/img[1]` | xpath-absolute | `report.json#/results/1/sa11y/failures/27` |
| axe | `image-alt` | `#logo` | css | `report.json#/results/1/axe/failures/24` |
| Equal Access | `img_alt_valid` | `/html[1]/body[1]/div[1]/div[1]/a[1]/img[1]` | xpath-absolute | `report.json#/results/1/equalAccess/failures/7` |
| AccessLint | `text-alternatives/img-alt` | `#logo` | css | `report.json#/results/1/accesslint/failures/0` |

#### ACT 23a2a8 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/a[1]/img[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access, Sa11y
- ACT rules: 23a2a8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/img-alt` | `a[href="somepage.html?ref=Slide%201"] &gt; img` | css | `report.json#/results/1/accesslint/failures/1` |
| axe | `image-alt` | `a[href="somepage.html?ref=Slide%201"] &gt; img` | css | `report.json#/results/1/axe/failures/25` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r2` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/a[1]/img[1]` | xpath-absolute | `report.json#/results/1/alfa/failures/23` |
| Equal Access | `img_alt_valid` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/a[1]/img[1]` | xpath-absolute | `report.json#/results/1/equalAccess/failures/12` |
| Sa11y | `MISSING_ALT_LINK` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/a[1]/img[1]` | xpath-absolute | `report.json#/results/1/sa11y/failures/28` |

#### ACT 23a2a8 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[6]/img[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access, Sa11y
- ACT rules: 23a2a8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `img_alt_valid` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[6]/img[1]` | xpath-absolute | `report.json#/results/1/equalAccess/failures/58` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r2` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[6]/img[1]` | xpath-absolute | `report.json#/results/1/alfa/failures/27` |
| Sa11y | `MISSING_ALT` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[6]/img[1]` | xpath-absolute | `report.json#/results/1/sa11y/failures/34` |
| axe | `image-alt` | `img[src$="captcha.png"]` | css | `report.json#/results/1/axe/failures/29` |
| AccessLint | `text-alternatives/img-alt` | `#captcha &gt; img` | css | `report.json#/results/1/accesslint/failures/7` |

#### ACT c487ae — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/nav[1]/a[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access, Sa11y
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Sa11y | `LINK_EMPTY` | `/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/nav[1]/a[1]` | xpath-absolute | `report.json#/results/1/sa11y/failures/24` |
| AccessLint | `navigable/link-name` | `nav &gt; a[href="https://twitter.com"]` | css | `report.json#/results/1/accesslint/failures/37` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r11` | `/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/nav[1]/a[1]` | xpath-absolute | `report.json#/results/1/alfa/failures/3` |
| axe | `link-name` | `nav &gt; a[href$="twitter.com"]` | css | `report.json#/results/1/axe/failures/43` |
| Equal Access | `a_text_purpose` | `/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/nav[1]/a[1]` | xpath-absolute | `report.json#/results/1/equalAccess/failures/67` |

#### ACT c487ae — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/nav[1]/ul[1]/a[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access, Sa11y
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Sa11y | `LINK_EMPTY` | `/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/nav[1]/ul[1]/a[1]` | xpath-absolute | `report.json#/results/1/sa11y/failures/25` |
| AccessLint | `navigable/link-name` | `ul &gt; a[href="https://twitter.com"]` | css | `report.json#/results/1/accesslint/failures/38` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r11` | `/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/nav[1]/ul[1]/a[1]` | xpath-absolute | `report.json#/results/1/alfa/failures/4` |
| axe | `link-name` | `.list-unstyled &gt; a[href$="twitter.com"]` | css | `report.json#/results/1/axe/failures/44` |
| Equal Access | `a_text_purpose` | `/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/nav[1]/ul[1]/a[1]` | xpath-absolute | `report.json#/results/1/equalAccess/failures/70` |

#### ACT 23a2a8 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[2]/div[1]/img[1]` (resolved)
- Engines: ALFA, axe, Equal Access, Sa11y
- ACT rules: 23a2a8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r2` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[2]/div[1]/img[1]` | xpath-absolute | `report.json#/results/1/alfa/failures/24` |
| Sa11y | `MISSING_ALT` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[2]/div[1]/img[1]` | xpath-absolute | `report.json#/results/1/sa11y/failures/31` |
| axe | `image-alt` | `img[src$="8675309-arrow-left.png"]` | css | `report.json#/results/1/axe/failures/26` |
| Equal Access | `img_alt_valid` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[2]/div[1]/img[1]` | xpath-absolute | `report.json#/results/1/equalAccess/failures/13` |

#### ACT 23a2a8 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[2]/div[2]/img[1]` (resolved)
- Engines: ALFA, axe, Equal Access, Sa11y
- ACT rules: 23a2a8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `img_alt_valid` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[2]/div[2]/img[1]` | xpath-absolute | `report.json#/results/1/equalAccess/failures/14` |
| axe | `image-alt` | `img[src$="8675309-arrow-right.png"]` | css | `report.json#/results/1/axe/failures/27` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r2` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[2]/div[2]/img[1]` | xpath-absolute | `report.json#/results/1/alfa/failures/25` |
| Sa11y | `MISSING_ALT` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[2]/div[2]/img[1]` | xpath-absolute | `report.json#/results/1/sa11y/failures/32` |

#### ACT 23a2a8 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/p[2]/img[1]` (resolved)
- Engines: ALFA, axe, Equal Access, Sa11y
- ACT rules: 23a2a8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `img_alt_valid` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/p[2]/img[1]` | xpath-absolute | `report.json#/results/1/equalAccess/failures/24` |
| axe | `image-alt` | `img[src$="8675309-block.jpg"]` | css | `report.json#/results/1/axe/failures/28` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r2` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/p[2]/img[1]` | xpath-absolute | `report.json#/results/1/alfa/failures/26` |
| Sa11y | `MISSING_ALT` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/p[2]/img[1]` | xpath-absolute | `report.json#/results/1/sa11y/failures/33` |

#### ACT b5c3f8 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `html-has-lang` | `html` | css | `report.json#/results/1/axe/failures/23` |
| Equal Access | `html_lang_exists` | `/html[1]` | xpath-absolute | `report.json#/results/1/equalAccess/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r4` | `/html[1]` | xpath-absolute | `report.json#/results/1/alfa/failures/30` |
| AccessLint | `readable/html-has-lang` | `html` | css | `report.json#/results/1/accesslint/failures/43` |

#### ACT c487ae — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[1]/a[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `navigable/link-name` | `#banner &gt; a[href="/"]` | css | `report.json#/results/1/accesslint/failures/34` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r11` | `/html[1]/body[1]/div[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/1/alfa/failures/0` |
| axe | `link-name` | `.logo-link` | css | `report.json#/results/1/axe/failures/40` |
| Equal Access | `a_text_purpose` | `/html[1]/body[1]/div[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/1/equalAccess/failures/6` |

#### ACT e086e5 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[6]/input[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[6]/input[1]` | xpath-absolute | `report.json#/results/1/equalAccess/failures/57` |
| AccessLint | `labels-and-names/form-label` | `#captcha &gt; input[name="captcha"]` | css | `report.json#/results/1/accesslint/failures/52` |
| axe | `label` | `input[name="captcha"]` | css | `report.json#/results/1/axe/failures/38` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[6]/input[1]` | xpath-absolute | `report.json#/results/1/alfa/failures/196` |

#### ACT b5c3f8 — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%1

- Target: `dom:v1:28cf75ec0279d154a088abe1143bd69bd3b50ad67a0437e9215c24d5024a6093:/html[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `readable/html-has-lang` | `html` | css | `report.json#/results/2/accesslint/failures/4` |
| axe | `html-has-lang` | `html` | css | `report.json#/results/2/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r4` | `/html[1]` | xpath-absolute | `report.json#/results/2/alfa/failures/0` |
| Equal Access | `html_lang_exists` | `/html[1]` | xpath-absolute | `report.json#/results/2/equalAccess/failures/0` |

#### ACT b5c3f8 — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%2

- Target: `dom:v1:28cf75ec0279d154a088abe1143bd69bd3b50ad67a0437e9215c24d5024a6093:/html[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `html_lang_exists` | `/html[1]` | xpath-absolute | `report.json#/results/3/equalAccess/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r4` | `/html[1]` | xpath-absolute | `report.json#/results/3/alfa/failures/0` |
| axe | `html-has-lang` | `html` | css | `report.json#/results/3/axe/failures/0` |
| AccessLint | `readable/html-has-lang` | `html` | css | `report.json#/results/3/accesslint/failures/4` |

#### ACT b5c3f8 — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%201

- Target: `dom:v1:28cf75ec0279d154a088abe1143bd69bd3b50ad67a0437e9215c24d5024a6093:/html[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `readable/html-has-lang` | `html` | css | `report.json#/results/7/accesslint/failures/4` |
| Equal Access | `html_lang_exists` | `/html[1]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/0` |
| axe | `html-has-lang` | `html` | css | `report.json#/results/7/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r4` | `/html[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/0` |

#### ACT b5c3f8 — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%202

- Target: `dom:v1:28cf75ec0279d154a088abe1143bd69bd3b50ad67a0437e9215c24d5024a6093:/html[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `readable/html-has-lang` | `html` | css | `report.json#/results/8/accesslint/failures/4` |
| Equal Access | `html_lang_exists` | `/html[1]` | xpath-absolute | `report.json#/results/8/equalAccess/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r4` | `/html[1]` | xpath-absolute | `report.json#/results/8/alfa/failures/0` |
| axe | `html-has-lang` | `html` | css | `report.json#/results/8/axe/failures/0` |

#### ACT b5c3f8 — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%203

- Target: `dom:v1:28cf75ec0279d154a088abe1143bd69bd3b50ad67a0437e9215c24d5024a6093:/html[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `readable/html-has-lang` | `html` | css | `report.json#/results/9/accesslint/failures/4` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r4` | `/html[1]` | xpath-absolute | `report.json#/results/9/alfa/failures/0` |
| Equal Access | `html_lang_exists` | `/html[1]` | xpath-absolute | `report.json#/results/9/equalAccess/failures/0` |
| axe | `html-has-lang` | `html` | css | `report.json#/results/9/axe/failures/0` |

#### ACT b5c3f8 — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide3

- Target: `dom:v1:28cf75ec0279d154a088abe1143bd69bd3b50ad67a0437e9215c24d5024a6093:/html[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `readable/html-has-lang` | `html` | css | `report.json#/results/4/accesslint/failures/4` |
| axe | `html-has-lang` | `html` | css | `report.json#/results/4/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r4` | `/html[1]` | xpath-absolute | `report.json#/results/4/alfa/failures/0` |
| Equal Access | `html_lang_exists` | `/html[1]` | xpath-absolute | `report.json#/results/4/equalAccess/failures/0` |

#### ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/a[1]` (resolved)
- Engines: AccessLint, axe, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: ALFA.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/a[1]` | xpath-absolute | `report.json#/results/1/equalAccess/failures/28` |
| AccessLint | `distinguishable/color-contrast` | `section &gt; a[href="cheatsheet.html"]` | css | `report.json#/results/1/accesslint/failures/23` |
| axe | `color-contrast` | `a[href$="cheatsheet.html"]` | css | `report.json#/results/1/axe/failures/13` |

#### ACT b4f0c3 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/head[1]/meta[2]` (resolved)
- Engines: AccessLint, ALFA, axe
- ACT rules: b4f0c3
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r47` | `/html[1]/head[1]/meta[2]` | xpath-absolute | `report.json#/results/1/alfa/failures/31` |
| AccessLint | `distinguishable/meta-viewport` | `head &gt; meta[name="viewport"]` | css | `report.json#/results/1/accesslint/failures/9` |
| axe | `meta-viewport` | `meta[name="viewport"]` | css | `report.json#/results/1/axe/failures/47` |

#### ACT c487ae — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/a[1]` (resolved)
- Engines: ALFA, axe, Equal Access
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `link-name` | `a[href="somepage.html?ref=Slide%201"]` | css | `report.json#/results/1/axe/failures/41` |
| Equal Access | `a_text_purpose` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/1/equalAccess/failures/11` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r11` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/1/alfa/failures/1` |

#### ACT c487ae — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/a[1]` (resolved)
- Engines: ALFA, Equal Access, Sa11y
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: axe, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `a_text_purpose` | `/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/1/equalAccess/failures/65` |
| Sa11y | `LINK_EMPTY` | `/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/1/sa11y/failures/23` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r11` | `/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/1/alfa/failures/2` |

#### ACT c487ae — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]` (resolved)
- Engines: ALFA, Equal Access, Sa11y
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: axe, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `a_text_purpose` | `/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]` | xpath-absolute | `report.json#/results/1/equalAccess/failures/72` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r11` | `/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]` | xpath-absolute | `report.json#/results/1/alfa/failures/5` |
| Sa11y | `LINK_EMPTY` | `/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]` | xpath-absolute | `report.json#/results/1/sa11y/failures/26` |

#### ACT e086e5 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[2]/input[1]` (resolved)
- Engines: ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `label` | `input[name="name"]` | css | `report.json#/results/1/axe/failures/30` |
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[2]/input[1]` | xpath-absolute | `report.json#/results/1/equalAccess/failures/41` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[2]/input[1]` | xpath-absolute | `report.json#/results/1/alfa/failures/188` |

#### ACT e086e5 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[3]/input[1]` (resolved)
- Engines: ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[3]/input[1]` | xpath-absolute | `report.json#/results/1/equalAccess/failures/43` |
| axe | `label` | `input[name="email"]` | css | `report.json#/results/1/axe/failures/31` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[3]/input[1]` | xpath-absolute | `report.json#/results/1/alfa/failures/189` |

#### ACT e086e5 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[4]/input[1]` (resolved)
- Engines: ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[4]/input[1]` | xpath-absolute | `report.json#/results/1/alfa/failures/190` |
| axe | `label` | `input[name="country"]` | css | `report.json#/results/1/axe/failures/32` |
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[4]/input[1]` | xpath-absolute | `report.json#/results/1/equalAccess/failures/45` |

#### ACT b5c3f8 — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html

- Target: `dom:v1:f8ef39ac441db5da18fee182d4d671362717789aa30eae64173b4ed19c75b387:/html[1]` (resolved)
- Engines: ALFA, axe, Equal Access
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `html-has-lang` | `html` | css | `report.json#/results/10/axe/failures/8` |
| Equal Access | `html_lang_exists` | `/html[1]` | xpath-absolute | `report.json#/results/10/equalAccess/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r4` | `/html[1]` | xpath-absolute | `report.json#/results/10/alfa/failures/1` |

#### ACT c487ae — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html

- Target: `dom:v1:f8ef39ac441db5da18fee182d4d671362717789aa30eae64173b4ed19c75b387:/html[1]/body[1]/div[1]/a[1]` (resolved)
- Engines: ALFA, axe, Equal Access
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r11` | `/html[1]/body[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/10/alfa/failures/0` |
| axe | `link-name` | `.logo-img-1x` | css | `report.json#/results/10/axe/failures/11` |
| Equal Access | `a_text_purpose` | `/html[1]/body[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/10/equalAccess/failures/18` |

#### ACT b4f0c3 — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%1

- Target: `dom:v1:28cf75ec0279d154a088abe1143bd69bd3b50ad67a0437e9215c24d5024a6093:/html[1]/head[1]/meta[2]` (resolved)
- Engines: AccessLint, ALFA, axe
- ACT rules: b4f0c3
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r47` | `/html[1]/head[1]/meta[2]` | xpath-absolute | `report.json#/results/2/alfa/failures/1` |
| axe | `meta-viewport` | `meta[name="viewport"]` | css | `report.json#/results/2/axe/failures/2` |
| AccessLint | `distinguishable/meta-viewport` | `head &gt; meta[name="viewport"]` | css | `report.json#/results/2/accesslint/failures/0` |

#### ACT b4f0c3 — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%2

- Target: `dom:v1:28cf75ec0279d154a088abe1143bd69bd3b50ad67a0437e9215c24d5024a6093:/html[1]/head[1]/meta[2]` (resolved)
- Engines: AccessLint, ALFA, axe
- ACT rules: b4f0c3
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-viewport` | `meta[name="viewport"]` | css | `report.json#/results/3/axe/failures/2` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r47` | `/html[1]/head[1]/meta[2]` | xpath-absolute | `report.json#/results/3/alfa/failures/1` |
| AccessLint | `distinguishable/meta-viewport` | `head &gt; meta[name="viewport"]` | css | `report.json#/results/3/accesslint/failures/0` |

#### ACT b4f0c3 — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%201

- Target: `dom:v1:28cf75ec0279d154a088abe1143bd69bd3b50ad67a0437e9215c24d5024a6093:/html[1]/head[1]/meta[2]` (resolved)
- Engines: AccessLint, ALFA, axe
- ACT rules: b4f0c3
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-viewport` | `meta[name="viewport"]` | css | `report.json#/results/7/axe/failures/2` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r47` | `/html[1]/head[1]/meta[2]` | xpath-absolute | `report.json#/results/7/alfa/failures/1` |
| AccessLint | `distinguishable/meta-viewport` | `head &gt; meta[name="viewport"]` | css | `report.json#/results/7/accesslint/failures/0` |

#### ACT b4f0c3 — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%202

- Target: `dom:v1:28cf75ec0279d154a088abe1143bd69bd3b50ad67a0437e9215c24d5024a6093:/html[1]/head[1]/meta[2]` (resolved)
- Engines: AccessLint, ALFA, axe
- ACT rules: b4f0c3
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `distinguishable/meta-viewport` | `head &gt; meta[name="viewport"]` | css | `report.json#/results/8/accesslint/failures/0` |
| axe | `meta-viewport` | `meta[name="viewport"]` | css | `report.json#/results/8/axe/failures/2` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r47` | `/html[1]/head[1]/meta[2]` | xpath-absolute | `report.json#/results/8/alfa/failures/1` |

#### ACT b4f0c3 — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%203

- Target: `dom:v1:28cf75ec0279d154a088abe1143bd69bd3b50ad67a0437e9215c24d5024a6093:/html[1]/head[1]/meta[2]` (resolved)
- Engines: AccessLint, ALFA, axe
- ACT rules: b4f0c3
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r47` | `/html[1]/head[1]/meta[2]` | xpath-absolute | `report.json#/results/9/alfa/failures/1` |
| AccessLint | `distinguishable/meta-viewport` | `head &gt; meta[name="viewport"]` | css | `report.json#/results/9/accesslint/failures/0` |
| axe | `meta-viewport` | `meta[name="viewport"]` | css | `report.json#/results/9/axe/failures/2` |

#### ACT b4f0c3 — https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide3

- Target: `dom:v1:28cf75ec0279d154a088abe1143bd69bd3b50ad67a0437e9215c24d5024a6093:/html[1]/head[1]/meta[2]` (resolved)
- Engines: AccessLint, ALFA, axe
- ACT rules: b4f0c3
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-viewport` | `meta[name="viewport"]` | css | `report.json#/results/4/axe/failures/2` |
| AccessLint | `distinguishable/meta-viewport` | `head &gt; meta[name="viewport"]` | css | `report.json#/results/4/accesslint/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r47` | `/html[1]/head[1]/meta[2]` | xpath-absolute | `report.json#/results/4/alfa/failures/1` |

#### ACT 23a2a8 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[1]/div[2]/a[1]/img[1]` (resolved)
- Engines: AccessLint, Sa11y
- ACT rules: 23a2a8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: axe, ALFA, Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/img-alt` | `a[href="somepage.html?ref=Slide%202"] &gt; img` | css | `report.json#/results/1/accesslint/failures/2` |
| Sa11y | `MISSING_ALT_LINK` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[1]/div[2]/a[1]/img[1]` | xpath-absolute | `report.json#/results/1/sa11y/failures/29` |

#### ACT 23a2a8 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[1]/div[3]/a[1]/img[1]` (resolved)
- Engines: AccessLint, Sa11y
- ACT rules: 23a2a8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: axe, ALFA, Equal Access. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/img-alt` | `a[href="somepage.html?ref=Slide%203"] &gt; img` | css | `report.json#/results/1/accesslint/failures/3` |
| Sa11y | `MISSING_ALT_LINK` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[1]/div[1]/div[3]/a[1]/img[1]` | xpath-absolute | `report.json#/results/1/sa11y/failures/30` |

#### ACT 5f99a7 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[4]` (resolved)
- Engines: axe, Equal Access
- ACT rules: 5f99a7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `aria_attribute_allowed` | `/html[1]/body[1]/div[4]` | xpath-absolute | `report.json#/results/1/equalAccess/failures/83` |
| axe | `aria-valid-attr` | `div[role="bottom"]` | css | `report.json#/results/1/axe/failures/1` |

#### ACT 674b10 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[4]` (resolved)
- Engines: axe, Equal Access
- ACT rules: 674b10
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `aria_role_allowed` | `/html[1]/body[1]/div[4]` | xpath-absolute | `report.json#/results/1/equalAccess/failures/84` |
| axe | `aria-roles` | `div[role="bottom"]` | css | `report.json#/results/1/axe/failures/0` |

#### ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: ALFA.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `color-contrast` | `a[href$="before_u.html"]` | css | `report.json#/results/1/axe/failures/2` |
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]` | xpath-absolute | `report.json#/results/1/equalAccess/failures/4` |

#### ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[2]/p[1]/a[1]` (resolved)
- Engines: AccessLint, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: axe. Silence is not a pass.
- No comparable rule: ALFA.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[2]/p[1]/a[1]` | xpath-absolute | `report.json#/results/1/equalAccess/failures/18` |
| AccessLint | `distinguishable/color-contrast` | `p &gt; a[href="https://www.merriam-webster.com/dictionary/fictional"]` | css | `report.json#/results/1/accesslint/failures/18` |

#### ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[2]/p[1]/a[2]` (resolved)
- Engines: AccessLint, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: axe. Silence is not a pass.
- No comparable rule: ALFA.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[2]/p[1]/a[2]` | xpath-absolute | `report.json#/results/1/equalAccess/failures/19` |
| AccessLint | `distinguishable/color-contrast` | `p &gt; a[href="https://en.wikipedia.org/wiki/University"]` | css | `report.json#/results/1/accesslint/failures/19` |

#### ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[2]/p[1]/a[3]` (resolved)
- Engines: AccessLint, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: axe. Silence is not a pass.
- No comparable rule: ALFA.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `distinguishable/color-contrast` | `p &gt; a[href="https://www.merriam-webster.com/dictionary/problems"]` | css | `report.json#/results/1/accesslint/failures/20` |
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/div[2]/p[1]/a[3]` | xpath-absolute | `report.json#/results/1/equalAccess/failures/20` |

#### ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/p[2]/a[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: ALFA.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/p[2]/a[1]` | xpath-absolute | `report.json#/results/1/equalAccess/failures/26` |
| axe | `color-contrast` | `a[href$="issues.html"]` | css | `report.json#/results/1/axe/failures/11` |

#### ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[4]/div[1]/div[2]` (resolved)
- Engines: axe, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: ALFA.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[1]/div[4]/div[1]/div[2]` | xpath-absolute | `report.json#/results/1/equalAccess/failures/75` |
| axe | `color-contrast` | `.sub-footer` | css | `report.json#/results/1/axe/failures/18` |

#### ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[4]/div[1]/div[2]/a[2]` (resolved)
- Engines: axe, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: ALFA.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[1]/div[4]/div[1]/div[2]/a[2]` | xpath-absolute | `report.json#/results/1/equalAccess/failures/80` |
| axe | `color-contrast` | `.sub-footer &gt; a[rel="license"]` | css | `report.json#/results/1/axe/failures/20` |

#### ACT e086e5 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[5]/div[2]/div[1]/input[1]` (resolved)
- Engines: ALFA, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: axe, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[5]/div[2]/div[1]/input[1]` | xpath-absolute | `report.json#/results/1/equalAccess/failures/47` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[5]/div[2]/div[1]/input[1]` | xpath-absolute | `report.json#/results/1/alfa/failures/191` |

#### ACT e086e5 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[5]/div[2]/div[2]/input[1]` (resolved)
- Engines: ALFA, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: axe, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[5]/div[2]/div[2]/input[1]` | xpath-absolute | `report.json#/results/1/equalAccess/failures/49` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[5]/div[2]/div[2]/input[1]` | xpath-absolute | `report.json#/results/1/alfa/failures/192` |

#### ACT e086e5 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[5]/div[2]/div[3]/input[1]` (resolved)
- Engines: ALFA, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: axe, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[5]/div[2]/div[3]/input[1]` | xpath-absolute | `report.json#/results/1/equalAccess/failures/51` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[5]/div[2]/div[3]/input[1]` | xpath-absolute | `report.json#/results/1/alfa/failures/193` |

#### ACT e086e5 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[5]/div[2]/div[4]/input[1]` (resolved)
- Engines: ALFA, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: axe, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[5]/div[2]/div[4]/input[1]` | xpath-absolute | `report.json#/results/1/equalAccess/failures/53` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[5]/div[2]/div[4]/input[1]` | xpath-absolute | `report.json#/results/1/alfa/failures/194` |

#### ACT e086e5 — https://openassessittoolkit.github.io/accessible_u/before_u.html

- Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[5]/div[2]/div[5]/input[1]` (resolved)
- Engines: ALFA, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: axe, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[5]/div[2]/div[5]/input[1]` | xpath-absolute | `report.json#/results/1/alfa/failures/195` |
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[2]/form[1]/div[5]/div[2]/div[5]/input[1]` | xpath-absolute | `report.json#/results/1/equalAccess/failures/55` |

#### ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html

- Target: `dom:v1:f8ef39ac441db5da18fee182d4d671362717789aa30eae64173b4ed19c75b387:/html[1]/body[1]/div[1]/p[4]/a[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: ALFA.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `color-contrast` | `a[href$="pages/"]` | css | `report.json#/results/10/axe/failures/6` |
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[1]/p[4]/a[1]` | xpath-absolute | `report.json#/results/10/equalAccess/failures/15` |

### Single-engine findings

One engine reported each of these on a target no other engine reported at the same time. Silence is not a pass; these are review candidates, not confirmed misses.

- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[4]/div[1]/div[2]/p[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 5effbb — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
  - Target: `dom:v1:f8ef39ac441db5da18fee182d4d671362717789aa30eae64173b4ed19c75b387:/html[1]/body[1]/div[1]/p[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
  - Target: `dom:v1:f8ef39ac441db5da18fee182d4d671362717789aa30eae64173b4ed19c75b387:/html[1]/body[1]/div[1]/p[3]/code[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
  - Target: `dom:v1:3885f12b61ea36e224cb9cc13062003af338e58461570d8fcfa32ff539b737c0:/html[1]/body[1]/div[1]/div[2]/div[1]/main[1]/div[1]/ul[1]/li[3]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[4]/div[1]/div[2]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 97a4e1 — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[2]/div[1]/button[1]`
  - Only engine: Equal Access (input_label_exists)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint — a candidate for review.
- ACT 5effbb — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/p[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
  - Target: `dom:v1:f8ef39ac441db5da18fee182d4d671362717789aa30eae64173b4ed19c75b387:/html[1]/body[1]/div[1]/p[4]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT 5effbb — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/p[2]/a[2]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
  - Target: `dom:v1:3885f12b61ea36e224cb9cc13062003af338e58461570d8fcfa32ff539b737c0:/html[1]/body[1]/div[1]/div[2]/div[1]/main[1]/div[1]/ul[1]/li[2]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/after_u.html
  - Target: `dom:v1:3885f12b61ea36e224cb9cc13062003af338e58461570d8fcfa32ff539b737c0:/html[1]/body[1]/div[1]/div[2]/div[1]/main[1]/div[1]/ul[1]/li[3]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[1]/h5[1]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
  - Target: `dom:v1:f8ef39ac441db5da18fee182d4d671362717789aa30eae64173b4ed19c75b387:/html[1]/body[1]/div[1]/p[1]/strong[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[1]/h5[2]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/p[2]/a[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
  - Target: `dom:v1:f8ef39ac441db5da18fee182d4d671362717789aa30eae64173b4ed19c75b387:/html[1]/body[1]/div[1]/p[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
  - Target: `dom:v1:f8ef39ac441db5da18fee182d4d671362717789aa30eae64173b4ed19c75b387:/html[1]/body[1]/div[1]/p[3]/code[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[4]/div[1]/div[2]/p[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/after_u.html
  - Target: `dom:v1:3885f12b61ea36e224cb9cc13062003af338e58461570d8fcfa32ff539b737c0:/html[1]/body[1]/div[1]/div[2]/div[1]/main[1]/div[1]/ul[1]/li[2]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
  - Target: `dom:v1:f8ef39ac441db5da18fee182d4d671362717789aa30eae64173b4ed19c75b387:/html[1]/body[1]/div[1]/p[4]/strong[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe, AccessLint — a candidate for review.
  - No comparable rule: ALFA.

### Native rules without an ACT mapping

These rules cannot be compared across engines yet. An engine that stays silent on an unmapped rule is not evidence that it passed.

| Engine | Native rule | Observations |
|---|---|---:|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r57` | 96 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r66` | 61 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r111` | 53 |
| axe | `region` | 46 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r69` | 36 |
| Equal Access | `aria_content_in_landmark` | 28 |
| Sa11y | `CONTRAST_ERROR` | 28 |
| Sa11y | `QA_IN_PAGE_LINK` | 23 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r73` | 16 |
| AccessLint | `landmarks/region` | 14 |
| Equal Access | `input_label_after` | 10 |
| Equal Access | `element_tabbable_unobscured` | 9 |
| Sa11y | `LABELS_MISSING_LABEL` | 9 |
| axe | `landmark-one-main` | 8 |
| AccessLint | `landmarks/landmark-main` | 7 |
| … | 30 more engine/rule pairs | |

### Target disagreements

- act:afw4f7 on https://openassessittoolkit.github.io/accessible_u/before_u.html: 17 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:e086e5 on https://openassessittoolkit.github.io/accessible_u/before_u.html: 9 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:c487ae on https://openassessittoolkit.github.io/accessible_u/before_u.html: 6 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:23a2a8 on https://openassessittoolkit.github.io/accessible_u/before_u.html: 8 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://openassessittoolkit.github.io/accessible_u/cheatsheet.html: 8 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://openassessittoolkit.github.io/accessible_u/before_u.html: 3 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:afw4f7 on https://openassessittoolkit.github.io/accessible_u/after_u.html: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.

### Related but distinct

- https://openassessittoolkit.github.io/accessible_u/before_u.html — act:5f99a7 + act:674b10 (Distinct failure mechanisms on one target. Shown as related, never merged.)

## 🧪 ACT rule coverage

Grouped by W3C ACT rule, so engines can be compared on the same test. An engine that reports nothing is silent, not passing; single-engine findings are candidates for either a false positive or a missed detection and need review. Findings include observations whose target could not be resolved; the target count includes only resolved targets.

### [afw4f7 — Text has minimum contrast](https://www.w3.org/WAI/standards-guidelines/act/rules/afw4f7/)

- W3C ACT rule: [afw4f7](https://www.w3.org/WAI/standards-guidelines/act/rules/afw4f7/) (proposed)
- WCAG: 1.4.3
- Engines mapped: axe, equalAccess, accesslint
- Engines reporting: axe, equalAccess, accesslint
- Findings: 79 across 27 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `color-contrast` (verified) | 29 |
| equalAccess | `text_contrast_sufficient` (verified) | 29 |
| accesslint | `distinguishable/color-contrast` (verified) | 21 |

### [b5c3f8](https://www.w3.org/WAI/standards-guidelines/act/rules/b5c3f8/)

- W3C ACT rule: [b5c3f8](https://www.w3.org/WAI/standards-guidelines/act/rules/b5c3f8/)
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, alfa, equalAccess, accesslint, sa11y
- Findings: 38 across 3 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `html-has-lang` (verified) | 8 |
| alfa | `sia-r4` (verified) | 8 |
| equalAccess | `html_lang_exists` (verified) | 8 |
| accesslint | `readable/html-has-lang` (verified) | 7 |
| sa11y | `META_LANG` (verified) | 7 |

### [e086e5 — Form field has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/e086e5/)

- W3C ACT rule: [e086e5](https://www.w3.org/WAI/standards-guidelines/act/rules/e086e5/)
- WCAG: 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: axe, alfa, equalAccess, accesslint
- Findings: 37 across 10 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-input-field-name` (verified), `label` (verified), `select-name` (verified) | 9 |
| alfa | `sia-r8` (verified) | 9 |
| equalAccess | `input_label_exists` (verified) | 10 |
| accesslint | `labels-and-names/form-label` (verified) | 9 |

### [23a2a8 — Image has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/23a2a8/)

- W3C ACT rule: [23a2a8](https://www.w3.org/WAI/standards-guidelines/act/rules/23a2a8/) (proposed)
- WCAG: 1.1.1
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, alfa, equalAccess, accesslint, sa11y
- Findings: 34 across 8 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `image-alt` (verified), `role-img-alt` (verified) | 6 |
| alfa | `sia-r2` (verified) | 6 |
| equalAccess | `img_alt_valid` (verified) | 6 |
| accesslint | `text-alternatives/img-alt` (verified) | 8 |
| sa11y | `ALT_UNPRONOUNCEABLE` (verified), `LINK_ALT_UNPRONOUNCEABLE` (verified), `MISSING_ALT` (verified), `MISSING_ALT_LINK` (verified), `MISSING_ALT_LINK_HAS_TEXT` (verified) | 8 |

### [c487ae — Link has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/c487ae/)

- W3C ACT rule: [c487ae](https://www.w3.org/WAI/standards-guidelines/act/rules/c487ae/) (proposed)
- WCAG: 1.1.1, 2.4.4, 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, alfa, equalAccess, accesslint, sa11y
- Findings: 31 across 7 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `area-alt` (verified), `link-name` (verified) | 7 |
| alfa | `sia-r11` (verified) | 7 |
| equalAccess | `a_text_purpose` (verified) | 7 |
| accesslint | `navigable/link-name` (verified) | 6 |
| sa11y | `LINK_EMPTY` (verified), `LINK_EMPTY_LABELLEDBY` (verified), `LINK_EMPTY_NO_LABEL` (verified), `LINK_IMAGE_NO_ALT_TEXT` (verified), `LINK_UNPRONOUNCEABLE` (verified) | 4 |

### [09o5cg — Text has enhanced contrast](https://www.w3.org/WAI/standards-guidelines/act/rules/09o5cg/)

- W3C ACT rule: [09o5cg](https://www.w3.org/WAI/standards-guidelines/act/rules/09o5cg/) (proposed)
- WCAG: 1.4.6
- Engines mapped: axe, accesslint
- Engines reporting: axe
- Findings: 29 across 6 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `color-contrast` (verified), `color-contrast-enhanced` (verified) | 29 |
| accesslint | `distinguishable/color-contrast-enhanced` (verified) | 0 |

### [b4f0c3 — Meta viewport allows for zoom](https://www.w3.org/WAI/standards-guidelines/act/rules/b4f0c3/)

- W3C ACT rule: [b4f0c3](https://www.w3.org/WAI/standards-guidelines/act/rules/b4f0c3/) (proposed)
- WCAG: 1.4.4, 1.4.10
- Engines mapped: axe, alfa, accesslint, sa11y
- Engines reporting: axe, alfa, accesslint, sa11y
- Findings: 28 across 2 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `meta-viewport` (verified) | 7 |
| alfa | `sia-r47` (verified) | 7 |
| accesslint | `distinguishable/meta-viewport` (verified) | 7 |
| sa11y | `META_MAX` (verified), `META_SCALABLE` (verified) | 7 |

### [97a4e1 — Button has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/97a4e1/)

- W3C ACT rule: [97a4e1](https://www.w3.org/WAI/standards-guidelines/act/rules/97a4e1/)
- WCAG: 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: equalAccess
- Findings: 10 across 10 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-command-name` (verified), `button-name` (verified) | 0 |
| alfa | `sia-r12` (verified) | 0 |
| equalAccess | `input_label_exists` (verified) | 10 |
| accesslint | `labels-and-names/button-name` (verified) | 0 |
| sa11y | `BTN_EMPTY` (verified), `BTN_EMPTY_LABELLEDBY` (verified) | 0 |

### [bf051a](https://www.w3.org/WAI/standards-guidelines/act/rules/bf051a/)

- W3C ACT rule: [bf051a](https://www.w3.org/WAI/standards-guidelines/act/rules/bf051a/)
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: sa11y
- Findings: 7 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `html-lang-valid` (verified) | 0 |
| alfa | `sia-r5` (verified) | 0 |
| equalAccess | `html_lang_valid` (verified) | 0 |
| accesslint | `readable/html-lang-valid` (verified) | 0 |
| sa11y | `META_LANG` (verified), `META_LANG_VALID` (verified) | 7 |

### [674b10 — Role attribute has valid value](https://www.w3.org/WAI/standards-guidelines/act/rules/674b10/)

- W3C ACT rule: [674b10](https://www.w3.org/WAI/standards-guidelines/act/rules/674b10/)
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: axe, alfa, equalAccess, accesslint
- Findings: 5 across 1 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-roles` (verified) | 1 |
| alfa | `sia-r110` (verified), `sia-r21` (verified) | 2 |
| equalAccess | `aria_role_allowed` (verified) | 1 |
| accesslint | `aria/aria-roles` (verified) | 1 |

### [5f99a7](https://www.w3.org/WAI/standards-guidelines/act/rules/5f99a7/)

- W3C ACT rule: [5f99a7](https://www.w3.org/WAI/standards-guidelines/act/rules/5f99a7/)
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: axe, alfa, equalAccess, accesslint
- Findings: 4 across 1 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-valid-attr` (verified) | 1 |
| alfa | `sia-r20` (verified) | 1 |
| equalAccess | `aria_attribute_allowed` (verified) | 1 |
| accesslint | `aria/aria-valid-attr` (verified) | 1 |

### [5effbb — Link in context is descriptive](https://www.w3.org/WAI/standards-guidelines/act/rules/5effbb/)

- W3C ACT rule: [5effbb](https://www.w3.org/WAI/standards-guidelines/act/rules/5effbb/) (proposed)
- WCAG: 2.4.4
- Engines mapped: sa11y
- Engines reporting: sa11y
- Findings: 3 across 3 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| sa11y | `LINK_STOPWORD` (verified) | 3 |

## 🕓 Changes since the previous comparable run

- Comparability: comparable-with-unknown-conditions
- Condition uncertainty: one execution has no recorded scan context
- Condition uncertainty: engine versions are not recorded in both executions

- Previous correlated issues: 35
- Current correlated issues: 50
- Persisting: 35
- Changed evidence (same page element, document changed): 0
- Newly observed: 15
- Not observed in this run: 0 (this is not the same as fixed)
