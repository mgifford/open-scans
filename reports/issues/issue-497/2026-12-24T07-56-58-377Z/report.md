# Scan Report: Complete audit - Atomic Accessibility Inaccessible

- Issue: https://github.com/mgifford/open-scans/issues/497
- Submitted by: scheduled-scan
- Scanned at: 2026-12-24T07:56:19.864Z
- Engines requested: all supported engines
- Engines executed: axe, ALFA, Equal Access, AccessLint, Sa11y
- Observed engine versions: axe 4.14.0, ALFA 0.84.2, Equal Access 4.0.30, AccessLint 0.17.0, Sa11y 5.1.0
## What these findings are

Automated findings are potential accessibility issues, not a complete assessment of WCAG conformance.
More reported findings do not necessarily indicate better testing. Some findings require human review,
and some may be advisories or incorrect results.

- Engine observations: 68
- Unique reported occurrences: 68
- Unique remediation opportunities: 23
- Reported potential failures: 68
- Advisories: 0
- Findings needing review: 0
- Unresolved observations: 67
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
- ALFA outcomes: 288 passed, 16 failed, 65 cantTell, 56 inapplicable
- axe outcomes: 295 passed, 1 failed, 26 cantTell, 53 inapplicable
- Equal Access outcomes: 678 passed, 40 failed (40 unique, 0 duplicate), 32 cantTell, 0 inapplicable
- AccessLint outcomes: 88 passed, 6 failed (6 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- Sa11y outcomes: 1 passed, 5 failed (5 unique, 0 duplicate), 6 warnings, 0 cantTell, 0 inapplicable
- Native warnings (not counted as WCAG failures): CONTRAST_WARNING (3), HEADING_MISSING_ONE (1), LINK_CLICK_HERE (1), SUS_ALT (1)
- Reflow risk outcomes (WCAG 1.4.10, indicator only — not a conformance verdict): 1 failed, 0 potential, 0 passed, 0 cantTell, 0 not executed
- Semantica11y outcomes (semantic HTML/ARIA suggestions, kept separate from WCAG violation counts): 0 errors, 14 warnings, 1 suggestions, 0 not executed
- Repeated observations within one engine: 0 (never merged across engines)
- Raw engine observations retained: 68
- Observations with unresolved or ambiguous targets: 0
- Correlated issues (2+ engines, same resolved target): 0 (0 ACT-verified, 0 inferred)
- Single-engine findings: 1; target disagreements: 0
- Related but distinct: 0; not comparable: 0

## 🔄 Changes Since Last Scan

- 🆕 **1 new unique issue(s)** detected for the first time in this scan
- ✅ **246 previously-tracked issue(s)** not detected in this scan (not necessarily resolved — see below)

### 🆕 New Issues

- **A11Y-7de8dfee** `rule:reflow-risk|light` (reflowRisk) — https://www.atomica11y.com/demos/basic-inaccessible-webpage/

### ✅ Not Observed in This Scan

_Absence from this scan is not proof of resolution — the page may not have loaded, the rule may not have run, or the element may have moved. Retest and verify before closing the tracked issue._

- **A11Y-f6ebb336** `aria-allowed-role` (axe) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-9229f845** `aria-allowed-role` (axe) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-19375d30** `aria-allowed-role` (axe) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-3fb8d98a** `aria-allowed-role` (axe) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-953f9852** `page-has-heading-one` (axe) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-80b02e85** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-8a02358e** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-2cc1579b** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-a27b2b63** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-943ab8ef** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-409dcd88** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-9cdc67aa** `https://alfa.siteimprove.com/rules/sia-r111` (alfa) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-8873d06e** `https://alfa.siteimprove.com/rules/sia-r2` (alfa) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-561495df** `https://alfa.siteimprove.com/rules/sia-r2` (alfa) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-8e7b70cb** `https://alfa.siteimprove.com/rules/sia-r2` (alfa) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-aa88f1e5** `https://alfa.siteimprove.com/rules/sia-r2` (alfa) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-7f56a535** `https://alfa.siteimprove.com/rules/sia-r57` (alfa) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-b3085867** `https://alfa.siteimprove.com/rules/sia-r61` (alfa) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-a45ab1a5** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-4da6c4d8** `https://alfa.siteimprove.com/rules/sia-r66` (alfa) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-c5eaf289** `https://alfa.siteimprove.com/rules/sia-r73` (alfa) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-0861d6e1** `element_attribute_deprecated` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-7f72c3d3** `style_color_misuse` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-100afd0b** `element_attribute_deprecated` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-d48c7a25** `style_highcontrast_visible` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-68efe36e** `aria_content_in_landmark` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-98f13ed0** `element_tabbable_unobscured` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-720f202f** `style_background_decorative` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-c0004c68** `text_block_heading` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-be178490** `aria_role_valid` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-1e7bd1e5** `aria_role_valid` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-705f6455** `aria_role_valid` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-5f1c9dea** `aria_role_valid` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-b258b7c3** `aria_role_redundant` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-5e0f0445** `aria_role_redundant` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-b09f23a3** `aria_role_redundant` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-184909d0** `aria_role_valid` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-0510d179** `aria_role_valid` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-dcdbf27d** `aria_role_valid` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-fa59d79a** `aria_role_valid` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-a855bfa4** `aria_role_valid` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-fb7ebe8d** `aria_role_valid` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-6737bfa4** `aria_role_valid` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-47b84f83** `aria_role_valid` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-1bf3d356** `aria_role_valid` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-3ae34f19** `aria_role_redundant` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-3260bed7** `aria_role_redundant` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-ee990355** `aria_role_redundant` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-34853188** `form_submit_button_exists` (equalAccess) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-eab23d73** `navigable/page-has-heading-one` (accesslint) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-097b7684** `aria/aria-allowed-role` (accesslint) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-aae8cff0** `aria/aria-allowed-role` (accesslint) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-391b11c2** `aria/aria-allowed-role` (accesslint) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-893e4a6e** `aria/aria-allowed-role` (accesslint) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-dfafb075** `aria/aria-allowed-role` (accesslint) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-df9a4639** `aria/aria-allowed-role` (accesslint) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-6f9fa3fa** `aria/aria-allowed-role` (accesslint) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-c7d591ab** `aria/aria-allowed-role` (accesslint) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-0fa46451** `aria/aria-allowed-role` (accesslint) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-3397c11e** `aria/aria-allowed-role` (accesslint) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-7dd44b2e** `aria/aria-allowed-role` (accesslint) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-91a6e34a** `aria/aria-allowed-role` (accesslint) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-4ca70874** `aria/aria-allowed-role` (accesslint) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-bdd77d01** `heading-hierarchy` (semantica11y) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
- **A11Y-b982e6da** `native-label` (semantica11y) — https://www.atomica11y.com/demos/basic-accessible-webpage/ — last seen 2026-12-17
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
- **A11Y-e325029f** `aria-expanded` (semantica11y) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
- **A11Y-b57f561e** `aria-expanded` (semantica11y) — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 — last seen 2026-12-17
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
| [View Page](https://www.atomica11y.com/demos/basic-inaccessible-webpage/) | 1 | 16 | 40 | 6 | **63** | Inaccessible web page demo                  - [Updated 2026] Atomic Accessibility |

## 🧭 Reflow Risk (WCAG 1.4.10)

Page-level indicator: resizes to 320 CSS pixels wide and checks for horizontal overflow. This is a risk indicator, not a conformance verdict — see [Behavioral Accessibility Automation](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md) for what it can and cannot detect.

| Page | Result | Details | Page Title |
|---|---|---|---|
| [View Page](https://www.atomica11y.com/demos/basic-inaccessible-webpage/) | failed | Horizontal overflow detected: 24px of content overflowed the viewport at 320px width | Inaccessible web page demo                  - [Updated 2026] Atomic Accessibility |

## 🏷️ Semantic HTML & ARIA (Semantica11y)

Checks for non-semantic HTML and ARIA usage with suggestions for semantic improvements. These are suggestions, not WCAG conformance failures — see [semantica11y](https://npm.im/semantica11y) for the rule set.

| Page | Errors | Warnings | Suggestions | Corroborated | Page Title |
|---|---|---|---|---|---|
| [View Page](https://www.atomica11y.com/demos/basic-inaccessible-webpage/) | 0 | 14 | 1 | - | Inaccessible web page demo                  - [Updated 2026] Atomic Accessibility |

## 🔧 Most Common Issues (ALFA)

These ALFA accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| [SIA-R111](https://alfa.siteimprove.com/rules/sia-r111): Interactive elements have a sufficient target size | **1** of 1 | [View Rule](https://alfa.siteimprove.com/rules/sia-r111) |
| [SIA-R57](https://alfa.siteimprove.com/rules/sia-r57): Visible text content on the page is contained within a landmark region | **1** of 1 | [View Rule](https://alfa.siteimprove.com/rules/sia-r57) |
| [SIA-R59](https://alfa.siteimprove.com/rules/sia-r59): Document has at least one heading to identify its main content | **1** of 1 | [View Rule](https://alfa.siteimprove.com/rules/sia-r59) |
| [SIA-R66](https://alfa.siteimprove.com/rules/sia-r66): Text has enhanced contrast with its background | **1** of 1 | [View Rule](https://alfa.siteimprove.com/rules/sia-r66) |
| [SIA-R73](https://alfa.siteimprove.com/rules/sia-r73): Paragraphs of text have a line height that is not too small | **1** of 1 | [View Rule](https://alfa.siteimprove.com/rules/sia-r73) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue.


## 🔧 Most Common Issues (axe)

These axe accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| page-has-heading-one | **1** of 1 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/page-has-heading-one) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue. Consider fixing the most common issues first for maximum impact.

> 🤖 **Future Enhancement**: This report will soon include AI-powered fix suggestions for authenticated GitHub users (opt-in only, no auto-run AI).

## 🔍 Cross-Page Patterns: Common HTML Issues

These HTML patterns cause the same accessibility errors across multiple pages. **Fix the pattern once in your codebase to fix it everywhere!**

✅ No recurring HTML patterns found across multiple pages. Each issue appears to be page-specific.

## 🧭 Pattern and Container Inventory

**81 unique patterns** across 1 page(s) and 84 occurrence(s). Container categories are selector-derived candidates, not component ownership.

Locator coverage: 68 pattern(s) with selectors, 0 mixed, 12 HTML-only, 1 with no locator.

| Category | Unique patterns | Occurrences | Pages |
|---|---:|---:|---:|
| Document/page-level | 7 | 7 | 1 |
| Images | 5 | 5 | 1 |
| Links | 4 | 4 | 1 |
| Main content | 46 | 46 | 1 |
| Navigation | 7 | 7 | 1 |
| Unassigned | 12 | 15 | 1 |

### Patterns by container

| Container | Rule | Engine | Occurrences | Pages | Pattern ID |
|---|---|---|---:|---:|---|
| Unassigned | aria-expanded | Semantica11y | 4 | 1 | A11Y-PAT-B97ACC3850C0 |
| Document/page-level (document) | page-has-heading-one | axe-core | 1 | 1 | A11Y-PAT-01B82E5F6AA5 |
| Main content (main) | text_block_heading | IBM Equal Access | 1 | 1 | A11Y-PAT-04C8CB9FB618 |
| Images (image) | text-alternatives/image-alt-words | AccessLint | 1 | 1 | A11Y-PAT-0840E0C2F0F2 |
| Main content (main) | aria_application_labelled | IBM Equal Access | 1 | 1 | A11Y-PAT-08B6FDCB5C25 |
| Main content (main) | text_block_heading | IBM Equal Access | 1 | 1 | A11Y-PAT-08F0F5C2016F |
| Main content (main) | ALT_FILE_EXT | Sa11y | 1 | 1 | A11Y-PAT-0D32BF5F080C |
| Unassigned | aria-landmarks | Semantica11y | 1 | 1 | A11Y-PAT-0F318C058C4F |
| Main content (main) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 1 | 1 | A11Y-PAT-1172F5BDDB81 |
| Main content (main) | text_block_heading | IBM Equal Access | 1 | 1 | A11Y-PAT-163CB6E289F2 |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 1 | 1 | A11Y-PAT-165B50FE3FEE |
| Main content (main) | application_content_accessible | IBM Equal Access | 1 | 1 | A11Y-PAT-1AD4269515F8 |
| Document/page-level (document) | style_highcontrast_visible | IBM Equal Access | 1 | 1 | A11Y-PAT-1E88CE6ED3F3 |
| Main content (main) | text_block_heading | IBM Equal Access | 1 | 1 | A11Y-PAT-1FEFC1F06B91 |
| Unassigned | aria-structure | Semantica11y | 1 | 1 | A11Y-PAT-280CD995C86A |
| Images (image) | text-alternatives/image-alt-words | AccessLint | 1 | 1 | A11Y-PAT-2825A6943019 |
| Main content (main) | text_block_heading | IBM Equal Access | 1 | 1 | A11Y-PAT-3064C769198A |
| Main content (main) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 1 | 1 | A11Y-PAT-33FEEF6A764E |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 1 | 1 | A11Y-PAT-37F9AE203D62 |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 1 | 1 | A11Y-PAT-3B87C82206ED |

_Showing the first 20 of 81 patterns; see `patterns.csv` for all rows._


## Editorial, semantic and usability advisories

Native engine warnings that need human judgment. They are not WCAG failures or remediation opportunities.

| Rule | Engine | Instances |
| --- | --- | ---: |
| CONTRAST_WARNING | Sa11y | 3 |
| HEADING_MISSING_ONE | Sa11y | 1 |
| LINK_CLICK_HERE | Sa11y | 1 |
## 📊 Detailed Results

Complete scan results for all tested pages:

| Submitted URL | Final URL | Status | HTTP | Redirected | Time (ms) | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Duplicates | Notes |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| https://www.atomica11y.com/demos/basic-inaccessible-webpage/ | https://www.atomica11y.com/demos/basic-inaccessible-webpage/ | OK | 200 | no | 24542 | 1 | 16 | 40 | 6 | 0 | Inaccessible web page demo                  - [Updated 2026] Atomic Accessibility |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R59 (Document has at least one heading to identify its main content), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: page-has-heading-one |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: application_content_accessible, aria_application_labelled, aria_content_in_landmark, aria_role_redundant, element_attribute_deprecated, element_tabbable_unobscured, form_submit_button_exists, img_alt_misuse, style_background_decorative, style_color_misuse, style_highcontrast_visible, text_block_heading, widget_tabbable_exists |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: navigable/page-has-heading-one, text-alternatives/image-alt-words |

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

- Raw engine observations: 68
- Correlated issues (2+ engines, same resolved target): 0
- Verified cross-engine equivalents: 0
- Equivalent but version-mismatched mappings: 0
- Inferred equivalents (no ACT mapping): 0
- Single-engine findings: 1
- Related but distinct findings: 0
- Target disagreements: 0
- Not comparable (different test conditions): 0
- Insufficient evidence (unresolved target or unmapped rule): 67

### Observations per page and engine

| Page | accesslint | alfa | axe | equalAccess | sa11y |
|:---|---:---:|---:|---:|---:|---:|
| https://www.atomica11y.com/demos/basic-inaccessible-webpage/ | 6 | 16 | 1 | 40 | 5 |

### Correlated findings

No two engines reported the same failure mechanism on the same resolved target in this scan.

### Single-engine findings

One engine reported each of these on a target no other engine reported at the same time. Silence is not a pass; these are review candidates, not confirmed misses.

- ACT 5effbb — https://www.atomica11y.com/demos/basic-inaccessible-webpage/
  - Target: `dom:v1:33affb276b458e10e721e925dcd8b743b57596181802f0387069f500bf8a9c4a:/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.

### Native rules without an ACT mapping

These rules cannot be compared across engines yet. An engine that stays silent on an unmapped rule is not evidence that it passed.

| Engine | Native rule | Observations |
|---|---|---:|
| Equal Access | `text_block_heading` | 15 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r111` | 7 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r66` | 6 |
| AccessLint | `text-alternatives/image-alt-words` | 5 |
| Equal Access | `application_content_accessible` | 4 |
| Equal Access | `aria_application_labelled` | 4 |
| Equal Access | `aria_role_redundant` | 4 |
| Equal Access | `img_alt_misuse` | 4 |
| Sa11y | `ALT_FILE_EXT` | 4 |
| Equal Access | `element_attribute_deprecated` | 2 |
| AccessLint | `navigable/page-has-heading-one` | 1 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r57` | 1 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r59` | 1 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r73` | 1 |
| axe | `page-has-heading-one` | 1 |
| … | 7 more engine/rule pairs | |

### Target disagreements

No engine reported the same failure mechanism on different targets.

### Related but distinct

No target had two different failure mechanisms reported.

## 🧪 ACT rule coverage

Grouped by W3C ACT rule, so engines can be compared on the same test. An engine that reports nothing is silent, not passing; single-engine findings are candidates for either a false positive or a missed detection and need review. Findings include observations whose target could not be resolved; the target count includes only resolved targets.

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

- act:2ee8b8 — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 (`dom:v1:51125e5ba569461280252fd63f82ed6f2e251b486d6d011e16d333bcf9bef942:/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[2]/div[1]/div[1]/ul[2]/li[1]/a[1]`)
- act:2ee8b8 — https://gist.github.com/selfthinker/4cd7ed16ac2f0fedfc31b8032a1a1d71 (`dom:v1:51125e5ba569461280252fd63f82ed6f2e251b486d6d011e16d333bcf9bef942:/html[1]/body[1]/div[1]/div[5]/div[1]/main[1]/div[2]/div[1]/div[1]/ul[2]/li[2]/a[1]`)
