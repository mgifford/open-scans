# Scan Report: Complete audit - Atomic Accessibility Inaccessible

- Issue: https://github.com/mgifford/open-scans/issues/497
- Submitted by: scheduled-scan
- Scanned at: 2026-12-17T06:01:10.530Z
- Engines requested: all supported engines
- Engines executed: axe, ALFA, Equal Access, AccessLint, Sa11y
- ⚠️ AccessLint failed on 1 page(s): page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src github.githubassets.com 'sha256-QdOnYJzTY0VqH+PD+v5DFag1G4/RxFq5pgeWHSOSdGI=''. Either the 'unsafe-inline' keyword, a hash ('sha256-KqJA1m/a7A+KctYBKJR75bChscDI9FIV+NeO58+zJmA='), or a non
- ⚠️ Sa11y failed on 1 page(s): Sa11y bundle could not be loaded: page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src github.githubassets.com 'sha256-QdOnYJzTY0VqH+PD+v5DFag1G4/RxFq5pgeWHSOSdGI=''. Either the 'unsafe-inline' keyword, a hash ('sha256-TXjx7A0SelHCBYCFNUiP5V
- Observed engine versions: axe 4.14.0, ALFA 0.84.2, Equal Access 4.0.30, AccessLint 0.17.0, Sa11y 5.1.0
## What these findings are

Automated findings are potential accessibility issues, not a complete assessment of WCAG conformance.
More reported findings do not necessarily indicate better testing. Some findings require human review,
and some may be advisories or incorrect results.

- Engine observations: 297
- Unique reported occurrences: 295
- Unique remediation opportunities: 45
- Reported potential failures: 297
- Advisories: 0
- Findings needing review: 0
- Unresolved observations: 273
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

- Scan duration: 2.1 minutes
- Total URLs submitted: 3
- Accepted public URLs: 3
- Rejected URLs: 0
- 🎨 **Accessibility personalization (CSS media queries):**
  - 🌙 **Dark mode:** 1 of 3 URLs (33%) support `prefers-color-scheme: dark`
  - ⚡ **Reduced motion:** 1 of 3 URLs (33%) support `prefers-reduced-motion: reduce`
  - 🔍 High contrast: None of the scanned URLs support `prefers-contrast: more`
  - 🖥️ **Forced colors:** 1 of 3 URLs (33%) support `forced-colors: active`
  - 🪟 Reduced transparency: None of the scanned URLs support `prefers-reduced-transparency: reduce`
