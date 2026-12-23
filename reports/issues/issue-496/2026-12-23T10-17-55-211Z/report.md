# Scan Report: Complete audit - Acme Widgets

- Issue: https://github.com/mgifford/open-scans/issues/496
- Submitted by: scheduled-scan
- Scanned at: 2026-12-23T10:17:27.669Z
- Engines requested: all supported engines
- Engines executed: axe, ALFA, Equal Access, AccessLint, Sa11y
- Observed engine versions: axe 4.14.0, ALFA 0.84.2, Equal Access 4.0.30, AccessLint 0.17.0, Sa11y 5.1.0
## What these findings are

Automated findings are potential accessibility issues, not a complete assessment of WCAG conformance.
More reported findings do not necessarily indicate better testing. Some findings require human review,
and some may be advisories or incorrect results.

- Engine observations: 729
- Unique reported occurrences: 729
- Unique remediation opportunities: 98
- Reported potential failures: 729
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

- Scan duration: 4.7 minutes
- Total URLs submitted: 10
- Accepted public URLs: 10
- Rejected URLs: 0
- 🎨 **Accessibility personalization (CSS media queries):**
  - 🌙 Dark mode: None of the scanned URLs support `prefers-color-scheme: dark`
  - ⚡ Reduced motion: None of the scanned URLs support `prefers-reduced-motion: reduce`
  - 🔍 High contrast: None of the scanned URLs support `prefers-contrast: more`
  - 🖥️ Forced colors: None of the scanned URLs support `forced-colors: active`
  - 🪟 Reduced transparency: None of the scanned URLs support `prefers-reduced-transparency: reduce`
