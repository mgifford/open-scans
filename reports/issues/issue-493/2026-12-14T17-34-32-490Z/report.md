# Scan Report: Complete audit - W3C Before and After Demonstration

- Issue: https://github.com/mgifford/open-scans/issues/493
- Submitted by: scheduled-scan
- Scanned at: 2026-12-14T17:33:54.710Z
- Engines requested: all supported engines
- Engines executed: axe, ALFA, Equal Access, AccessLint, Sa11y
- Observed engine versions: axe 4.14.0, ALFA 0.84.2, Equal Access 4.0.30, AccessLint 0.17.0, Sa11y 5.1.0
## What these findings are

Automated findings are potential accessibility issues, not a complete assessment of WCAG conformance.
More reported findings do not necessarily indicate better testing. Some findings require human review,
and some may be advisories or incorrect results.

- Engine observations: 140
- Unique reported occurrences: 140
- Unique remediation opportunities: 13
- Reported potential failures: 140
- Advisories: 0
- Findings needing review: 0
- Unresolved observations: 140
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

- Scan duration: 0.7 minutes
- Total URLs submitted: 2
- Accepted public URLs: 2
- Rejected URLs: 0
- 🎨 **Accessibility personalization (CSS media queries):**
  - 🌙 Dark mode: None of the scanned URLs support `prefers-color-scheme: dark`
  - ⚡ Reduced motion: None of the scanned URLs support `prefers-reduced-motion: reduce`
  - 🔍 High contrast: None of the scanned URLs support `prefers-contrast: more`
  - 🖥️ Forced colors: None of the scanned URLs support `forced-colors: active`
  - 🪟 Reduced transparency: None of the scanned URLs support `prefers-reduced-transparency: reduce`
