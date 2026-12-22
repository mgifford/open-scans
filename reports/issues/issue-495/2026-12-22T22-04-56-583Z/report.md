# Scan Report: Complete audit - Accessible University After

- Issue: https://github.com/mgifford/open-scans/issues/495
- Submitted by: scheduled-scan
- Scanned at: 2026-12-22T22:04:15.550Z
- Engines requested: all supported engines
- Engines executed: axe, ALFA, Equal Access, AccessLint, Sa11y
- ⚠️ AccessLint failed on 1 page(s): page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'default-src 'none''. Either the 'unsafe-inline' keyword, a hash ('sha256-KqJA1m/a7A+KctYBKJR75bChscDI9FIV+NeO58+zJmA='), or a nonce ('nonce-...') is required to enable inline execution. Note also tha
- ⚠️ Sa11y failed on 1 page(s): Sa11y bundle could not be loaded: page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'default-src 'none''. Either the 'unsafe-inline' keyword, a hash ('sha256-TXjx7A0SelHCBYCFNUiP5VtIAWSSr/IQaHkTLBoPv4Q='), or a nonce ('nonce-...') is required to enab
- Observed engine versions: axe 4.14.0, ALFA 0.84.2, Equal Access 4.0.30, AccessLint 0.17.0, Sa11y 5.1.0
## What these findings are

Automated findings are potential accessibility issues, not a complete assessment of WCAG conformance.
More reported findings do not necessarily indicate better testing. Some findings require human review,
and some may be advisories or incorrect results.

- Engine observations: 983
- Unique reported occurrences: 983
- Unique remediation opportunities: 78
- Reported potential failures: 983
- Advisories: 0
- Findings needing review: 0
- Unresolved observations: 804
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

- Scan duration: 1.2 minutes
- Total URLs submitted: 11
- Accepted public URLs: 11
- Rejected URLs: 0
- 🎨 **Accessibility personalization (CSS media queries):**
  - 🌙 Dark mode: None of the scanned URLs support `prefers-color-scheme: dark`
  - ⚡ **Reduced motion:** 4 of 11 URLs (36%) support `prefers-reduced-motion: reduce`
  - 🔍 High contrast: None of the scanned URLs support `prefers-contrast: more`
  - 🖥️ Forced colors: None of the scanned URLs support `forced-colors: active`
  - 🪟 Reduced transparency: None of the scanned URLs support `prefers-reduced-transparency: reduce`