- ALFA outcomes: 1934 passed, 443 failed, 20 cantTell, 603 inapplicable
- axe outcomes: 1816 passed, 67 failed, 2 cantTell, 619 inapplicable
- Equal Access outcomes: 4532 passed, 140 failed (140 unique, 0 duplicate), 75 cantTell, 0 inapplicable
- AccessLint outcomes: 891 passed, 49 failed (49 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- Sa11y outcomes: 1 passed, 30 failed (30 unique, 0 duplicate), 23 warnings, 0 cantTell, 0 inapplicable
- Native warnings (not counted as WCAG failures): LABELS_PLACEHOLDER (16), LINK_IMAGE_ALT (3), QA_UNDERLINE (2), QA_FAKE_LIST (1), SUS_ALT (1)
- Reflow risk outcomes (WCAG 1.4.10, indicator only — not a conformance verdict): 6 failed, 0 potential, 4 passed, 0 cantTell, 0 not executed
- Semantica11y outcomes (semantic HTML/ARIA suggestions, kept separate from WCAG violation counts): 27 errors, 15 warnings, 12 suggestions, 0 not executed
- Repeated observations within one engine: 0 (never merged across engines)
- Raw engine observations retained: 729
- Observations with unresolved or ambiguous targets: 0
- Correlated issues (2+ engines, same resolved target): 31 (0 ACT-verified, 0 inferred)
- Single-engine findings: 20; target disagreements: 6
- Related but distinct: 2; not comparable: 0

## 🔄 Changes Since Last Scan

- 🆕 **776 new unique issue(s)** detected for the first time in this scan

### 🆕 New Issues

- **A11Y-b87d25cc** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/
- **A11Y-60c2723f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/
- **A11Y-5042937f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/
- **A11Y-c1a8a140** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/
- **A11Y-1a7bb1c4** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/
- **A11Y-3d45611e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/
- **A11Y-b4a8f0bf** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/
- **A11Y-635ba9ff** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/
- **A11Y-b89c413f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/
- **A11Y-20a571bf** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/
- **A11Y-fa357c1a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/
- **A11Y-9035f851** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/
- **A11Y-e538c255** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/
- **A11Y-2c8c76cc** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/
- **A11Y-36835956** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/
- **A11Y-c7918ef8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/
- **A11Y-a3ca4b7e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/
- **A11Y-e80b4eab** `rule:https://alfa.siteimprove.com/rules/sia-r78|light` (alfa) — https://fyvr.net/
- **A11Y-596885dc** `rule:style_color_misuse|light` (equalAccess) — https://fyvr.net/
- **A11Y-10b72804** `rule:style_highcontrast_visible|light` (equalAccess) — https://fyvr.net/
- **A11Y-749a0e30** `rule:text_sensory_misuse|light` (equalAccess) — https://fyvr.net/
- **A11Y-2688da44** `rule:aria-landmarks|light` (semantica11y) — https://fyvr.net/
- **A11Y-98faff6b** `rule:missing-key-landmark|light` (semantica11y) — https://fyvr.net/
- **A11Y-c0ea32a2** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/index.html
- **A11Y-73badb39** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/index.html
- **A11Y-a0f14385** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/index.html
- **A11Y-880e6ca0** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/index.html
- **A11Y-e0e10026** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/index.html
- **A11Y-a5f881ed** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/index.html
- **A11Y-1f0a73d2** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/index.html
- **A11Y-360ae2b7** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/index.html
- **A11Y-731fb373** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/index.html
- **A11Y-cc651cf9** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/index.html
- **A11Y-ff263a29** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/index.html
- **A11Y-dc4b634f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/index.html
- **A11Y-25896370** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/index.html
- **A11Y-9ff4d718** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/index.html
- **A11Y-90d4a754** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/index.html
- **A11Y-fa228f4f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/index.html
- **A11Y-85956c86** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/index.html
- **A11Y-5d947672** `rule:https://alfa.siteimprove.com/rules/sia-r78|light` (alfa) — https://fyvr.net/index.html
- **A11Y-60c13f4f** `rule:style_color_misuse|light` (equalAccess) — https://fyvr.net/index.html
- **A11Y-9d90d4d3** `rule:style_highcontrast_visible|light` (equalAccess) — https://fyvr.net/index.html
- **A11Y-b366cbaa** `rule:text_sensory_misuse|light` (equalAccess) — https://fyvr.net/index.html
- **A11Y-9813b838** `rule:aria-landmarks|light` (semantica11y) — https://fyvr.net/index.html
- **A11Y-ea09ee3e** `rule:missing-key-landmark|light` (semantica11y) — https://fyvr.net/index.html
- **A11Y-8aa8b1d8** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-4e6f7186** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-0cb09495** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-a7102f99** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-41239b1c** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-56133766** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-8044289a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-7d0f4e30** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-c15aa97d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-65226250** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-fc3d27e1** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-85a00a71** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-e84b9962** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-189a1de6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-0e2ffe2e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-74154b54** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-354ecaae** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-76242424** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-ff47accd** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-561c4ca8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-1987b627** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-a702e1fc** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-6d7d7672** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-6a3008f7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-8665beef** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-1d973f43** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-1b0b5145** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-39ee84c2** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-98b8e00c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-2b85a72c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-7209cc3e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-46d9945d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-8002d196** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-64940d03** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-a8be0c69** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-99b3c75c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-b9b3ecd7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-be1b7ea8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-00f1cbc5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-32e6eca0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-091bcba2** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-0f63a3eb** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-3b419e6d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-11f966b5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-1ac0e94f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-70b584eb** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-0f05b121** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-bfbe2be0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-b735006a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-ea6b3ada** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-0f51dbb0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-e3b12063** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-ac80505b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-393c99f3** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-9cd040b9** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-14b55a5d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-6572d130** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-good.html
- **A11Y-178e2264** `rule:style_color_misuse|light` (equalAccess) — https://fyvr.net/data-good.html
- **A11Y-469aefb8** `rule:style_highcontrast_visible|light` (equalAccess) — https://fyvr.net/data-good.html
- **A11Y-dfbc93fe** `rule:text_sensory_misuse|light` (equalAccess) — https://fyvr.net/data-good.html
- **A11Y-04941c37** `rule:text_sensory_misuse|light` (equalAccess) — https://fyvr.net/data-good.html
- **A11Y-f455c9fa** `rule:aria_keyboard_handler_exists|light` (equalAccess) — https://fyvr.net/data-good.html
- **A11Y-8f3135cd** `rule:widget_tabbable_exists|light` (equalAccess) — https://fyvr.net/data-good.html
- **A11Y-8ce95e1a** `rule:aria-landmarks|light` (semantica11y) — https://fyvr.net/data-good.html
- **A11Y-db5f8549** `rule:aria-structure|light` (semantica11y) — https://fyvr.net/data-good.html
- **A11Y-6aa282b3** `rule:aria-structure|light` (semantica11y) — https://fyvr.net/data-good.html
- **A11Y-5c25a889** `rule:missing-key-landmark|light` (semantica11y) — https://fyvr.net/data-good.html
- **A11Y-26e27fb4** `rule:reflow-risk|light` (reflowRisk) — https://fyvr.net/data-good.html
- **A11Y-4a4e4c62** `rule:region|light` (axe) — https://fyvr.net/data-bad.html
- **A11Y-55ba2312** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-16e8074a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-dfdf0b6e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-191693a9** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-5babf979** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-b974a909** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-7f6ee97f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-c4cc0406** `rule:https://alfa.siteimprove.com/rules/sia-r57|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-6fd2a0bb** `rule:https://alfa.siteimprove.com/rules/sia-r57|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-7669e33b** `rule:https://alfa.siteimprove.com/rules/sia-r57|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-289b840a** `rule:https://alfa.siteimprove.com/rules/sia-r57|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-df47b89c** `rule:https://alfa.siteimprove.com/rules/sia-r57|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-01dc3366** `rule:https://alfa.siteimprove.com/rules/sia-r57|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-8237c9a7** `rule:https://alfa.siteimprove.com/rules/sia-r57|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-1592f312** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-f1475c55** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-19cb3ba1** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-a8827a64** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-bb9d4e31** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-993f2901** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-9d06bee5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-ea8ebff7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-3218f835** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-bd0f7bae** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-558dd82c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-0e97b689** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-e5405a19** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-6d807164** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-7c569f15** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-ec8ba43b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-2ef99aca** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-9fc8c7a4** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-bc8a1dd0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-47679053** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-0eb05dd4** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-6c0519db** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-1df88316** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-b2ff65e0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-2722fc35** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-1c3e6376** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-f50c9b2f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-8f661883** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-8c24a5b9** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-567bd1da** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-8f88f1cd** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-c0fbe19e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-9b2a5460** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-ab77eb4b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-93de423b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-6ee0055a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-32da8ffb** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-6fa17b13** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-5263473c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-6a238394** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-2b350158** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-cd65cf10** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-b5460d1a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-7e35dfd4** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-5ca432e7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-298b223b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-63020fdf** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-c0512451** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-ef7de568** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-95b3f4aa** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-e566eeff** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-fca96fb7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-91681ca7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-37980d83** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-8f84849b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-ec509028** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-4ef093bb** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-2bee5fbf** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/data-bad.html
- **A11Y-e0b37693** `rule:style_color_misuse|light` (equalAccess) — https://fyvr.net/data-bad.html
- **A11Y-ec912188** `rule:style_highcontrast_visible|light` (equalAccess) — https://fyvr.net/data-bad.html
- **A11Y-17bf5134** `rule:aria_content_in_landmark|light` (equalAccess) — https://fyvr.net/data-bad.html
- **A11Y-6dbfac9f** `rule:aria_content_in_landmark|light` (equalAccess) — https://fyvr.net/data-bad.html
- **A11Y-18c53ad5** `rule:aria_content_in_landmark|light` (equalAccess) — https://fyvr.net/data-bad.html
- **A11Y-3995e55f** `rule:aria_content_in_landmark|light` (equalAccess) — https://fyvr.net/data-bad.html
- **A11Y-fed2b06b** `rule:aria_content_in_landmark|light` (equalAccess) — https://fyvr.net/data-bad.html
- **A11Y-78f8fa6d** `rule:aria_content_in_landmark|light` (equalAccess) — https://fyvr.net/data-bad.html
- **A11Y-722b98ac** `rule:aria_content_in_landmark|light` (equalAccess) — https://fyvr.net/data-bad.html
- **A11Y-e06a3dbe** `rule:aria_content_in_landmark|light` (equalAccess) — https://fyvr.net/data-bad.html
- **A11Y-360435cb** `rule:text_sensory_misuse|light` (equalAccess) — https://fyvr.net/data-bad.html
- **A11Y-51485883** `rule:text_sensory_misuse|light` (equalAccess) — https://fyvr.net/data-bad.html
- **A11Y-cd288dfa** `rule:table_headers_exists|light` (equalAccess) — https://fyvr.net/data-bad.html
- **A11Y-48c60c47** `rule:table_headers_related|light` (equalAccess) — https://fyvr.net/data-bad.html
- **A11Y-88a87647** `rule:tables_missing_headings|light` (sa11y) — https://fyvr.net/data-bad.html
- **A11Y-33653040** `rule:missing-key-landmark|light` (semantica11y) — https://fyvr.net/data-bad.html
- **A11Y-f09d0138** `rule:reflow-risk|light` (reflowRisk) — https://fyvr.net/data-bad.html
- **A11Y-2cbd07cf** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-fd368b27** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-5689da9c** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-d3bfb7df** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-04168dd7** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-26cdad4b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-a3a04589** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-ed66a70f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-67dd53cd** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-e4e46ac4** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-ac734818** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-99eb4519** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-22762395** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-959184ad** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-8fb48f56** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-10cd7569** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-dc81b60f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-9506f107** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-5981fb78** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-a3de9ed4** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-3f9e55f7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-0ae8cd54** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-7747135e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-0b910faf** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-0b3013ce** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-c89f923c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-1272f3e7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-9e06e8d2** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-cd6bea77** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-76af9abf** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-ad088d4b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-83df2046** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-b1ffb1d4** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-116d8a9b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-0e27b8cd** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-4b055224** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-8ef7ff37** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-3f46f21f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-0fa9ccfa** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-115ec3be** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-5d71072d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-5f9fb57a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-dfaffd27** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-03fcd62e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-f0fc7769** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-fedd0bc1** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-a80a1991** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-057a5b93** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-82e94b2c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-ce3bed59** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-e55bf3de** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-1c464838** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-80e4320d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-good.html
- **A11Y-4cce7bf7** `rule:style_color_misuse|light` (equalAccess) — https://fyvr.net/content-good.html
- **A11Y-ee931679** `rule:style_highcontrast_visible|light` (equalAccess) — https://fyvr.net/content-good.html
- **A11Y-5bc99c81** `rule:element_attribute_deprecated|light` (equalAccess) — https://fyvr.net/content-good.html
- **A11Y-5a87147f** `rule:aria-landmarks|light` (semantica11y) — https://fyvr.net/content-good.html
- **A11Y-e008c994** `rule:missing-key-landmark|light` (semantica11y) — https://fyvr.net/content-good.html
- **A11Y-6c585a80** `rule:reflow-risk|light` (reflowRisk) — https://fyvr.net/content-good.html
- **A11Y-fc24e54b** `wcag:wcag244+wcag412|light` (axe) — https://fyvr.net/content-bad.html
- **A11Y-abd77587** `rule:aria-allowed-role|light` (axe) — https://fyvr.net/content-bad.html
- **A11Y-8b4fbe17** `wcag:wcag222|light` (axe) — https://fyvr.net/content-bad.html
- **A11Y-29b3b8d3** `wcag:wcag143|light` (axe) — https://fyvr.net/content-bad.html
- **A11Y-7fb6ca6b** `wcag:wcag242|light` (axe) — https://fyvr.net/content-bad.html
- **A11Y-a6a3eb67** `rule:heading-order|light` (axe) — https://fyvr.net/content-bad.html
- **A11Y-50883e50** `rule:heading-order|light` (axe) — https://fyvr.net/content-bad.html
- **A11Y-d38322c2** `wcag:wcag311|light` (axe) — https://fyvr.net/content-bad.html
- **A11Y-1ff3bd1e** `wcag:wcag111|light` (axe) — https://fyvr.net/content-bad.html
- **A11Y-aab0d1e9** `wcag:wcag111|light` (axe) — https://fyvr.net/content-bad.html
- **A11Y-ed4cae2c** `wcag:wcag111+wcag412|light` (axe) — https://fyvr.net/content-bad.html
- **A11Y-0a8003c2** `wcag:wcag244+wcag412|light` (axe) — https://fyvr.net/content-bad.html
- **A11Y-17e3de97** `wcag:wcag244+wcag412|light` (axe) — https://fyvr.net/content-bad.html
- **A11Y-473ac6ab** `wcag:wcag131|light` (axe) — https://fyvr.net/content-bad.html
- **A11Y-5512ea33** `wcag:wcag131|light` (axe) — https://fyvr.net/content-bad.html
- **A11Y-f23b4ae4** `wcag:wcag131|light` (axe) — https://fyvr.net/content-bad.html
- **A11Y-2f1bb757** `wcag:wcag131|light` (axe) — https://fyvr.net/content-bad.html
- **A11Y-07a62fc6** `wcag:wcag131|light` (axe) — https://fyvr.net/content-bad.html
- **A11Y-5559a777** `wcag:wcag131|light` (axe) — https://fyvr.net/content-bad.html
- **A11Y-47d16804** `wcag:wcag131|light` (axe) — https://fyvr.net/content-bad.html
- **A11Y-60b0a9fe** `wcag:wcag222|light` (axe) — https://fyvr.net/content-bad.html
- **A11Y-8e6598a6** `rule:region|light` (axe) — https://fyvr.net/content-bad.html
- **A11Y-a693d069** `rule:https://alfa.siteimprove.com/rules/sia-r1|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-b8b2b0d4** `rule:https://alfa.siteimprove.com/rules/sia-r11|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-2848bea3** `rule:https://alfa.siteimprove.com/rules/sia-r11|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-c30310cb** `rule:https://alfa.siteimprove.com/rules/sia-r11|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-396bbef0** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-e7ebf34d** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-7c8c0a1b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-9c373b53** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-f6d4c4fa** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-f6033ecc** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-a8d28a9b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-9898cfd6** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-587c0f63** `rule:https://alfa.siteimprove.com/rules/sia-r2|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-748dbb21** `rule:https://alfa.siteimprove.com/rules/sia-r2|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-c59bf01f** `rule:https://alfa.siteimprove.com/rules/sia-r28|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-9c2756ce** `rule:https://alfa.siteimprove.com/rules/sia-r4|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-e39121d8** `rule:https://alfa.siteimprove.com/rules/sia-r42|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-615f3860** `rule:https://alfa.siteimprove.com/rules/sia-r42|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-06ca264d** `rule:https://alfa.siteimprove.com/rules/sia-r42|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-f57f53d1** `rule:https://alfa.siteimprove.com/rules/sia-r42|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-0e68df78** `rule:https://alfa.siteimprove.com/rules/sia-r42|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-2dca71a4** `rule:https://alfa.siteimprove.com/rules/sia-r42|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-79f425b1** `rule:https://alfa.siteimprove.com/rules/sia-r42|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-3ab8eff0** `rule:https://alfa.siteimprove.com/rules/sia-r53|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-8cba1f14** `rule:https://alfa.siteimprove.com/rules/sia-r53|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-13045ac2** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-83960877** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-de1ce3e7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-b3eaba70** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-9d453021** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-dc7c8086** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-e4fdd84f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-565e9fc0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-ab385c75** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-a482b9f9** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-75634183** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-3b76a1c9** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-9a0d35e4** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-1f85ab51** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-19e41756** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-f89ca1a4** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-1714f8fc** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-3b0f1e2b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-a4f98a4c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-dcd041d9** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-1fcbae0d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-fa182f4a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-d3c78daa** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-a8b424f9** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-c6435270** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-bebbf561** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-793c458e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-e5a3cc04** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-5da3d952** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-08b22f22** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-c290beef** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-a2a251ab** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-3d5ef544** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-2d0ed674** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-472bf9c6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-c5ca258b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-cfb650b7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-797ac13f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-8e11f3c3** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-fe784224** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-40593ac5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-f61c11e6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-d206e559** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-b64bd00e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-707aedf7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-f95394b8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-b4cd18a1** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-b5aa7628** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-ee98327a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-60e0c577** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-28e38e29** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-c4af95ab** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-2bb05163** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-e6ca4ca7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-8bce675f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-cee7ef67** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-46aa2335** `rule:https://alfa.siteimprove.com/rules/sia-r69|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-37b3ce9f** `rule:https://alfa.siteimprove.com/rules/sia-r70|light` (alfa) — https://fyvr.net/content-bad.html
- **A11Y-27d38f3a** `rule:html_lang_exists|light` (equalAccess) — https://fyvr.net/content-bad.html
- **A11Y-d6a081a3** `rule:page_title_exists|light` (equalAccess) — https://fyvr.net/content-bad.html
- **A11Y-8854bd44** `rule:style_color_misuse|light` (equalAccess) — https://fyvr.net/content-bad.html
- **A11Y-8dc4961c** `rule:style_highcontrast_visible|light` (equalAccess) — https://fyvr.net/content-bad.html
- **A11Y-1e352fe4** `rule:aria_content_in_landmark|light` (equalAccess) — https://fyvr.net/content-bad.html
- **A11Y-ac9ea5ab** `rule:aria_role_valid|light` (equalAccess) — https://fyvr.net/content-bad.html
- **A11Y-f5568edc** `rule:img_alt_valid|light` (equalAccess) — https://fyvr.net/content-bad.html
- **A11Y-20780325** `rule:element_attribute_deprecated|light` (equalAccess) — https://fyvr.net/content-bad.html
- **A11Y-72b125d0** `rule:a_text_purpose|light` (equalAccess) — https://fyvr.net/content-bad.html
- **A11Y-595d4b17** `rule:aria_eventhandler_role_valid|light` (equalAccess) — https://fyvr.net/content-bad.html
- **A11Y-50310376** `rule:imagebutton_alt_exists|light` (equalAccess) — https://fyvr.net/content-bad.html
- **A11Y-1bd2bc00** `rule:element_tabbable_unobscured|light` (equalAccess) — https://fyvr.net/content-bad.html
- **A11Y-8205da13** `rule:input_label_visible|light` (equalAccess) — https://fyvr.net/content-bad.html
- **A11Y-5c48e87f** `rule:list_markup_review|light` (equalAccess) — https://fyvr.net/content-bad.html
- **A11Y-525509c4** `rule:imagemap_alt_exists|light` (equalAccess) — https://fyvr.net/content-bad.html
- **A11Y-c527652d** `rule:img_alt_valid|light` (equalAccess) — https://fyvr.net/content-bad.html
- **A11Y-7f9c4677** `rule:area_alt_exists|light` (equalAccess) — https://fyvr.net/content-bad.html
- **A11Y-fc27cbac** `rule:element_tabbable_visible|light` (equalAccess) — https://fyvr.net/content-bad.html
- **A11Y-32a0a2f9** `rule:a_text_purpose|light` (equalAccess) — https://fyvr.net/content-bad.html
- **A11Y-5d93b3f8** `rule:element_tabbable_visible|light` (equalAccess) — https://fyvr.net/content-bad.html
- **A11Y-ed55acfe** `rule:a_text_purpose|light` (equalAccess) — https://fyvr.net/content-bad.html
- **A11Y-476963ce** `rule:text_contrast_sufficient|light` (equalAccess) — https://fyvr.net/content-bad.html
- **A11Y-688cf605** `rule:list_markup_review|light` (equalAccess) — https://fyvr.net/content-bad.html
- **A11Y-4ed65a0f** `rule:text_block_heading|light` (equalAccess) — https://fyvr.net/content-bad.html
- **A11Y-f8291f21** `rule:text_block_heading|light` (equalAccess) — https://fyvr.net/content-bad.html
- **A11Y-2e82cbd3** `rule:blink_elem_deprecated|light` (equalAccess) — https://fyvr.net/content-bad.html
- **A11Y-122f138b** `rule:element_attribute_deprecated|light` (equalAccess) — https://fyvr.net/content-bad.html
- **A11Y-19cb9d75** `rule:text_block_heading|light` (equalAccess) — https://fyvr.net/content-bad.html
- **A11Y-0b2f7edf** `rule:element_attribute_deprecated|light` (equalAccess) — https://fyvr.net/content-bad.html
- **A11Y-54f178a5** `rule:marquee_elem_avoid|light` (equalAccess) — https://fyvr.net/content-bad.html
- **A11Y-6c645e40** `rule:text-alternatives/img-alt|light` (accesslint) — https://fyvr.net/content-bad.html
- **A11Y-acb39275** `rule:text-alternatives/img-alt|light` (accesslint) — https://fyvr.net/content-bad.html
- **A11Y-fce00b4a** `rule:text-alternatives/input-image-alt|light` (accesslint) — https://fyvr.net/content-bad.html
- **A11Y-00a04209** `rule:text-alternatives/area-alt|light` (accesslint) — https://fyvr.net/content-bad.html
- **A11Y-eb38ecf0** `rule:distinguishable/color-contrast|light` (accesslint) — https://fyvr.net/content-bad.html
- **A11Y-dc1b147b** `rule:enough-time/blink|light` (accesslint) — https://fyvr.net/content-bad.html
- **A11Y-190247d0** `rule:enough-time/marquee|light` (accesslint) — https://fyvr.net/content-bad.html
- **A11Y-278f51a7** `rule:navigable/document-title|light` (accesslint) — https://fyvr.net/content-bad.html
- **A11Y-d1c7d236** `rule:navigable/heading-order|light` (accesslint) — https://fyvr.net/content-bad.html
- **A11Y-e7224476** `rule:navigable/heading-order|light` (accesslint) — https://fyvr.net/content-bad.html
- **A11Y-bc705c74** `rule:navigable/link-name|light` (accesslint) — https://fyvr.net/content-bad.html
- **A11Y-ba3bc0f9** `rule:navigable/link-name|light` (accesslint) — https://fyvr.net/content-bad.html
- **A11Y-9a5ed4fa** `rule:readable/html-has-lang|light` (accesslint) — https://fyvr.net/content-bad.html
- **A11Y-fe9616ee** `rule:aria/aria-allowed-role|light` (accesslint) — https://fyvr.net/content-bad.html
- **A11Y-b1fc51a4** `rule:heading_skipped_level|light` (sa11y) — https://fyvr.net/content-bad.html
- **A11Y-f99fd557** `rule:heading_skipped_level|light` (sa11y) — https://fyvr.net/content-bad.html
- **A11Y-aadcc13c** `rule:link_empty_no_label|light` (sa11y) — https://fyvr.net/content-bad.html
- **A11Y-24950c9d** `rule:link_empty|light` (sa11y) — https://fyvr.net/content-bad.html
- **A11Y-0959a414** `rule:missing_alt|light` (sa11y) — https://fyvr.net/content-bad.html
- **A11Y-4ba82054** `rule:link_image_no_alt_text|light` (sa11y) — https://fyvr.net/content-bad.html
- **A11Y-ce9a5e0d** `rule:missing_alt|light` (sa11y) — https://fyvr.net/content-bad.html
- **A11Y-e771a66c** `rule:labels_missing_image_input|light` (sa11y) — https://fyvr.net/content-bad.html
- **A11Y-1d90f878** `rule:meta_lang|light` (sa11y) — https://fyvr.net/content-bad.html
- **A11Y-73b6e2af** `rule:meta_title|light` (sa11y) — https://fyvr.net/content-bad.html
- **A11Y-6b29b4c5** `rule:contrast_error|light` (sa11y) — https://fyvr.net/content-bad.html
- **A11Y-696f03a1** `rule:missing-form-labels|light` (semantica11y) — https://fyvr.net/content-bad.html
- **A11Y-66fa173c** `rule:heading-hierarchy|light` (semantica11y) — https://fyvr.net/content-bad.html
- **A11Y-62b69ba4** `rule:heading-hierarchy|light` (semantica11y) — https://fyvr.net/content-bad.html
- **A11Y-52390fb7** `rule:missing-role-action|light` (semantica11y) — https://fyvr.net/content-bad.html
- **A11Y-cd79fccd** `rule:image-alt|light` (semantica11y) — https://fyvr.net/content-bad.html
- **A11Y-3b6e1c9b** `rule:missing-key-landmark|light` (semantica11y) — https://fyvr.net/content-bad.html
- **A11Y-f1e5ecf5** `rule:reflow-risk|light` (reflowRisk) — https://fyvr.net/content-bad.html
- **A11Y-76f6c016** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-31f1c28c** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-87aebc81** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-02a43c6e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-53aee9c1** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-1d80ad2c** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-a4e84eca** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-6e753e4e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-98fd0c88** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-7c140d83** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-1c508527** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-e99353ec** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-4945f2e9** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-a914eb28** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-a08dc1c1** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-2f97ada0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-1200a36c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-17dad7cd** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-60a8560b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-0073e136** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-fcc80157** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-573af304** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-53e51b9f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-8a1546a2** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-ed0a63eb** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-6942d895** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-b86beaf1** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-9b060d1a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-89899fcf** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-8c54d641** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-1ddd0c50** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-d095b141** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-fcb013d9** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-aa848c55** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-82ed9d08** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-2b816aa6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-a92a74b2** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-5a91af41** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-1f5425bf** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-ee9b4d5a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-1bfa38d2** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-43f72451** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-1ade4159** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-ba778ba6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-df50534d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-973a77d3** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-1e30f28c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-75f3974b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-74a721f1** `rule:https://alfa.siteimprove.com/rules/sia-r78|light` (alfa) — https://fyvr.net/apply.html
- **A11Y-a8638d62** `rule:style_color_misuse|light` (equalAccess) — https://fyvr.net/apply.html
- **A11Y-aef700bd** `rule:style_highcontrast_visible|light` (equalAccess) — https://fyvr.net/apply.html
- **A11Y-bbe9776b** `rule:style_focus_visible|light` (equalAccess) — https://fyvr.net/apply.html
- **A11Y-215591a1** `rule:style_focus_visible|light` (equalAccess) — https://fyvr.net/apply.html
- **A11Y-e5ee5ea7** `rule:style_focus_visible|light` (equalAccess) — https://fyvr.net/apply.html
- **A11Y-3f0fe8b9** `rule:style_focus_visible|light` (equalAccess) — https://fyvr.net/apply.html
- **A11Y-d4013060** `rule:style_focus_visible|light` (equalAccess) — https://fyvr.net/apply.html
- **A11Y-f6c607bd** `rule:style_focus_visible|light` (equalAccess) — https://fyvr.net/apply.html
- **A11Y-6f0aee5a** `rule:style_focus_visible|light` (equalAccess) — https://fyvr.net/apply.html
- **A11Y-4943dce2** `rule:input_label_visible|light` (equalAccess) — https://fyvr.net/apply.html
- **A11Y-506647e8** `rule:style_focus_visible|light` (equalAccess) — https://fyvr.net/apply.html
- **A11Y-8605267f** `rule:style_focus_visible|light` (equalAccess) — https://fyvr.net/apply.html
- **A11Y-ddb1a623** `rule:style_focus_visible|light` (equalAccess) — https://fyvr.net/apply.html
- **A11Y-e645d775** `rule:style_focus_visible|light` (equalAccess) — https://fyvr.net/apply.html
- **A11Y-a4d847bd** `rule:style_focus_visible|light` (equalAccess) — https://fyvr.net/apply.html
- **A11Y-05a40f3e** `rule:style_focus_visible|light` (equalAccess) — https://fyvr.net/apply.html
- **A11Y-873f60f0** `rule:input_label_visible|light` (equalAccess) — https://fyvr.net/apply.html
- **A11Y-76c32a36** `rule:style_focus_visible|light` (equalAccess) — https://fyvr.net/apply.html
- **A11Y-7e89240d** `rule:style_focus_visible|light` (equalAccess) — https://fyvr.net/apply.html
- **A11Y-dbc0af22** `rule:style_focus_visible|light` (equalAccess) — https://fyvr.net/apply.html
- **A11Y-2fe9a927** `rule:style_focus_visible|light` (equalAccess) — https://fyvr.net/apply.html
- **A11Y-04d3467b** `rule:aria-landmarks|light` (semantica11y) — https://fyvr.net/apply.html
- **A11Y-a95e2a37** `rule:missing-key-landmark|light` (semantica11y) — https://fyvr.net/apply.html
- **A11Y-e053fe49** `rule:reflow-risk|light` (reflowRisk) — https://fyvr.net/apply.html
- **A11Y-3d762f29** `wcag:wcag412|light` (axe) — https://fyvr.net/apply-bad.html
- **A11Y-0f683aaa** `rule:aria-allowed-role|light` (axe) — https://fyvr.net/apply-bad.html
- **A11Y-0e3ab209** `wcag:wcag412|light` (axe) — https://fyvr.net/apply-bad.html
- **A11Y-63c3202f** `wcag:wcag412|light` (axe) — https://fyvr.net/apply-bad.html
- **A11Y-760fe3e2** `wcag:wcag412|light` (axe) — https://fyvr.net/apply-bad.html
- **A11Y-b7017c81** `wcag:wcag412|light` (axe) — https://fyvr.net/apply-bad.html
- **A11Y-48671ee2** `wcag:wcag412|light` (axe) — https://fyvr.net/apply-bad.html
- **A11Y-1d51e8f3** `wcag:wcag412|light` (axe) — https://fyvr.net/apply-bad.html
- **A11Y-13fb7e0e** `wcag:wcag412|light` (axe) — https://fyvr.net/apply-bad.html
- **A11Y-a88fad1e** `wcag:wcag412|light` (axe) — https://fyvr.net/apply-bad.html
- **A11Y-9d745b53** `wcag:wcag412|light` (axe) — https://fyvr.net/apply-bad.html
- **A11Y-d298a8bf** `wcag:wcag412|light` (axe) — https://fyvr.net/apply-bad.html
- **A11Y-9a915234** `wcag:wcag412|light` (axe) — https://fyvr.net/apply-bad.html
- **A11Y-58d2d877** `wcag:wcag412|light` (axe) — https://fyvr.net/apply-bad.html
- **A11Y-0073c627** `wcag:wcag412|light` (axe) — https://fyvr.net/apply-bad.html
- **A11Y-2be70a8d** `wcag:wcag412|light` (axe) — https://fyvr.net/apply-bad.html
- **A11Y-4a1d0125** `wcag:wcag412|light` (axe) — https://fyvr.net/apply-bad.html
- **A11Y-534b8c45** `wcag:wcag131|light` (axe) — https://fyvr.net/apply-bad.html
- **A11Y-64602e2f** `wcag:wcag131|light` (axe) — https://fyvr.net/apply-bad.html
- **A11Y-d7976f50** `wcag:wcag131|light` (axe) — https://fyvr.net/apply-bad.html
- **A11Y-8dfebb22** `wcag:wcag131|light` (axe) — https://fyvr.net/apply-bad.html
- **A11Y-5b72a107** `wcag:wcag131|light` (axe) — https://fyvr.net/apply-bad.html
- **A11Y-01bdc80c** `wcag:wcag131|light` (axe) — https://fyvr.net/apply-bad.html
- **A11Y-a0c568a0** `wcag:wcag131|light` (axe) — https://fyvr.net/apply-bad.html
- **A11Y-d822423d** `wcag:wcag144|light` (axe) — https://fyvr.net/apply-bad.html
- **A11Y-ff550bda** `rule:region|light` (axe) — https://fyvr.net/apply-bad.html
- **A11Y-82300cab** `wcag:wcag412|light` (axe) — https://fyvr.net/apply-bad.html
- **A11Y-359ec38d** `wcag:wcag412|light` (axe) — https://fyvr.net/apply-bad.html
- **A11Y-62746a63** `rule:https://alfa.siteimprove.com/rules/sia-r110|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-c60f9ece** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-72074c97** `rule:https://alfa.siteimprove.com/rules/sia-r18|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-6fccc17a** `rule:https://alfa.siteimprove.com/rules/sia-r19|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-244e2cbe** `rule:https://alfa.siteimprove.com/rules/sia-r20|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-26bab664** `rule:https://alfa.siteimprove.com/rules/sia-r21|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-f17516c3** `rule:https://alfa.siteimprove.com/rules/sia-r47|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-b356c531** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-13fb4ee8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-842d0d52** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-009a7c4a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-d39c6523** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-6a02581d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-ece2d22e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-34379279** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-f6bd5b02** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-857d41d5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-c09c9a30** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-a351d1b9** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-42294bf7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-19e208c4** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-4d8f88b7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-be3ee9b4** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-7dd78602** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-c876ac2f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-2e7db08d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-d6b24a6c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-9b7bb583** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-299b726d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-ade9a464** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-5c8212fb** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-67fc8f20** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-78f65d63** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-943f127b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-da3c4422** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-39b32cad** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-3fbde0c7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-21d4d4d7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-3b1755d5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-5dc825da** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-53b18b2d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-192c545b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-e2f353ab** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-3a02915c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-58e4d3f3** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-d0b18cda** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-31324ee1** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-845f7992** `rule:https://alfa.siteimprove.com/rules/sia-r78|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-1d04ba39** `rule:https://alfa.siteimprove.com/rules/sia-r8|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-d43444ea** `rule:https://alfa.siteimprove.com/rules/sia-r8|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-826a40b8** `rule:https://alfa.siteimprove.com/rules/sia-r8|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-6d0aa222** `rule:https://alfa.siteimprove.com/rules/sia-r8|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-d6b3fe12** `rule:https://alfa.siteimprove.com/rules/sia-r8|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-ffb4d6ef** `rule:https://alfa.siteimprove.com/rules/sia-r8|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-2294701a** `rule:https://alfa.siteimprove.com/rules/sia-r8|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-67935737** `rule:https://alfa.siteimprove.com/rules/sia-r8|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-0cce5bd0** `rule:https://alfa.siteimprove.com/rules/sia-r8|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-575dbcfa** `rule:https://alfa.siteimprove.com/rules/sia-r8|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-398b05d8** `rule:https://alfa.siteimprove.com/rules/sia-r8|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-e6cca5d3** `rule:https://alfa.siteimprove.com/rules/sia-r8|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-91cc1e73** `rule:https://alfa.siteimprove.com/rules/sia-r8|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-426fd948** `rule:https://alfa.siteimprove.com/rules/sia-r8|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-8fa53914** `rule:https://alfa.siteimprove.com/rules/sia-r8|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-06596280** `rule:https://alfa.siteimprove.com/rules/sia-r8|light` (alfa) — https://fyvr.net/apply-bad.html
- **A11Y-4d96a626** `rule:style_color_misuse|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-f5a69f8b** `rule:style_highcontrast_visible|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-0ad5a1c9** `rule:aria_content_in_landmark|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-faa09dfd** `rule:aria_role_valid|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-3748d8f0** `rule:aria_role_allowed|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-d8078101** `rule:input_label_exists|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-6e2811d3** `rule:input_label_exists|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-0142e502** `rule:style_focus_visible|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-18f53031** `rule:input_label_visible|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-c313cd80** `rule:style_focus_visible|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-26835927** `rule:input_label_visible|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-1fc889dd** `rule:input_label_exists|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-e494ecfd** `rule:style_focus_visible|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-f8b27ca6** `rule:input_label_visible|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-48c7cb3a** `rule:style_focus_visible|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-24324e32** `rule:input_label_exists|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-b79d3f1e** `rule:style_focus_visible|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-917811fd** `rule:input_label_exists|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-ca5e6dec** `rule:input_checkboxes_grouped|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-c71c3417** `rule:input_label_exists|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-7d5a8352** `rule:aria_attribute_allowed|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-26f2625a** `rule:style_focus_visible|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-fd419763** `rule:input_label_exists|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-9070fb86** `rule:style_focus_visible|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-4196733b** `rule:input_label_exists|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-678dcc79** `rule:input_label_exists|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-4dde3170** `rule:style_focus_visible|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-90e226f3** `rule:input_label_visible|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-c7ef8470** `rule:style_focus_visible|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-e537539e** `rule:input_label_exists|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-d1791f2e** `rule:style_focus_visible|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-c4eaab1f** `rule:input_label_exists|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-69f9d0dd** `rule:input_checkboxes_grouped|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-c4a07c7d** `rule:aria_attribute_value_valid|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-9ffecaec** `rule:aria_attribute_valid|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-76029272** `rule:input_label_exists|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-d25ec421** `rule:style_focus_visible|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-5d5d4e93** `rule:input_label_exists|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-273bd6e7** `rule:style_focus_visible|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-51b09878** `rule:input_label_exists|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-f02f76ac** `rule:aria_eventhandler_role_valid|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-7b954dac** `rule:style_focus_visible|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-d211658d** `rule:input_label_exists|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-64c0921e** `rule:input_checkboxes_grouped|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-7e816971** `rule:input_label_exists|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-eae7d072** `rule:input_checkboxes_grouped|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-b31ca1b3** `rule:input_label_exists|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-a98c8975** `rule:input_checkboxes_grouped|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-3292e595** `rule:input_label_exists|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-3ac320d5** `rule:input_checkboxes_grouped|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-be5e8b5d** `rule:input_label_exists|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-4b576a1d** `rule:input_checkboxes_grouped|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-f5d62801** `rule:input_label_exists|light` (equalAccess) — https://fyvr.net/apply-bad.html
- **A11Y-a6beeb55** `rule:distinguishable/meta-viewport|light` (accesslint) — https://fyvr.net/apply-bad.html
- **A11Y-34f30ef8** `rule:labels-and-names/form-label|light` (accesslint) — https://fyvr.net/apply-bad.html
- **A11Y-f6cfe5cb** `rule:labels-and-names/form-label|light` (accesslint) — https://fyvr.net/apply-bad.html
- **A11Y-56d599b7** `rule:labels-and-names/form-label|light` (accesslint) — https://fyvr.net/apply-bad.html
- **A11Y-ebf335fd** `rule:labels-and-names/form-label|light` (accesslint) — https://fyvr.net/apply-bad.html
- **A11Y-22fc18e6** `rule:labels-and-names/form-label|light` (accesslint) — https://fyvr.net/apply-bad.html
- **A11Y-6c30ac75** `rule:labels-and-names/form-label|light` (accesslint) — https://fyvr.net/apply-bad.html
- **A11Y-bc977bfd** `rule:labels-and-names/form-label|light` (accesslint) — https://fyvr.net/apply-bad.html
- **A11Y-b4ecc27c** `rule:labels-and-names/form-label|light` (accesslint) — https://fyvr.net/apply-bad.html
- **A11Y-9b84ce3c** `rule:labels-and-names/form-label|light` (accesslint) — https://fyvr.net/apply-bad.html
- **A11Y-46b05209** `rule:labels-and-names/form-label|light` (accesslint) — https://fyvr.net/apply-bad.html
- **A11Y-e33f9eef** `rule:labels-and-names/form-label|light` (accesslint) — https://fyvr.net/apply-bad.html
- **A11Y-4e5ca66a** `rule:labels-and-names/form-label|light` (accesslint) — https://fyvr.net/apply-bad.html
- **A11Y-f06852c8** `rule:labels-and-names/form-label|light` (accesslint) — https://fyvr.net/apply-bad.html
- **A11Y-34fbb2a1** `rule:labels-and-names/form-label|light` (accesslint) — https://fyvr.net/apply-bad.html
- **A11Y-5d1d1300** `rule:labels-and-names/form-label|light` (accesslint) — https://fyvr.net/apply-bad.html
- **A11Y-b578fa23** `rule:labels-and-names/form-label|light` (accesslint) — https://fyvr.net/apply-bad.html
- **A11Y-a1c5a695** `rule:labels-and-names/label-placeholder-only|light` (accesslint) — https://fyvr.net/apply-bad.html
- **A11Y-8349d051** `rule:labels-and-names/label-placeholder-only|light` (accesslint) — https://fyvr.net/apply-bad.html
- **A11Y-09431cd4** `rule:labels-and-names/label-placeholder-only|light` (accesslint) — https://fyvr.net/apply-bad.html
- **A11Y-33a5d96c** `rule:labels-and-names/label-placeholder-only|light` (accesslint) — https://fyvr.net/apply-bad.html
- **A11Y-4681bd66** `rule:labels-and-names/label-placeholder-only|light` (accesslint) — https://fyvr.net/apply-bad.html
- **A11Y-4641ba30** `rule:labels-and-names/label-placeholder-only|light` (accesslint) — https://fyvr.net/apply-bad.html
- **A11Y-00a1e766** `rule:labels-and-names/label-placeholder-only|light` (accesslint) — https://fyvr.net/apply-bad.html
- **A11Y-57f915d1** `rule:labels-and-names/label-placeholder-only|light` (accesslint) — https://fyvr.net/apply-bad.html
- **A11Y-aca32068** `rule:aria/aria-roles|light` (accesslint) — https://fyvr.net/apply-bad.html
- **A11Y-0aee3263** `rule:aria/aria-valid-attr|light` (accesslint) — https://fyvr.net/apply-bad.html
- **A11Y-bfff8db5** `rule:aria/aria-allowed-attr|light` (accesslint) — https://fyvr.net/apply-bad.html
- **A11Y-49a1eb46** `rule:aria/aria-allowed-role|light` (accesslint) — https://fyvr.net/apply-bad.html
- **A11Y-04355e74** `rule:labels_no_for_attribute|light` (sa11y) — https://fyvr.net/apply-bad.html
- **A11Y-869174fc** `rule:labels_no_for_attribute|light` (sa11y) — https://fyvr.net/apply-bad.html
- **A11Y-cdd92350** `rule:labels_no_for_attribute|light` (sa11y) — https://fyvr.net/apply-bad.html
- **A11Y-5721e2f6** `rule:labels_no_for_attribute|light` (sa11y) — https://fyvr.net/apply-bad.html
- **A11Y-5d572574** `rule:labels_no_for_attribute|light` (sa11y) — https://fyvr.net/apply-bad.html
- **A11Y-78c4f24e** `rule:labels_no_for_attribute|light` (sa11y) — https://fyvr.net/apply-bad.html
- **A11Y-4240f4c2** `rule:labels_no_for_attribute|light` (sa11y) — https://fyvr.net/apply-bad.html
- **A11Y-340218de** `rule:labels_no_for_attribute|light` (sa11y) — https://fyvr.net/apply-bad.html
- **A11Y-b85e9ae9** `rule:labels_no_for_attribute|light` (sa11y) — https://fyvr.net/apply-bad.html
- **A11Y-d8a373d3** `rule:labels_no_for_attribute|light` (sa11y) — https://fyvr.net/apply-bad.html
- **A11Y-ffa776e0** `rule:labels_no_for_attribute|light` (sa11y) — https://fyvr.net/apply-bad.html
- **A11Y-1dc6dea9** `rule:labels_missing_label|light` (sa11y) — https://fyvr.net/apply-bad.html
- **A11Y-3ebcb333** `rule:labels_missing_label|light` (sa11y) — https://fyvr.net/apply-bad.html
- **A11Y-c96fa76c** `rule:labels_missing_label|light` (sa11y) — https://fyvr.net/apply-bad.html
- **A11Y-d1cc0ee7** `rule:labels_missing_label|light` (sa11y) — https://fyvr.net/apply-bad.html
- **A11Y-9a20b0b9** `rule:labels_missing_label|light` (sa11y) — https://fyvr.net/apply-bad.html
- **A11Y-9163f4de** `rule:meta_scalable|light` (sa11y) — https://fyvr.net/apply-bad.html
- **A11Y-94a9332d** `rule:missing-form-labels|light` (semantica11y) — https://fyvr.net/apply-bad.html
- **A11Y-a16d23ec** `rule:missing-form-labels|light` (semantica11y) — https://fyvr.net/apply-bad.html
- **A11Y-6f99a6d4** `rule:missing-form-labels|light` (semantica11y) — https://fyvr.net/apply-bad.html
- **A11Y-fff82efc** `rule:missing-form-labels|light` (semantica11y) — https://fyvr.net/apply-bad.html
- **A11Y-b4267518** `rule:missing-form-labels|light` (semantica11y) — https://fyvr.net/apply-bad.html
- **A11Y-9a49345e** `rule:missing-form-labels|light` (semantica11y) — https://fyvr.net/apply-bad.html
- **A11Y-dafd569a** `rule:missing-form-labels|light` (semantica11y) — https://fyvr.net/apply-bad.html
- **A11Y-12e081ee** `rule:missing-form-labels|light` (semantica11y) — https://fyvr.net/apply-bad.html
- **A11Y-23781918** `rule:missing-form-labels|light` (semantica11y) — https://fyvr.net/apply-bad.html
- **A11Y-e2285b1e** `rule:missing-form-labels|light` (semantica11y) — https://fyvr.net/apply-bad.html
- **A11Y-9ad8553c** `rule:missing-form-labels|light` (semantica11y) — https://fyvr.net/apply-bad.html
- **A11Y-5f9568e0** `rule:missing-form-labels|light` (semantica11y) — https://fyvr.net/apply-bad.html
- **A11Y-874513b1** `rule:missing-form-labels|light` (semantica11y) — https://fyvr.net/apply-bad.html
- **A11Y-e5b2421d** `rule:missing-form-labels|light` (semantica11y) — https://fyvr.net/apply-bad.html
- **A11Y-08336b3b** `rule:missing-form-labels|light` (semantica11y) — https://fyvr.net/apply-bad.html
- **A11Y-98b7bd08** `rule:missing-form-labels|light` (semantica11y) — https://fyvr.net/apply-bad.html
- **A11Y-ff8ead38** `rule:missing-form-labels|light` (semantica11y) — https://fyvr.net/apply-bad.html
- **A11Y-2895961f** `rule:missing-form-labels|light` (semantica11y) — https://fyvr.net/apply-bad.html
- **A11Y-d6c65509** `rule:missing-form-labels|light` (semantica11y) — https://fyvr.net/apply-bad.html
- **A11Y-e7db55ed** `rule:missing-form-labels|light` (semantica11y) — https://fyvr.net/apply-bad.html
- **A11Y-44635d62** `rule:missing-role-action|light` (semantica11y) — https://fyvr.net/apply-bad.html
- **A11Y-2f877bfa** `rule:missing-key-landmark|light` (semantica11y) — https://fyvr.net/apply-bad.html
- **A11Y-c75b3cce** `rule:reflow-risk|light` (reflowRisk) — https://fyvr.net/apply-bad.html
- **A11Y-c06a23f3** `wcag:wcag311|light` (axe) — https://fyvr.net/www.intuit.com
- **A11Y-867567f9** `rule:landmark-one-main|light` (axe) — https://fyvr.net/www.intuit.com
- **A11Y-9ccb5ff7** `rule:region|light` (axe) — https://fyvr.net/www.intuit.com
- **A11Y-ba8ffd95** `rule:region|light` (axe) — https://fyvr.net/www.intuit.com
- **A11Y-8c794f46** `rule:region|light` (axe) — https://fyvr.net/www.intuit.com
- **A11Y-d3636f01** `rule:https://alfa.siteimprove.com/rules/sia-r4|light` (alfa) — https://fyvr.net/www.intuit.com
- **A11Y-51afcbab** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://fyvr.net/www.intuit.com
- **A11Y-f77d58dd** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://fyvr.net/www.intuit.com
- **A11Y-ec99a23a** `rule:https://alfa.siteimprove.com/rules/sia-r87|light` (alfa) — https://fyvr.net/www.intuit.com
- **A11Y-a0b5591c** `rule:html_lang_exists|light` (equalAccess) — https://fyvr.net/www.intuit.com
- **A11Y-3b097ff5** `rule:skip_main_exists|light` (equalAccess) — https://fyvr.net/www.intuit.com
- **A11Y-a83bc752** `rule:aria_content_in_landmark|light` (equalAccess) — https://fyvr.net/www.intuit.com
- **A11Y-005e5203** `rule:landmarks/landmark-main|light` (accesslint) — https://fyvr.net/www.intuit.com
- **A11Y-c465e6e1** `rule:landmarks/region|light` (accesslint) — https://fyvr.net/www.intuit.com
- **A11Y-2c2b4ef7** `rule:landmarks/region|light` (accesslint) — https://fyvr.net/www.intuit.com
- **A11Y-f7a30abe** `rule:landmarks/region|light` (accesslint) — https://fyvr.net/www.intuit.com
- **A11Y-a28d06ec** `rule:readable/html-has-lang|light` (accesslint) — https://fyvr.net/www.intuit.com
- **A11Y-3bd93762** `rule:meta_lang|light` (sa11y) — https://fyvr.net/www.intuit.com
- **A11Y-caa91f2a** `rule:missing-key-landmark|light` (semantica11y) — https://fyvr.net/www.intuit.com
- **A11Y-2ed0e25e** `rule:aria-allowed-role|light` (axe) — https://fyvr.net/thankyou.html
- **A11Y-7613e645** `wcag:wcag131|light` (axe) — https://fyvr.net/thankyou.html
- **A11Y-2975d599** `wcag:wcag131|light` (axe) — https://fyvr.net/thankyou.html
- **A11Y-d1fe83a3** `wcag:wcag131|light` (axe) — https://fyvr.net/thankyou.html
- **A11Y-093f297e** `wcag:wcag131|light` (axe) — https://fyvr.net/thankyou.html
- **A11Y-914f5a41** `wcag:wcag131|light` (axe) — https://fyvr.net/thankyou.html
- **A11Y-392495bf** `wcag:wcag131|light` (axe) — https://fyvr.net/thankyou.html
- **A11Y-da0c7790** `wcag:wcag131|light` (axe) — https://fyvr.net/thankyou.html
- **A11Y-965dae3f** `rule:region|light` (axe) — https://fyvr.net/thankyou.html
- **A11Y-7f968483** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/thankyou.html
- **A11Y-6d470716** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/thankyou.html
- **A11Y-04d65390** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/thankyou.html
- **A11Y-a84b314d** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/thankyou.html
- **A11Y-55166846** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/thankyou.html
- **A11Y-32358ef7** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/thankyou.html
- **A11Y-32228816** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/thankyou.html
- **A11Y-fd9ced29** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://fyvr.net/thankyou.html
- **A11Y-d2d3f9c6** `rule:https://alfa.siteimprove.com/rules/sia-r42|light` (alfa) — https://fyvr.net/thankyou.html
- **A11Y-97bde546** `rule:https://alfa.siteimprove.com/rules/sia-r42|light` (alfa) — https://fyvr.net/thankyou.html
- **A11Y-bdbd348c** `rule:https://alfa.siteimprove.com/rules/sia-r42|light` (alfa) — https://fyvr.net/thankyou.html
- **A11Y-e79d1455** `rule:https://alfa.siteimprove.com/rules/sia-r42|light` (alfa) — https://fyvr.net/thankyou.html
- **A11Y-e85994e7** `rule:https://alfa.siteimprove.com/rules/sia-r42|light` (alfa) — https://fyvr.net/thankyou.html
- **A11Y-67a9e687** `rule:https://alfa.siteimprove.com/rules/sia-r42|light` (alfa) — https://fyvr.net/thankyou.html
- **A11Y-3edbf8fe** `rule:https://alfa.siteimprove.com/rules/sia-r42|light` (alfa) — https://fyvr.net/thankyou.html
- **A11Y-bde77c04** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/thankyou.html
- **A11Y-66ebd5dd** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/thankyou.html
- **A11Y-79a0dfa0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/thankyou.html
- **A11Y-41aafeaa** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/thankyou.html
- **A11Y-485854b3** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/thankyou.html
- **A11Y-a6fcdf08** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/thankyou.html
- **A11Y-3f5ec9d0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/thankyou.html
- **A11Y-ab00c683** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/thankyou.html
- **A11Y-e3a28ec5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://fyvr.net/thankyou.html
- **A11Y-e3843c14** `rule:https://alfa.siteimprove.com/rules/sia-r78|light` (alfa) — https://fyvr.net/thankyou.html
- **A11Y-444a0f9c** `rule:style_color_misuse|light` (equalAccess) — https://fyvr.net/thankyou.html
- **A11Y-54d1f876** `rule:style_highcontrast_visible|light` (equalAccess) — https://fyvr.net/thankyou.html
- **A11Y-e300bd63** `rule:aria_content_in_landmark|light` (equalAccess) — https://fyvr.net/thankyou.html
- **A11Y-c8ae5221** `rule:aria_role_valid|light` (equalAccess) — https://fyvr.net/thankyou.html
- **A11Y-ec8d095d** `rule:aria/aria-allowed-role|light` (accesslint) — https://fyvr.net/thankyou.html
- **A11Y-c64f02e2** `rule:missing-key-landmark|light` (semantica11y) — https://fyvr.net/thankyou.html

## 📝 Duplicate Page Titles

Pages should have a descriptive, unique `<title>` so users can tell them apart in browser tabs, history, and bookmarks ([WCAG 2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html)).

- **"Acme Widgets"** — 2 pages:
  - https://fyvr.net/
  - https://fyvr.net/index.html

## 🎯 Pages with Most Errors

Focus your efforts on these pages to make the biggest impact. Scanner columns show raw failures; the Total column remains unique across the active scanners.

| Page | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Total Unique | Page Title |
|---|---:|---:|---:|---:|---:|---|
| [View Page](https://fyvr.net/apply-bad.html) | 30 | 64 | 53 | 29 | **176** | Apply to Acme - the bad version \| Acme Widgets |
| [View Page](https://fyvr.net/content-bad.html) | 22 | 83 | 30 | 14 | **149** | About Acme - Bad \| Acme Widgets |
| [View Page](https://fyvr.net/data-bad.html) | 1 | 72 | 14 | 0 | **87** | Product Grid - bad \| Acme Widgets |
| [View Page](https://fyvr.net/apply.html) | 0 | 49 | 21 | 0 | **70** | Apply to Acme \| Acme Widgets |
| [View Page](https://fyvr.net/data-good.html) | 0 | 57 | 6 | 0 | **63** | Product Grid \| Acme Widgets |
| [View Page](https://fyvr.net/content-good.html) | 0 | 53 | 3 | 0 | **56** | About Acme \| Acme Widgets |
| [View Page](https://fyvr.net/thankyou.html) | 9 | 25 | 4 | 1 | **39** | Thnank you for applying \| Acme Widgets |
| [View Page](https://fyvr.net/) | 0 | 18 | 3 | 0 | **21** | Acme Widgets |
| [View Page](https://fyvr.net/index.html) | 0 | 18 | 3 | 0 | **21** | Acme Widgets |
| [View Page](https://fyvr.net/www.intuit.com) | 5 | 4 | 3 | 5 | **17** | 404 Not Found |

## 🧭 Reflow Risk (WCAG 1.4.10)

Page-level indicator: resizes to 320 CSS pixels wide and checks for horizontal overflow. This is a risk indicator, not a conformance verdict — see [Behavioral Accessibility Automation](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md) for what it can and cannot detect.

| Page | Result | Details | Page Title |
|---|---|---|---|
| [View Page](https://fyvr.net/data-good.html) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | Product Grid \| Acme Widgets |
| [View Page](https://fyvr.net/data-bad.html) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | Product Grid - bad \| Acme Widgets |
| [View Page](https://fyvr.net/content-good.html) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | About Acme \| Acme Widgets |
| [View Page](https://fyvr.net/content-bad.html) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | About Acme - Bad \| Acme Widgets |
| [View Page](https://fyvr.net/apply.html) | failed | Horizontal overflow detected: 15px of content overflowed the viewport at 320px width | Apply to Acme \| Acme Widgets |
| [View Page](https://fyvr.net/apply-bad.html) | failed | Horizontal overflow detected: 68px of content overflowed the viewport at 320px width | Apply to Acme - the bad version \| Acme Widgets |

## 🏷️ Semantic HTML & ARIA (Semantica11y)

Checks for non-semantic HTML and ARIA usage with suggestions for semantic improvements. These are suggestions, not WCAG conformance failures — see [semantica11y](https://npm.im/semantica11y) for the rule set.

| Page | Errors | Warnings | Suggestions | Corroborated | Page Title |
|---|---|---|---|---|---|
| [View Page](https://fyvr.net/) | 0 | 1 | 1 | - | Acme Widgets |
| [View Page](https://fyvr.net/index.html) | 0 | 1 | 1 | - | Acme Widgets |
| [View Page](https://fyvr.net/data-good.html) | 0 | 7 | 1 | - | Product Grid \| Acme Widgets |
| [View Page](https://fyvr.net/content-good.html) | 0 | 1 | 1 | - | About Acme \| Acme Widgets |
| [View Page](https://fyvr.net/content-bad.html) | 3 | 3 | 1 | - | About Acme - Bad \| Acme Widgets |
| [View Page](https://fyvr.net/apply.html) | 0 | 1 | 1 | - | Apply to Acme \| Acme Widgets |
| [View Page](https://fyvr.net/apply-bad.html) | 24 | 1 | 1 | - | Apply to Acme - the bad version \| Acme Widgets |

## 🔧 Most Common Issues (ALFA)

These ALFA accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| [SIA-R111](https://alfa.siteimprove.com/rules/sia-r111): Interactive elements have a sufficient target size | **9** of 10 | [View Rule](https://alfa.siteimprove.com/rules/sia-r111) |
| [SIA-R66](https://alfa.siteimprove.com/rules/sia-r66): Text has enhanced contrast with its background | **9** of 10 | [View Rule](https://alfa.siteimprove.com/rules/sia-r66) |
| [SIA-R78](https://alfa.siteimprove.com/rules/sia-r78): Headings of the same level are not immediately adjacent without intervening content | **5** of 10 | [View Rule](https://alfa.siteimprove.com/rules/sia-r78) |
| [SIA-R4](https://alfa.siteimprove.com/rules/sia-r4): The html element has a non-empty lang attribute | **2** of 10 | [View Rule](https://alfa.siteimprove.com/rules/sia-r4) |
| [SIA-R42](https://alfa.siteimprove.com/rules/sia-r42): Elements with an explicit ARIA role have the required parent element | **2** of 10 | [View Rule](https://alfa.siteimprove.com/rules/sia-r42) |
| [SIA-R57](https://alfa.siteimprove.com/rules/sia-r57): Visible text content on the page is contained within a landmark region | **1** of 10 | [View Rule](https://alfa.siteimprove.com/rules/sia-r57) |
| [SIA-R1](https://alfa.siteimprove.com/rules/sia-r1): The document has a non-empty <title> element | **1** of 10 | [View Rule](https://alfa.siteimprove.com/rules/sia-r1) |
| [SIA-R11](https://alfa.siteimprove.com/rules/sia-r11): Link elements have an accessible name | **1** of 10 | [View Rule](https://alfa.siteimprove.com/rules/sia-r11) |
| [SIA-R2](https://alfa.siteimprove.com/rules/sia-r2): Images have an accessible name or are marked as decorative | **1** of 10 | [View Rule](https://alfa.siteimprove.com/rules/sia-r2) |
| [SIA-R28](https://alfa.siteimprove.com/rules/sia-r28) | **1** of 10 | [View Rule](https://alfa.siteimprove.com/rules/sia-r28) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue.


## 🔧 Most Common Issues (axe)

These axe accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| region | **5** of 10 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/region) |
| aria-allowed-role | **3** of 10 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/aria-allowed-role) |
| listitem | **3** of 10 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/listitem) |
| html-has-lang | **2** of 10 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/html-has-lang) |
| area-alt | **1** of 10 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/area-alt) |
| blink | **1** of 10 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/blink) |
| color-contrast | **1** of 10 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/color-contrast) |
| document-title | **1** of 10 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/document-title) |
| heading-order | **1** of 10 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/heading-order) |
| image-alt | **1** of 10 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/image-alt) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue. Consider fixing the most common issues first for maximum impact.

> 🤖 **Future Enhancement**: This report will soon include AI-powered fix suggestions for authenticated GitHub users (opt-in only, no auto-run AI).

## 🔍 Cross-Page Patterns: Common HTML Issues

These HTML patterns cause the same accessibility errors across multiple pages. **Fix the pattern once in your codebase to fix it everywhere!**

### 🎯 Top Patterns to Fix (Highest Impact)

#### Pattern 1: Affects 3 page(s) - 3 occurrence(s)

**Scanner**: axe
**Rule**: [listitem](https://dequeuniversity.com/rules/axe/4.14/listitem?application=playwright)
**Impact**: serious
**Issue**: <li> elements must be contained in a <ul> or <ol>

**HTML Pattern**:
```html
<li class="pure-menu-item"><a href="index.html" class="pure-menu-link">Home</a></li>
```

**XPath** (use in browser DevTools):
```
li:nth-child(1)
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('li:nth-child(1)')`
5. The element will be highlighted

**Affected Pages**:
- https://fyvr.net/content-bad.html
- https://fyvr.net/apply-bad.html
- https://fyvr.net/thankyou.html

---

#### Pattern 2: Affects 3 page(s) - 3 occurrence(s)

**Scanner**: axe
**Rule**: [listitem](https://dequeuniversity.com/rules/axe/4.14/listitem?application=playwright)
**Impact**: serious
**Issue**: <li> elements must be contained in a <ul> or <ol>

**HTML Pattern**:
```html
<li class="pure-menu-item"><a href="data-good.html" class="pure-menu-link">Products - Good</a></li>
```

**XPath** (use in browser DevTools):
```
li:nth-child(2)
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('li:nth-child(2)')`
5. The element will be highlighted

**Affected Pages**:
- https://fyvr.net/content-bad.html
- https://fyvr.net/apply-bad.html
- https://fyvr.net/thankyou.html

---

#### Pattern 3: Affects 3 page(s) - 3 occurrence(s)

**Scanner**: axe
**Rule**: [listitem](https://dequeuniversity.com/rules/axe/4.14/listitem?application=playwright)
**Impact**: serious
**Issue**: <li> elements must be contained in a <ul> or <ol>

**HTML Pattern**:
```html
<li class="pure-menu-item"><a href="data-bad.html" class="pure-menu-link">Products - Bad</a></li>
```

**XPath** (use in browser DevTools):
```
li:nth-child(3)
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('li:nth-child(3)')`
5. The element will be highlighted

**Affected Pages**:
- https://fyvr.net/content-bad.html
- https://fyvr.net/apply-bad.html
- https://fyvr.net/thankyou.html

---

#### Pattern 4: Affects 3 page(s) - 3 occurrence(s)

**Scanner**: axe
**Rule**: [listitem](https://dequeuniversity.com/rules/axe/4.14/listitem?application=playwright)
**Impact**: serious
**Issue**: <li> elements must be contained in a <ul> or <ol>

**HTML Pattern**:
```html
<li class="pure-menu-item"><a href="content-good.html" class="pure-menu-link">About - Good</a></li>
```

**XPath** (use in browser DevTools):
```
li:nth-child(4)
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('li:nth-child(4)')`
5. The element will be highlighted

**Affected Pages**:
- https://fyvr.net/content-bad.html
- https://fyvr.net/apply-bad.html
- https://fyvr.net/thankyou.html

---

#### Pattern 5: Affects 3 page(s) - 3 occurrence(s)

**Scanner**: axe
**Rule**: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate
**Issue**: All page content should be contained by landmarks

**HTML Pattern**:
```html
<a class="pure-menu-heading" href="index.html">Acme</a>
```

**XPath** (use in browser DevTools):
```
.pure-menu-heading
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('.pure-menu-heading')`
5. The element will be highlighted

**Affected Pages**:
- https://fyvr.net/content-bad.html
- https://fyvr.net/apply-bad.html
- https://fyvr.net/thankyou.html

---

#### Pattern 6: Affects 2 page(s) - 2 occurrence(s)

**Scanner**: axe
**Rule**: [aria-allowed-role](https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright)
**Impact**: minor
**Issue**: ARIA role should be appropriate for the element

**HTML Pattern**:
```html
<ul class="pure-menu-list" role="navigation">
```

**XPath** (use in browser DevTools):
```
ul
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('ul')`
5. The element will be highlighted

**Affected Pages**:
- https://fyvr.net/content-bad.html
- https://fyvr.net/thankyou.html

---

#### Pattern 7: Affects 2 page(s) - 2 occurrence(s)

**Scanner**: axe
**Rule**: [listitem](https://dequeuniversity.com/rules/axe/4.14/listitem?application=playwright)
**Impact**: serious
**Issue**: <li> elements must be contained in a <ul> or <ol>

**HTML Pattern**:
```html
<li class="pure-menu-item"><a href="apply.html" class="pure-menu-link">Apply - Good</a></li>
```

**XPath** (use in browser DevTools):
```
li:nth-child(6)
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('li:nth-child(6)')`
5. The element will be highlighted

**Affected Pages**:
- https://fyvr.net/content-bad.html
- https://fyvr.net/apply-bad.html

---

#### Pattern 8: Affects 2 page(s) - 2 occurrence(s)

**Scanner**: axe
**Rule**: [listitem](https://dequeuniversity.com/rules/axe/4.14/listitem?application=playwright)
**Impact**: serious
**Issue**: <li> elements must be contained in a <ul> or <ol>

**HTML Pattern**:
```html
<li class="pure-menu-item"><a href="apply-bad.html" class="pure-menu-link">Apply - Bad</a></li>
```

**XPath** (use in browser DevTools):
```
li:nth-child(7)
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('li:nth-child(7)')`
5. The element will be highlighted

**Affected Pages**:
- https://fyvr.net/content-bad.html
- https://fyvr.net/thankyou.html

---

#### Pattern 9: Affects 2 page(s) - 2 occurrence(s)

**Scanner**: axe
**Rule**: [listitem](https://dequeuniversity.com/rules/axe/4.14/listitem?application=playwright)
**Impact**: serious
**Issue**: <li> elements must be contained in a <ul> or <ol>

**HTML Pattern**:
```html
<li class="pure-menu-item"><a href="content-bad.html" class="pure-menu-link">About - Bad</a></li>
```

**XPath** (use in browser DevTools):
```
li:nth-child(5)
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('li:nth-child(5)')`
5. The element will be highlighted

**Affected Pages**:
- https://fyvr.net/apply-bad.html
- https://fyvr.net/thankyou.html

---

> 💡 **Pro Tip**: These patterns likely come from shared components or templates in your codebase. Fix them in the component/template source, and the fix will propagate to all affected pages.

## 🧭 Pattern and Container Inventory

**538 unique patterns** across 10 page(s) and 789 occurrence(s). Container categories are selector-derived candidates, not component ownership.

Locator coverage: 525 pattern(s) with selectors, 0 mixed, 9 HTML-only, 4 with no locator.

| Category | Unique patterns | Occurrences | Pages |
|---|---:|---:|---:|
| Header/banner | 1 | 5 | 5 |
| Document/page-level | 20 | 51 | 10 |
| Forms | 1 | 1 | 1 |
| Form controls | 65 | 70 | 2 |
| Headings | 7 | 7 | 2 |
| Images | 5 | 6 | 1 |
| Links | 9 | 30 | 9 |
| Lists | 42 | 167 | 9 |
| Main content | 355 | 401 | 9 |
| Navigation | 6 | 14 | 8 |
| Unassigned | 27 | 37 | 7 |

### Patterns by container

| Container | Rule | Engine | Occurrences | Pages | Pattern ID |
|---|---|---|---:|---:|---|
| Document/page-level (document) | missing-key-landmark | Semantica11y | 12 | 10 | A11Y-PAT-668E710F24F0 |
| Lists (list) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 9 | 9 | A11Y-PAT-259C8A5ED087 |
| Lists (list) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 9 | 9 | A11Y-PAT-2CFDE7DEBE77 |
| Links (link) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 9 | 9 | A11Y-PAT-30857418FABB |
| Document/page-level (document) | style_highcontrast_visible | IBM Equal Access | 9 | 9 | A11Y-PAT-406BD510D23B |
| Lists (list) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 9 | 9 | A11Y-PAT-547F7437EF71 |
| Document/page-level (document) | style_color_misuse | IBM Equal Access | 9 | 9 | A11Y-PAT-5C4876CF9AF6 |
| Links (link) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 9 | 9 | A11Y-PAT-60CE70EC85EE |
| Lists (list) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 9 | 9 | A11Y-PAT-70585227208D |
| Lists (list) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 9 | 9 | A11Y-PAT-BBD10540FD6B |
| Lists (list) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 9 | 9 | A11Y-PAT-C160AB1BE080 |
| Lists (list) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 9 | 9 | A11Y-PAT-D503CA5DB15F |
| Lists (list) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 8 | 8 | A11Y-PAT-035CEDD0CDC9 |
| Lists (list) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 8 | 8 | A11Y-PAT-4B2189738E7F |
| Lists (list) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 8 | 8 | A11Y-PAT-6E3470830FD7 |
| Lists (list) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 8 | 8 | A11Y-PAT-A125CB0BC529 |
| Lists (list) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 8 | 8 | A11Y-PAT-B97149D23CBE |
| Lists (list) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 8 | 8 | A11Y-PAT-D2DD26C59151 |
| Main content (main) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 7 | 7 | A11Y-PAT-573FA4F80CFE |
| Lists (list) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 7 | 7 | A11Y-PAT-9991D3432217 |

_Showing the first 20 of 538 patterns; see `patterns.csv` for all rows._


## Editorial, semantic and usability advisories

Native engine warnings that need human judgment. They are not WCAG failures or remediation opportunities.

| Rule | Engine | Instances |
| --- | --- | ---: |
| LABELS_PLACEHOLDER | Sa11y | 16 |
| LINK_IMAGE_ALT | Sa11y | 3 |
| QA_UNDERLINE | Sa11y | 2 |
## 📊 Detailed Results

Complete scan results for all tested pages:

| Submitted URL | Final URL | Status | HTTP | Redirected | Time (ms) | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Duplicates | Notes |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| https://fyvr.net/ | https://fyvr.net/ | OK | 200 | no | 17955 | 0 | 18 | 3 | 0 | 0 | Acme Widgets |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R78 (Headings of the same level are not immediately adjacent without intervening content) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_highcontrast_visible, text_sensory_misuse |
| https://fyvr.net/index.html | https://fyvr.net/index.html | OK | 200 | no | 22440 | 0 | 18 | 3 | 0 | 0 | Acme Widgets |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R78 (Headings of the same level are not immediately adjacent without intervening content) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_highcontrast_visible, text_sensory_misuse |
| https://fyvr.net/data-good.html | https://fyvr.net/data-good.html | OK | 200 | no | 26957 | 0 | 57 | 6 | 0 | 0 | Product Grid \| Acme Widgets |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_keyboard_handler_exists, style_color_misuse, style_highcontrast_visible, text_sensory_misuse, widget_tabbable_exists |
| https://fyvr.net/data-bad.html | https://fyvr.net/data-bad.html | OK | 200 | no | 27884 | 1 | 72 | 14 | 0 | 0 | Product Grid - bad \| Acme Widgets |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, style_color_misuse, style_highcontrast_visible, table_headers_exists, table_headers_related, text_sensory_misuse |
| https://fyvr.net/content-good.html | https://fyvr.net/content-good.html | OK | 200 | no | 29375 | 0 | 53 | 3 | 0 | 0 | About Acme \| Acme Widgets |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated, style_color_misuse, style_highcontrast_visible |
| https://fyvr.net/content-bad.html | https://fyvr.net/content-bad.html | OK | 200 | no | 30381 | 22 | 83 | 30 | 14 | 0 | About Acme - Bad \| Acme Widgets |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R1 (The document has a non-empty <title> element), SIA-R11 (Link elements have an accessible name), SIA-R111 (Interactive elements have a sufficient target size), SIA-R2 (Images have an accessible name or are marked as decorative), SIA-R28, SIA-R4 (The html element has a non-empty lang attribute), SIA-R42 (Elements with an explicit ARIA role have the required parent element), SIA-R53 (Headings do not skip heading levels in the document outline), SIA-R66 (Text has enhanced contrast with its background), SIA-R69 (Text has sufficient contrast with its background), SIA-R70 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: area-alt, aria-allowed-role, blink, color-contrast, document-title, heading-order, html-has-lang, image-alt, input-image-alt, link-name, listitem, marquee, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: a_text_purpose, area_alt_exists, aria_content_in_landmark, aria_eventhandler_role_valid, aria_role_valid, blink_elem_deprecated, element_attribute_deprecated, element_tabbable_unobscured, element_tabbable_visible, html_lang_exists, imagebutton_alt_exists, imagemap_alt_exists, img_alt_valid, input_label_visible, list_markup_review, marquee_elem_avoid, page_title_exists, style_color_misuse, style_highcontrast_visible, text_block_heading, text_contrast_sufficient |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: aria/aria-allowed-role, distinguishable/color-contrast, enough-time/blink, enough-time/marquee, navigable/document-title, navigable/heading-order, navigable/link-name, readable/html-has-lang, text-alternatives/area-alt, text-alternatives/img-alt, text-alternatives/input-image-alt |
| https://fyvr.net/apply.html | https://fyvr.net/apply.html | OK | 200 | no | 30921 | 0 | 49 | 21 | 0 | 0 | Apply to Acme \| Acme Widgets |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R78 (Headings of the same level are not immediately adjacent without intervening content) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: input_label_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://fyvr.net/apply-bad.html | https://fyvr.net/apply-bad.html | OK | 200 | no | 31936 | 30 | 64 | 53 | 29 | 0 | Apply to Acme - the bad version \| Acme Widgets |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R110, SIA-R111 (Interactive elements have a sufficient target size), SIA-R18 (ARIA states and properties are allowed for the element on which they are specified), SIA-R19, SIA-R20, SIA-R21, SIA-R47, SIA-R66 (Text has enhanced contrast with its background), SIA-R78 (Headings of the same level are not immediately adjacent without intervening content), SIA-R8 (Form fields have an accessible name) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-allowed-attr, aria-allowed-role, aria-roles, aria-valid-attr, aria-valid-attr-value, label, listitem, meta-viewport, region, select-name |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_attribute_allowed, aria_attribute_valid, aria_attribute_value_valid, aria_content_in_landmark, aria_eventhandler_role_valid, aria_role_allowed, aria_role_valid, input_checkboxes_grouped, input_label_exists, input_label_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: aria/aria-allowed-attr, aria/aria-allowed-role, aria/aria-roles, aria/aria-valid-attr, distinguishable/meta-viewport, labels-and-names/form-label, labels-and-names/label-placeholder-only |
| https://fyvr.net/www.intuit.com | https://fyvr.net/www.intuit.com | FAIL | 404 | no | 31396 | 5 | 4 | 3 | 5 | 0 | 404 Not Found |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R4 (The html element has a non-empty lang attribute), SIA-R73 (Paragraphs of text have a line height that is not too small), SIA-R87 (The first focusable element on the page is a skip link to the main content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: html-has-lang, landmark-one-main, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, html_lang_exists, skip_main_exists |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: landmarks/landmark-main, landmarks/region, readable/html-has-lang |
| https://fyvr.net/thankyou.html | https://fyvr.net/thankyou.html | OK | 200 | no | 32681 | 9 | 25 | 4 | 1 | 0 | Thnank you for applying \| Acme Widgets |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R42 (Elements with an explicit ARIA role have the required parent element), SIA-R66 (Text has enhanced contrast with its background), SIA-R78 (Headings of the same level are not immediately adjacent without intervening content) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-allowed-role, listitem, region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, aria_role_valid, style_color_misuse, style_highcontrast_visible |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: aria/aria-allowed-role |

## Detailed Failure Information (ALFA)

### https://fyvr.net/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]`

*... and 3 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]/text()[1]`

*... and 4 more failures for this rule*

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-23
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[1]/main[1]/header[1]/h2[1]`

### https://fyvr.net/index.html

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]`

*... and 3 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]/text()[1]`

*... and 4 more failures for this rule*

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-23
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[1]/main[1]/header[1]/h2[1]`

### https://fyvr.net/data-good.html

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]`

*... and 3 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]/text()[1]`

*... and 44 more failures for this rule*

### https://fyvr.net/data-bad.html

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]`

**Failure 4:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]`

**Failure 5:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[5]/a[1]`

*... and 2 more failures for this rule*

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-23
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-23
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-23
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-23
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[5]/a[1]/text()[1]`

*... and 2 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]/text()[1]`

*... and 53 more failures for this rule*

### https://fyvr.net/content-good.html

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]`

*... and 3 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]/text()[1]`

*... and 40 more failures for this rule*

### https://fyvr.net/content-bad.html

#### Rule: [SIA-R1: The document has a non-empty <title> element](https://alfa.siteimprove.com/rules/sia-r1)
**WCAG**: [SC 2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- Message: The document does not have a `<title>` element The first `<title>` element has no text content
- XPath: `/`

#### Rule: [SIA-R11: Link elements have an accessible name](https://alfa.siteimprove.com/rules/sia-r11)
**WCAG**: [SC 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context), [SC 2.4.9](https://www.w3.org/TR/WCAG22/), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The link does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/p[2]/a[1]`

**Failure 2:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The link does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/div[1]/map[1]/area[1]`

**Failure 3:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The link does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/a[1]`

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]`

*... and 3 more failures for this rule*

#### Rule: [SIA-R2: Images have an accessible name or are marked as decorative](https://alfa.siteimprove.com/rules/sia-r2)
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The image does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/p[1]/img[1]`

**Failure 2:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The image does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/div[1]/img[1]`

#### Rule: [SIA-R28](https://alfa.siteimprove.com/rules/sia-r28)

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The `<input type="image">` element does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/input[1]`

#### Rule: [SIA-R4: The html element has a non-empty lang attribute](https://alfa.siteimprove.com/rules/sia-r4)
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The `lang` attribute is either missing, empty, or only whitespace
- XPath: `/html[1]`

#### Rule: [SIA-R42: Elements with an explicit ARIA role have the required parent element](https://alfa.siteimprove.com/rules/sia-r42)
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- Message: The element is not owned by an element of its required context role
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: The element is not owned by an element of its required context role
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]`

**Failure 3:**
- First identified: 2026-12-23
- Message: The element is not owned by an element of its required context role
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]`

**Failure 4:**
- First identified: 2026-12-23
- Message: The element is not owned by an element of its required context role
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]`

**Failure 5:**
- First identified: 2026-12-23
- Message: The element is not owned by an element of its required context role
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[5]`

*... and 2 more failures for this rule*

#### Rule: [SIA-R53: Headings do not skip heading levels in the document outline](https://alfa.siteimprove.com/rules/sia-r53)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by sa11y** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The heading skips one or more levels
- XPath: `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/h3[1]`

**Failure 2:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by sa11y** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The heading skips one or more levels
- XPath: `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/h4[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]/text()[1]`

*... and 51 more failures for this rule*

#### Rule: [SIA-R69: Text has sufficient contrast with its background](https://alfa.siteimprove.com/rules/sia-r69)
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum), [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AA)

**Failure 1:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 4.48:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/p[6]/text()[1]`

#### Rule: [SIA-R70](https://alfa.siteimprove.com/rules/sia-r70)

**Failure 1:**
- First identified: 2026-12-23
- Message: The document contains deprecated elements
- XPath: `/`

### https://fyvr.net/apply.html

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]`

*... and 3 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]/text()[1]`

*... and 35 more failures for this rule*

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-23
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[1]/main[1]/header[1]/h2[1]`

### https://fyvr.net/apply-bad.html

#### Rule: [SIA-R110](https://alfa.siteimprove.com/rules/sia-r110)

**Failure 1:**
- First identified: 2026-12-23
- Message: The element does not have a valid role
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[1]/span[2]/@role`

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/a[1]`

#### Rule: [SIA-R18: ARIA states and properties are allowed for the element on which they are specified](https://alfa.siteimprove.com/rules/sia-r18)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-23
- Message: The attribute is not allowed for the element on which it is specified
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/span[8]/input[1]/@aria-selected`

#### Rule: [SIA-R19](https://alfa.siteimprove.com/rules/sia-r19)

**Failure 1:**
- First identified: 2026-12-23
- Message: The attribute does not have a valid value
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/span[8]/input[1]/@aria-selected`

#### Rule: [SIA-R20](https://alfa.siteimprove.com/rules/sia-r20)

**Failure 1:**
- First identified: 2026-12-23
- Message: The attribute is not defined
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/span[1]/@aria-super`

#### Rule: [SIA-R21](https://alfa.siteimprove.com/rules/sia-r21)

**Failure 1:**
- First identified: 2026-12-23
- Message: The element does not have at least one valid role
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[1]/span[2]/@role`

#### Rule: [SIA-R47](https://alfa.siteimprove.com/rules/sia-r47)

**Failure 1:**
- First identified: 2026-12-23
- Message: The `<meta>` element restricts the ability to zoom
- XPath: `/html[1]/head[1]/meta[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]/text()[1]`

*... and 35 more failures for this rule*

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-23
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[1]/main[1]/header[1]/h2[1]`

#### Rule: [SIA-R8: Form fields have an accessible name](https://alfa.siteimprove.com/rules/sia-r8)
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The form field does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[2]/select[1]`

**Failure 2:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The form field does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[2]/input[3]`

**Failure 3:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The form field does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[2]/span[6]/input[1]`

**Failure 4:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The form field does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/input[1]`

**Failure 5:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The form field does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/input[2]`

*... and 11 more failures for this rule*

### https://fyvr.net/www.intuit.com

#### Rule: [SIA-R4: The html element has a non-empty lang attribute](https://alfa.siteimprove.com/rules/sia-r4)
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The `lang` attribute is either missing, empty, or only whitespace
- XPath: `/html[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: The line height of the paragraph is `normal` which will result in a line height of less than 1.5
- XPath: `/html[1]/body[1]/p[2]`

#### Rule: [SIA-R87: The first focusable element on the page is a skip link to the main content](https://alfa.siteimprove.com/rules/sia-r87)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-23
- Message: The document has no tabbable descendants
- XPath: `/`

### https://fyvr.net/thankyou.html

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-23
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]`

*... and 3 more failures for this rule*

#### Rule: [SIA-R42: Elements with an explicit ARIA role have the required parent element](https://alfa.siteimprove.com/rules/sia-r42)
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- Message: The element is not owned by an element of its required context role
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: The element is not owned by an element of its required context role
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]`

**Failure 3:**
- First identified: 2026-12-23
- Message: The element is not owned by an element of its required context role
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]`

**Failure 4:**
- First identified: 2026-12-23
- Message: The element is not owned by an element of its required context role
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]`

**Failure 5:**
- First identified: 2026-12-23
- Message: The element is not owned by an element of its required context role
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[5]`

*... and 2 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 4.52:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-23
- Message: The highest possible contrast of the text is 6.22:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]/a[1]/text()[1]`

*... and 4 more failures for this rule*

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-23
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[1]/main[1]/header[1]/h2[1]`

## Detailed Failure Information (axe)

### https://fyvr.net/data-bad.html

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-23
- Message: All page content should be contained by landmarks
- HTML: `<div id="menu">`
- XPath: `#menu`

### https://fyvr.net/content-bad.html

#### Rule: [area-alt](https://dequeuniversity.com/rules/axe/4.14/area-alt?application=playwright)
**Impact**: critical
**WCAG**: [SC 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- Message: Active <area> elements must have alternative text
- HTML: `<area shape="rect" coords="0,0,82,126" href="http://theconcourse.deadspin.com/how-wile-e-coyote-explains-the-world-1752248034">`
- XPath: `area`

#### Rule: [aria-allowed-role](https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright)
**Impact**: minor

**Failure 1:**
- First identified: 2026-12-23
- Message: ARIA role should be appropriate for the element
- HTML: `<ul class="pure-menu-list" role="navigation">`
- XPath: `ul`

#### Rule: [blink](https://dequeuniversity.com/rules/axe/4.14/blink?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- Message: <blink> elements are deprecated and must not be used
- HTML: `<blink>make your own</blink>`
- XPath: `blink`

#### Rule: [color-contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-23
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<p class="grey bad">Help make Acme better</p>`
- XPath: `.grey`

#### Rule: [document-title](https://dequeuniversity.com/rules/axe/4.14/document-title?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Documents must have <title> element to aid in navigation
- HTML: `<html>`
- XPath: `html`

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-23
- Message: Heading levels should only increase by one
- HTML: `<h3 class="content-subhead">Acme's Place in  History</h3>`
- XPath: `h3`

**Failure 2:**
- First identified: 2026-12-23
- Message: Heading levels should only increase by one
- HTML: `<h4>Ordered and Definition Lists</h4>`
- XPath: `h4`

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: <html> element must have a lang attribute
- HTML: `<html>`
- XPath: `html`

#### Rule: [image-alt](https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright)
**Impact**: critical
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- Message: Images must have alternative text
- HTML: `<img src="images/coyote.png" style="float:right">`
- XPath: `p:nth-child(2) > img`

**Failure 2:**
- First identified: 2026-12-23
- Message: Images must have alternative text
- HTML: `<img src="images/coyote.png" width="145" height="126" usemap="#planetmap">`
- XPath: `img[width="145"]`

#### Rule: [input-image-alt](https://dequeuniversity.com/rules/axe/4.14/input-image-alt?application=playwright)
**Impact**: critical
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- Message: Image buttons must have alternative text
- HTML: `<input type="image" style="float: right" src="images/coyote.png" height="150" width="50">`
- XPath: `input`

#### Rule: [link-name](https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- Message: Links must have discernible text
- HTML: `<a href="https://hbr.org/2009/08/coyotes-vs-road-runners-managi"><img src="images/graph-beherens.gif" alt=""></a>`
- XPath: `p:nth-child(3) > a`

**Failure 2:**
- First identified: 2026-12-23
- Message: Links must have discernible text
- HTML: `<a href="www.intuit.com"></a>`
- XPath: `a[href$="www.intuit.com"]`

#### Rule: [listitem](https://dequeuniversity.com/rules/axe/4.14/listitem?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- Message: <li> elements must be contained in a <ul> or <ol>
- HTML: `<li class="pure-menu-item"><a href="index.html" class="pure-menu-link">Home</a></li>`
- XPath: `li:nth-child(1)`

**Failure 2:**
- First identified: 2026-12-23
- Message: <li> elements must be contained in a <ul> or <ol>
- HTML: `<li class="pure-menu-item"><a href="data-good.html" class="pure-menu-link">Products - Good</a></li>`
- XPath: `li:nth-child(2)`

**Failure 3:**
- First identified: 2026-12-23
- Message: <li> elements must be contained in a <ul> or <ol>
- HTML: `<li class="pure-menu-item"><a href="data-bad.html" class="pure-menu-link">Products - Bad</a></li>`
- XPath: `li:nth-child(3)`

**Failure 4:**
- First identified: 2026-12-23
- Message: <li> elements must be contained in a <ul> or <ol>
- HTML: `<li class="pure-menu-item"><a href="content-good.html" class="pure-menu-link">About - Good</a></li>`
- XPath: `li:nth-child(4)`

**Failure 5:**
- First identified: 2026-12-23
- Message: <li> elements must be contained in a <ul> or <ol>
- HTML: `<li class="pure-menu-item"><a href="content-bad.html" class="pure-menu-link pure-menu-selected" aria-current="page">About - Bad</a></li>`
- XPath: `li:nth-child(5)`

*... and 2 more failures for this rule*

#### Rule: [marquee](https://dequeuniversity.com/rules/axe/4.14/marquee?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- Message: <marquee> elements are deprecated and must not be used
- HTML: `<marquee>This page was originally created on November 16, 2015.</marquee>`
- XPath: `marquee`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-23
- Message: All page content should be contained by landmarks
- HTML: `<a class="pure-menu-heading" href="index.html">Acme</a>`
- XPath: `.pure-menu-heading`

### https://fyvr.net/apply-bad.html

#### Rule: [aria-allowed-attr](https://dequeuniversity.com/rules/axe/4.14/aria-allowed-attr?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Elements must only use supported ARIA attributes
- HTML: `<input type="checkbox" name="contact" id="contact" aria-selected="not yet">`
- XPath: `#contact`

#### Rule: [aria-allowed-role](https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright)
**Impact**: minor

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: ARIA role should be appropriate for the element
- HTML: `<ul id="mainNav" class="pure-menu-list" role="navigation">`
- XPath: `#mainNav`

#### Rule: [aria-roles](https://dequeuniversity.com/rules/axe/4.14/aria-roles?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- Message: ARIA roles used must conform to valid values
- HTML: `<span class="label" role="contact">First Name</span>`
- XPath: `span[role="contact"]`

#### Rule: [aria-valid-attr-value](https://dequeuniversity.com/rules/axe/4.14/aria-valid-attr-value?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: ARIA attributes must conform to valid values
- HTML: `<input type="checkbox" name="contact" id="contact" aria-selected="not yet">`
- XPath: `#contact`

#### Rule: [aria-valid-attr](https://dequeuniversity.com/rules/axe/4.14/aria-valid-attr?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- Message: ARIA attributes must conform to valid names
- HTML: `<span class="legend" aria-super="true">Current Employer</span>`
- XPath: `span[aria-super="true"]`

#### Rule: [label](https://dequeuniversity.com/rules/axe/4.14/label?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Form elements must have labels
- HTML: `<input type="text" name="z" id="z">`
- XPath: `#z`

**Failure 2:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Form elements must have labels
- HTML: `<input type="checkbox" name="current" id="current">`
- XPath: `#current`

**Failure 3:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Form elements must have labels
- HTML: `<input type="text" name="co" id="co">`
- XPath: `#co`

**Failure 4:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Form elements must have labels
- HTML: `<input type="text" id="jo" name="jo">`
- XPath: `#jo`

**Failure 5:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Form elements must have labels
- HTML: `<input type="text" name="ezip" id="ezip">`
- XPath: `#ezip`

*... and 9 more failures for this rule*

#### Rule: [listitem](https://dequeuniversity.com/rules/axe/4.14/listitem?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- Message: <li> elements must be contained in a <ul> or <ol>
- HTML: `<li class="pure-menu-item"><a href="index.html" class="pure-menu-link">Home</a></li>`
- XPath: `li:nth-child(1)`

**Failure 2:**
- First identified: 2026-12-23
- Message: <li> elements must be contained in a <ul> or <ol>
- HTML: `<li class="pure-menu-item"><a href="data-good.html" class="pure-menu-link">Products - Good</a></li>`
- XPath: `li:nth-child(2)`

**Failure 3:**
- First identified: 2026-12-23
- Message: <li> elements must be contained in a <ul> or <ol>
- HTML: `<li class="pure-menu-item"><a href="data-bad.html" class="pure-menu-link">Products - Bad</a></li>`
- XPath: `li:nth-child(3)`

**Failure 4:**
- First identified: 2026-12-23
- Message: <li> elements must be contained in a <ul> or <ol>
- HTML: `<li class="pure-menu-item"><a href="content-good.html" class="pure-menu-link">About - Good</a></li>`
- XPath: `li:nth-child(4)`

**Failure 5:**
- First identified: 2026-12-23
- Message: <li> elements must be contained in a <ul> or <ol>
- HTML: `<li class="pure-menu-item"><a href="content-bad.html" class="pure-menu-link">About - Bad</a></li>`
- XPath: `li:nth-child(5)`

*... and 2 more failures for this rule*

#### Rule: [meta-viewport](https://dequeuniversity.com/rules/axe/4.14/meta-viewport?application=playwright)
**Impact**: moderate
**WCAG**: [SC 1.4.4](https://www.w3.org/WAI/WCAG22/Understanding/resize-text) (Level AA)

**Failure 1:**
- First identified: 2026-12-23
- Message: Zooming and scaling must not be disabled
- HTML: `<meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no">`
- XPath: `meta[name="viewport"]`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-23
- Message: All page content should be contained by landmarks
- HTML: `<a class="pure-menu-heading" href="index.html">Acme</a>`
- XPath: `.pure-menu-heading`

#### Rule: [select-name](https://dequeuniversity.com/rules/axe/4.14/select-name?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Select element must have an accessible name
- HTML: `<select id="st" name="st">            <option>California</option>            <option>Not California</option>            </select>`
- XPath: `#st`

**Failure 2:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Select element must have an accessible name
- HTML: `<select id="estate" name="estate">            <option>California</option>            <option>Not California</option>            </select>`
- XPath: `#estate`

### https://fyvr.net/www.intuit.com

#### Rule: [html-has-lang](https://dequeuniversity.com/rules/axe/4.14/html-has-lang?application=playwright)
**Impact**: serious
**WCAG**: [SC 3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: <html> element must have a lang attribute
- HTML: `<html><head> <title>404 Not Found</title> </head><body> <h1>Not Found</h1> <p>The requested URL was not found on this server.</p> <p>Additionally, a 404 Not Found error was encountered while trying to use an ErrorDocument to handle the request.</p>  </body></html>`
- XPath: `html`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-23
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Document should have one main landmark
- HTML: `<html><head> <title>404 Not Found</title> </head><body> <h1>Not Found</h1> <p>The requested URL was not found on this server.</p> <p>Additionally, a 404 Not Found error was encountered while trying to use an ErrorDocument to handle the request.</p>  </body></html>`
- XPath: `html`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-23
- Message: All page content should be contained by landmarks
- HTML: `<h1>Not Found</h1>`
- XPath: `h1`

**Failure 2:**
- First identified: 2026-12-23
- Message: All page content should be contained by landmarks
- HTML: `<p>The requested URL was not found on this server.</p>`
- XPath: `p:nth-child(2)`

**Failure 3:**
- First identified: 2026-12-23
- Message: All page content should be contained by landmarks
- HTML: `<p>Additionally, a 404 Not Found error was encountered while trying to use an ErrorDocument to handle the request.</p>`
- XPath: `p:nth-child(3)`

### https://fyvr.net/thankyou.html

#### Rule: [aria-allowed-role](https://dequeuniversity.com/rules/axe/4.14/aria-allowed-role?application=playwright)
**Impact**: minor

**Failure 1:**
- First identified: 2026-12-23
- Message: ARIA role should be appropriate for the element
- HTML: `<ul class="pure-menu-list" role="navigation">`
- XPath: `ul`

#### Rule: [listitem](https://dequeuniversity.com/rules/axe/4.14/listitem?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-23
- Message: <li> elements must be contained in a <ul> or <ol>
- HTML: `<li class="pure-menu-item"><a href="index.html" class="pure-menu-link">Home</a></li>`
- XPath: `li:nth-child(1)`

**Failure 2:**
- First identified: 2026-12-23
- Message: <li> elements must be contained in a <ul> or <ol>
- HTML: `<li class="pure-menu-item"><a href="data-good.html" class="pure-menu-link">Products - Good</a></li>`
- XPath: `li:nth-child(2)`

**Failure 3:**
- First identified: 2026-12-23
- Message: <li> elements must be contained in a <ul> or <ol>
- HTML: `<li class="pure-menu-item"><a href="data-bad.html" class="pure-menu-link">Products - Bad</a></li>`
- XPath: `li:nth-child(3)`

**Failure 4:**
- First identified: 2026-12-23
- Message: <li> elements must be contained in a <ul> or <ol>
- HTML: `<li class="pure-menu-item"><a href="content-good.html" class="pure-menu-link">About - Good</a></li>`
- XPath: `li:nth-child(4)`

**Failure 5:**
- First identified: 2026-12-23
- Message: <li> elements must be contained in a <ul> or <ol>
- HTML: `<li class="pure-menu-item"><a href="content-bad.html" class="pure-menu-link">About - Bad</a></li>`
- XPath: `li:nth-child(5)`

*... and 2 more failures for this rule*

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-23
- Message: All page content should be contained by landmarks
- HTML: `<a class="pure-menu-heading" href="index.html">Acme</a>`
- XPath: `.pure-menu-heading`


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

- Equal Access records rule identifiers only for failures, so a rule's execution is unknown unless it failed.
- AccessLint records rule identifiers only for failures, so a rule's execution is unknown unless it failed.
- Sa11y records rule identifiers only for failures, so a rule's execution is unknown unless it failed.
- Frame and shadow-root coverage is bounded by each engine's own traversal. Findings inside frames may be attributed to the frame element in the top document.
- Every accepted page was scanned.

See the HTML report for the per-criterion coverage table and the manual assessment workspace.

## 🔗 Multi-engine evidence

Raw observations are never merged by this section. A correlated issue needs the same resolved target and a compatible failure mechanism.

- Raw engine observations: 729
- Correlated issues (2+ engines, same resolved target): 31
- Verified cross-engine equivalents: 0
- Equivalent but version-mismatched mappings: 31
- Inferred equivalents (no ACT mapping): 0
- Single-engine findings: 20
- Related but distinct findings: 2
- Target disagreements: 6
- Not comparable (different test conditions): 0
- Insufficient evidence (unresolved target or unmapped rule): 605

### Observations per page and engine

| Page | accesslint | alfa | axe | equalAccess | sa11y |
|:---|---:---:|---:|---:|---:|---:|
| https://fyvr.net/apply-bad.html | 29 | 64 | 30 | 53 | 17 |
| https://fyvr.net/content-bad.html | 14 | 83 | 22 | 30 | 11 |
| https://fyvr.net/data-bad.html | 0 | 72 | 1 | 14 | 1 |
| https://fyvr.net/apply.html | 0 | 49 | 0 | 21 | 0 |
| https://fyvr.net/data-good.html | 0 | 57 | 0 | 6 | 0 |
| https://fyvr.net/content-good.html | 0 | 53 | 0 | 3 | 0 |
| https://fyvr.net/thankyou.html | 1 | 25 | 9 | 4 | 0 |
| https://fyvr.net/ | 0 | 18 | 0 | 3 | 0 |
| https://fyvr.net/index.html | 0 | 18 | 0 | 3 | 0 |
| https://fyvr.net/www.intuit.com | 5 | 4 | 5 | 3 | 1 |

### Correlated findings

#### ACT c487ae — https://fyvr.net/content-bad.html

- Target: `dom:v1:82b349e781bf989827d0e89bc22e3f927f5ae4d231d23387ce9f1a494c9eaf93:/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/a[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access, Sa11y
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r11` | `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/5/alfa/failures/3` |
| Equal Access | `a_text_purpose` | `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/5/equalAccess/failures/20` |
| Sa11y | `LINK_EMPTY` | `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/a[1]` | xpath-absolute | `report.json#/results/5/sa11y/failures/3` |
| axe | `link-name` | `a[href$="www.intuit.com"]` | css | `report.json#/results/5/axe/failures/12` |
| AccessLint | `navigable/link-name` | `div &gt; a[href="www.intuit.com"]` | css | `report.json#/results/5/accesslint/failures/11` |

#### ACT e086e5 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[2]/input[3]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[2]/input[3]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/17` |
| AccessLint | `labels-and-names/form-label` | `#z` | css | `report.json#/results/7/accesslint/failures/2` |
| axe | `label` | `#z` | css | `report.json#/results/7/axe/failures/5` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[2]/input[3]` | xpath-absolute | `report.json#/results/7/alfa/failures/49` |

#### ACT e086e5 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[2]/select[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `labels-and-names/form-label` | `#st` | css | `report.json#/results/7/accesslint/failures/1` |
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[2]/select[1]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/15` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[2]/select[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/48` |
| axe | `select-name` | `#st` | css | `report.json#/results/7/axe/failures/28` |

#### ACT e086e5 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[2]/span[6]/input[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[2]/span[6]/input[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/50` |
| AccessLint | `labels-and-names/form-label` | `#current` | css | `report.json#/results/7/accesslint/failures/3` |
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[2]/span[6]/input[1]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/19` |
| axe | `label` | `#current` | css | `report.json#/results/7/axe/failures/6` |

#### ACT e086e5 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/input[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/input[1]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/22` |
| axe | `label` | `#co` | css | `report.json#/results/7/axe/failures/7` |
| AccessLint | `labels-and-names/form-label` | `#co` | css | `report.json#/results/7/accesslint/failures/4` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/input[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/51` |

#### ACT e086e5 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/input[2]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/input[2]` | xpath-absolute | `report.json#/results/7/alfa/failures/52` |
| axe | `label` | `#jo` | css | `report.json#/results/7/axe/failures/8` |
| AccessLint | `labels-and-names/form-label` | `#jo` | css | `report.json#/results/7/accesslint/failures/5` |
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/input[2]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/24` |

#### ACT e086e5 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/input[5]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `label` | `#ezip` | css | `report.json#/results/7/axe/failures/9` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/input[5]` | xpath-absolute | `report.json#/results/7/alfa/failures/54` |
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/input[5]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/31` |
| AccessLint | `labels-and-names/form-label` | `#ezip` | css | `report.json#/results/7/accesslint/failures/7` |

#### ACT e086e5 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/input[6]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `labels-and-names/form-label` | `#start` | css | `report.json#/results/7/accesslint/failures/9` |
| axe | `label` | `#start` | css | `report.json#/results/7/axe/failures/11` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/input[6]` | xpath-absolute | `report.json#/results/7/alfa/failures/56` |
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/input[6]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/37` |

#### ACT e086e5 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/select[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/select[1]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/29` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/select[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/53` |
| axe | `select-name` | `#estate` | css | `report.json#/results/7/axe/failures/29` |
| AccessLint | `labels-and-names/form-label` | `#estate` | css | `report.json#/results/7/accesslint/failures/6` |

#### ACT e086e5 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/span[8]/input[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `label` | `#contact` | css | `report.json#/results/7/axe/failures/10` |
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/span[8]/input[1]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/35` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/span[8]/input[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/55` |
| AccessLint | `labels-and-names/form-label` | `#contact` | css | `report.json#/results/7/accesslint/failures/8` |

#### ACT e086e5 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/input[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/input[1]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/39` |
| AccessLint | `labels-and-names/form-label` | `#uni` | css | `report.json#/results/7/accesslint/failures/10` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/input[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/57` |
| axe | `label` | `#uni` | css | `report.json#/results/7/axe/failures/12` |

#### ACT e086e5 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/input[2]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/input[2]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/42` |
| axe | `label` | `#grad` | css | `report.json#/results/7/axe/failures/13` |
| AccessLint | `labels-and-names/form-label` | `#grad` | css | `report.json#/results/7/accesslint/failures/11` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/input[2]` | xpath-absolute | `report.json#/results/7/alfa/failures/58` |

#### ACT 23a2a8 — https://fyvr.net/content-bad.html

- Target: `dom:v1:82b349e781bf989827d0e89bc22e3f927f5ae4d231d23387ce9f1a494c9eaf93:/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/div[1]/img[1]` (resolved)
- Engines: ALFA, axe, Equal Access, Sa11y
- ACT rules: 23a2a8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `img_alt_valid` | `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/div[1]/img[1]` | xpath-absolute | `report.json#/results/5/equalAccess/failures/15` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r2` | `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/div[1]/img[1]` | xpath-absolute | `report.json#/results/5/alfa/failures/13` |
| axe | `image-alt` | `img[width="145"]` | css | `report.json#/results/5/axe/failures/9` |
| Sa11y | `MISSING_ALT` | `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/div[1]/img[1]` | xpath-absolute | `report.json#/results/5/sa11y/failures/6` |

#### ACT 59796f — https://fyvr.net/content-bad.html

- Target: `dom:v1:82b349e781bf989827d0e89bc22e3f927f5ae4d231d23387ce9f1a494c9eaf93:/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/input[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: 59796f
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `imagebutton_alt_exists` | `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/input[1]` | xpath-absolute | `report.json#/results/5/equalAccess/failures/10` |
| axe | `input-image-alt` | `input` | css | `report.json#/results/5/axe/failures/10` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r28` | `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/input[1]` | xpath-absolute | `report.json#/results/5/alfa/failures/14` |
| AccessLint | `text-alternatives/input-image-alt` | `div &gt; input` | css | `report.json#/results/5/accesslint/failures/2` |

#### ACT b5c3f8 — https://fyvr.net/content-bad.html

- Target: `dom:v1:82b349e781bf989827d0e89bc22e3f927f5ae4d231d23387ce9f1a494c9eaf93:/html[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Sa11y. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `html-has-lang` | `html` | css | `report.json#/results/5/axe/failures/7` |
| AccessLint | `readable/html-has-lang` | `html` | css | `report.json#/results/5/accesslint/failures/12` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r4` | `/html[1]` | xpath-absolute | `report.json#/results/5/alfa/failures/15` |
| Equal Access | `html_lang_exists` | `/html[1]` | xpath-absolute | `report.json#/results/5/equalAccess/failures/0` |

#### ACT b5c3f8 — https://fyvr.net/www.intuit.com

- Target: `dom:v1:4bb450e418ea3b98ddffbdc9e4edc73ecfa14a52abeccc8bbf2d627a89396e9e:/html[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: b5c3f8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Sa11y. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `html-has-lang` | `html` | css | `report.json#/results/8/axe/failures/0` |
| Equal Access | `html_lang_exists` | `/html[1]` | xpath-absolute | `report.json#/results/8/equalAccess/failures/0` |
| AccessLint | `readable/html-has-lang` | `html` | css | `report.json#/results/8/accesslint/failures/4` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r4` | `/html[1]` | xpath-absolute | `report.json#/results/8/alfa/failures/0` |

#### ACT b4f0c3 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/head[1]/meta[2]` (resolved)
- Engines: AccessLint, ALFA, axe
- ACT rules: b4f0c3
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Sa11y. Silence is not a pass.
- No comparable rule: Equal Access.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `meta-viewport` | `meta[name="viewport"]` | css | `report.json#/results/7/axe/failures/26` |
| AccessLint | `distinguishable/meta-viewport` | `head &gt; meta[name="viewport"]` | css | `report.json#/results/7/accesslint/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r47` | `/html[1]/head[1]/meta[2]` | xpath-absolute | `report.json#/results/7/alfa/failures/6` |

#### ACT e086e5 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/div[1]/span[2]/input[1]` (resolved)
- Engines: ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/div[1]/span[2]/input[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/59` |
| axe | `label` | `input[value="a"]` | css | `report.json#/results/7/axe/failures/14` |
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/div[1]/span[2]/input[1]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/44` |

#### ACT e086e5 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/div[1]/span[3]/input[1]` (resolved)
- Engines: ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/div[1]/span[3]/input[1]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/46` |
| axe | `label` | `input[value="b"]` | css | `report.json#/results/7/axe/failures/15` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/div[1]/span[3]/input[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/60` |

#### ACT e086e5 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/div[1]/span[4]/input[1]` (resolved)
- Engines: ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/div[1]/span[4]/input[1]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/48` |
| axe | `label` | `input[value="c"]` | css | `report.json#/results/7/axe/failures/16` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/div[1]/span[4]/input[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/61` |

#### ACT e086e5 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/div[1]/span[5]/input[1]` (resolved)
- Engines: ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/div[1]/span[5]/input[1]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/50` |
| axe | `label` | `input[value="d"]` | css | `report.json#/results/7/axe/failures/17` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/div[1]/span[5]/input[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/62` |

#### ACT e086e5 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/div[1]/span[6]/input[1]` (resolved)
- Engines: ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `label` | `input[value="f"]` | css | `report.json#/results/7/axe/failures/18` |
| Equal Access | `input_label_exists` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/div[1]/span[6]/input[1]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/52` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[4]/div[1]/span[6]/input[1]` | xpath-absolute | `report.json#/results/7/alfa/failures/63` |

#### ACT 23a2a8 — https://fyvr.net/content-bad.html

- Target: `dom:v1:82b349e781bf989827d0e89bc22e3f927f5ae4d231d23387ce9f1a494c9eaf93:/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/p[1]/img[1]` (resolved)
- Engines: ALFA, Equal Access, Sa11y
- ACT rules: 23a2a8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: axe, AccessLint. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r2` | `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/p[1]/img[1]` | xpath-absolute | `report.json#/results/5/alfa/failures/12` |
| Equal Access | `img_alt_valid` | `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/p[1]/img[1]` | xpath-absolute | `report.json#/results/5/equalAccess/failures/6` |
| Sa11y | `MISSING_ALT` | `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/p[1]/img[1]` | xpath-absolute | `report.json#/results/5/sa11y/failures/4` |

#### ACT 2779a5 — https://fyvr.net/content-bad.html

- Target: `dom:v1:82b349e781bf989827d0e89bc22e3f927f5ae4d231d23387ce9f1a494c9eaf93:/html[1]` (resolved)
- Engines: AccessLint, axe, Equal Access
- ACT rules: 2779a5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, Sa11y. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `page_title_exists` | `/html[1]` | xpath-absolute | `report.json#/results/5/equalAccess/failures/1` |
| axe | `document-title` | `html` | css | `report.json#/results/5/axe/failures/4` |
| AccessLint | `navigable/document-title` | `html` | css | `report.json#/results/5/accesslint/failures/7` |

#### ACT c487ae — https://fyvr.net/content-bad.html

- Target: `dom:v1:82b349e781bf989827d0e89bc22e3f927f5ae4d231d23387ce9f1a494c9eaf93:/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/div[1]/map[1]/area[1]` (resolved)
- Engines: ALFA, axe, Equal Access
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint, Sa11y. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `area-alt` | `area` | css | `report.json#/results/5/axe/failures/0` |
| Equal Access | `a_text_purpose` | `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/div[1]/map[1]/area[1]` | xpath-absolute | `report.json#/results/5/equalAccess/failures/18` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r11` | `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/div[1]/map[1]/area[1]` | xpath-absolute | `report.json#/results/5/alfa/failures/2` |

#### ACT 5c01ea — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/span[8]/input[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: 5c01ea
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.
- No comparable rule: AccessLint, Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `aria_attribute_valid` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/span[8]/input[1]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/34` |
| axe | `aria-allowed-attr` | `#contact` | css | `report.json#/results/7/axe/failures/0` |

#### ACT 5f99a7 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/span[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: 5f99a7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, AccessLint. Silence is not a pass.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `aria_attribute_allowed` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/span[1]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/20` |
| axe | `aria-valid-attr` | `span[aria-super="true"]` | css | `report.json#/results/7/axe/failures/4` |

#### ACT 674b10 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[1]/span[2]` (resolved)
- Engines: axe, Equal Access
- ACT rules: 674b10
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, AccessLint. Silence is not a pass.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `aria_role_allowed` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[1]/span[2]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/4` |
| axe | `aria-roles` | `span[role="contact"]` | css | `report.json#/results/7/axe/failures/2` |

#### ACT 6a7281 — https://fyvr.net/apply-bad.html

- Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/span[8]/input[1]` (resolved)
- Engines: axe, Equal Access
- ACT rules: 6a7281
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: ALFA, AccessLint. Silence is not a pass.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `aria_attribute_value_valid` | `/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/span[8]/input[1]` | xpath-absolute | `report.json#/results/7/equalAccess/failures/33` |
| axe | `aria-valid-attr-value` | `#contact` | css | `report.json#/results/7/axe/failures/3` |

#### ACT afw4f7 — https://fyvr.net/content-bad.html

- Target: `dom:v1:82b349e781bf989827d0e89bc22e3f927f5ae4d231d23387ce9f1a494c9eaf93:/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/p[6]` (resolved)
- Engines: axe, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: AccessLint. Silence is not a pass.
- No comparable rule: ALFA, Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/p[6]` | xpath-absolute | `report.json#/results/5/equalAccess/failures/21` |
| axe | `color-contrast` | `.grey` | css | `report.json#/results/5/axe/failures/3` |

#### ACT c487ae — https://fyvr.net/content-bad.html

- Target: `dom:v1:82b349e781bf989827d0e89bc22e3f927f5ae4d231d23387ce9f1a494c9eaf93:/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/p[2]/a[1]` (resolved)
- Engines: ALFA, Equal Access
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: axe, AccessLint, Sa11y. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r11` | `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/p[2]/a[1]` | xpath-absolute | `report.json#/results/5/alfa/failures/1` |
| Equal Access | `a_text_purpose` | `/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/p[2]/a[1]` | xpath-absolute | `report.json#/results/5/equalAccess/failures/8` |

### Single-engine findings

One engine reported each of these on a target no other engine reported at the same time. Silence is not a pass; these are review candidates, not confirmed misses.

- ACT ff89c9 — https://fyvr.net/content-bad.html
  - Target: `dom:v1:82b349e781bf989827d0e89bc22e3f927f5ae4d231d23387ce9f1a494c9eaf93:/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[5]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r42)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: AccessLint, Sa11y.
- ACT 97a4e1 — https://fyvr.net/apply-bad.html
  - Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[3]/input[3]`
  - Only engine: Equal Access (input_label_exists)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint, Sa11y — a candidate for review.
- ACT ff89c9 — https://fyvr.net/thankyou.html
  - Target: `dom:v1:ec6ec7aace4cdc7a9f578eb9f70439fdd9da1d86f76726cb356e434bfad5b498:/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r42)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: AccessLint, Sa11y.
- ACT c487ae — https://fyvr.net/content-bad.html
  - Target: `dom:v1:82b349e781bf989827d0e89bc22e3f927f5ae4d231d23387ce9f1a494c9eaf93:/html[1]/body[1]/div[1]/main[1]/article[1]/div[1]/p[2]/a[1]/img[1]`
  - Only engine: Sa11y (LINK_IMAGE_NO_ALT_TEXT)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access, AccessLint — a candidate for review.
- ACT ff89c9 — https://fyvr.net/content-bad.html
  - Target: `dom:v1:82b349e781bf989827d0e89bc22e3f927f5ae4d231d23387ce9f1a494c9eaf93:/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[7]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r42)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: AccessLint, Sa11y.
- ACT ff89c9 — https://fyvr.net/thankyou.html
  - Target: `dom:v1:ec6ec7aace4cdc7a9f578eb9f70439fdd9da1d86f76726cb356e434bfad5b498:/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r42)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: AccessLint, Sa11y.
- ACT c487ae — https://fyvr.net/content-bad.html
  - Target: `dom:v1:82b349e781bf989827d0e89bc22e3f927f5ae4d231d23387ce9f1a494c9eaf93:/html[1]/body[1]/div[1]/a[1]`
  - Only engine: Sa11y (LINK_EMPTY_NO_LABEL)
  - Mapped to the same ACT rule but silent here: axe, ALFA, Equal Access, AccessLint — a candidate for review.
- ACT ff89c9 — https://fyvr.net/content-bad.html
  - Target: `dom:v1:82b349e781bf989827d0e89bc22e3f927f5ae4d231d23387ce9f1a494c9eaf93:/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r42)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: AccessLint, Sa11y.
- ACT ff89c9 — https://fyvr.net/thankyou.html
  - Target: `dom:v1:ec6ec7aace4cdc7a9f578eb9f70439fdd9da1d86f76726cb356e434bfad5b498:/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[5]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r42)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: AccessLint, Sa11y.
- ACT ff89c9 — https://fyvr.net/content-bad.html
  - Target: `dom:v1:82b349e781bf989827d0e89bc22e3f927f5ae4d231d23387ce9f1a494c9eaf93:/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[2]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r42)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: AccessLint, Sa11y.
- ACT 97a4e1 — https://fyvr.net/apply-bad.html
  - Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[1]/input[2]`
  - Only engine: Equal Access (input_label_exists)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint, Sa11y — a candidate for review.
- ACT ff89c9 — https://fyvr.net/content-bad.html
  - Target: `dom:v1:82b349e781bf989827d0e89bc22e3f927f5ae4d231d23387ce9f1a494c9eaf93:/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[4]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r42)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: AccessLint, Sa11y.
- ACT ff89c9 — https://fyvr.net/thankyou.html
  - Target: `dom:v1:ec6ec7aace4cdc7a9f578eb9f70439fdd9da1d86f76726cb356e434bfad5b498:/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r42)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: AccessLint, Sa11y.
- ACT ff89c9 — https://fyvr.net/content-bad.html
  - Target: `dom:v1:82b349e781bf989827d0e89bc22e3f927f5ae4d231d23387ce9f1a494c9eaf93:/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r42)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: AccessLint, Sa11y.
- ACT ff89c9 — https://fyvr.net/thankyou.html
  - Target: `dom:v1:ec6ec7aace4cdc7a9f578eb9f70439fdd9da1d86f76726cb356e434bfad5b498:/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r42)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: AccessLint, Sa11y.
- ACT ff89c9 — https://fyvr.net/content-bad.html
  - Target: `dom:v1:82b349e781bf989827d0e89bc22e3f927f5ae4d231d23387ce9f1a494c9eaf93:/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r42)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: AccessLint, Sa11y.
- ACT 97a4e1 — https://fyvr.net/apply-bad.html
  - Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[1]/input[1]`
  - Only engine: Equal Access (input_label_exists)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint, Sa11y — a candidate for review.
- ACT ff89c9 — https://fyvr.net/thankyou.html
  - Target: `dom:v1:ec6ec7aace4cdc7a9f578eb9f70439fdd9da1d86f76726cb356e434bfad5b498:/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[7]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r42)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: AccessLint, Sa11y.
- ACT 97a4e1 — https://fyvr.net/apply-bad.html
  - Target: `dom:v1:6765a5cb6f3d0adac99232a91bf1c158c8774e8e43b89fd534fead3b3db0978f:/html[1]/body[1]/div[1]/main[1]/div[1]/form[1]/div[1]/div[2]/input[1]`
  - Only engine: Equal Access (input_label_exists)
  - Mapped to the same ACT rule but silent here: axe, ALFA, AccessLint, Sa11y — a candidate for review.
- ACT ff89c9 — https://fyvr.net/thankyou.html
  - Target: `dom:v1:ec6ec7aace4cdc7a9f578eb9f70439fdd9da1d86f76726cb356e434bfad5b498:/html[1]/body[1]/div[1]/div[1]/div[1]/ul[1]/li[3]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r42)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: AccessLint, Sa11y.

### Native rules without an ACT mapping

These rules cannot be compared across engines yet. An engine that stays silent on an unmapped rule is not evidence that it passed.

| Engine | Native rule | Observations |
|---|---|---:|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r66` | 315 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r111` | 64 |
| Equal Access | `style_focus_visible` | 30 |
| axe | `listitem` | 21 |
| Equal Access | `aria_content_in_landmark` | 12 |
| Sa11y | `LABELS_NO_FOR_ATTRIBUTE` | 11 |
| Equal Access | `style_color_misuse` | 9 |
| Equal Access | `style_highcontrast_visible` | 9 |
| AccessLint | `labels-and-names/label-placeholder-only` | 8 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r57` | 7 |
| axe | `region` | 7 |
| Equal Access | `input_checkboxes_grouped` | 7 |
| Equal Access | `input_label_visible` | 7 |
| Equal Access | `text_sensory_misuse` | 6 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r78` | 5 |
| … | 39 more engine/rule pairs | |

### Target disagreements

- act:e086e5 on https://fyvr.net/apply-bad.html: 16 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:ff89c9 on https://fyvr.net/content-bad.html: 7 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:c487ae on https://fyvr.net/content-bad.html: 5 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:23a2a8 on https://fyvr.net/content-bad.html: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:97a4e1 on https://fyvr.net/apply-bad.html: 4 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:ff89c9 on https://fyvr.net/thankyou.html: 7 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.

### Related but distinct

- https://fyvr.net/apply-bad.html — act:5c01ea + act:6a7281 + act:e086e5 (Distinct failure mechanisms on one target. Shown as related, never merged.)
- https://fyvr.net/content-bad.html — act:2779a5 + act:b5c3f8 (Distinct failure mechanisms on one target. Shown as related, never merged.)

## 🧪 ACT rule coverage

Grouped by W3C ACT rule, so engines can be compared on the same test. An engine that reports nothing is silent, not passing; single-engine findings are candidates for either a false positive or a missed detection and need review. Findings include observations whose target could not be resolved; the target count includes only resolved targets.

### [e086e5 — Form field has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/e086e5/)

- W3C ACT rule: [e086e5](https://www.w3.org/WAI/standards-guidelines/act/rules/e086e5/)
- WCAG: 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: axe, alfa, equalAccess, accesslint
- Findings: 68 across 20 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-input-field-name` (verified), `label` (verified), `select-name` (verified) | 16 |
| alfa | `sia-r8` (verified) | 16 |
| equalAccess | `input_label_exists` (verified) | 20 |
| accesslint | `labels-and-names/form-label` (verified) | 16 |

### [97a4e1 — Button has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/97a4e1/)

- W3C ACT rule: [97a4e1](https://www.w3.org/WAI/standards-guidelines/act/rules/97a4e1/)
- WCAG: 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: equalAccess
- Silent but executed: axe, alfa, accesslint, sa11y (not a pass)
- Findings: 20 across 20 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-command-name` (verified), `button-name` (verified) | 0 |
| alfa | `sia-r12` (verified) | 0 |
| equalAccess | `input_label_exists` (verified) | 20 |
| accesslint | `labels-and-names/button-name` (verified) | 0 |
| sa11y | `BTN_EMPTY` (verified), `BTN_EMPTY_LABELLEDBY` (verified) | 0 |

### [c487ae — Link has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/c487ae/)

- W3C ACT rule: [c487ae](https://www.w3.org/WAI/standards-guidelines/act/rules/c487ae/) (proposed)
- WCAG: 1.1.1, 2.4.4, 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, alfa, equalAccess, accesslint, sa11y
- Findings: 14 across 5 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `area-alt` (verified), `link-name` (verified) | 3 |
| alfa | `sia-r11` (verified) | 3 |
| equalAccess | `a_text_purpose` (verified) | 3 |
| accesslint | `navigable/link-name` (verified) | 2 |
| sa11y | `LINK_EMPTY` (verified), `LINK_EMPTY_LABELLEDBY` (verified), `LINK_EMPTY_NO_LABEL` (verified), `LINK_IMAGE_NO_ALT_TEXT` (verified), `LINK_UNPRONOUNCEABLE` (verified) | 3 |

### [ff89c9](https://www.w3.org/WAI/standards-guidelines/act/rules/ff89c9/)

- W3C ACT rule: [ff89c9](https://www.w3.org/WAI/standards-guidelines/act/rules/ff89c9/)
- Engines mapped: axe, alfa, equalAccess
- Engines reporting: alfa
- Silent but executed: axe, equalAccess (not a pass)
- Findings: 14 across 14 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-required-children` (verified), `aria-required-parent` (verified) | 0 |
| alfa | `sia-r42` (verified) | 14 |
| equalAccess | `aria_parent_required` (verified) | 0 |

### [23a2a8 — Image has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/23a2a8/)

- W3C ACT rule: [23a2a8](https://www.w3.org/WAI/standards-guidelines/act/rules/23a2a8/) (proposed)
- WCAG: 1.1.1
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, alfa, equalAccess, accesslint, sa11y
- Findings: 10 across 2 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `image-alt` (verified), `role-img-alt` (verified) | 2 |
| alfa | `sia-r2` (verified) | 2 |
| equalAccess | `img_alt_valid` (verified) | 2 |
| accesslint | `text-alternatives/img-alt` (verified) | 2 |
| sa11y | `ALT_UNPRONOUNCEABLE` (verified), `LINK_ALT_UNPRONOUNCEABLE` (verified), `MISSING_ALT` (verified), `MISSING_ALT_LINK` (verified), `MISSING_ALT_LINK_HAS_TEXT` (verified) | 2 |

### [b5c3f8](https://www.w3.org/WAI/standards-guidelines/act/rules/b5c3f8/)

- W3C ACT rule: [b5c3f8](https://www.w3.org/WAI/standards-guidelines/act/rules/b5c3f8/)
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, alfa, equalAccess, accesslint, sa11y
- Findings: 10 across 2 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `html-has-lang` (verified) | 2 |
| alfa | `sia-r4` (verified) | 2 |
| equalAccess | `html_lang_exists` (verified) | 2 |
| accesslint | `readable/html-has-lang` (verified) | 2 |
| sa11y | `META_LANG` (verified) | 2 |

### [2779a5 — HTML page has non-empty title](https://www.w3.org/WAI/standards-guidelines/act/rules/2779a5/)

- W3C ACT rule: [2779a5](https://www.w3.org/WAI/standards-guidelines/act/rules/2779a5/)
- WCAG: 2.4.2
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, alfa, equalAccess, accesslint, sa11y
- Findings: 5 across 1 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `document-title` (verified) | 1 |
| alfa | `sia-r1` (verified) | 1 |
| equalAccess | `page_title_exists` (verified) | 1 |
| accesslint | `navigable/document-title` (verified) | 1 |
| sa11y | `META_TITLE` (verified) | 1 |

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

### [59796f](https://www.w3.org/WAI/standards-guidelines/act/rules/59796f/)

- W3C ACT rule: [59796f](https://www.w3.org/WAI/standards-guidelines/act/rules/59796f/)
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: axe, alfa, equalAccess, accesslint
- Findings: 4 across 1 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `input-image-alt` (verified) | 1 |
| alfa | `sia-r28` (verified) | 1 |
| equalAccess | `imagebutton_alt_exists` (verified) | 1 |
| accesslint | `text-alternatives/input-image-alt` (verified) | 1 |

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

### [b4f0c3 — Meta viewport allows for zoom](https://www.w3.org/WAI/standards-guidelines/act/rules/b4f0c3/)

- W3C ACT rule: [b4f0c3](https://www.w3.org/WAI/standards-guidelines/act/rules/b4f0c3/) (proposed)
- WCAG: 1.4.4, 1.4.10
- Engines mapped: axe, alfa, accesslint, sa11y
- Engines reporting: axe, alfa, accesslint, sa11y
- Findings: 4 across 1 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `meta-viewport` (verified) | 1 |
| alfa | `sia-r47` (verified) | 1 |
| accesslint | `distinguishable/meta-viewport` (verified) | 1 |
| sa11y | `META_MAX` (verified), `META_SCALABLE` (verified) | 1 |

### [5c01ea](https://www.w3.org/WAI/standards-guidelines/act/rules/5c01ea/)

- W3C ACT rule: [5c01ea](https://www.w3.org/WAI/standards-guidelines/act/rules/5c01ea/)
- Engines mapped: axe, alfa, equalAccess
- Engines reporting: axe, alfa, equalAccess
- Findings: 3 across 1 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-allowed-attr` (verified), `aria-prohibited-attr` (verified) | 1 |
| alfa | `sia-r18` (verified) | 1 |
| equalAccess | `aria_attribute_valid` (verified) | 1 |

### [6a7281](https://www.w3.org/WAI/standards-guidelines/act/rules/6a7281/)

- W3C ACT rule: [6a7281](https://www.w3.org/WAI/standards-guidelines/act/rules/6a7281/)
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: axe, alfa, equalAccess
- Silent but executed: accesslint (not a pass)
- Findings: 3 across 1 resolved target(s)
- Coverage: multiple-engines-with-silence — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-valid-attr-value` (verified) | 1 |
| alfa | `sia-r19` (verified) | 1 |
| equalAccess | `aria_attribute_value_valid` (verified) | 1 |
| accesslint | `aria/aria-valid-attr-value` (verified) | 0 |

### [afw4f7 — Text has minimum contrast](https://www.w3.org/WAI/standards-guidelines/act/rules/afw4f7/)

- W3C ACT rule: [afw4f7](https://www.w3.org/WAI/standards-guidelines/act/rules/afw4f7/) (proposed)
- WCAG: 1.4.3
- Engines mapped: axe, equalAccess, accesslint
- Engines reporting: axe, equalAccess, accesslint
- Findings: 3 across 1 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `color-contrast` (verified) | 1 |
| equalAccess | `text_contrast_sufficient` (verified) | 1 |
| accesslint | `distinguishable/color-contrast` (verified) | 1 |

### [bf051a](https://www.w3.org/WAI/standards-guidelines/act/rules/bf051a/)

- W3C ACT rule: [bf051a](https://www.w3.org/WAI/standards-guidelines/act/rules/bf051a/)
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: sa11y
- Silent but executed: axe, alfa, equalAccess, accesslint (not a pass)
- Findings: 2 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `html-lang-valid` (verified) | 0 |
| alfa | `sia-r5` (verified) | 0 |
| equalAccess | `html_lang_valid` (verified) | 0 |
| accesslint | `readable/html-lang-valid` (verified) | 0 |
| sa11y | `META_LANG` (verified), `META_LANG_VALID` (verified) | 2 |

### [09o5cg — Text has enhanced contrast](https://www.w3.org/WAI/standards-guidelines/act/rules/09o5cg/)

- W3C ACT rule: [09o5cg](https://www.w3.org/WAI/standards-guidelines/act/rules/09o5cg/) (proposed)
- WCAG: 1.4.6
- Engines mapped: axe, accesslint
- Engines reporting: axe
- Silent but executed: accesslint (not a pass)
- Findings: 1 across 1 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `color-contrast` (verified), `color-contrast-enhanced` (verified) | 1 |
| accesslint | `distinguishable/color-contrast-enhanced` (verified) | 0 |

### [46ca7f — Element marked as decorative is not exposed](https://www.w3.org/WAI/standards-guidelines/act/rules/46ca7f/)

- W3C ACT rule: [46ca7f](https://www.w3.org/WAI/standards-guidelines/act/rules/46ca7f/) (proposed)
- WCAG: 1.1.1
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: equalAccess
- Silent but executed: axe, alfa, accesslint (not a pass)
- Findings: 1 across 1 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `presentation-role-conflict` (verified) | 0 |
| alfa | `sia-r86` (verified) | 0 |
| equalAccess | `aria_attribute_valid` (verified) | 1 |
| accesslint | `aria/presentation-role-conflict` (verified) | 0 |

### [kb1m8s](https://www.w3.org/WAI/standards-guidelines/act/rules/kb1m8s/)

- W3C ACT rule: [kb1m8s](https://www.w3.org/WAI/standards-guidelines/act/rules/kb1m8s/)
- Engines mapped: alfa
- Engines reporting: alfa
- Findings: 1 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| alfa | `sia-r18` (verified) | 1 |

## 🕓 Changes since the previous comparable run

- Comparability: comparable-with-unknown-conditions
- Condition uncertainty: one execution has no recorded scan context
- Condition uncertainty: engine versions are not recorded in both executions

- Previous correlated issues: 0
- Current correlated issues: 31
- Persisting: 0
- Changed evidence (same page element, document changed): 0
- Newly observed: 31
- Not observed in this run: 0 (this is not the same as fixed)