- ALFA outcomes: 838 passed, 30 failed, 12 cantTell, 124 inapplicable
- axe outcomes: 642 passed, 14 failed, 0 cantTell, 142 inapplicable
- Equal Access outcomes: 1606 passed, 88 failed (88 unique, 0 duplicate), 34 cantTell, 0 inapplicable
- AccessLint outcomes: 180 passed, 8 failed (8 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- Sa11y outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 8 warnings, 0 cantTell, 0 inapplicable
- Native warnings (not counted as WCAG failures): LINK_IMAGE_ALT (4), LINK_IDENTICAL_NAME (2), QA_UNDERLINE (2)
- Reflow risk outcomes (WCAG 1.4.10, indicator only — not a conformance verdict): 0 failed, 0 potential, 2 passed, 0 cantTell, 0 not executed
- Semantica11y outcomes (semantic HTML/ARIA suggestions, kept separate from WCAG violation counts): 0 errors, 0 warnings, 6 suggestions, 0 not executed
- Repeated observations within one engine: 0 (never merged across engines)
- Raw engine observations retained: 140
- Observations with unresolved or ambiguous targets: 0
- Correlated issues (2+ engines, same resolved target): 0 (0 ACT-verified, 0 inferred)
- Single-engine findings: 0; target disagreements: 0
- Related but distinct: 0; not comparable: 0

## 🔄 Changes Since Last Scan

- 🆕 **142 new unique issue(s)** detected for the first time in this scan

### 🆕 New Issues

- **A11Y-2547ebb2** `rule:landmark-one-main|light` (axe) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-c2015f2d** `rule:region|light` (axe) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-29d91669** `rule:region|light` (axe) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-29bfb99e** `rule:region|light` (axe) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-fa210da6** `rule:region|light` (axe) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-e889cf2f** `rule:region|light` (axe) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-bc1201cf** `rule:region|light` (axe) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-e022954b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-03aa56a9** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-8ec7f8e8** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-5c90e847** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-5266531c** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-0431cf66** `rule:https://alfa.siteimprove.com/rules/sia-r70|light` (alfa) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-67a3f2dd** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-0b3eead9** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-a7e485ad** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-ec4648a5** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-b812a0f4** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-c0fafe00** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-9aa2542f** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-af425ec5** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-9da7f61a** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-3f6ebeb8** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-d8e05c71** `rule:style_color_misuse|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-bdc65c6e** `rule:style_highcontrast_visible|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-c05f7b50** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-5c7afa8b** `rule:element_tabbable_visible|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-b08995a3** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-b30906ca** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-87cba905** `rule:style_focus_visible|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-82ea76c6** `rule:style_focus_visible|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-61b1b5be** `rule:style_focus_visible|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-ce23d3e9** `rule:style_focus_visible|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-50658bde** `rule:style_focus_visible|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-ca34ed52** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-c4bb22c7** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-c04fa224** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-54818113** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-a01e926e** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-e488b02d** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-accd3406** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-3289e150** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-50394915** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-7a0daecf** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-2cc71bf9** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-87a82e4f** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-f049d281** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-efad180e** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-8dd27993** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-d884c349** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-c0d4ccde** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-763e6e5b** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-e4d791b4** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-98f93b67** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-f75ca7d5** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-9e42ecc1** `rule:element_tabbable_unobscured|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-ed06bc31** `rule:element_tabbable_unobscured|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-748b3b76** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-7f5f8c9f** `rule:element_tabbable_unobscured|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-72c015fd** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-c5f13a8a** `rule:element_tabbable_unobscured|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-30838e2c** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-8c816400** `rule:element_tabbable_unobscured|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-6949aef5** `rule:element_tabbable_unobscured|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-78bf824e** `rule:element_tabbable_unobscured|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-2a9ea504** `rule:element_tabbable_unobscured|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-2f9aa5d0** `rule:landmarks/landmark-main|light` (accesslint) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-cde616db** `rule:landmarks/region|light` (accesslint) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-3d476cd4** `rule:landmarks/region|light` (accesslint) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-8e7c7d10** `rule:landmarks/region|light` (accesslint) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-0dee902f** `rule:missing-key-landmark|light` (semantica11y) — https://www.w3.org/WAI/demos/bad/Overview.html
- **A11Y-23d136e0** `rule:landmark-one-main|light` (axe) — https://www.w3.org/WAI/demos/bad/
- **A11Y-794f313c** `rule:region|light` (axe) — https://www.w3.org/WAI/demos/bad/
- **A11Y-5fb90cec** `rule:region|light` (axe) — https://www.w3.org/WAI/demos/bad/
- **A11Y-f50cbcad** `rule:region|light` (axe) — https://www.w3.org/WAI/demos/bad/
- **A11Y-17216cff** `rule:region|light` (axe) — https://www.w3.org/WAI/demos/bad/
- **A11Y-843afe90** `rule:region|light` (axe) — https://www.w3.org/WAI/demos/bad/
- **A11Y-a356a745** `rule:region|light` (axe) — https://www.w3.org/WAI/demos/bad/
- **A11Y-34d5d2e4** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.w3.org/WAI/demos/bad/
- **A11Y-61690171** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.w3.org/WAI/demos/bad/
- **A11Y-cce55219** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.w3.org/WAI/demos/bad/
- **A11Y-72960c61** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.w3.org/WAI/demos/bad/
- **A11Y-d3b00549** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.w3.org/WAI/demos/bad/
- **A11Y-623fd9ae** `rule:https://alfa.siteimprove.com/rules/sia-r70|light` (alfa) — https://www.w3.org/WAI/demos/bad/
- **A11Y-e62df038** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://www.w3.org/WAI/demos/bad/
- **A11Y-143e6778** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://www.w3.org/WAI/demos/bad/
- **A11Y-51324baf** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://www.w3.org/WAI/demos/bad/
- **A11Y-39787a48** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://www.w3.org/WAI/demos/bad/
- **A11Y-224b6e87** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://www.w3.org/WAI/demos/bad/
- **A11Y-3d859d79** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://www.w3.org/WAI/demos/bad/
- **A11Y-0e9196ce** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://www.w3.org/WAI/demos/bad/
- **A11Y-50469389** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://www.w3.org/WAI/demos/bad/
- **A11Y-57a4c78a** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://www.w3.org/WAI/demos/bad/
- **A11Y-26966c9c** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-2e5a27c2** `rule:style_color_misuse|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-d52c278f** `rule:style_highcontrast_visible|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-3690f1d1** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-85777973** `rule:element_tabbable_visible|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-7140a27b** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-e318938c** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-45a1af0f** `rule:style_focus_visible|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-285d7a24** `rule:style_focus_visible|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-cf25ba1a** `rule:style_focus_visible|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-2820ac52** `rule:style_focus_visible|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-c5772b59** `rule:style_focus_visible|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-587280c5** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-99ffa994** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-c272ab4b** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-01a88ec9** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-18038df8** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-1bd597f7** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-9a606b4d** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-0399931f** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-107aca66** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-54b81a7b** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-82000464** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-ce6abc34** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-a82297b5** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-79283963** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-6c86866f** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-2ff21f7a** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-2f0cab9c** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-a949f933** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-d7042057** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-e3a66a6c** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-ac1aa5a7** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-e0c19e70** `rule:element_tabbable_unobscured|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-92bb5b10** `rule:element_tabbable_unobscured|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-5834dad9** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-1538e3ad** `rule:element_tabbable_unobscured|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-38650950** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-53643583** `rule:element_tabbable_unobscured|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-021c4438** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-58b7a9ad** `rule:element_tabbable_unobscured|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-6387a14b** `rule:element_tabbable_unobscured|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-8d0fa392** `rule:element_tabbable_unobscured|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-11fe1a83** `rule:element_tabbable_unobscured|light` (equalAccess) — https://www.w3.org/WAI/demos/bad/
- **A11Y-298bddf8** `rule:landmarks/landmark-main|light` (accesslint) — https://www.w3.org/WAI/demos/bad/
- **A11Y-2fa90548** `rule:landmarks/region|light` (accesslint) — https://www.w3.org/WAI/demos/bad/
- **A11Y-6077e132** `rule:landmarks/region|light` (accesslint) — https://www.w3.org/WAI/demos/bad/
- **A11Y-998e66e0** `rule:landmarks/region|light` (accesslint) — https://www.w3.org/WAI/demos/bad/
- **A11Y-a72d789e** `rule:missing-key-landmark|light` (semantica11y) — https://www.w3.org/WAI/demos/bad/

## 📝 Duplicate Page Titles

Pages should have a descriptive, unique `<title>` so users can tell them apart in browser tabs, history, and bookmarks ([WCAG 2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html)).

- **"Before and After Demonstration: Overview"** — 2 pages:
  - https://www.w3.org/WAI/demos/bad/Overview.html
  - https://www.w3.org/WAI/demos/bad/

## 🎯 Pages with Most Errors

Focus your efforts on these pages to make the biggest impact. Scanner columns show raw failures; the Total column remains unique across the active scanners.

| Page | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Total Unique | Page Title |
|---|---:|---:|---:|---:|---:|---|
| [View Page](https://www.w3.org/WAI/demos/bad/Overview.html) | 7 | 15 | 44 | 4 | **70** | Before and After Demonstration: Overview |
| [View Page](https://www.w3.org/WAI/demos/bad/) | 7 | 15 | 44 | 4 | **70** | Before and After Demonstration: Overview |

## 🧭 Reflow Risk (WCAG 1.4.10)

Page-level indicator: resizes to 320 CSS pixels wide and checks for horizontal overflow. This is a risk indicator, not a conformance verdict — see [Behavioral Accessibility Automation](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md) for what it can and cannot detect.

✅ No horizontal overflow detected at 320px width on any scanned page!

## 🏷️ Semantic HTML & ARIA (Semantica11y)

Checks for non-semantic HTML and ARIA usage with suggestions for semantic improvements. These are suggestions, not WCAG conformance failures — see [semantica11y](https://npm.im/semantica11y) for the rule set.

✅ No semantic HTML/ARIA errors or warnings detected on any scanned page!

## 🔧 Most Common Issues (ALFA)

These ALFA accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| [SIA-R111](https://alfa.siteimprove.com/rules/sia-r111): Interactive elements have a sufficient target size | **2** of 2 | [View Rule](https://alfa.siteimprove.com/rules/sia-r111) |
| [SIA-R70](https://alfa.siteimprove.com/rules/sia-r70) | **2** of 2 | [View Rule](https://alfa.siteimprove.com/rules/sia-r70) |
| [SIA-R73](https://alfa.siteimprove.com/rules/sia-r73): Paragraphs of text have a line height that is not too small | **2** of 2 | [View Rule](https://alfa.siteimprove.com/rules/sia-r73) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue.


## 🔧 Most Common Issues (axe)

These axe accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| landmark-one-main | **2** of 2 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/landmark-one-main) |
| region | **2** of 2 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/region) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue. Consider fixing the most common issues first for maximum impact.

> 🤖 **Future Enhancement**: This report will soon include AI-powered fix suggestions for authenticated GitHub users (opt-in only, no auto-run AI).

## 🔍 Cross-Page Patterns: Common HTML Issues

These HTML patterns cause the same accessibility errors across multiple pages. **Fix the pattern once in your codebase to fix it everywhere!**

### 🎯 Top Patterns to Fix (Highest Impact)

#### Pattern 1: Affects 2 page(s) - 2 occurrence(s)

**Scanner**: axe
**Rule**: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate
**Issue**: Document should have one main landmark

**HTML Pattern**:
```html
<html lang="en">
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
- https://www.w3.org/WAI/demos/bad/Overview.html
- https://www.w3.org/WAI/demos/bad/

---

#### Pattern 2: Affects 2 page(s) - 2 occurrence(s)

**Scanner**: axe
**Rule**: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate
**Issue**: All page content should be contained by landmarks

**HTML Pattern**:
```html
<p id="logos"><a href="https://www.w3.org/" title="W3C Home"><img alt="W3C logo" src="./img/w3c.png" height="48" width="72"></a><a href="https://www.w3.org/WAI/" title="WAI Home"><img alt="Web Accessibility Initiative (WAI) logo" src="./img/wai.png" height="48"></a></p>
```

**XPath** (use in browser DevTools):
```
#logos
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('#logos')`
5. The element will be highlighted

**Affected Pages**:
- https://www.w3.org/WAI/demos/bad/Overview.html
- https://www.w3.org/WAI/demos/bad/

---

#### Pattern 3: Affects 2 page(s) - 2 occurrence(s)

**Scanner**: axe
**Rule**: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate
**Issue**: All page content should be contained by landmarks

**HTML Pattern**:
```html
<h1><span class="subhead">Overview </span>Before and After Demonstration</h1>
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
- https://www.w3.org/WAI/demos/bad/Overview.html
- https://www.w3.org/WAI/demos/bad/

---

#### Pattern 4: Affects 2 page(s) - 2 occurrence(s)

**Scanner**: axe
**Rule**: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate
**Issue**: All page content should be contained by landmarks

**HTML Pattern**:
```html
<p class="subline">Improving a Web site using Web Content Accessibility Guidelines (WCAG) 2.0</p>
```

**XPath** (use in browser DevTools):
```
.subline
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('.subline')`
5. The element will be highlighted

**Affected Pages**:
- https://www.w3.org/WAI/demos/bad/Overview.html
- https://www.w3.org/WAI/demos/bad/

---

#### Pattern 5: Affects 2 page(s) - 2 occurrence(s)

**Scanner**: axe
**Rule**: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate
**Issue**: All page content should be contained by landmarks

**HTML Pattern**:
```html
<div id="mnav" class="accessible">
```

**XPath** (use in browser DevTools):
```
#mnav
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('#mnav')`
5. The element will be highlighted

**Affected Pages**:
- https://www.w3.org/WAI/demos/bad/Overview.html
- https://www.w3.org/WAI/demos/bad/

---

#### Pattern 6: Affects 2 page(s) - 2 occurrence(s)

**Scanner**: axe
**Rule**: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate
**Issue**: All page content should be contained by landmarks

**HTML Pattern**:
```html
<div id="page">
```

**XPath** (use in browser DevTools):
```
#page
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('#page')`
5. The element will be highlighted

**Affected Pages**:
- https://www.w3.org/WAI/demos/bad/Overview.html
- https://www.w3.org/WAI/demos/bad/

---

#### Pattern 7: Affects 2 page(s) - 2 occurrence(s)

**Scanner**: axe
**Rule**: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate
**Issue**: All page content should be contained by landmarks

**HTML Pattern**:
```html
<div id="meta-footer" class="meta">
```

**XPath** (use in browser DevTools):
```
#meta-footer
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('#meta-footer')`
5. The element will be highlighted

**Affected Pages**:
- https://www.w3.org/WAI/demos/bad/Overview.html
- https://www.w3.org/WAI/demos/bad/

---

> 💡 **Pro Tip**: These patterns likely come from shared components or templates in your codebase. Fix them in the component/template source, and the fix will propagate to all affected pages.

## 🧭 Pattern and Container Inventory

**71 unique patterns** across 2 page(s) and 146 occurrence(s). Container categories are selector-derived candidates, not component ownership.

Locator coverage: 70 pattern(s) with selectors, 0 mixed, 1 HTML-only, 0 with no locator.

| Category | Unique patterns | Occurrences | Pages |
|---|---:|---:|---:|
| Document/page-level | 19 | 42 | 2 |
| Headings | 4 | 8 | 2 |
| Links | 26 | 52 | 2 |
| Lists | 13 | 26 | 2 |
| Unassigned | 9 | 18 | 2 |

### Patterns by container

| Container | Rule | Engine | Occurrences | Pages | Pattern ID |
|---|---|---|---:|---:|---|
| Document/page-level (document) | missing-key-landmark | Semantica11y | 6 | 2 | A11Y-PAT-A510D9CCDF68 |
| Links (link) | element_attribute_deprecated | IBM Equal Access | 2 | 2 | A11Y-PAT-00374FF9301F |
| Links (link) | aria_content_in_landmark | IBM Equal Access | 2 | 2 | A11Y-PAT-011D25FC4A14 |
| Links (link) | element_tabbable_visible | IBM Equal Access | 2 | 2 | A11Y-PAT-0413D055AC8A |
| Headings (heading) | aria_content_in_landmark | IBM Equal Access | 2 | 2 | A11Y-PAT-06B2445A0BB9 |
| Lists (list) | aria_content_in_landmark | IBM Equal Access | 2 | 2 | A11Y-PAT-0926D7040196 |
| Links (link) | element_tabbable_unobscured | IBM Equal Access | 2 | 2 | A11Y-PAT-0E0E1FFBBEE5 |
| Links (link) | element_tabbable_unobscured | IBM Equal Access | 2 | 2 | A11Y-PAT-1115A9868861 |
| Unassigned | region | axe-core | 2 | 2 | A11Y-PAT-13CF3B854723 |
| Links (link) | element_tabbable_unobscured | IBM Equal Access | 2 | 2 | A11Y-PAT-1FA825D03DA7 |
| Lists (list) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 2 | 2 | A11Y-PAT-232B35C334A6 |
| Unassigned | landmarks/region | AccessLint | 2 | 2 | A11Y-PAT-2E403CE90352 |
| Headings (heading) | aria_content_in_landmark | IBM Equal Access | 2 | 2 | A11Y-PAT-31C6E32384C0 |
| Document/page-level (document) | https://alfa.siteimprove.com/rules/sia-r73 | Siteimprove ALFA | 2 | 2 | A11Y-PAT-330DB5538319 |
| Document/page-level (document) | aria_content_in_landmark | IBM Equal Access | 2 | 2 | A11Y-PAT-385FEACE3EB3 |
| Lists (list) | style_focus_visible | IBM Equal Access | 2 | 2 | A11Y-PAT-3D0BE3277D1E |
| Links (link) | element_tabbable_unobscured | IBM Equal Access | 2 | 2 | A11Y-PAT-3E411E67CC8D |
| Lists (list) | style_focus_visible | IBM Equal Access | 2 | 2 | A11Y-PAT-42756FE574DF |
| Links (link) | element_attribute_deprecated | IBM Equal Access | 2 | 2 | A11Y-PAT-435185C60A84 |
| Lists (list) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 2 | 2 | A11Y-PAT-43CDD781B39A |

_Showing the first 20 of 71 patterns; see `patterns.csv` for all rows._


## Editorial, semantic and usability advisories

Native engine warnings that need human judgment. They are not WCAG failures or remediation opportunities.

| Rule | Engine | Instances |
| --- | --- | ---: |
| LINK_IMAGE_ALT | Sa11y | 4 |
| LINK_IDENTICAL_NAME | Sa11y | 2 |
| QA_UNDERLINE | Sa11y | 2 |
## 📊 Detailed Results

Complete scan results for all tested pages:

| Submitted URL | Final URL | Status | HTTP | Redirected | Time (ms) | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Duplicates | Notes |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| https://www.w3.org/WAI/demos/bad/Overview.html | https://www.w3.org/WAI/demos/bad/Overview.html | OK | 200 | no | 19801 | 7 | 15 | 44 | 4 | 0 | Before and After Demonstration: Overview |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R70, SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-one-main, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_unobscured, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/landmark-main, landmarks/region |
| https://www.w3.org/WAI/demos/bad/ | https://www.w3.org/WAI/demos/bad/ | OK | 200 | no | 22832 | 7 | 15 | 44 | 4 | 0 | Before and After Demonstration: Overview |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R70, SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-one-main, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_unobscured, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/landmark-main, landmarks/region |

## Detailed Failure Information (ALFA)

### https://www.w3.org/WAI/demos/bad/Overview.html

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-14
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 2:**
- First identified: 2026-12-14
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/ul[1]/li[3]/a[1]`

**Failure 3:**
- First identified: 2026-12-14
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/ul[1]/li[4]/a[1]`

**Failure 4:**
- First identified: 2026-12-14
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/ul[1]/li[5]/a[1]`

**Failure 5:**
- First identified: 2026-12-14
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/ul[1]/li[6]/a[1]`

#### Rule: [SIA-R70](https://alfa.siteimprove.com/rules/sia-r70)

**Failure 1:**
- First identified: 2026-12-14
- Message: The document contains deprecated elements
- XPath: `/`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-14
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/p[2]`

**Failure 2:**
- First identified: 2026-12-14
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/p[3]`

**Failure 3:**
- First identified: 2026-12-14
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-14
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[1]/p[2]`

**Failure 5:**
- First identified: 2026-12-14
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[1]/p[3]`

*... and 4 more failures for this rule*

### https://www.w3.org/WAI/demos/bad/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-14
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 2:**
- First identified: 2026-12-14
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/ul[1]/li[3]/a[1]`

**Failure 3:**
- First identified: 2026-12-14
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/ul[1]/li[4]/a[1]`

**Failure 4:**
- First identified: 2026-12-14
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/ul[1]/li[5]/a[1]`

**Failure 5:**
- First identified: 2026-12-14
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/ul[1]/li[6]/a[1]`

#### Rule: [SIA-R70](https://alfa.siteimprove.com/rules/sia-r70)

**Failure 1:**
- First identified: 2026-12-14
- Message: The document contains deprecated elements
- XPath: `/`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-14
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/p[2]`

**Failure 2:**
- First identified: 2026-12-14
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/p[3]`

**Failure 3:**
- First identified: 2026-12-14
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-14
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[1]/p[2]`

**Failure 5:**
- First identified: 2026-12-14
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[2]/div[1]/p[3]`

*... and 4 more failures for this rule*

## Detailed Failure Information (axe)

### https://www.w3.org/WAI/demos/bad/Overview.html

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-14
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Document should have one main landmark
- HTML: `<html lang="en">`
- XPath: `html`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-14
- Message: All page content should be contained by landmarks
- HTML: `<p id="logos"><a href="https://www.w3.org/" title="W3C Home"><img alt="W3C logo" src="./img/w3c.png" height="48" width="72"></a><a href="https://www.w3.org/WAI/" title="WAI Home"><img alt="Web Accessibility Initiative (WAI) logo" src="./img/wai.png" height="48"></a></p>`
- XPath: `#logos`

**Failure 2:**
- First identified: 2026-12-14
- Message: All page content should be contained by landmarks
- HTML: `<h1><span class="subhead">Overview </span>Before and After Demonstration</h1>`
- XPath: `h1`

**Failure 3:**
- First identified: 2026-12-14
- Message: All page content should be contained by landmarks
- HTML: `<p class="subline">Improving a Web site using Web Content Accessibility Guidelines (WCAG) 2.0</p>`
- XPath: `.subline`

**Failure 4:**
- First identified: 2026-12-14
- Message: All page content should be contained by landmarks
- HTML: `<div id="mnav" class="accessible">`
- XPath: `#mnav`

**Failure 5:**
- First identified: 2026-12-14
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: All page content should be contained by landmarks
- HTML: `<div id="page">`
- XPath: `#page`

*... and 1 more failures for this rule*

### https://www.w3.org/WAI/demos/bad/

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-14
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Document should have one main landmark
- HTML: `<html lang="en">`
- XPath: `html`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-14
- Message: All page content should be contained by landmarks
- HTML: `<p id="logos"><a href="https://www.w3.org/" title="W3C Home"><img alt="W3C logo" src="./img/w3c.png" height="48" width="72"></a><a href="https://www.w3.org/WAI/" title="WAI Home"><img alt="Web Accessibility Initiative (WAI) logo" src="./img/wai.png" height="48"></a></p>`
- XPath: `#logos`

**Failure 2:**
- First identified: 2026-12-14
- Message: All page content should be contained by landmarks
- HTML: `<h1><span class="subhead">Overview </span>Before and After Demonstration</h1>`
- XPath: `h1`

**Failure 3:**
- First identified: 2026-12-14
- Message: All page content should be contained by landmarks
- HTML: `<p class="subline">Improving a Web site using Web Content Accessibility Guidelines (WCAG) 2.0</p>`
- XPath: `.subline`

**Failure 4:**
- First identified: 2026-12-14
- Message: All page content should be contained by landmarks
- HTML: `<div id="mnav" class="accessible">`
- XPath: `#mnav`

**Failure 5:**
- First identified: 2026-12-14
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: All page content should be contained by landmarks
- HTML: `<div id="page">`
- XPath: `#page`

*... and 1 more failures for this rule*


## Accessibility assessment coverage

**Automated accessibility findings are evidence, not proof of conformance.** Automated rules evaluate specific conditions and do not establish that a WCAG success criterion is met.

- Catalogue: `wcag-spine-2.2-2026-11-26`
- Conformance target: WCAG 2.2, Level AA
- Criteria with a mapped automated rule: 48 of 86
- Criteria where a rule produced a result: 14 of 86
- Criteria with no mapped automated rule: 38 of 86
- Criteria with a manual procedure: 39 of 86
- Criteria with a recorded human assessment: 0 in this report

No human assessment records are stored in the scan artifacts. The downloadable HTML report contains guided manual procedures and an assessment workspace that stores records in your browser or in a JSON file you export. Manual testing may also have been performed elsewhere and is not recorded here.

Limitations of this scan's automation:

- Equal Access records rule identifiers only for failures, so a rule's execution is unknown unless it failed.
- AccessLint records rule identifiers only for failures, so a rule's execution is unknown unless it failed.
- Sa11y records rule identifiers only for failures, so a rule's execution is unknown unless it failed.
- Frame and shadow-root coverage is bounded by each engine's own traversal. Findings inside frames may be attributed to the frame element in the top document.
- Every accepted page was scanned.

See the HTML report for the per-criterion coverage table and the manual assessment workspace.

## 🔗 Multi-engine evidence

Raw observations are never merged by this section. A correlated issue needs the same resolved target and a compatible failure mechanism.

- Raw engine observations: 140
- Correlated issues (2+ engines, same resolved target): 0
- Verified cross-engine equivalents: 0
- Equivalent but version-mismatched mappings: 0
- Inferred equivalents (no ACT mapping): 0
- Single-engine findings: 0
- Related but distinct findings: 0
- Target disagreements: 0
- Not comparable (different test conditions): 0
- Insufficient evidence (unresolved target or unmapped rule): 140

### Observations per page and engine

| Page | accesslint | alfa | axe | equalAccess |
|:---|---:---:|---:|---:|---:|
| https://www.w3.org/WAI/demos/bad/ | 4 | 15 | 7 | 44 |
| https://www.w3.org/WAI/demos/bad/Overview.html | 4 | 15 | 7 | 44 |

### Correlated findings

No two engines reported the same failure mechanism on the same resolved target in this scan.

### Single-engine findings

No finding was reported by only one engine.

### Native rules without an ACT mapping

These rules cannot be compared across engines yet. An engine that stays silent on an unmapped rule is not evidence that it passed.

| Engine | Native rule | Observations |
|---|---|---:|
| Equal Access | `aria_content_in_landmark` | 28 |
| Equal Access | `element_attribute_deprecated` | 28 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r73` | 18 |
| Equal Access | `element_tabbable_unobscured` | 16 |
| axe | `region` | 12 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r111` | 10 |
| Equal Access | `style_focus_visible` | 10 |
| AccessLint | `landmarks/region` | 6 |
| AccessLint | `landmarks/landmark-main` | 2 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r70` | 2 |
| axe | `landmark-one-main` | 2 |
| Equal Access | `element_tabbable_visible` | 2 |
| Equal Access | `style_color_misuse` | 2 |
| Equal Access | `style_highcontrast_visible` | 2 |

### Target disagreements

No engine reported the same failure mechanism on different targets.

### Related but distinct

No target had two different failure mechanisms reported.