- ALFA outcomes: 3446 passed, 403 failed, 66 cantTell, 680 inapplicable
- axe outcomes: 4731 passed, 173 failed, 37 cantTell, 704 inapplicable
- Equal Access outcomes: 5833 passed, 213 failed (213 unique, 0 duplicate), 95 cantTell, 0 inapplicable
- AccessLint outcomes: 839 passed, 101 failed (101 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- Sa11y outcomes: 17 passed, 93 failed (93 unique, 0 duplicate), 46 warnings, 0 cantTell, 0 inapplicable
- Native warnings (not counted as WCAG failures): EMBED_VIDEO (16), LINK_IMAGE_ALT (12), CONTRAST_WARNING (6), LABELS_PLACEHOLDER (3), LINK_CLICK_HERE (3), LINK_IMAGE_ALT_AND_TEXT (2), SUS_ALT (2), HEADING_MISSING_ONE (1), LINK_IDENTICAL_NAME (1)
- Reflow risk outcomes (WCAG 1.4.10, indicator only — not a conformance verdict): 3 failed, 0 potential, 8 passed, 0 cantTell, 0 not executed
- Semantica11y outcomes (semantic HTML/ARIA suggestions, kept separate from WCAG violation counts): 23 errors, 11 warnings, 24 suggestions, 0 not executed
- Repeated observations within one engine: 0 (never merged across engines)
- Raw engine observations retained: 983
- Observations with unresolved or ambiguous targets: 3
- Correlated issues (2+ engines, same resolved target): 50 (0 ACT-verified, 0 inferred)
- Single-engine findings: 24; target disagreements: 8
- Related but distinct: 1; not comparable: 0

## 🔄 Changes Since Last Scan

- 🆕 **170 new unique issue(s)** detected for the first time in this scan

### 🆕 New Issues

- **A11Y-c8e83b37** `rule:reflow-risk|light` (reflowRisk) — https://openassessittoolkit.github.io/accessible_u/before_u.html
- **A11Y-5b6a0a4e** `wcag:wcag412|light` (axe) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-9ada64f8** `wcag:wcag412|light` (axe) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-3d432308** `wcag:wcag412|light` (axe) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-7c749f4b** `wcag:wcag412|light` (axe) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-911d86eb** `wcag:wcag412|light` (axe) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-8a8d933b** `wcag:wcag412|light` (axe) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-ad4dcd48** `wcag:wcag412|light` (axe) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-26ec69b3** `wcag:wcag412|light` (axe) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-99195571** `wcag:wcag412|light` (axe) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-4eb90649** `wcag:wcag412|light` (axe) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-13429f15** `wcag:wcag412|light` (axe) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-11a2f888** `wcag:wcag412|light` (axe) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-525a9254** `wcag:wcag412|light` (axe) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-3ee32fde** `wcag:wcag412|light` (axe) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-22e81e68** `wcag:wcag412|light` (axe) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-e48fbfda** `wcag:wcag412|light` (axe) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-1c8a8356** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-7be0d9ba** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-2883d11f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-b5dfbaa3** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-64892c50** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-1d46ba30** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-4503acbf** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-4b50971e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-1a7c4433** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-30b11192** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-991487ad** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-7a4f04f1** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-e939441f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-9168e983** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-38f6eb06** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-3f2e998a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-532ed962** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-80233971** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-35efde40** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-ea00059e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-b2b85688** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-926b7d63** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-1db0a711** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-a1f8b0a3** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-f3790e39** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-662633e1** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-b139db36** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-ae95ce9a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-5be6a393** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-38cb784a** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-9c8d7bfd** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-4b1df9b5** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-3ad0089e** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-4a00f379** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-2a222c63** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-21070d16** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-37787a92** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-3626dad0** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-b3fdad86** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-d57829db** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-a296898e** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-9ef4127f** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-34777c18** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-f1ad3396** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-cd5cb25b** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-59511a1e** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-99b8ab04** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-58f3c62e** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-59ab3c35** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-a5f123a5** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-54d69fe1** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-6f101ce2** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-7709bd0b** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-1e24e5cc** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-12f1a662** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-e16f88fe** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-7bb04d8b** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-32f6ffd0** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-44270594** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-220f4def** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-daafaa6d** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-b8880c75** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-f6529c58** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-256361f6** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-a2841fb8** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-2d1e4a5c** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-45cf04bc** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-87dd18a3** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-4f009cba** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-3e348006** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-5dcada8d** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-e87efffa** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-20b92a3e** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-6b7cbdac** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-c5bd6561** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-2f11f772** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-cfa75e3f** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-2da0436a** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-21e06c7d** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-da36e9e4** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-b90e93c2** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-abcef348** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-fffe51a8** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-d8716826** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-44963746** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-dbfdb82a** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-c35ca035** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-efe5d58b** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-3ad428b5** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-9c767090** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-14c303c2** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-020429df** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-775d3f0c** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-e827f469** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-dea8d1c2** `rule:style_color_misuse|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-1c2bff84** `rule:style_highcontrast_visible|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-db4c0fc5** `rule:text_quoted_correctly|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-3fb97920** `rule:text_sensory_misuse|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-d4d4ca2f** `rule:element_attribute_deprecated|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-dde16e90** `rule:frame_src_valid|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-0bbf0f00** `rule:element_attribute_deprecated|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-8bac7832** `rule:frame_src_valid|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-3aaba7fa** `rule:element_attribute_deprecated|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-d70f38dc** `rule:frame_src_valid|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-48a4a944** `rule:element_attribute_deprecated|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-2b208244** `rule:frame_src_valid|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-e4282209** `rule:text_quoted_correctly|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-0b5d0762** `rule:element_attribute_deprecated|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-3b27744a** `rule:frame_src_valid|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-e356a70c** `rule:element_attribute_deprecated|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-45b5ef1e** `rule:frame_src_valid|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-8b12b705** `rule:element_attribute_deprecated|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-c0a71739** `rule:frame_src_valid|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-b42cff07** `rule:element_attribute_deprecated|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-32a87328** `rule:frame_src_valid|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-3c0a23bc** `rule:element_attribute_deprecated|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-701397d7** `rule:frame_src_valid|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-cc3bff47** `rule:element_attribute_deprecated|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-9ba6e86d** `rule:frame_src_valid|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-cfd86e5b** `rule:element_attribute_deprecated|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-982dbe22** `rule:frame_src_valid|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-7ff2f9eb** `rule:text_quoted_correctly|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-525c42ee** `rule:element_attribute_deprecated|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-6232ba9d** `rule:frame_src_valid|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-03f73b45** `rule:element_attribute_deprecated|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-efd38065** `rule:frame_src_valid|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-068daae7** `rule:element_attribute_deprecated|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-8238db04** `rule:frame_src_valid|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-1d119b59** `rule:text_quoted_correctly|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-d40582e3** `rule:element_attribute_deprecated|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-5f9b2b4c** `rule:frame_src_valid|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-eb6f57b0** `rule:element_attribute_deprecated|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-84470dce** `rule:frame_src_valid|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-85f96750** `rule:text_quoted_correctly|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-a19c5db8** `rule:text_quoted_correctly|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-c6deea92** `rule:element_tabbable_unobscured|light` (equalAccess) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-e3b9744c** `rule:labels-and-names/frame-title-unique|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-af0649e9** `rule:labels-and-names/frame-title-unique|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-9d78a5e7** `rule:labels-and-names/frame-title-unique|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-edc60d0f** `rule:labels-and-names/frame-title-unique|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-621c6e05** `rule:labels-and-names/frame-title-unique|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-8c597c0b** `rule:labels-and-names/frame-title-unique|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-0faba91b** `rule:labels-and-names/frame-title-unique|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-7b833214** `rule:labels-and-names/frame-title-unique|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-06f581eb** `rule:labels-and-names/frame-title-unique|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-a322b49f** `rule:labels-and-names/frame-title-unique|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-989bcf61** `rule:labels-and-names/frame-title-unique|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-47a6af29** `rule:labels-and-names/frame-title-unique|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-7693dcc6** `rule:labels-and-names/frame-title-unique|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-a273711b** `rule:labels-and-names/frame-title-unique|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-acf5fbad** `rule:labels-and-names/frame-title-unique|light` (accesslint) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-ccac3b91** `rule:reflow-risk|light` (reflowRisk) — https://openassessittoolkit.github.io/accessible_u/issues.html
- **A11Y-66f4717a** `rule:reflow-risk|light` (reflowRisk) — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html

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
| [View Page](https://openassessittoolkit.github.io/accessible_u/issues.html) | 48 | 94 | 42 | 15 | **199** | Issues - Accessible University Demo Site |
| [View Page](https://openassessittoolkit.github.io/accessible_u/cheatsheet.html) | 18 | 30 | 19 | 0 | **67** | Page not found &middot; GitHub Pages |
| [View Page](https://openassessittoolkit.github.io/accessible_u/after_u.html) | 0 | 32 | 21 | 0 | **53** | After - Accessible University Demo Site - Accessible Version |
| [View Page](https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes) | 0 | 32 | 21 | 0 | **53** | After - Accessible University Demo Site - Accessible Version |
| [View Page](https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%1) | 5 | 3 | 4 | 5 | **17** | Empty test page |
| [View Page](https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%2) | 5 | 3 | 4 | 5 | **17** | Empty test page |
| [View Page](https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide3) | 5 | 3 | 4 | 5 | **17** | Empty test page |
| [View Page](https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%201) | 5 | 3 | 4 | 5 | **17** | Empty test page |
| [View Page](https://openassessittoolkit.github.io/accessible_u/somepage.html?ref=Slide%202) | 5 | 3 | 4 | 5 | **17** | Empty test page |

## 🧭 Reflow Risk (WCAG 1.4.10)

Page-level indicator: resizes to 320 CSS pixels wide and checks for horizontal overflow. This is a risk indicator, not a conformance verdict — see [Behavioral Accessibility Automation](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md) for what it can and cannot detect.

| Page | Result | Details | Page Title |
|---|---|---|---|
| [View Page](https://openassessittoolkit.github.io/accessible_u/before_u.html) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | Before - Accessible University Demo Site - Inaccessible Version |
| [View Page](https://openassessittoolkit.github.io/accessible_u/issues.html) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | Issues - Accessible University Demo Site |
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
| [SIA-R73](https://alfa.siteimprove.com/rules/sia-r73): Paragraphs of text have a line height that is not too small | **8** of 11 | [View Rule](https://alfa.siteimprove.com/rules/sia-r73) |
| [SIA-R47](https://alfa.siteimprove.com/rules/sia-r47) | **7** of 11 | [View Rule](https://alfa.siteimprove.com/rules/sia-r47) |
| [SIA-R66](https://alfa.siteimprove.com/rules/sia-r66): Text has enhanced contrast with its background | **5** of 11 | [View Rule](https://alfa.siteimprove.com/rules/sia-r66) |
| [SIA-R111](https://alfa.siteimprove.com/rules/sia-r111): Interactive elements have a sufficient target size | **4** of 11 | [View Rule](https://alfa.siteimprove.com/rules/sia-r111) |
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

**820 unique patterns** across 11 page(s) and 1044 occurrence(s). Container categories are selector-derived candidates, not component ownership.

Locator coverage: 809 pattern(s) with selectors, 0 mixed, 8 HTML-only, 3 with no locator.

| Category | Unique patterns | Occurrences | Pages |
|---|---:|---:|---:|
| Buttons | 9 | 17 | 4 |
| Complementary content | 14 | 28 | 2 |
| Footer | 11 | 17 | 3 |
| Dialogs | 1 | 2 | 2 |
| Document/page-level | 118 | 221 | 11 |
| Forms | 57 | 57 | 1 |
| Form controls | 24 | 33 | 3 |
| Frames and embeds | 1 | 1 | 1 |
| Headings | 28 | 44 | 8 |
| Images | 21 | 27 | 1 |
| Links | 120 | 127 | 11 |
| Lists | 118 | 118 | 2 |
| Main content | 147 | 165 | 3 |
| Navigation | 55 | 71 | 3 |
| Tables | 49 | 49 | 1 |
| Unassigned | 47 | 67 | 9 |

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

_Showing the first 20 of 820 patterns; see `patterns.csv` for all rows._


## Editorial, semantic and usability advisories

Native engine warnings that need human judgment. They are not WCAG failures or remediation opportunities.

| Rule | Engine | Instances |
| --- | --- | ---: |
| EMBED_VIDEO | Sa11y | 16 |
| LINK_IMAGE_ALT | Sa11y | 12 |
| CONTRAST_WARNING | Sa11y | 6 |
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
| https://openassessittoolkit.github.io/accessible_u/issues.html | https://openassessittoolkit.github.io/accessible_u/issues.html | OK | 200 | no | 50521 | 48 | 94 | 42 | 15 | 0 | Issues - Accessible University Demo Site |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-allowed-attr, aria-prohibited-attr, button-name |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_attribute_deprecated, element_tabbable_unobscured, frame_src_valid, style_color_misuse, style_highcontrast_visible, text_quoted_correctly, text_sensory_misuse |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: labels-and-names/frame-title-unique |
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
| https://openassessittoolkit.github.io/accessible_u/cheatsheet.html | https://openassessittoolkit.github.io/accessible_u/cheatsheet.html | FAIL | 404 | no | 19357 | 18 | 30 | 19 | 0 | 0 | page.addScriptTag: Executing inline script violates the following Content Security Policy directive 'default-src 'none''. Either the 'unsafe-inline' keyword, a hash ('sha256-KqJA1m/a7A+KctYBKJR75bChscDI9FIV+NeO58+zJmA='), or a nonce ('nonce-...') is required to enable inline execution. Note also that 'script-src' was not explicitly set, so 'default-src' is used as a fallback. The action has been blocked. |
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

### https://openassessittoolkit.github.io/accessible_u/issues.html

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-22
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/footer[1]/div[1]/a[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-22
- Message: The highest possible contrast of the text is 4:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/ol[1]/li[5]/p[1]/span[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-22
- Message: The highest possible contrast of the text is 4:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/ol[1]/li[5]/p[1]/span[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-22
- Message: The highest possible contrast of the text is 3.31:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/ol[1]/li[5]/p[1]/span[3]/text()[1]`

**Failure 4:**
- First identified: 2026-12-22
- Message: The highest possible contrast of the text is 3.31:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/ol[1]/li[7]/p[1]/span[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-22
- Message: The highest possible contrast of the text is 3.31:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/ol[1]/li[7]/p[1]/span[2]/text()[1]`

*... and 23 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-22
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-22
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/p[3]`

**Failure 3:**
- First identified: 2026-12-22
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/ol[1]/li[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-22
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/ol[1]/li[1]/p[2]`

**Failure 5:**
- First identified: 2026-12-22
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/ol[1]/li[2]/p[1]`

*... and 60 more failures for this rule*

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

### https://openassessittoolkit.github.io/accessible_u/issues.html

#### Rule: [aria-allowed-attr](https://dequeuniversity.com/rules/axe/4.14/aria-allowed-attr?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-22
- Message: Elements must only use supported ARIA attributes
- HTML: `<a class="ytmVideoInfoVideoTitle" aria-level="2" href="https://www.youtube.com/watch?v=ZsvZT5lTsFI"><span class="ytAttributedStringHost ytmVideoInfoLink ytAttributedStringWhiteSpaceNoWrap" style="">Missing bypass block (skip-to main content) assessment</span></a>`
- XPath: `li:nth-child(1) > iframe`

**Failure 2:**
- First identified: 2026-12-22
- Message: Elements must only use supported ARIA attributes
- HTML: `<a class="ytmVideoInfoVideoTitle" aria-level="2" href="https://www.youtube.com/watch?v=VlyRHqaS0yQ"><span class="ytAttributedStringHost ytmVideoInfoLink ytAttributedStringWhiteSpaceNoWrap" style="">Improper use of headings assessment</span></a>`
- XPath: `li:nth-child(2) > iframe`

**Failure 3:**
- First identified: 2026-12-22
- Message: Elements must only use supported ARIA attributes
- HTML: `<a class="ytmVideoInfoVideoTitle" aria-level="2" href="https://www.youtube.com/watch?v=RFNu4T6p5B4"><span class="ytAttributedStringHost ytmVideoInfoLink ytAttributedStringWhiteSpaceNoWrap" style="">Image alt tags assessment</span></a>`
- XPath: `li:nth-child(3) > iframe`

**Failure 4:**
- First identified: 2026-12-22
- Message: Elements must only use supported ARIA attributes
- HTML: `<a class="ytmVideoInfoVideoTitle" aria-level="2" href="https://www.youtube.com/watch?v=oyT___Ib_cM"><span class="ytAttributedStringHost ytmVideoInfoLink ytAttributedStringWhiteSpaceNoWrap" style="">Images of text assessment</span></a>`
- XPath: `li:nth-child(4) > iframe`

**Failure 5:**
- First identified: 2026-12-22
- Message: Elements must only use supported ARIA attributes
- HTML: `<a class="ytmVideoInfoVideoTitle" aria-level="2" href="https://www.youtube.com/watch?v=sofDmQ3DkOc"><span class="ytAttributedStringHost ytmVideoInfoLink ytAttributedStringWhiteSpaceNoWrap" style="">Insufficient color contrast assessment</span></a>`
- XPath: `li:nth-child(6) > iframe`

*... and 11 more failures for this rule*

#### Rule: [aria-prohibited-attr](https://dequeuniversity.com/rules/axe/4.14/aria-prohibited-attr?application=playwright)
**Impact**: serious
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-22
- Message: Elements must only use permitted ARIA attributes
- HTML: `<div class="html5-video-player ytp-hide-controls ytp-exp-bottom-control-flexbox ytp-modern-caption ytp-livebadge-color unstarted-mode" tabindex="" id="movie_player" data-version="/s/player/e03ac44d/player_embed_tcl.vflset/en_US/base.js" aria-label="YouTube Video Player">`
- XPath: `li:nth-child(1) > iframe`

**Failure 2:**
- First identified: 2026-12-22
- Message: Elements must only use permitted ARIA attributes
- HTML: `<div class="html5-video-player ytp-hide-controls ytp-exp-bottom-control-flexbox ytp-modern-caption ytp-livebadge-color unstarted-mode" tabindex="" id="movie_player" data-version="/s/player/e03ac44d/player_embed_tcl.vflset/en_US/base.js" aria-label="YouTube Video Player">`
- XPath: `li:nth-child(2) > iframe`

**Failure 3:**
- First identified: 2026-12-22
- Message: Elements must only use permitted ARIA attributes
- HTML: `<div class="html5-video-player ytp-hide-controls ytp-exp-bottom-control-flexbox ytp-modern-caption ytp-livebadge-color unstarted-mode" tabindex="" id="movie_player" data-version="/s/player/e03ac44d/player_embed_tcl.vflset/en_US/base.js" aria-label="YouTube Video Player">`
- XPath: `li:nth-child(3) > iframe`

**Failure 4:**
- First identified: 2026-12-22
- Message: Elements must only use permitted ARIA attributes
- HTML: `<div class="html5-video-player ytp-hide-controls ytp-exp-bottom-control-flexbox ytp-modern-caption ytp-livebadge-color unstarted-mode" tabindex="" id="movie_player" data-version="/s/player/e03ac44d/player_embed_tcl.vflset/en_US/base.js" aria-label="YouTube Video Player">`
- XPath: `li:nth-child(4) > iframe`

**Failure 5:**
- First identified: 2026-12-22
- Message: Elements must only use permitted ARIA attributes
- HTML: `<div class="html5-video-player ytp-hide-controls ytp-exp-bottom-control-flexbox ytp-modern-caption ytp-livebadge-color unstarted-mode" tabindex="" id="movie_player" data-version="/s/player/e03ac44d/player_embed_tcl.vflset/en_US/base.js" aria-label="YouTube Video Player">`
- XPath: `li:nth-child(6) > iframe`

*... and 11 more failures for this rule*

#### Rule: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-22
- Message: Buttons must have discernible text
- HTML: `<button class="ytmVideoInfoLink ytmVideoInfoChannelAvatar"><img class="ytCoreImageHost ytmVideoInfoChannelLogo ytCoreImageFillParentHeight ytCoreImageFillParentWidth ytCoreImageContentModeScaleAspectFill" alt="thumbnail-image" style="background-color: transparent;"></button>`
- XPath: `li:nth-child(1) > iframe`

**Failure 2:**
- First identified: 2026-12-22
- Message: Buttons must have discernible text
- HTML: `<button class="ytmVideoInfoLink ytmVideoInfoChannelAvatar"><img class="ytCoreImageHost ytmVideoInfoChannelLogo ytCoreImageFillParentHeight ytCoreImageFillParentWidth ytCoreImageContentModeScaleAspectFill" alt="thumbnail-image" style="background-color: transparent;"></button>`
- XPath: `li:nth-child(2) > iframe`

**Failure 3:**
- First identified: 2026-12-22
- Message: Buttons must have discernible text
- HTML: `<button class="ytmVideoInfoLink ytmVideoInfoChannelAvatar"><img class="ytCoreImageHost ytmVideoInfoChannelLogo ytCoreImageFillParentHeight ytCoreImageFillParentWidth ytCoreImageContentModeScaleAspectFill" alt="thumbnail-image" style="background-color: transparent;"></button>`
- XPath: `li:nth-child(3) > iframe`

**Failure 4:**
- First identified: 2026-12-22
- Message: Buttons must have discernible text
- HTML: `<button class="ytmVideoInfoLink ytmVideoInfoChannelAvatar"><img class="ytCoreImageHost ytmVideoInfoChannelLogo ytCoreImageFillParentHeight ytCoreImageFillParentWidth ytCoreImageContentModeScaleAspectFill" alt="thumbnail-image" style="background-color: transparent;"></button>`
- XPath: `li:nth-child(4) > iframe`

**Failure 5:**
- First identified: 2026-12-22
- Message: Buttons must have discernible text
- HTML: `<button class="ytmVideoInfoLink ytmVideoInfoChannelAvatar"><img class="ytCoreImageHost ytmVideoInfoChannelLogo ytCoreImageFillParentHeight ytCoreImageFillParentWidth ytCoreImageContentModeScaleAspectFill" alt="thumbnail-image" style="background-color: transparent;"></button>`
- XPath: `li:nth-child(6) > iframe`

*... and 11 more failures for this rule*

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

- Equal Access records rule identifiers only for failures, so a rule's execution is unknown unless it failed.
- AccessLint failed on 1 page(s); its results are partial.
- Sa11y failed on 1 page(s); its results are partial.
- Frame and shadow-root coverage is bounded by each engine's own traversal. Findings inside frames may be attributed to the frame element in the top document.
- Every accepted page was scanned.

See the HTML report for the per-criterion coverage table and the manual assessment workspace.

## 🔗 Multi-engine evidence

Raw observations are never merged by this section. A correlated issue needs the same resolved target and a compatible failure mechanism.

- Raw engine observations: 983
- Correlated issues (2+ engines, same resolved target): 50
- Verified cross-engine equivalents: 0
- Equivalent but version-mismatched mappings: 50
- Inferred equivalents (no ACT mapping): 0
- Single-engine findings: 24
- Related but distinct findings: 1
- Target disagreements: 8
- Not comparable (different test conditions): 0
- Insufficient evidence (unresolved target or unmapped rule): 804

### Observations per page and engine

| Page | accesslint | alfa | axe | equalAccess | sa11y |
|:---|---:---:|---:|---:|---:|---:|
| https://openassessittoolkit.github.io/accessible_u/before_u.html | 56 | 197 | 77 | 86 | 69 |
| https://openassessittoolkit.github.io/accessible_u/issues.html | 15 | 94 | 48 | 42 | 0 |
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
- Mapped to this ACT rule but silent on this target: axe. Silence is not a pass.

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
- Mapped to this ACT rule but silent on this target: axe. Silence is not a pass.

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
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.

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
- Mapped to this ACT rule but silent on this target: ALFA. Silence is not a pass.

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
- Mapped to this ACT rule but silent on this target: axe. Silence is not a pass.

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
- Mapped to this ACT rule but silent on this target: axe. Silence is not a pass.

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
- Mapped to this ACT rule but silent on this target: axe. Silence is not a pass.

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
- Mapped to this ACT rule but silent on this target: axe. Silence is not a pass.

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
- Mapped to this ACT rule but silent on this target: axe. Silence is not a pass.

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
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: ALFA.
- ACT 5effbb — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
  - Target: `dom:v1:f8ef39ac441db5da18fee182d4d671362717789aa30eae64173b4ed19c75b387:/html[1]/body[1]/div[1]/p[3]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
  - Target: `dom:v1:f8ef39ac441db5da18fee182d4d671362717789aa30eae64173b4ed19c75b387:/html[1]/body[1]/div[1]/p[3]/code[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
  - Target: `dom:v1:3885f12b61ea36e224cb9cc13062003af338e58461570d8fcfa32ff539b737c0:/html[1]/body[1]/div[1]/div[2]/div[1]/main[1]/div[1]/ul[1]/li[3]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[4]/div[1]/div[2]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[4]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: ALFA.
- ACT 97a4e1 — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[2]/div[1]/button[1]`
  - Only engine: Equal Access (input_label_exists)
  - Mapped to the same ACT rule but silent here: axe, ALFA — a candidate for review.
- ACT 5effbb — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/p[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
  - Target: `dom:v1:f8ef39ac441db5da18fee182d4d671362717789aa30eae64173b4ed19c75b387:/html[1]/body[1]/div[1]/p[4]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: ALFA.
- ACT 5effbb — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/p[2]/a[2]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/after_u.html?submitted=yes
  - Target: `dom:v1:3885f12b61ea36e224cb9cc13062003af338e58461570d8fcfa32ff539b737c0:/html[1]/body[1]/div[1]/div[2]/div[1]/main[1]/div[1]/ul[1]/li[2]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/after_u.html
  - Target: `dom:v1:3885f12b61ea36e224cb9cc13062003af338e58461570d8fcfa32ff539b737c0:/html[1]/body[1]/div[1]/div[2]/div[1]/main[1]/div[1]/ul[1]/li[3]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[1]/h5[1]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
  - Target: `dom:v1:f8ef39ac441db5da18fee182d4d671362717789aa30eae64173b4ed19c75b387:/html[1]/body[1]/div[1]/p[1]/strong[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[2]/section[1]/div[1]/h5[2]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[3]/div[1]/div[1]/section[1]/p[2]/a[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
  - Target: `dom:v1:f8ef39ac441db5da18fee182d4d671362717789aa30eae64173b4ed19c75b387:/html[1]/body[1]/div[1]/p[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
  - Target: `dom:v1:f8ef39ac441db5da18fee182d4d671362717789aa30eae64173b4ed19c75b387:/html[1]/body[1]/div[1]/p[3]/code[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/before_u.html
  - Target: `dom:v1:53b8c75b36a6180664940d6a6a0dd095028a17f34eefe00bbbdd9671c5146249:/html[1]/body[1]/div[1]/div[4]/div[1]/div[2]/p[2]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/after_u.html
  - Target: `dom:v1:3885f12b61ea36e224cb9cc13062003af338e58461570d8fcfa32ff539b737c0:/html[1]/body[1]/div[1]/div[2]/div[1]/main[1]/div[1]/ul[1]/li[2]/a[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: ALFA.
- ACT afw4f7 — https://openassessittoolkit.github.io/accessible_u/cheatsheet.html
  - Target: `dom:v1:f8ef39ac441db5da18fee182d4d671362717789aa30eae64173b4ed19c75b387:/html[1]/body[1]/div[1]/p[4]/strong[1]`
  - Only engine: Equal Access (text_contrast_sufficient)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: ALFA.

### Native rules without an ACT mapping

These rules cannot be compared across engines yet. An engine that stays silent on an unmapped rule is not evidence that it passed.

| Engine | Native rule | Observations |
|---|---|---:|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r57` | 96 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r66` | 89 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r73` | 81 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r111` | 54 |
| axe | `region` | 46 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r69` | 36 |
| Equal Access | `aria_content_in_landmark` | 28 |
| Sa11y | `CONTRAST_ERROR` | 28 |
| Sa11y | `QA_IN_PAGE_LINK` | 23 |
| Equal Access | `element_attribute_deprecated` | 18 |
| Equal Access | `frame_src_valid` | 16 |
| AccessLint | `labels-and-names/frame-title-unique` | 15 |
| AccessLint | `landmarks/region` | 14 |
| Equal Access | `element_tabbable_unobscured` | 10 |
| Equal Access | `input_label_after` | 10 |
| … | 33 more engine/rule pairs | |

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

### [5c01ea](https://www.w3.org/WAI/standards-guidelines/act/rules/5c01ea/)

- W3C ACT rule: [5c01ea](https://www.w3.org/WAI/standards-guidelines/act/rules/5c01ea/)
- Engines mapped: axe, alfa, equalAccess
- Engines reporting: axe
- Silent but executed: alfa, equalAccess (not a pass)
- Findings: 32 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-allowed-attr` (verified), `aria-prohibited-attr` (verified) | 32 |
| alfa | `sia-r18` (verified) | 0 |
| equalAccess | `aria_attribute_valid` (verified) | 0 |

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
- Engines reporting: axe, equalAccess
- Silent but executed: alfa (not a pass)
- Findings: 26 across 10 resolved target(s)
- Coverage: multiple-engines-with-silence — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-command-name` (verified), `button-name` (verified) | 16 |
| alfa | `sia-r12` (verified) | 0 |
| equalAccess | `input_label_exists` (verified) | 10 |
| accesslint | `labels-and-names/button-name` (verified) | 0 |
| sa11y | `BTN_EMPTY` (verified), `BTN_EMPTY_LABELLEDBY` (verified) | 0 |

### [m6b1q3 — Menuitem has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/m6b1q3/)

- W3C ACT rule: [m6b1q3](https://www.w3.org/WAI/standards-guidelines/act/rules/m6b1q3/)
- WCAG: 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: axe
- Silent but executed: alfa, equalAccess (not a pass)
- Findings: 16 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `button-name` (verified) | 16 |
| alfa | `sia-r94` (verified) | 0 |
| equalAccess | `aria_widget_labelled` (verified) | 0 |
| accesslint | `labels-and-names/aria-command-name` (verified) | 0 |

### [bf051a](https://www.w3.org/WAI/standards-guidelines/act/rules/bf051a/)

- W3C ACT rule: [bf051a](https://www.w3.org/WAI/standards-guidelines/act/rules/bf051a/)
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: sa11y
- Silent but executed: axe, alfa, equalAccess (not a pass)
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

- Previous correlated issues: 50
- Current correlated issues: 50
- Persisting: 50
- Changed evidence (same page element, document changed): 0
- Newly observed: 0
- Not observed in this run: 0 (this is not the same as fixed)
