# Scan Report: Complete audit - Atomic Accessibility Accessible

- Issue: https://github.com/mgifford/open-scans/issues/498
- Submitted by: scheduled-scan
- Scanned at: 2026-12-24T11:35:17.375Z
- Engines requested: all supported engines
- Engines executed: axe, ALFA, Equal Access, AccessLint, Sa11y
- Observed engine versions: axe 4.14.0, ALFA 0.84.2, Equal Access 4.0.30, AccessLint 0.17.0, Sa11y 5.1.0
## What these findings are

Automated findings are potential accessibility issues, not a complete assessment of WCAG conformance.
More reported findings do not necessarily indicate better testing. Some findings require human review,
and some may be advisories or incorrect results.

- Engine observations: 63
- Unique reported occurrences: 63
- Unique remediation opportunities: 19
- Reported potential failures: 63
- Advisories: 0
- Findings needing review: 0
- Unresolved observations: 59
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

- Scan duration: 0.4 minutes
- Total URLs submitted: 1
- Accepted public URLs: 1
- Rejected URLs: 0
- 🎨 **Accessibility personalization (CSS media queries):**
  - 🌙 Dark mode: None of the scanned URLs support `prefers-color-scheme: dark`
  - ⚡ Reduced motion: None of the scanned URLs support `prefers-reduced-motion: reduce`
  - 🔍 High contrast: None of the scanned URLs support `prefers-contrast: more`
  - 🖥️ Forced colors: None of the scanned URLs support `forced-colors: active`
  - 🪟 Reduced transparency: None of the scanned URLs support `prefers-reduced-transparency: reduce`