- ALFA outcomes: 3252 passed, 85 failed, 131 cantTell, 145 inapplicable
- axe outcomes: 4293 passed, 18 failed, 113 cantTell, 174 inapplicable
- Equal Access outcomes: 6433 passed, 169 failed (169 unique, 0 duplicate), 72 cantTell, 0 inapplicable
- AccessLint outcomes: 168 passed, 20 failed (20 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- Sa11y outcomes: 8 passed, 5 failed (5 unique, 0 duplicate), 24 warnings, 0 cantTell, 0 inapplicable
- Native warnings (not counted as WCAG failures): IMAGE_DECORATIVE (13), CONTRAST_WARNING (7), HEADING_MISSING_ONE (2), LINK_CLICK_HERE (1), SUS_ALT (1)
- Reflow risk outcomes (WCAG 1.4.10, indicator only — not a conformance verdict): 2 failed, 0 potential, 1 passed, 0 cantTell, 0 not executed
- Semantica11y outcomes (semantic HTML/ARIA suggestions, kept separate from WCAG violation counts): 2 errors, 61 warnings, 1 suggestions, 0 not executed
- Repeated observations within one engine: 2 (never merged across engines)
- Raw engine observations retained: 297
- Observations with unresolved or ambiguous targets: 0
- Correlated issues (2+ engines, same resolved target): 2 (0 ACT-verified, 0 inferred)
- Single-engine findings: 16; target disagreements: 4
- Related but distinct: 0; not comparable: 0

## 🔄 Changes Since Last Scan

- 🆕 **328 new unique issue(s)** detected for the first time in this scan

### 🆕 New Issues

- **A11Y-b25b8002** `rule:page-has-heading-one|light` (axe) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-e9a9f44e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-ace75312** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-9b108b24** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-c41c4c48** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-6fc651f1** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-4091ebb0** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-e86ef6e7** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-9de06150** `rule:https://alfa.siteimprove.com/rules/sia-r57|light` (alfa) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-9eb4dac5** `rule:https://alfa.siteimprove.com/rules/sia-r59|light` (alfa) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-8124fa69** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-3e853021** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-e1332d88** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-de0abf56** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-9d2df120** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-829a657e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-17b47b23** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-a74ac49b** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-25fea0b2** `rule:style_color_misuse|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-690f0686** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-46a46167** `rule:style_highcontrast_visible|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-08fa075f** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-96ef3522** `rule:element_tabbable_unobscured|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-b2607eeb** `rule:style_background_decorative|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-77f0b8d7** `rule:text_block_heading|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-0a229f4f** `rule:widget_tabbable_exists|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-81e952ad** `rule:text_block_heading|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-bfde4de1** `rule:img_alt_misuse|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-9682aa4c** `rule:aria_role_redundant|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-70684df9** `rule:img_alt_misuse|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-4f0212d2** `rule:aria_role_redundant|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-84f4bf49** `rule:img_alt_misuse|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-541f8f94** `rule:aria_role_redundant|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-dcecfc52** `rule:img_alt_misuse|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-02aad0a4** `rule:aria_role_redundant|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-136d2eaa** `rule:text_block_heading|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-ddaf476a** `rule:text_block_heading|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-5f775854** `rule:application_content_accessible|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-138ac229** `rule:aria_application_labelled|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-5485b0aa** `rule:text_block_heading|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-4947fec7** `rule:application_content_accessible|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-85d06e3e** `rule:aria_application_labelled|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-1c3a390c** `rule:text_block_heading|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-2c92b319** `rule:application_content_accessible|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-7cb7b6fe** `rule:aria_application_labelled|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-d272aa85** `rule:text_block_heading|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-509f43e3** `rule:application_content_accessible|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-9696914a** `rule:aria_application_labelled|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-2d8bb568** `rule:text_block_heading|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-0a02e107** `rule:form_submit_button_exists|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-9d6c8c77** `rule:text_block_heading|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-55b109fd** `rule:text_block_heading|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-5e27a98d** `rule:text_block_heading|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-29cad8c2** `rule:text_block_heading|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-39d5a54a** `rule:text_block_heading|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-e3033332** `rule:text_block_heading|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-955aded9** `rule:text_block_heading|light` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-97ff11f2** `rule:text-alternatives/image-alt-words|light` (accesslint) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-43a2c472** `rule:text-alternatives/image-alt-words|light` (accesslint) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-2d72efd2** `rule:text-alternatives/image-alt-words|light` (accesslint) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-0b9b8b30** `rule:text-alternatives/image-alt-words|light` (accesslint) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-9924e74b** `rule:text-alternatives/image-alt-words|light` (accesslint) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-c1b4f074** `rule:navigable/page-has-heading-one|light` (accesslint) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-5f8d60f6** `rule:link_stopword|light` (sa11y) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-be688778** `rule:alt_file_ext|light` (sa11y) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-39da03a6** `rule:alt_file_ext|light` (sa11y) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-577c9320** `rule:alt_file_ext|light` (sa11y) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-c7705b77** `rule:alt_file_ext|light` (sa11y) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-5d5e16e5** `rule:aria-landmarks|light` (semantica11y) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-aa0ddab1** `rule:aria-landmarks|light` (semantica11y) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-d938d355** `rule:aria-landmarks|light` (semantica11y) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-9d0dce93** `rule:aria-landmarks|light` (semantica11y) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-75496b0a** `rule:heading-hierarchy|light` (semantica11y) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-abab5c3e** `rule:aria-expanded|light` (semantica11y) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-bca010f5** `rule:aria-structure|light` (semantica11y) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-eec5ccd9** `rule:aria-structure|light` (semantica11y) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-4846ad73** `rule:aria-structure|light` (semantica11y) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-0b488f01** `rule:aria-structure|light` (semantica11y) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-3baae3d0** `rule:native-label|light` (semantica11y) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-85aaffac** `rule:missing-key-landmark|light` (semantica11y) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-7de8dfee** `rule:reflow-risk|light` (reflowRisk) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- **A11Y-f6ebb336** `rule:aria-allowed-role|light` (axe) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-9229f845** `rule:aria-allowed-role|light` (axe) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-19375d30** `rule:aria-allowed-role|light` (axe) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-3fb8d98a** `rule:aria-allowed-role|light` (axe) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-953f9852** `rule:page-has-heading-one|light` (axe) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-80b02e85** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-8a02358e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-2cc1579b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-a27b2b63** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-943ab8ef** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-409dcd88** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-9cdc67aa** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-8873d06e** `rule:https://alfa.siteimprove.com/rules/sia-r2|light` (alfa) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-561495df** `rule:https://alfa.siteimprove.com/rules/sia-r2|light` (alfa) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-8e7b70cb** `rule:https://alfa.siteimprove.com/rules/sia-r2|light` (alfa) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-aa88f1e5** `rule:https://alfa.siteimprove.com/rules/sia-r2|light` (alfa) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-7f56a535** `rule:https://alfa.siteimprove.com/rules/sia-r57|light` (alfa) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-b3085867** `rule:https://alfa.siteimprove.com/rules/sia-r61|light` (alfa) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-a45ab1a5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-4da6c4d8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-c5eaf289** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-0861d6e1** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-7f72c3d3** `rule:style_color_misuse|light` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-100afd0b** `rule:element_attribute_deprecated|light` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-d48c7a25** `rule:style_highcontrast_visible|light` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-68efe36e** `rule:aria_content_in_landmark|light` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-98f13ed0** `rule:element_tabbable_unobscured|light` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-720f202f** `rule:style_background_decorative|light` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-c0004c68** `rule:text_block_heading|light` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-be178490** `rule:aria_role_valid|light` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-1e7bd1e5** `rule:aria_role_valid|light` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-705f6455** `rule:aria_role_valid|light` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-5f1c9dea** `rule:aria_role_valid|light` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-b258b7c3** `rule:aria_role_redundant|light` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-5e0f0445** `rule:aria_role_redundant|light` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-b09f23a3** `rule:aria_role_redundant|light` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-184909d0** `rule:aria_role_valid|light` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-0510d179** `rule:aria_role_valid|light` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-dcdbf27d** `rule:aria_role_valid|light` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-fa59d79a** `rule:aria_role_valid|light` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-a855bfa4** `rule:aria_role_valid|light` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-fb7ebe8d** `rule:aria_role_valid|light` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-6737bfa4** `rule:aria_role_valid|light` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-47b84f83** `rule:aria_role_valid|light` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-1bf3d356** `rule:aria_role_valid|light` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-3ae34f19** `rule:aria_role_redundant|light` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-3260bed7** `rule:aria_role_redundant|light` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-ee990355** `rule:aria_role_redundant|light` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-34853188** `rule:form_submit_button_exists|light` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-eab23d73** `rule:navigable/page-has-heading-one|light` (accesslint) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-097b7684** `rule:aria/aria-allowed-role|light` (accesslint) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-aae8cff0** `rule:aria/aria-allowed-role|light` (accesslint) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-391b11c2** `rule:aria/aria-allowed-role|light` (accesslint) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-893e4a6e** `rule:aria/aria-allowed-role|light` (accesslint) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-dfafb075** `rule:aria/aria-allowed-role|light` (accesslint) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-df9a4639** `rule:aria/aria-allowed-role|light` (accesslint) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-6f9fa3fa** `rule:aria/aria-allowed-role|light` (accesslint) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-c7d591ab** `rule:aria/aria-allowed-role|light` (accesslint) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-0fa46451** `rule:aria/aria-allowed-role|light` (accesslint) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-3397c11e** `rule:aria/aria-allowed-role|light` (accesslint) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-7dd44b2e** `rule:aria/aria-allowed-role|light` (accesslint) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-91a6e34a** `rule:aria/aria-allowed-role|light` (accesslint) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-4ca70874** `rule:aria/aria-allowed-role|light` (accesslint) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-bdd77d01** `rule:heading-hierarchy|light` (semantica11y) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-b982e6da** `rule:native-label|light` (semantica11y) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-3cd5ec1d** `rule:reflow-risk|light` (reflowRisk) — https://www.atomica11y.com/demos/basic-accessible-webpage/
- **A11Y-693c9105** `wcag:wcag253|light` (axe) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-53827c3a** `wcag:wcag253|light` (axe) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-f9df5561** `wcag:wcag258|light` (axe) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-253d00c0** `wcag:wcag258|light` (axe) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-00901186** `wcag:wcag258|light` (axe) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-3ddeaf34** `wcag:wcag258|light` (axe) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-0b4aa33e** `wcag:wcag258|dark` (axe) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-f1e56b44** `wcag:wcag258|dark` (axe) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-f76d4d6b** `wcag:wcag258|dark` (axe) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-db027731** `wcag:wcag258|dark` (axe) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-5672920d** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-847877c2** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-e0b1692d** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-0447f985** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-6f2c8e62** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-def33e98** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-f9d2e3d1** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-878bd182** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-b091787d** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-aa5d125e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-eddb59ee** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-9bec6a11** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-f53be776** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-7d4b0b61** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-773bd427** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-6d987066** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-52c04524** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-b7c1b8da** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-1afa136f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-8a299974** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-9e16fe65** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-f2addcbe** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-63290982** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-aecc578e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-b71a4898** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-ef50511a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-b94e0bf3** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-b2cf04ab** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-163a577f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-6386190a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-2c75e0e8** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-54871af8** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-2e92fc3a** `rule:https://alfa.siteimprove.com/rules/sia-r113|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-3919bfc9** `rule:https://alfa.siteimprove.com/rules/sia-r113|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-759bc5e0** `rule:https://alfa.siteimprove.com/rules/sia-r14|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-45a3870b** `rule:https://alfa.siteimprove.com/rules/sia-r14|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-ea9e9923** `rule:https://alfa.siteimprove.com/rules/sia-r18|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-5c5ead4b** `rule:https://alfa.siteimprove.com/rules/sia-r18|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-0280a7c0** `rule:https://alfa.siteimprove.com/rules/sia-r68|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-73de3e01** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-4254d108** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-0b68964f** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-4dbf3bb9** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-f6383710** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-d85dbb01** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-428d4c5a** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-d69e499a** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-200e77bd** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-05908d01** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-057dfc82** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-4e11d98c** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-81b8dce5** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-4b2bdace** `rule:https://alfa.siteimprove.com/rules/sia-r80|light` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-a10e9602** `rule:style_color_misuse|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-b1d28381** `rule:style_highcontrast_visible|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-2f1d5a3e** `rule:element_attribute_deprecated|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-d35f1903** `rule:element_attribute_deprecated|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-a2bd1bb6** `rule:element_attribute_deprecated|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-34e5252c** `rule:element_attribute_deprecated|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-86f1e0a1** `rule:element_attribute_deprecated|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-ba49cd4d** `rule:aria_content_in_landmark|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-9ec19347** `rule:element_tabbable_unobscured|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-9f698901** `rule:element_attribute_deprecated|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-b3981944** `rule:element_attribute_deprecated|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-d4488ed6** `rule:aria_form_label_unique|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-5da62c15** `rule:input_label_visible|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-2d90c355** `rule:style_focus_visible|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-2a454e56** `rule:input_label_visible|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-5925dfe9** `rule:element_attribute_deprecated|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-a0ccb99c** `rule:aria_child_valid|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-0d54b818** `rule:label_name_visible|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-b38db045** `rule:element_attribute_deprecated|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-f2aa4e2d** `rule:label_name_visible|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-cb3ac82e** `rule:element_attribute_deprecated|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-30433e61** `rule:style_focus_visible|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-3f3d82ea** `rule:element_attribute_deprecated|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-5841e4ed** `rule:style_focus_visible|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-2f59f934** `rule:element_attribute_deprecated|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-c68d0ac8** `rule:style_focus_visible|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-3c5443e2** `rule:element_attribute_deprecated|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-615045e4** `rule:style_focus_visible|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-acb454a0** `rule:element_attribute_deprecated|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-559157f7** `rule:style_focus_visible|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-008d1b7c** `rule:element_attribute_deprecated|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-2b1c460c** `rule:input_label_visible|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-8e9d8026** `rule:element_id_unique|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-464fd64d** `rule:style_focus_visible|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-bad9384b** `rule:element_attribute_deprecated|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-6936f953** `rule:style_focus_visible|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-eb1d175d** `rule:style_focus_visible|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-86ec1ddf** `rule:element_attribute_deprecated|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-9d0cac11** `rule:element_tabbable_role_valid|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-d523c145** `rule:style_focus_visible|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-82f5edab** `rule:element_attribute_deprecated|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-17680ed1** `rule:element_tabbable_unobscured|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-45b4e1e2** `rule:element_tabbable_unobscured|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-d3c7c4df** `rule:element_attribute_deprecated|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-44eecb50** `rule:aria_role_valid|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-f8885bb9** `rule:input_label_exists|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-55908fdf** `rule:element_attribute_deprecated|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-fe3e0b4b** `rule:form_submit_button_exists|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-63be0c0f** `rule:aria_form_label_unique|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-5a19a8aa** `rule:aria_landmark_name_unique|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-c38ceefb** `rule:aria_role_valid|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-d328813b** `rule:input_label_exists|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-3242ee29** `rule:element_attribute_deprecated|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-5cff4108** `rule:aria_attribute_valid|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-0cf17277** `rule:form_submit_button_exists|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-ec413be3** `rule:aria_form_label_unique|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-a5f9f95b** `rule:aria_landmark_name_unique|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-2d166991** `rule:aria_role_valid|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-b009e00b** `rule:input_label_exists|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-39f2060f** `rule:element_attribute_deprecated|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-fdcbadbe** `rule:form_submit_button_exists|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-1433f4bb** `rule:aria_form_label_unique|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-a6022f18** `rule:aria_landmark_name_unique|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-c04b3716** `rule:aria_role_valid|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-e76b263b** `rule:element_attribute_deprecated|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-29dbea4d** `rule:aria_role_valid|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-1ebff28d** `rule:input_label_exists|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-52d89dc6** `rule:element_attribute_deprecated|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-f6199f48** `rule:form_submit_button_exists|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-66c56974** `rule:aria_form_label_unique|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-129a9712** `rule:aria_landmark_name_unique|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-c99a5c09** `rule:aria_role_valid|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-da0e4929** `rule:input_label_exists|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-fbf1af42** `rule:element_attribute_deprecated|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-aa8ed3be** `rule:aria_attribute_valid|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-0e55b6c8** `rule:blockquote_cite_exists|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-f76e55cc** `rule:form_submit_button_exists|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-ddd4151e** `rule:aria_form_label_unique|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-98e5f9f5** `rule:aria_landmark_name_unique|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-79569633** `rule:aria_role_valid|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-4bac9b55** `rule:input_label_exists|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-652a0c1a** `rule:element_attribute_deprecated|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-968f0579** `rule:form_submit_button_exists|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-60602780** `rule:aria_form_label_unique|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-3cfccb99** `rule:aria_landmark_name_unique|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-f455f816** `rule:aria_role_valid|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-1aefe603** `rule:input_label_exists|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-ae7b5658** `rule:element_attribute_deprecated|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-1ffc4337** `rule:form_submit_button_exists|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-6dc8377a** `rule:aria_form_label_unique|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-c972cd5c** `rule:aria_landmark_name_unique|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-57169262** `rule:aria_role_valid|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-902b208b** `rule:input_label_exists|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-e4d02fca** `rule:element_attribute_deprecated|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-62e7b28d** `rule:form_submit_button_exists|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-39104ed9** `rule:aria_form_label_unique|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-6a19cdd7** `rule:aria_landmark_name_unique|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-fea83371** `rule:aria_role_redundant|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-5d74b5b5** `rule:element_attribute_deprecated|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-49ee6a57** `rule:style_focus_visible|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-9f16f9eb** `rule:style_focus_visible|light` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-2a3d9b4c** `rule:aria-landmarks|light` (semantica11y) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-81dab525** `rule:aria-landmarks|light` (semantica11y) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-f9699439** `rule:aria-landmarks|light` (semantica11y) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-d353a7c7** `rule:aria-actions|light` (semantica11y) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-62319bf6** `rule:aria-actions|light` (semantica11y) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-f36e7687** `rule:aria-actions|light` (semantica11y) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-64f1a46c** `rule:aria-expanded|light` (semantica11y) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-038a7316** `rule:aria-expanded|light` (semantica11y) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-809d13ca** `rule:aria-expanded|light` (semantica11y) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-e0b832a8** `rule:missing-role-action|light` (semantica11y) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-600193e3** `rule:missing-role-action|light` (semantica11y) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-340748d0** `rule:missing-role-action|light` (semantica11y) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-25c67aff** `rule:native-label|light` (semantica11y) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-271a71d4** `rule:native-label|light` (semantica11y) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-db265959** `rule:native-label|light` (semantica11y) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-7589fbbb** `rule:native-label|light` (semantica11y) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
- **A11Y-91107ab3** `rule:native-label|light` (semantica11y) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71

## 🎯 Pages with Most Errors

Focus your efforts on these pages to make the biggest impact. Scanner columns show raw failures; the Total column remains unique across the active scanners.

| Page | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Total Unique | Page Title |
|---|---:|---:|---:|---:|---:|---|
| [View Page](https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71) | 12 | 53 | 101 | 0 | **166** | Intentionally inaccessible websites · GitHub |
| [View Page](https://www.atomica11y.com/demos/basic-inaccessible-webpage/) | 1 | 16 | 40 | 6 | **63** | Inaccessible web page demo                  - [Updated 2026] Atomic Accessibility |
| [View Page](https://www.atomica11y.com/demos/basic-accessible-webpage/) | 5 | 16 | 28 | 14 | **63** | Basic web page demo                  - [Updated 2026] Atomic Accessibility |

## 🧭 Reflow Risk (WCAG 1.4.10)

Page-level indicator: resizes to 320 CSS pixels wide and checks for horizontal overflow. This is a risk indicator, not a conformance verdict — see [Behavioral Accessibility Automation](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md) for what it can and cannot detect.

| Page | Result | Details | Page Title |
|---|---|---|---|
| [View Page](https://www.atomica11y.com/demos/basic-inaccessible-webpage/) | failed | Horizontal overflow detected: 24px of content overflowed the viewport at 320px width | Inaccessible web page demo                  - [Updated 2026] Atomic Accessibility |
| [View Page](https://www.atomica11y.com/demos/basic-accessible-webpage/) | failed | Horizontal overflow detected: 24px of content overflowed the viewport at 320px width | Basic web page demo                  - [Updated 2026] Atomic Accessibility |

## 🏷️ Semantic HTML & ARIA (Semantica11y)

Checks for non-semantic HTML and ARIA usage with suggestions for semantic improvements. These are suggestions, not WCAG conformance failures — see [semantica11y](https://npm.im/semantica11y) for the rule set.

| Page | Errors | Warnings | Suggestions | Corroborated | Page Title |
|---|---|---|---|---|---|
| [View Page](https://www.atomica11y.com/demos/basic-inaccessible-webpage/) | 0 | 14 | 1 | - | Inaccessible web page demo                  - [Updated 2026] Atomic Accessibility |
| [View Page](https://www.atomica11y.com/demos/basic-accessible-webpage/) | 0 | 2 | 0 | - | Basic web page demo                  - [Updated 2026] Atomic Accessibility |
| [View Page](https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71) | 2 | 45 | 0 | - | Intentionally inaccessible websites · GitHub |

## 🔧 Most Common Issues (ALFA)

These ALFA accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| [SIA-R111](https://alfa.siteimprove.com/rules/sia-r111): Interactive elements have a sufficient target size | **3** of 3 | [View Rule](https://alfa.siteimprove.com/rules/sia-r111) |
| [SIA-R73](https://alfa.siteimprove.com/rules/sia-r73): Paragraphs of text have a line height that is not too small | **3** of 3 | [View Rule](https://alfa.siteimprove.com/rules/sia-r73) |
| [SIA-R57](https://alfa.siteimprove.com/rules/sia-r57): Visible text content on the page is contained within a landmark region | **2** of 3 | [View Rule](https://alfa.siteimprove.com/rules/sia-r57) |
| [SIA-R66](https://alfa.siteimprove.com/rules/sia-r66): Text has enhanced contrast with its background | **2** of 3 | [View Rule](https://alfa.siteimprove.com/rules/sia-r66) |
| [SIA-R59](https://alfa.siteimprove.com/rules/sia-r59): Document has at least one heading to identify its main content | **1** of 3 | [View Rule](https://alfa.siteimprove.com/rules/sia-r59) |
| [SIA-R2](https://alfa.siteimprove.com/rules/sia-r2): Images have an accessible name or are marked as decorative | **1** of 3 | [View Rule](https://alfa.siteimprove.com/rules/sia-r2) |
| [SIA-R61](https://alfa.siteimprove.com/rules/sia-r61): The first heading in the document is a level 1 heading | **1** of 3 | [View Rule](https://alfa.siteimprove.com/rules/sia-r61) |
| [SIA-R113](https://alfa.siteimprove.com/rules/sia-r113) | **1** of 3 | [View Rule](https://alfa.siteimprove.com/rules/sia-r113) |
| [SIA-R14](https://alfa.siteimprove.com/rules/sia-r14): The visible label text of an element is included in its accessible name | **1** of 3 | [View Rule](https://alfa.siteimprove.com/rules/sia-r14) |
| [SIA-R18](https://alfa.siteimprove.com/rules/sia-r18): ARIA states and properties are allowed for the element on which they are specified | **1** of 3 | [View Rule](https://alfa.siteimprove.com/rules/sia-r18) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue.


## 🔧 Most Common Issues (axe)

These axe accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| page-has-heading-one | **2** of 3 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/page-has-heading-one) |
| aria-allowed-role | **1** of 3 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/aria-allowed-role) |
| label-content-name-mismatch | **1** of 3 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/label-content-name-mismatch) |
| target-size | **1** of 3 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/target-size) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue. Consider fixing the most common issues first for maximum impact.

> 🤖 **Future Enhancement**: This report will soon include AI-powered fix suggestions for authenticated GitHub users (opt-in only, no auto-run AI).

## 🔍 Cross-Page Patterns: Common HTML Issues

These HTML patterns cause the same accessibility errors across multiple pages. **Fix the pattern once in your codebase to fix it everywhere!**

### 🎯 Top Patterns to Fix (Highest Impact)

#### Pattern 1: Affects 2 page(s) - 2 occurrence(s)

**Scanner**: axe
**Rule**: [page-has-heading-one](https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright)
**Impact**: moderate
**Issue**: Page should contain a level-one heading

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
- https://www.atomica11y.com/demos/basic-inaccessible-webpage/
- https://www.atomica11y.com/demos/basic-accessible-webpage/

---

> 💡 **Pro Tip**: These patterns likely come from shared components or templates in your codebase. Fix them in the component/template source, and the fix will propagate to all affected pages.

## 🧭 Pattern and Container Inventory

**300 unique patterns** across 3 page(s) and 361 occurrence(s). Container categories are selector-derived candidates, not component ownership.

Locator coverage: 279 pattern(s) with selectors, 0 mixed, 20 HTML-only, 1 with no locator.

| Category | Unique patterns | Occurrences | Pages |
|---|---:|---:|---:|
| Header/banner | 1 | 1 | 1 |
| Buttons | 6 | 14 | 1 |
| Footer | 2 | 2 | 1 |
| Document/page-level | 14 | 20 | 3 |
| Forms | 5 | 5 | 1 |
| Form controls | 2 | 2 | 1 |
| Headings | 8 | 8 | 1 |
| Images | 14 | 14 | 2 |
| Links | 19 | 35 | 3 |
| Main content | 181 | 186 | 3 |
| Navigation | 31 | 38 | 3 |
| Unassigned | 17 | 36 | 3 |

### Patterns by container

| Container | Rule | Engine | Occurrences | Pages | Pattern ID |
|---|---|---|---:|---:|---|
| Links (link) | native-label | Semantica11y | 9 | 1 | A11Y-PAT-450F13870929 |
| Unassigned | missing-role-action | Semantica11y | 8 | 1 | A11Y-PAT-41A7A92D4710 |
| Buttons (button) | aria-actions | Semantica11y | 8 | 1 | A11Y-PAT-66E914C7006A |
| Unassigned | missing-role-action | Semantica11y | 8 | 1 | A11Y-PAT-DAF96B19FD59 |
| Unassigned | aria-expanded | Semantica11y | 4 | 1 | A11Y-PAT-B97ACC3850C0 |
| Document/page-level (document) | page-has-heading-one | axe-core | 2 | 2 | A11Y-PAT-01B82E5F6AA5 |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 2 | 2 | A11Y-PAT-165B50FE3FEE |
| Document/page-level (document) | style_highcontrast_visible | IBM Equal Access | 2 | 2 | A11Y-PAT-1E88CE6ED3F3 |
| Main content (main) | text_block_heading | IBM Equal Access | 2 | 2 | A11Y-PAT-1FEFC1F06B91 |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 2 | 2 | A11Y-PAT-37F9AE203D62 |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 2 | 2 | A11Y-PAT-3B87C82206ED |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 2 | 2 | A11Y-PAT-443F860A24FC |
| Links (link) | native-label | Semantica11y | 2 | 2 | A11Y-PAT-45D4CB54ACBC |
| Main content (main) | style_background_decorative | IBM Equal Access | 2 | 2 | A11Y-PAT-474F6E1A9CFA |
| Links (link) | element_tabbable_unobscured | IBM Equal Access | 2 | 2 | A11Y-PAT-4D135EF6E428 |
| Document/page-level (document) | navigable/page-has-heading-one | AccessLint | 2 | 2 | A11Y-PAT-590E85FAE182 |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 2 | 2 | A11Y-PAT-5A9733376968 |
| Main content (main) | https://alfa.siteimprove.com/rules/sia-r73 | Siteimprove ALFA | 2 | 2 | A11Y-PAT-632F4F29F3CB |
| Document/page-level (document) | style_color_misuse | IBM Equal Access | 2 | 2 | A11Y-PAT-8F5CF7C7147B |
| Document/page-level (document) | element_attribute_deprecated | IBM Equal Access | 2 | 2 | A11Y-PAT-BB2799015385 |

_Showing the first 20 of 300 patterns; see `patterns.csv` for all rows._


## Editorial, semantic and usability advisories

Native engine warnings that need human judgment. They are not WCAG failures or remediation opportunities.

| Rule | Engine | Instances |
| --- | --- | ---: |
| IMAGE_DECORATIVE | Sa11y | 13 |
| CONTRAST_WARNING | Sa11y | 7 |
| HEADING_MISSING_ONE | Sa11y | 2 |
## 📊 Detailed Results

Complete scan results for all tested pages:

| Submitted URL | Final URL | Status | HTTP | Redirected | Time (ms) | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Duplicates | Notes |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| https://www.atomica11y.com/demos/basic-inaccessible-webpage/ | https://www.atomica11y.com/demos/basic-inaccessible-webpage/ | OK | 200 | no | 19833 | 1 | 16 | 40 | 6 | 0 | Inaccessible web page demo                  - [Updated 2026] Atomic Accessibility |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R59 (Document has at least one heading to identify its main content), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: page-has-heading-one |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: application_content_accessible, aria_application_labelled, aria_content_in_landmark, aria_role_redundant, element_attribute_deprecated, element_tabbable_unobscured, form_submit_button_exists, img_alt_misuse, style_background_decorative, style_color_misuse, style_highcontrast_visible, text_block_heading, widget_tabbable_exists |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: navigable/page-has-heading-one, text-alternatives/image-alt-words |
| https://www.atomica11y.com/demos/basic-accessible-webpage/ | https://www.atomica11y.com/demos/basic-accessible-webpage/ | OK | 200 | no | 24712 | 5 | 16 | 28 | 14 | 0 | Basic web page demo                  - [Updated 2026] Atomic Accessibility |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R2 (Images have an accessible name or are marked as decorative), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-allowed-role, page-has-heading-one |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, aria_role_redundant, aria_role_valid, element_attribute_deprecated, element_tabbable_unobscured, form_submit_button_exists, style_background_decorative, style_color_misuse, style_highcontrast_visible, text_block_heading |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: aria/aria-allowed-role, navigable/page-has-heading-one |
| https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 | https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 | OK | 200 | no | 38255 | 12 | 53 | 101 | 0 | 2 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'script-src github.githubassets.com 'sha256-QdOnYJzTY0VqH+PD+v5DFag1G4/RxFq5pgeWHSOSdGI=''. Either the 'unsafe-inline' keyword, a hash ('sha256-KqJA1m/a7A+KctYBKJR75bChscDI9FIV+NeO58+zJmA='), or a nonce ('nonce-...') is required to enable inline execution. The action has been blocked. |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R113, SIA-R14 (The visible label text of an element is included in its accessible name), SIA-R18 (ARIA states and properties are allowed for the element on which they are specified), SIA-R68 (Elements with an explicit ARIA role have the required owned/child elements), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R80 (Line heights of paragraphs of text are not defined using absolute units) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label-content-name-mismatch, target-size |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_attribute_valid, aria_child_valid, aria_content_in_landmark, aria_form_label_unique, aria_landmark_name_unique, aria_role_redundant, aria_role_valid, blockquote_cite_exists, element_attribute_deprecated, element_id_unique, element_tabbable_role_valid, element_tabbable_unobscured, form_submit_button_exists, input_label_exists, input_label_visible, label_name_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible |

## Detailed Failure Information (ALFA)

### https://www.atomica11y.com/demos/basic-inaccessible-webpage/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-17
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[2]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-17
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[2]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-17
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[2]/nav[1]/ul[1]/li[3]/a[1]`

**Failure 4:**
- First identified: 2026-12-17
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[2]/nav[1]/ul[1]/li[4]/a[1]`

**Failure 5:**
- First identified: 2026-12-17
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[2]/nav[1]/ul[1]/li[5]/a[1]`

*... and 2 more failures for this rule*

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-17
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/a[2]/text()[1]`

#### Rule: [SIA-R59: Document has at least one heading to identify its main content](https://alfa.siteimprove.com/rules/sia-r59)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-17
- Message: The document does not have a heading element
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-17
- Message: The highest possible contrast of the text is 4.61:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[2]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-17
- Message: The highest possible contrast of the text is 4.61:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[4]/div[2]/div[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-17
- Message: The highest possible contrast of the text is 4.61:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[4]/div[3]/div[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-17
- Message: The highest possible contrast of the text is 4.61:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[4]/div[4]/div[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-17
- Message: The highest possible contrast of the text is 4.61:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[4]/div[5]/div[1]/text()[1]`

*... and 1 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-17
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/p[1]`

### https://www.atomica11y.com/demos/basic-accessible-webpage/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-17
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[2]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-17
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[2]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-17
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[2]/nav[1]/ul[1]/li[3]/a[1]`

**Failure 4:**
- First identified: 2026-12-17
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[2]/nav[1]/ul[1]/li[4]/a[1]`

**Failure 5:**
- First identified: 2026-12-17
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[2]/nav[1]/ul[1]/li[5]/a[1]`

*... and 2 more failures for this rule*

#### Rule: [SIA-R2: Images have an accessible name or are marked as decorative](https://alfa.siteimprove.com/rules/sia-r2)
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-17
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The image does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[3]/div[1]/h3[1]/img[1]`

**Failure 2:**
- First identified: 2026-12-17
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The image does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[3]/div[2]/h3[1]/img[1]`

**Failure 3:**
- First identified: 2026-12-17
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The image does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[3]/div[3]/h3[1]/img[1]`

**Failure 4:**
- First identified: 2026-12-17
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The image does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[3]/div[4]/h3[1]/img[1]`

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-17
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/a[2]/text()[1]`

#### Rule: [SIA-R61: The first heading in the document is a level 1 heading](https://alfa.siteimprove.com/rules/sia-r61)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-17
- Message: The document does not start with a level 1 heading
- XPath: `/`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-17
- Message: The highest possible contrast of the text is 4.61:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[2]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-17
- Message: The highest possible contrast of the text is 4.61:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[5]/form[1]/button[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-17
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/p[1]`

### https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-17
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[5]/a[1]`

**Failure 2:**
- First identified: 2026-12-17
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[2]/div[1]/div[5]/a[2]`

**Failure 3:**
- First identified: 2026-12-17
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-17
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[2]/div[1]/div[1]/ul[2]/li[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-17
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[2]/div[1]/div[1]/ul[2]/li[2]/a[1]`

*... and 27 more failures for this rule*

#### Rule: [SIA-R113](https://alfa.siteimprove.com/rules/sia-r113)

**Failure 1:**
- First identified: 2026-12-17
- Message: Target has insufficient size and spacing
- XPath: `/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[3]/div[1]/div[1]/div[3]/div[1]/div[1]/div[4]/div[2]/div[2]/task-lists[1]/div[1]/p[3]/a[1]`

**Failure 2:**
- First identified: 2026-12-17
- Message: Target has insufficient size and spacing
- XPath: `/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[3]/div[1]/div[1]/div[3]/div[1]/div[1]/div[4]/div[2]/div[2]/task-lists[1]/div[1]/p[3]/a[2]`

#### Rule: [SIA-R14: The visible label text of an element is included in its accessible name](https://alfa.siteimprove.com/rules/sia-r14)
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-17
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The visible text content of the element is not included within its accessible name
- XPath: `/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[2]/div[1]/div[1]/ul[2]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-17
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The visible text content of the element is not included within its accessible name
- XPath: `/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[2]/div[1]/div[1]/ul[2]/li[2]/a[1]`

#### Rule: [SIA-R18: ARIA states and properties are allowed for the element on which they are specified](https://alfa.siteimprove.com/rules/sia-r18)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-17
- Message: The attribute is prohibited for the element on which it is specified
- XPath: `/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[3]/div[1]/div[1]/div[3]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/span[1]/@aria-label`

**Failure 2:**
- First identified: 2026-12-17
- Message: The attribute is prohibited for the element on which it is specified
- XPath: `/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[3]/div[1]/div[1]/div[3]/div[1]/div[1]/div[5]/div[2]/div[1]/div[1]/div[2]/span[1]/@aria-label`

#### Rule: [SIA-R68: Elements with an explicit ARIA role have the required owned/child elements](https://alfa.siteimprove.com/rules/sia-r68)
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-17
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The element owns no elements as required by its semantic role
- XPath: `/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[2]/div[1]/div[1]/ul[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-17
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[3]/div[1]/div[1]/div[2]/div[1]/div[2]/article[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-17
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[3]/div[1]/div[1]/div[3]/div[1]/div[1]/div[1]/div[2]/div[2]/task-lists[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-17
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[3]/div[1]/div[1]/div[3]/div[1]/div[1]/div[1]/div[2]/div[2]/task-lists[1]/div[1]/p[2]`

**Failure 4:**
- First identified: 2026-12-17
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[3]/div[1]/div[1]/div[3]/div[1]/div[1]/div[2]/div[2]/div[2]/task-lists[1]/div[1]/p[1]`

**Failure 5:**
- First identified: 2026-12-17
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[3]/div[1]/div[1]/div[3]/div[1]/div[1]/div[3]/div[2]/div[2]/task-lists[1]/div[1]/p[1]`

*... and 8 more failures for this rule*

#### Rule: [SIA-R80: Line heights of paragraphs of text are not defined using absolute units](https://alfa.siteimprove.com/rules/sia-r80)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-17
- Message: The line height is specified using an absolute unit
- XPath: `/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[1]/div[1]/p[1]`

## Detailed Failure Information (axe)

### https://www.atomica11y.com/demos/basic-inaccessible-webpage/

#### Rule: [page-has-heading-one](https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-17
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Page should contain a level-one heading
- HTML: `<html lang="en">`
- XPath: `html`

### https://www.atomica11y.com/demos/basic-accessible-webpage/

#### Rule: [aria-allowed-role](https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright)
**Impact**: minor

**Failure 1:**
- First identified: 2026-12-17
- Message: ARIA role should be appropriate for the element
- HTML: `<img src="/assets/images/icons/icon-pointer.svg" role="img" alt="" class="icon icon-large">`
- XPath: `.display-list:nth-child(1) > h3 > .icon-large[alt=""]`

**Failure 2:**
- First identified: 2026-12-17
- Message: ARIA role should be appropriate for the element
- HTML: `<img src="/assets/images/icons/icon-vision.svg" role="img" alt="" class="icon icon-large">`
- XPath: `.display-list:nth-child(2) > h3 > .icon-large[alt=""]`

**Failure 3:**
- First identified: 2026-12-17
- Message: ARIA role should be appropriate for the element
- HTML: `<img src="/assets/images/icons/icon-hearing.svg" role="img" alt="" class="icon icon-large">`
- XPath: `.display-list:nth-child(3) > h3 > .icon-large[alt=""]`

**Failure 4:**
- First identified: 2026-12-17
- Message: ARIA role should be appropriate for the element
- HTML: `<img src="/assets/images/icons/icon-brain.svg" role="img" alt="" class="icon icon-large">`
- XPath: `.display-list:nth-child(4) > h3 > .icon-large[alt=""]`

#### Rule: [page-has-heading-one](https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-17
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Page should contain a level-one heading
- HTML: `<html lang="en">`
- XPath: `html`

### https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71

#### Rule: [label-content-name-mismatch](https://dequeuniversity.com/rules/axe/4.14/label-content-name-mismatch?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) (Level A)

**Failure 1:**
- First identified: 2026-12-17
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a id="gist-star-button" href="/login?return_to=htt..." rel="nofollow" data-hydro-click="{"event_type":"authe..." data-hydro-click-hma...="76f648eb95bc231b8ad5..." aria-label="You must be signed i..." data-view-component="true" class="btn-with-count Butto..." ...>`
- XPath: `#gist-star-button`

**Failure 2:**
- First identified: 2026-12-17
- Message: Elements must have their visible text as part of their accessible name
- HTML: `<a id="gist-fork-button" href="/login?return_to=htt..." rel="nofollow" data-hydro-click="{"event_type":"authe..." data-hydro-click-hma...="6bb1e84760ec22fd1e5e..." aria-label="You must be signed i..." data-view-component="true" class="btn-with-count Butto..." ...>`
- XPath: `#gist-fork-button`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-17
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="https://www.atomica11y.com/demos/basic-inaccessible-webpage/" rel="nofollow">https://www.atomica11y.com/demos/basic-inaccessible-webpage/</a>`
- XPath: `p[dir="auto"]:nth-child(3) > a[rel="nofollow"]:nth-child(1)`

**Failure 2:**
- First identified: 2026-12-17
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="https://www.atomica11y.com/demos/basic-accessible-webpage/" rel="nofollow">https://www.atomica11y.com/demos/basic-accessible-webpage/</a>`
- XPath: `p[dir="auto"]:nth-child(3) > a[rel="nofollow"]:nth-child(3)`

**Failure 3:**
- First identified: 2026-12-17
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="https://discoverneptune.site/home/accessible.html" rel="nofollow">https://discoverneptune.site/home/accessible.html</a>`
- XPath: `#gistcomment-6024172 > .edit-comment-hide > task-lists > .comment-body.js-comment-body.soft-wrap > p[dir="auto"] > a[rel="nofollow"]:nth-child(3)`

**Failure 4:**
- First identified: 2026-12-17
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="https://discoverneptune.site/home/inaccessible.html" rel="nofollow">https://discoverneptune.site/home/inaccessible.html</a>`
- XPath: `a[rel="nofollow"]:nth-child(5)`

**Failure 5:**
- First identified: 2026-12-17
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="https://www.atomica11y.com/demos/basic-inaccessible-webpage/" rel="nofollow">https://www.atomica11y.com/demos/basic-inaccessible-webpage/</a>`
- XPath: `p[dir="auto"]:nth-child(3) > a[rel="nofollow"]:nth-child(1)`

*... and 3 more failures for this rule*


## Accessibility assessment coverage

**Automated accessibility findings are evidence, not proof of conformance.** Automated rules evaluate specific conditions and do not establish that a WCAG success criterion is met.

- Catalogue: `wcag-spine-2.2-2026-11-26`
- Conformance target: WCAG 2.2, Level AA
- Criteria with a mapped automated rule: 48 of 86
- Criteria where a rule produced a result: 20 of 86
- Criteria with no mapped automated rule: 38 of 86
- Criteria with a manual procedure: 39 of 86
- Criteria with a recorded human assessment: 0 in this report

No human assessment records are stored in the scan artifacts. The downloadable HTML report contains guided manual procedures and an assessment workspace that stores records in your browser or in a JSON file you export. Manual testing may also have been performed elsewhere and is not recorded here.

Limitations of this scan's automation:

- Equal Access records rule identifiers only for failures, so a rule's execution is unknown unless it failed.
- AccessLint failed on 1 page(s); its results are partial.
- Sa11y failed on 1 page(s); its results are partial.
- Frame and shadow-root coverage is bounded by each engine's own traversal. Findings inside frames may be attributed to the frame element in the top document.
- Every accepted page was scanned.

See the HTML report for the per-criterion coverage table and the manual assessment workspace.

## 🔗 Multi-engine evidence

Raw observations are never merged by this section. A correlated issue needs the same resolved target and a compatible failure mechanism.

- Raw engine observations: 297
- Correlated issues (2+ engines, same resolved target): 2
- Verified cross-engine equivalents: 0
- Equivalent but version-mismatched mappings: 2
- Inferred equivalents (no ACT mapping): 0
- Single-engine findings: 16
- Related but distinct findings: 0
- Target disagreements: 4
- Not comparable (different test conditions): 0
- Insufficient evidence (unresolved target or unmapped rule): 273

### Observations per page and engine

| Page | accesslint | alfa | axe | equalAccess | sa11y |
|:---|---:---:|---:|---:|---:|---:|
| https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 | 0 | 53 | 12 | 101 | 0 |
| https://www.atomica11y.com/demos/basic-inaccessible-webpage/ | 6 | 16 | 1 | 40 | 5 |
| https://www.atomica11y.com/demos/basic-accessible-webpage/ | 14 | 16 | 5 | 28 | 0 |

### Correlated findings

#### ACT 2ee8b8 — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71

- Target: `dom:v1:f1d74c5776e402bac191fb45ee1ab2d0528464f40751a46897024f8cc627717d:/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[2]/div[1]/div[1]/ul[2]/li[1]/a[1]` (resolved)
- Engines: ALFA, axe, Equal Access
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r14` | `/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[2]/div[1]/div[1]/ul[2]/li[1]/a[1]` | xpath-absolute | `report.json#/results/2/alfa/failures/34` |
| Equal Access | `label_name_visible` | `/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[2]/div[1]/div[1]/ul[2]/li[1]/a[1]` | xpath-absolute | `report.json#/results/2/equalAccess/failures/17` |
| axe | `label-content-name-mismatch` | `#gist-star-button` | css | `report.json#/results/2/axe/failures/0` |

#### ACT 2ee8b8 — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71

- Target: `dom:v1:f1d74c5776e402bac191fb45ee1ab2d0528464f40751a46897024f8cc627717d:/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[2]/div[1]/div[1]/ul[2]/li[2]/a[1]` (resolved)
- Engines: ALFA, axe, Equal Access
- ACT rules: 2ee8b8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r14` | `/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[2]/div[1]/div[1]/ul[2]/li[2]/a[1]` | xpath-absolute | `report.json#/results/2/alfa/failures/35` |
| axe | `label-content-name-mismatch` | `#gist-fork-button` | css | `report.json#/results/2/axe/failures/1` |
| Equal Access | `label_name_visible` | `/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[2]/div[1]/div[1]/ul[2]/li[2]/a[1]` | xpath-absolute | `report.json#/results/2/equalAccess/failures/19` |

### Single-engine findings

One engine reported each of these on a target no other engine reported at the same time. Silence is not a pass; these are review candidates, not confirmed misses.

- ACT 97a4e1 — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
  - Target: `dom:v1:f1d74c5776e402bac191fb45ee1ab2d0528464f40751a46897024f8cc627717d:/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[3]/div[1]/div[1]/div[3]/div[1]/div[1]/div[8]/div[2]/div[1]/div[1]/div[1]/details[1]/summary[1]`
  - Only engine: Equal Access (input_label_exists)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
- ACT 97a4e1 — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
  - Target: `dom:v1:f1d74c5776e402bac191fb45ee1ab2d0528464f40751a46897024f8cc627717d:/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[3]/div[1]/div[1]/div[3]/div[1]/div[1]/div[6]/div[2]/div[1]/div[1]/div[1]/details[1]/summary[1]`
  - Only engine: Equal Access (input_label_exists)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
- ACT 46ca7f — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
  - Target: `dom:v1:f1d74c5776e402bac191fb45ee1ab2d0528464f40751a46897024f8cc627717d:/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[3]/div[1]/div[1]/div[3]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/span[1]`
  - Only engine: Equal Access (aria_attribute_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
- ACT 97a4e1 — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
  - Target: `dom:v1:f1d74c5776e402bac191fb45ee1ab2d0528464f40751a46897024f8cc627717d:/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[3]/div[1]/div[1]/div[3]/div[1]/div[1]/div[1]/div[2]/div[1]/div[1]/div[1]/details[1]/summary[1]`
  - Only engine: Equal Access (input_label_exists)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
- ACT 97a4e1 — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
  - Target: `dom:v1:f1d74c5776e402bac191fb45ee1ab2d0528464f40751a46897024f8cc627717d:/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[3]/div[1]/div[1]/div[3]/div[1]/div[1]/div[4]/div[2]/div[1]/div[1]/div[1]/details[1]/summary[1]`
  - Only engine: Equal Access (input_label_exists)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
- Non-text content lacks a text alternative — https://www.atomica11y.com/demos/basic-accessible-webpage/
  - Target: `dom:v1:607b2c521b79dd9875de64ee7f55347f2260a80442e7e4acd4fdbea4d09b59e1:/html[1]/body[1]/div[1]/main[1]/div[3]/div[3]/h3[1]/img[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r2)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
- Non-text content lacks a text alternative — https://www.atomica11y.com/demos/basic-accessible-webpage/
  - Target: `dom:v1:607b2c521b79dd9875de64ee7f55347f2260a80442e7e4acd4fdbea4d09b59e1:/html[1]/body[1]/div[1]/main[1]/div[3]/div[4]/h3[1]/img[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r2)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
- Non-text content lacks a text alternative — https://www.atomica11y.com/demos/basic-accessible-webpage/
  - Target: `dom:v1:607b2c521b79dd9875de64ee7f55347f2260a80442e7e4acd4fdbea4d09b59e1:/html[1]/body[1]/div[1]/main[1]/div[3]/div[1]/h3[1]/img[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r2)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
- ACT 46ca7f — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
  - Target: `dom:v1:f1d74c5776e402bac191fb45ee1ab2d0528464f40751a46897024f8cc627717d:/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[3]/div[1]/div[1]/div[3]/div[1]/div[1]/div[5]/div[2]/div[1]/div[1]/div[2]/span[1]`
  - Only engine: Equal Access (aria_attribute_valid)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
- ACT 97a4e1 — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
  - Target: `dom:v1:f1d74c5776e402bac191fb45ee1ab2d0528464f40751a46897024f8cc627717d:/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[3]/div[1]/div[1]/div[3]/div[1]/div[1]/div[3]/div[2]/div[1]/div[1]/div[1]/details[1]/summary[1]`
  - Only engine: Equal Access (input_label_exists)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
- ACT bc4a75 — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
  - Target: `dom:v1:f1d74c5776e402bac191fb45ee1ab2d0528464f40751a46897024f8cc627717d:/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[2]/div[1]/div[1]/ul[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r68)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access.
- ACT 97a4e1 — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
  - Target: `dom:v1:f1d74c5776e402bac191fb45ee1ab2d0528464f40751a46897024f8cc627717d:/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[3]/div[1]/div[1]/div[3]/div[1]/div[1]/div[7]/div[2]/div[1]/div[1]/div[1]/details[1]/summary[1]`
  - Only engine: Equal Access (input_label_exists)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
- ACT 97a4e1 — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
  - Target: `dom:v1:f1d74c5776e402bac191fb45ee1ab2d0528464f40751a46897024f8cc627717d:/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[3]/div[1]/div[1]/div[3]/div[1]/div[1]/div[5]/div[2]/div[1]/div[1]/div[1]/details[1]/summary[1]`
  - Only engine: Equal Access (input_label_exists)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
- ACT 97a4e1 — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71
  - Target: `dom:v1:f1d74c5776e402bac191fb45ee1ab2d0528464f40751a46897024f8cc627717d:/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[3]/div[1]/div[1]/div[3]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[1]/details[1]/summary[1]`
  - Only engine: Equal Access (input_label_exists)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
- ACT 5effbb — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
  - Target: `dom:v1:33affb276b458e10e721e925dcd8b743b57596181802f0387069f500bf8a9c4a:/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access.
- Non-text content lacks a text alternative — https://www.atomica11y.com/demos/basic-accessible-webpage/
  - Target: `dom:v1:607b2c521b79dd9875de64ee7f55347f2260a80442e7e4acd4fdbea4d09b59e1:/html[1]/body[1]/div[1]/main[1]/div[3]/div[2]/h3[1]/img[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r2)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.

### Native rules without an ACT mapping

These rules cannot be compared across engines yet. An engine that stays silent on an unmapped rule is not evidence that it passed.

| Engine | Native rule | Observations |
|---|---|---:|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r111` | 46 |
| Equal Access | `element_attribute_deprecated` | 33 |
| Equal Access | `aria_role_valid` | 22 |
| Equal Access | `text_block_heading` | 16 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r73` | 15 |
| AccessLint | `aria/aria-allowed-role` | 13 |
| Equal Access | `style_focus_visible` | 12 |
| Equal Access | `aria_role_redundant` | 11 |
| Equal Access | `form_submit_button_exists` | 10 |
| Equal Access | `aria_form_label_unique` | 9 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r66` | 8 |
| axe | `target-size` | 8 |
| Equal Access | `aria_landmark_name_unique` | 8 |
| AccessLint | `text-alternatives/image-alt-words` | 5 |
| Equal Access | `element_tabbable_unobscured` | 5 |
| … | 22 more engine/rule pairs | |

### Target disagreements

- act:97a4e1 on https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71: 8 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:2ee8b8 on https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:46ca7f on https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- text-alternative on https://www.atomica11y.com/demos/basic-accessible-webpage/: 4 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.

### Related but distinct

No target had two different failure mechanisms reported.

## 🧪 ACT rule coverage

Grouped by W3C ACT rule, so engines can be compared on the same test. An engine that reports nothing is silent, not passing; single-engine findings are candidates for either a false positive or a missed detection and need review. Findings include observations whose target could not be resolved; the target count includes only resolved targets.

### [2ee8b8](https://www.w3.org/WAI/standards-guidelines/act/rules/2ee8b8/)

- W3C ACT rule: [2ee8b8](https://www.w3.org/WAI/standards-guidelines/act/rules/2ee8b8/)
- Engines mapped: axe, alfa, equalAccess
- Engines reporting: axe, alfa, equalAccess
- Findings: 8 across 2 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `label-content-name-mismatch` (verified) | 4 |
| alfa | `sia-r14` (verified) | 2 |
| equalAccess | `label_name_visible` (verified) | 2 |

### [97a4e1 — Button has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/97a4e1/)

- W3C ACT rule: [97a4e1](https://www.w3.org/WAI/standards-guidelines/act/rules/97a4e1/)
- WCAG: 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: equalAccess
- Silent but executed: axe, alfa (not a pass)
- Findings: 8 across 8 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-command-name` (verified), `button-name` (verified) | 0 |
| alfa | `sia-r12` (verified) | 0 |
| equalAccess | `input_label_exists` (verified) | 8 |
| accesslint | `labels-and-names/button-name` (verified) | 0 |
| sa11y | `BTN_EMPTY` (verified), `BTN_EMPTY_LABELLEDBY` (verified) | 0 |

### [e086e5 — Form field has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/e086e5/)

- W3C ACT rule: [e086e5](https://www.w3.org/WAI/standards-guidelines/act/rules/e086e5/)
- WCAG: 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: equalAccess
- Silent but executed: axe, alfa (not a pass)
- Findings: 8 across 8 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-input-field-name` (verified), `label` (verified), `select-name` (verified) | 0 |
| alfa | `sia-r8` (verified) | 0 |
| equalAccess | `input_label_exists` (verified) | 8 |
| accesslint | `labels-and-names/form-label` (verified) | 0 |

### [23a2a8 — Image has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/23a2a8/)

- W3C ACT rule: [23a2a8](https://www.w3.org/WAI/standards-guidelines/act/rules/23a2a8/) (proposed)
- WCAG: 1.1.1
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: alfa
- Silent but executed: axe, equalAccess (not a pass)
- Findings: 4 across 4 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `image-alt` (verified), `role-img-alt` (verified) | 0 |
| alfa | `sia-r2` (verified) | 4 |
| equalAccess | `img_alt_valid` (verified) | 0 |
| accesslint | `text-alternatives/img-alt` (verified) | 0 |
| sa11y | `ALT_UNPRONOUNCEABLE` (verified), `LINK_ALT_UNPRONOUNCEABLE` (verified), `MISSING_ALT` (verified), `MISSING_ALT_LINK` (verified), `MISSING_ALT_LINK_HAS_TEXT` (verified) | 0 |

### [5c01ea](https://www.w3.org/WAI/standards-guidelines/act/rules/5c01ea/)

- W3C ACT rule: [5c01ea](https://www.w3.org/WAI/standards-guidelines/act/rules/5c01ea/)
- Engines mapped: axe, alfa, equalAccess
- Engines reporting: alfa, equalAccess
- Silent but executed: axe (not a pass)
- Findings: 4 across 2 resolved target(s)
- Coverage: multiple-engines-with-silence — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-allowed-attr` (verified), `aria-prohibited-attr` (verified) | 0 |
| alfa | `sia-r18` (verified) | 2 |
| equalAccess | `aria_attribute_valid` (verified) | 2 |

### [46ca7f — Element marked as decorative is not exposed](https://www.w3.org/WAI/standards-guidelines/act/rules/46ca7f/)

- W3C ACT rule: [46ca7f](https://www.w3.org/WAI/standards-guidelines/act/rules/46ca7f/) (proposed)
- WCAG: 1.1.1
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: equalAccess
- Silent but executed: axe, alfa (not a pass)
- Findings: 2 across 2 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `presentation-role-conflict` (verified) | 0 |
| alfa | `sia-r86` (verified) | 0 |
| equalAccess | `aria_attribute_valid` (verified) | 2 |
| accesslint | `aria/presentation-role-conflict` (verified) | 0 |

### [kb1m8s](https://www.w3.org/WAI/standards-guidelines/act/rules/kb1m8s/)

- W3C ACT rule: [kb1m8s](https://www.w3.org/WAI/standards-guidelines/act/rules/kb1m8s/)
- Engines mapped: alfa
- Engines reporting: alfa
- Findings: 2 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| alfa | `sia-r18` (verified) | 2 |

### [5effbb — Link in context is descriptive](https://www.w3.org/WAI/standards-guidelines/act/rules/5effbb/)

- W3C ACT rule: [5effbb](https://www.w3.org/WAI/standards-guidelines/act/rules/5effbb/) (proposed)
- WCAG: 2.4.4
- Engines mapped: sa11y
- Engines reporting: sa11y
- Findings: 1 across 1 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| sa11y | `LINK_STOPWORD` (verified) | 1 |

### [bc4a75](https://www.w3.org/WAI/standards-guidelines/act/rules/bc4a75/)

- W3C ACT rule: [bc4a75](https://www.w3.org/WAI/standards-guidelines/act/rules/bc4a75/)
- Engines mapped: axe, alfa
- Engines reporting: alfa
- Silent but executed: axe (not a pass)
- Findings: 1 across 1 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-required-children` (verified) | 0 |
| alfa | `sia-r68` (verified) | 1 |