- ALFA outcomes: 286 passed, 16 failed, 59 cantTell, 48 inapplicable
- axe outcomes: 300 passed, 5 failed, 37 cantTell, 45 inapplicable
- Equal Access outcomes: 1100 passed, 28 failed (28 unique, 0 duplicate), 9 cantTell, 0 inapplicable
- AccessLint outcomes: 80 passed, 14 failed (14 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- Sa11y outcomes: 7 passed, 0 failed (0 unique, 0 duplicate), 18 warnings, 0 cantTell, 0 inapplicable
- Native warnings (not counted as WCAG failures): IMAGE_DECORATIVE (13), CONTRAST_WARNING (4), HEADING_MISSING_ONE (1)
- Reflow risk outcomes (WCAG 1.4.10, indicator only — not a conformance verdict): 1 failed, 0 potential, 0 passed, 0 cantTell, 0 not executed
- Semantica11y outcomes (semantic HTML/ARIA suggestions, kept separate from WCAG violation counts): 0 errors, 2 warnings, 0 suggestions, 0 not executed
- Repeated observations within one engine: 0 (never merged across engines)
- Raw engine observations retained: 63
- Observations with unresolved or ambiguous targets: 0
- Correlated issues (2+ engines, same resolved target): 0 (0 ACT-verified, 0 inferred)
- Single-engine findings: 4; target disagreements: 1
- Related but distinct: 0; not comparable: 0

## 🔄 Changes Since Last Scan

- 🆕 **1 new unique issue(s)** detected for the first time in this scan
- ✅ **261 previously-tracked issue(s)** not detected in this scan (not necessarily resolved — see below)

### 🆕 New Issues

- **A11Y-3cd5ec1d** `rule:reflow-risk|light` (reflowRisk) — https://www.atomica11y.com/demos/basic-accessible-webpage/

### ✅ Not Observed in This Scan

_Absence from this scan is not proof of resolution — the page may not have loaded, the rule may not have run, or the element may have moved. Retest and verify before closing the tracked issue._

- **A11Y-b25b8002** `page-has-heading-one` (axe) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-e9a9f44e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-ace75312** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-9b108b24** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-c41c4c48** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-6fc651f1** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-4091ebb0** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-e86ef6e7** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-9de06150** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-9eb4dac5** `https://alfa.siteimprove.com/rules/sia-r59` (alfa) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-8124fa69** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-3e853021** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-e1332d88** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-de0abf56** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-9d2df120** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-829a657e** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-17b47b23** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-a74ac49b** `element_attribute_deprecated` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-25fea0b2** `style_color_misuse` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-690f0686** `element_attribute_deprecated` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-46a46167** `style_highcontrast_visible` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-08fa075f** `aria_content_in_landmark` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-96ef3522** `element_tabbable_unobscured` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-b2607eeb** `style_background_decorative` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-77f0b8d7** `text_block_heading` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-0a229f4f** `widget_tabbable_exists` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-81e952ad** `text_block_heading` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-bfde4de1** `img_alt_misuse` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-9682aa4c** `aria_role_redundant` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-70684df9** `img_alt_misuse` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-4f0212d2** `aria_role_redundant` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-84f4bf49** `img_alt_misuse` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-541f8f94** `aria_role_redundant` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-dcecfc52** `img_alt_misuse` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-02aad0a4** `aria_role_redundant` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-136d2eaa** `text_block_heading` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-ddaf476a** `text_block_heading` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-5f775854** `application_content_accessible` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-138ac229** `aria_application_labelled` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-5485b0aa** `text_block_heading` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-4947fec7** `application_content_accessible` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-85d06e3e** `aria_application_labelled` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-1c3a390c** `text_block_heading` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-2c92b319** `application_content_accessible` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-7cb7b6fe** `aria_application_labelled` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-d272aa85** `text_block_heading` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-509f43e3** `application_content_accessible` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-9696914a** `aria_application_labelled` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-2d8bb568** `text_block_heading` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-0a02e107** `form_submit_button_exists` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-9d6c8c77** `text_block_heading` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-55b109fd** `text_block_heading` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-5e27a98d** `text_block_heading` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-29cad8c2** `text_block_heading` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-39d5a54a** `text_block_heading` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-e3033332** `text_block_heading` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-955aded9** `text_block_heading` (equalAccess) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-97ff11f2** `text-alternatives/image-alt-words` (accesslint) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-43a2c472** `text-alternatives/image-alt-words` (accesslint) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-2d72efd2** `text-alternatives/image-alt-words` (accesslint) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-0b9b8b30** `text-alternatives/image-alt-words` (accesslint) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-9924e74b** `text-alternatives/image-alt-words` (accesslint) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-c1b4f074** `navigable/page-has-heading-one` (accesslint) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-5f8d60f6** `LINK_STOPWORD` (sa11y) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-be688778** `ALT_FILE_EXT` (sa11y) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-39da03a6** `ALT_FILE_EXT` (sa11y) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-577c9320** `ALT_FILE_EXT` (sa11y) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-c7705b77** `ALT_FILE_EXT` (sa11y) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-5d5e16e5** `aria-landmarks` (semantica11y) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-aa0ddab1** `aria-landmarks` (semantica11y) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-d938d355** `aria-landmarks` (semantica11y) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-9d0dce93** `aria-landmarks` (semantica11y) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-75496b0a** `heading-hierarchy` (semantica11y) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-abab5c3e** `aria-expanded` (semantica11y) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-bca010f5** `aria-structure` (semantica11y) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-eec5ccd9** `aria-structure` (semantica11y) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-4846ad73** `aria-structure` (semantica11y) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-0b488f01** `aria-structure` (semantica11y) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-3baae3d0** `native-label` (semantica11y) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-85aaffac** `missing-key-landmark` (semantica11y) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/ — last seen 2026-12-17
- **A11Y-693c9105** `label-content-name-mismatch` (axe) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-53827c3a** `label-content-name-mismatch` (axe) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-f9df5561** `target-size` (axe) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-253d00c0** `target-size` (axe) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-00901186** `target-size` (axe) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-3ddeaf34** `target-size` (axe) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-0b4aa33e** `target-size` (axe) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-f1e56b44** `target-size` (axe) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-f76d4d6b** `target-size` (axe) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-db027731** `target-size` (axe) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-5672920d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-847877c2** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-e0b1692d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-0447f985** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-6f2c8e62** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-def33e98** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-f9d2e3d1** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-878bd182** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-b091787d** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-aa5d125e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-eddb59ee** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-9bec6a11** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-f53be776** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-7d4b0b61** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-773bd427** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-6d987066** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-52c04524** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-b7c1b8da** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-1afa136f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-8a299974** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-9e16fe65** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-f2addcbe** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-63290982** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-aecc578e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-b71a4898** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-ef50511a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-b94e0bf3** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-b2cf04ab** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-163a577f** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-6386190a** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-2c75e0e8** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-54871af8** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-2e92fc3a** `https://alfa.siteimprove.com/rules/sia-r113` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-3919bfc9** `https://alfa.siteimprove.com/rules/sia-r113` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-759bc5e0** `https://alfa.siteimprove.com/rules/sia-r14` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-45a3870b** `https://alfa.siteimprove.com/rules/sia-r14` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-ea9e9923** `https://alfa.siteimprove.com/rules/sia-r18` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-5c5ead4b** `https://alfa.siteimprove.com/rules/sia-r18` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-0280a7c0** `https://alfa.siteimprove.com/rules/sia-r68` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-73de3e01** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-4254d108** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-0b68964f** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-4dbf3bb9** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-f6383710** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-d85dbb01** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-428d4c5a** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-d69e499a** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-200e77bd** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-05908d01** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-057dfc82** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-4e11d98c** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-81b8dce5** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-4b2bdace** `https://alfa.siteimprove.com/rules/sia-r80` (alfa) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-a10e9602** `style_color_misuse` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-b1d28381** `style_highcontrast_visible` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-2f1d5a3e** `element_attribute_deprecated` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-d35f1903** `element_attribute_deprecated` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-a2bd1bb6** `element_attribute_deprecated` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-34e5252c** `element_attribute_deprecated` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-86f1e0a1** `element_attribute_deprecated` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-ba49cd4d** `aria_content_in_landmark` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-9ec19347** `element_tabbable_unobscured` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-9f698901** `element_attribute_deprecated` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-b3981944** `element_attribute_deprecated` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-d4488ed6** `aria_form_label_unique` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-5da62c15** `input_label_visible` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-2d90c355** `style_focus_visible` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-2a454e56** `input_label_visible` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-5925dfe9** `element_attribute_deprecated` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-a0ccb99c** `aria_child_valid` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-0d54b818** `label_name_visible` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-b38db045** `element_attribute_deprecated` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-f2aa4e2d** `label_name_visible` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-cb3ac82e** `element_attribute_deprecated` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-30433e61** `style_focus_visible` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-3f3d82ea** `element_attribute_deprecated` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-5841e4ed** `style_focus_visible` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-2f59f934** `element_attribute_deprecated` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-c68d0ac8** `style_focus_visible` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-3c5443e2** `element_attribute_deprecated` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-615045e4** `style_focus_visible` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-acb454a0** `element_attribute_deprecated` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-559157f7** `style_focus_visible` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-008d1b7c** `element_attribute_deprecated` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-2b1c460c** `input_label_visible` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-8e9d8026** `element_id_unique` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-464fd64d** `style_focus_visible` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-bad9384b** `element_attribute_deprecated` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-6936f953** `style_focus_visible` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-eb1d175d** `style_focus_visible` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-86ec1ddf** `element_attribute_deprecated` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-9d0cac11** `element_tabbable_role_valid` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-d523c145** `style_focus_visible` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-82f5edab** `element_attribute_deprecated` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-17680ed1** `element_tabbable_unobscured` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-45b4e1e2** `element_tabbable_unobscured` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-d3c7c4df** `element_attribute_deprecated` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-44eecb50** `aria_role_valid` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-f8885bb9** `input_label_exists` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-55908fdf** `element_attribute_deprecated` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-fe3e0b4b** `form_submit_button_exists` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-63be0c0f** `aria_form_label_unique` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-5a19a8aa** `aria_landmark_name_unique` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-c38ceefb** `aria_role_valid` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-d328813b** `input_label_exists` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-3242ee29** `element_attribute_deprecated` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-5cff4108** `aria_attribute_valid` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-0cf17277** `form_submit_button_exists` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-ec413be3** `aria_form_label_unique` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-a5f9f95b** `aria_landmark_name_unique` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-2d166991** `aria_role_valid` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-b009e00b** `input_label_exists` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-39f2060f** `element_attribute_deprecated` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-fdcbadbe** `form_submit_button_exists` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-1433f4bb** `aria_form_label_unique` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-a6022f18** `aria_landmark_name_unique` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-c04b3716** `aria_role_valid` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-e76b263b** `element_attribute_deprecated` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-29dbea4d** `aria_role_valid` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-1ebff28d** `input_label_exists` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-52d89dc6** `element_attribute_deprecated` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-f6199f48** `form_submit_button_exists` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-66c56974** `aria_form_label_unique` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-129a9712** `aria_landmark_name_unique` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-c99a5c09** `aria_role_valid` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-da0e4929** `input_label_exists` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-fbf1af42** `element_attribute_deprecated` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-aa8ed3be** `aria_attribute_valid` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-0e55b6c8** `blockquote_cite_exists` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-f76e55cc** `form_submit_button_exists` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-ddd4151e** `aria_form_label_unique` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-98e5f9f5** `aria_landmark_name_unique` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-79569633** `aria_role_valid` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-4bac9b55** `input_label_exists` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-652a0c1a** `element_attribute_deprecated` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-968f0579** `form_submit_button_exists` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-60602780** `aria_form_label_unique` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-3cfccb99** `aria_landmark_name_unique` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-f455f816** `aria_role_valid` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-1aefe603** `input_label_exists` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-ae7b5658** `element_attribute_deprecated` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-1ffc4337** `form_submit_button_exists` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-6dc8377a** `aria_form_label_unique` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-c972cd5c** `aria_landmark_name_unique` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-57169262** `aria_role_valid` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-902b208b** `input_label_exists` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-e4d02fca** `element_attribute_deprecated` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-62e7b28d** `form_submit_button_exists` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-39104ed9** `aria_form_label_unique` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-6a19cdd7** `aria_landmark_name_unique` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-fea83371** `aria_role_redundant` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-5d74b5b5** `element_attribute_deprecated` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-49ee6a57** `style_focus_visible` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-9f16f9eb** `style_focus_visible` (equalAccess) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-2a3d9b4c** `aria-landmarks` (semantica11y) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-81dab525** `aria-landmarks` (semantica11y) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-f9699439** `aria-landmarks` (semantica11y) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-d353a7c7** `aria-actions` (semantica11y) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-62319bf6** `aria-actions` (semantica11y) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-f36e7687** `aria-actions` (semantica11y) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-64f1a46c** `aria-expanded` (semantica11y) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-b5f91bdf** `aria-expanded` (semantica11y) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-7119b970** `aria-expanded` (semantica11y) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-e0b832a8** `missing-role-action` (semantica11y) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-600193e3** `missing-role-action` (semantica11y) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-340748d0** `missing-role-action` (semantica11y) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-25c67aff** `native-label` (semantica11y) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-271a71d4** `native-label` (semantica11y) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-db265959** `native-label` (semantica11y) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-7589fbbb** `native-label` (semantica11y) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-91107ab3** `native-label` (semantica11y) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17

## 🎯 Pages with Most Errors

Focus your efforts on these pages to make the biggest impact. Scanner columns show raw failures; the Total column remains unique across the active scanners.

| Page | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Total Unique | Page Title |
|---|---:|---:|---:|---:|---:|---|
| [View Page](https://www.atomica11y.com/demos/basic-accessible-webpage/) | 5 | 16 | 28 | 14 | **63** | Basic web page demo                  - [Updated 2026] Atomic Accessibility |

## 🧭 Reflow Risk (WCAG 1.4.10)

Page-level indicator: resizes to 320 CSS pixels wide and checks for horizontal overflow. This is a risk indicator, not a conformance verdict — see [Behavioral Accessibility Automation](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md) for what it can and cannot detect.

| Page | Result | Details | Page Title |
|---|---|---|---|
| [View Page](https://www.atomica11y.com/demos/basic-accessible-webpage/) | failed | Horizontal overflow detected: 24px of content overflowed the viewport at 320px width | Basic web page demo                  - [Updated 2026] Atomic Accessibility |

## 🏷️ Semantic HTML & ARIA (Semantica11y)

Checks for non-semantic HTML and ARIA usage with suggestions for semantic improvements. These are suggestions, not WCAG conformance failures — see [semantica11y](https://npm.im/semantica11y) for the rule set.

| Page | Errors | Warnings | Suggestions | Corroborated | Page Title |
|---|---|---|---|---|---|
| [View Page](https://www.atomica11y.com/demos/basic-accessible-webpage/) | 0 | 2 | 0 | - | Basic web page demo                  - [Updated 2026] Atomic Accessibility |

## 🔧 Most Common Issues (ALFA)

These ALFA accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| [SIA-R111](https://alfa.siteimprove.com/rules/sia-r111): Interactive elements have a sufficient target size | **1** of 1 | [View Rule](https://alfa.siteimprove.com/rules/sia-r111) |
| [SIA-R2](https://alfa.siteimprove.com/rules/sia-r2): Images have an accessible name or are marked as decorative | **1** of 1 | [View Rule](https://alfa.siteimprove.com/rules/sia-r2) |
| [SIA-R57](https://alfa.siteimprove.com/rules/sia-r57): Visible text content on the page is contained within a landmark region | **1** of 1 | [View Rule](https://alfa.siteimprove.com/rules/sia-r57) |
| [SIA-R61](https://alfa.siteimprove.com/rules/sia-r61): The first heading in the document is a level 1 heading | **1** of 1 | [View Rule](https://alfa.siteimprove.com/rules/sia-r61) |
| [SIA-R66](https://alfa.siteimprove.com/rules/sia-r66): Text has enhanced contrast with its background | **1** of 1 | [View Rule](https://alfa.siteimprove.com/rules/sia-r66) |
| [SIA-R73](https://alfa.siteimprove.com/rules/sia-r73): Paragraphs of text have a line height that is not too small | **1** of 1 | [View Rule](https://alfa.siteimprove.com/rules/sia-r73) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue.


## 🔧 Most Common Issues (axe)

These axe accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| aria-allowed-role | **1** of 1 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/aria-allowed-role) |
| page-has-heading-one | **1** of 1 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/page-has-heading-one) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue. Consider fixing the most common issues first for maximum impact.

> 🤖 **Future Enhancement**: This report will soon include AI-powered fix suggestions for authenticated GitHub users (opt-in only, no auto-run AI).

## 🔍 Cross-Page Patterns: Common HTML Issues

These HTML patterns cause the same accessibility errors across multiple pages. **Fix the pattern once in your codebase to fix it everywhere!**

✅ No recurring HTML patterns found across multiple pages. Each issue appears to be page-specific.

## 🧭 Pattern and Container Inventory

**66 unique patterns** across 1 page(s) and 66 occurrence(s). Container categories are selector-derived candidates, not component ownership.

Locator coverage: 63 pattern(s) with selectors, 0 mixed, 2 HTML-only, 1 with no locator.

| Category | Unique patterns | Occurrences | Pages |
|---|---:|---:|---:|
| Document/page-level | 6 | 6 | 1 |
| Headings | 8 | 8 | 1 |
| Images | 9 | 9 | 1 |
| Links | 4 | 4 | 1 |
| Main content | 29 | 29 | 1 |
| Navigation | 7 | 7 | 1 |
| Unassigned | 3 | 3 | 1 |

### Patterns by container

| Container | Rule | Engine | Occurrences | Pages | Pattern ID |
|---|---|---|---:|---:|---|
| Document/page-level (document) | page-has-heading-one | axe-core | 1 | 1 | A11Y-PAT-01B82E5F6AA5 |
| Images (image) | aria/aria-allowed-role | AccessLint | 1 | 1 | A11Y-PAT-05DF393A53BF |
| Headings (heading) | aria/aria-allowed-role | AccessLint | 1 | 1 | A11Y-PAT-06E54EB7F827 |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 1 | 1 | A11Y-PAT-165B50FE3FEE |
| Main content (main) | aria_role_redundant | IBM Equal Access | 1 | 1 | A11Y-PAT-19A68F6EE28D |
| Images (image) | aria/aria-allowed-role | AccessLint | 1 | 1 | A11Y-PAT-19C07460211D |
| Headings (heading) | aria-allowed-role | axe-core | 1 | 1 | A11Y-PAT-1CF0BA1104FE |
| Document/page-level (document) | style_highcontrast_visible | IBM Equal Access | 1 | 1 | A11Y-PAT-1E88CE6ED3F3 |
| Headings (heading) | aria-allowed-role | axe-core | 1 | 1 | A11Y-PAT-1F10F940619C |
| Main content (main) | text_block_heading | IBM Equal Access | 1 | 1 | A11Y-PAT-1FEFC1F06B91 |
| Images (image) | aria/aria-allowed-role | AccessLint | 1 | 1 | A11Y-PAT-27A0F5C5B9DA |
| Main content (main) | aria_role_valid | IBM Equal Access | 1 | 1 | A11Y-PAT-2C76BAB38D14 |
| Main content (main) | aria_role_redundant | IBM Equal Access | 1 | 1 | A11Y-PAT-2CC91E5AB829 |
| Main content (main) | aria_role_valid | IBM Equal Access | 1 | 1 | A11Y-PAT-2EBE12313B50 |
| Main content (main) | aria_role_valid | IBM Equal Access | 1 | 1 | A11Y-PAT-308CA7F1C38B |
| Main content (main) | aria_role_valid | IBM Equal Access | 1 | 1 | A11Y-PAT-323DBDC83F45 |
| Main content (main) | aria_role_valid | IBM Equal Access | 1 | 1 | A11Y-PAT-341009C11DA7 |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 1 | 1 | A11Y-PAT-37F9AE203D62 |
| Main content (main) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 1 | 1 | A11Y-PAT-391838F033EA |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 1 | 1 | A11Y-PAT-3B87C82206ED |

_Showing the first 20 of 66 patterns; see `patterns.csv` for all rows._


## Editorial, semantic and usability advisories

Native engine warnings that need human judgment. They are not WCAG failures or remediation opportunities.

| Rule | Engine | Instances |
| --- | --- | ---: |
| IMAGE_DECORATIVE | Sa11y | 13 |
| CONTRAST_WARNING | Sa11y | 4 |
| HEADING_MISSING_ONE | Sa11y | 1 |
## 📊 Detailed Results

Complete scan results for all tested pages:

| Submitted URL | Final URL | Status | HTTP | Redirected | Time (ms) | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Duplicates | Notes |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| https://www.atomica11y.com/demos/basic-accessible-webpage/ | https://www.atomica11y.com/demos/basic-accessible-webpage/ | OK | 200 | no | 21148 | 5 | 16 | 28 | 14 | 0 | Basic web page demo                  - [Updated 2026] Atomic Accessibility |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R2 (Images have an accessible name or are marked as decorative), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R61 (The first heading in the document is a level 1 heading), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-allowed-role, page-has-heading-one |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, aria_role_redundant, aria_role_valid, element_attribute_deprecated, element_tabbable_unobscured, form_submit_button_exists, style_background_decorative, style_color_misuse, style_highcontrast_visible, text_block_heading |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: aria/aria-allowed-role, navigable/page-has-heading-one |

## Detailed Failure Information (ALFA)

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

## Detailed Failure Information (axe)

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

- Equal Access records rule identifiers only for failures, so a rule's execution is unknown unless it failed.
- AccessLint records rule identifiers only for failures, so a rule's execution is unknown unless it failed.
- Sa11y records rule identifiers only for failures, so a rule's execution is unknown unless it failed.
- Frame and shadow-root coverage is bounded by each engine's own traversal. Findings inside frames may be attributed to the frame element in the top document.
- Every accepted page was scanned.

See the HTML report for the per-criterion coverage table and the manual assessment workspace.

## 🔗 Multi-engine evidence

Raw observations are never merged by this section. A correlated issue needs the same resolved target and a compatible failure mechanism.

- Raw engine observations: 63
- Correlated issues (2+ engines, same resolved target): 0
- Verified cross-engine equivalents: 0
- Equivalent but version-mismatched mappings: 0
- Inferred equivalents (no ACT mapping): 0
- Single-engine findings: 4
- Related but distinct findings: 0
- Target disagreements: 1
- Not comparable (different test conditions): 0
- Insufficient evidence (unresolved target or unmapped rule): 59

### Observations per page and engine

| Page | accesslint | alfa | axe | equalAccess |
|:---|---:---:|---:|---:|---:|
| https://www.atomica11y.com/demos/basic-accessible-webpage/ | 14 | 16 | 5 | 28 |

### Correlated findings

No two engines reported the same failure mechanism on the same resolved target in this scan.

### Single-engine findings

One engine reported each of these on a target no other engine reported at the same time. Silence is not a pass; these are review candidates, not confirmed misses.

- Non-text content lacks a text alternative — https://www.atomica11y.com/demos/basic-accessible-webpage/
  - Target: `dom:v1:607b2c521b79dd9875de64ee7f55347f2260a80442e7e4acd4fdbea4d09b59e1:/html[1]/body[1]/div[1]/main[1]/div[3]/div[3]/h3[1]/img[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r2)
  - Mapped to the same ACT rule but silent here: axe, Equal Access, AccessLint, Sa11y — a candidate for review.
- Non-text content lacks a text alternative — https://www.atomica11y.com/demos/basic-accessible-webpage/
  - Target: `dom:v1:607b2c521b79dd9875de64ee7f55347f2260a80442e7e4acd4fdbea4d09b59e1:/html[1]/body[1]/div[1]/main[1]/div[3]/div[4]/h3[1]/img[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r2)
  - Mapped to the same ACT rule but silent here: axe, Equal Access, AccessLint, Sa11y — a candidate for review.
- Non-text content lacks a text alternative — https://www.atomica11y.com/demos/basic-accessible-webpage/
  - Target: `dom:v1:607b2c521b79dd9875de64ee7f55347f2260a80442e7e4acd4fdbea4d09b59e1:/html[1]/body[1]/div[1]/main[1]/div[3]/div[1]/h3[1]/img[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r2)
  - Mapped to the same ACT rule but silent here: axe, Equal Access, AccessLint, Sa11y — a candidate for review.
- Non-text content lacks a text alternative — https://www.atomica11y.com/demos/basic-accessible-webpage/
  - Target: `dom:v1:607b2c521b79dd9875de64ee7f55347f2260a80442e7e4acd4fdbea4d09b59e1:/html[1]/body[1]/div[1]/main[1]/div[3]/div[2]/h3[1]/img[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r2)
  - Mapped to the same ACT rule but silent here: axe, Equal Access, AccessLint, Sa11y — a candidate for review.

### Native rules without an ACT mapping

These rules cannot be compared across engines yet. An engine that stays silent on an unmapped rule is not evidence that it passed.

| Engine | Native rule | Observations |
|---|---|---:|
| AccessLint | `aria/aria-allowed-role` | 13 |
| Equal Access | `aria_role_valid` | 13 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r111` | 7 |
| Equal Access | `aria_role_redundant` | 6 |
| axe | `aria-allowed-role` | 4 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r66` | 2 |
| Equal Access | `element_attribute_deprecated` | 2 |
| AccessLint | `navigable/page-has-heading-one` | 1 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r57` | 1 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r61` | 1 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r73` | 1 |
| axe | `page-has-heading-one` | 1 |
| Equal Access | `aria_content_in_landmark` | 1 |
| Equal Access | `element_tabbable_unobscured` | 1 |
| Equal Access | `form_submit_button_exists` | 1 |
| … | 4 more engine/rule pairs | |

### Target disagreements

- text-alternative on https://www.atomica11y.com/demos/basic-accessible-webpage/: 4 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.

### Related but distinct

No target had two different failure mechanisms reported.

## 🧪 ACT rule coverage

Grouped by W3C ACT rule, so engines can be compared on the same test. An engine that reports nothing is silent, not passing; single-engine findings are candidates for either a false positive or a missed detection and need review. Findings include observations whose target could not be resolved; the target count includes only resolved targets.

### [23a2a8 — Image has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/23a2a8/)

- W3C ACT rule: [23a2a8](https://www.w3.org/WAI/standards-guidelines/act/rules/23a2a8/) (proposed)
- WCAG: 1.1.1
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: alfa
- Silent but executed: axe, equalAccess, accesslint, sa11y (not a pass)
- Findings: 4 across 4 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `image-alt` (verified), `role-img-alt` (verified) | 0 |
| alfa | `sia-r2` (verified) | 4 |
| equalAccess | `img_alt_valid` (verified) | 0 |
| accesslint | `text-alternatives/img-alt` (verified) | 0 |
| sa11y | `ALT_UNPRONOUNCEABLE` (verified), `LINK_ALT_UNPRONOUNCEABLE` (verified), `MISSING_ALT` (verified), `MISSING_ALT_LINK` (verified), `MISSING_ALT_LINK_HAS_TEXT` (verified) | 0 |

## 🕓 Changes since the previous comparable run

- Comparability: comparable-with-unknown-conditions
- Condition uncertainty: one execution has no recorded scan context
- Condition uncertainty: engine versions are not recorded in both executions

- Previous correlated issues: 2
- Current correlated issues: 0
- Persisting: 0
- Changed evidence (same page element, document changed): 0
- Newly observed: 0
- Not observed in this run: 2 (this is not the same as fixed)

### Not observed in this run

These findings were correlated previously and are absent now. Absence can come from a page change, an engine change, a mapping change or an execution-condition change; it does not by itself mean the problem was fixed.

- act:2ee8b8 — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 (`dom:v1:49315ec1c79c996414cafab9ac67b1c2428a3a7c977948b79bfbaac755e125dc:/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[2]/div[1]/div[1]/ul[2]/li[1]/a[1]`)
- act:2ee8b8 — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 (`dom:v1:49315ec1c79c996414cafab9ac67b1c2428a3a7c977948b79bfbaac755e125dc:/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[2]/div[1]/div[1]/ul[2]/li[2]/a[1]`)
