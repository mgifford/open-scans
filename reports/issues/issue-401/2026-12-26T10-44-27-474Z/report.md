# Scan Report: Complete audit - Report a Goose

- Issue: https://github.com/mgifford/open-scans/issues/401
- Submitted by: scheduled-scan
- Scanned at: 2026-12-26T10:44:23.840Z
- Engines requested: all supported engines
- Engines executed: axe, ALFA, Equal Access, AccessLint, Sa11y
- Observed engine versions: axe 4.14.1, ALFA 0.84.5, Equal Access 4.0.36, AccessLint 0.21.0, Sa11y 5.2.2
## What these findings are

Automated findings are potential accessibility issues, not a complete assessment of WCAG conformance.
More reported findings do not necessarily indicate better testing. Some findings require human review,
and some may be advisories or incorrect results.

- Engine observations: 2566
- Unique reported occurrences: 2566
- Unique remediation opportunities: 24
- Reported potential failures: 2566
- Advisories: 0
- Findings needing review: 0
- Unresolved observations: 2428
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

- Scan duration: 2.0 minutes
- Total URLs submitted: 50
- Accepted public URLs: 50
- Rejected URLs: 0
- 🎨 **Accessibility personalization (CSS media queries):**
  - 🌙 **Dark mode:** 34 of 50 URLs (68%) support `prefers-color-scheme: dark`
  - ⚡ **Reduced motion:** 45 of 50 URLs (90%) support `prefers-reduced-motion: reduce`
  - 🔍 **High contrast:** 34 of 50 URLs (68%) support `prefers-contrast: more`
  - 🖥️ **Forced colors:** 50 of 50 URLs (100%) support `forced-colors: active`
  - 🪟 Reduced transparency: None of the scanned URLs support `prefers-reduced-transparency: reduce`
- ALFA outcomes: 84946 passed, 2038 failed, 20 cantTell, 2704 inapplicable
- axe outcomes: 81956 passed, 4 failed, 525 cantTell, 4442 inapplicable
- Equal Access outcomes: 138901 passed, 372 failed (372 unique, 0 duplicate), 901 cantTell, 0 inapplicable
- Equal Access items to review (not failures): 901 across 13 rule(s): style_focus_visible (405), text_quoted_correctly (156), text_sensory_misuse (132), style_color_misuse (50), style_highcontrast_visible (50), …
- AccessLint outcomes: 7858 passed, 38 failed (38 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- Sa11y outcomes: 13 passed, 114 failed (114 unique, 0 duplicate), 115 warnings, 0 cantTell, 0 inapplicable
- Native warnings (not counted as WCAG failures): LINK_IDENTICAL_NAME (99), IMAGE_DECORATIVE (5), QA_FAKE_LIST (3), LINK_FILE_EXT (2), CONTRAST_WARNING_GRAPHIC (1), LINK_NEW_TAB (1), LINK_URL (1), QA_FAKE_HEADING (1), QA_UNDERLINE (1), SVG_NO_ACCESSIBLE_NAME (1)
- Reflow risk outcomes (WCAG 1.4.10, indicator only — not a conformance verdict): 3 failed, 0 potential, 47 passed, 0 cantTell, 0 not executed
- Semantica11y outcomes (semantic HTML/ARIA suggestions, kept separate from WCAG violation counts): 0 errors, 77 warnings, 5 suggestions, 0 not executed
- Repeated observations within one engine: 0 (never merged across engines)
- Raw engine observations retained: 2566
- Observations with unresolved or ambiguous targets: 0
- Correlated issues (2+ engines, same resolved target): 0 (0 ACT-verified, 0 inferred)
- Single-engine findings: 138; target disagreements: 50
- Related but distinct: 0; not comparable: 0

## 🔄 Changes Since Last Scan

- 🆕 **566 new unique issue(s)** detected for the first time in this scan

### 🆕 New Issues

- **A11Y-04719406** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-174c5f81** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-ab9d4d40** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-2c44b990** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-dfc68a43** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-397b04a8** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-6fa9f7e7** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-0f7b4a27** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-0bce0b75** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-7e26dce2** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-f368f327** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-68600894** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-039dac30** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-4e26ab51** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-f2d974da** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-bb717fe5** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-94a6003a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-88b0f59c** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-6560cd52** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-cf76f70f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-f5bb8628** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-cb194501** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-833caf3c** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-aa365f07** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-14a293a6** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-47583853** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-93906817** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-78802d35** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-a0f19f6b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-56373e86** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-15e1fc60** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-2391ff5f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-9f5e143f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-d2276aa7** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-8c03084f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-ef4fca4c** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-8b9ea6e2** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-8cd4b0be** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-2ec7a891** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-b9da0f6f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-319cb93c** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-83477cb1** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-afffc6ff** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-4514943b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-2169b4a7** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-8cafa6ed** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-682afa46** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-ffa4aa1a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-9739548f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-680a35e7** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-cb60555b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-a6f625bc** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-e4f10aa8** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-89aa96d2** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-5218b95d** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-46a70a5e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-4132b8a8** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-f5998ca6** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-a3030a51** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-d92cffa7** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-d212e045** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-cc5d219b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-6101a355** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-f14a4f0b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-86597c8a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-95dd9713** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-8703140c** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-64c2ea55** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-a8516cad** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-d056316c** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-c4b6a3e7** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-f06b44f6** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-8527e645** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-d13fc4d0** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-dca1312a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-1e4bddca** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-7af1ce8f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-44adf9b0** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-b1184dc2** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-5921e98a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-607f9088** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-eb4c4200** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-85412893** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-6c5ea0fc** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-65950871** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-033269a1** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-bd95c44c** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-9c2158e3** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-59313a4b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-101c4d0b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-1c81f339** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-d7efa952** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-8d265609** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-d961d91e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-f970488c** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-84d2add0** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-cb7744b4** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-b4f93c22** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-0ac0b145** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-e02b92ce** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-f1497e7c** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-ba54f459** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-2ce77e2b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-dae16a6b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-855763bf** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-841201eb** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-9556df26** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-9fd721cd** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-d5bbf349** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-edc820a5** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-0957d091** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-8c4702df** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-ba94076a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-ff194e53** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-1befe91e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-a489d46a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-ddf7b5d1** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-2d94921b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-e97a010d** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-14b4f3c3** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-003e899f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-1aa94d8a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-217b4740** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-a2071635** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-c0501964** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-bf23fc62** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-d6371716** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-ed0fdc09** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-fbfd5e28** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-9f3e3b3f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-9d00b8e9** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-eecf57d2** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-05e7424d** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-3c785bff** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-6d3d1417** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-9bfb385f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-20156e2d** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-f09173fd** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-a6be7ab9** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-7eae5ad6** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-3c029027** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-a67ae1bf** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-c8b8e8c3** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-58ca8617** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-f5eda494** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-a8b6b5b2** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-4ffc1f43** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-58302885** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-c0698699** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-861bc770** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-8a243cfa** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-52ba4524** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-152f7088** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-cbc2903b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-145d6e78** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-b38a0c83** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-94f8e7ca** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-b66f43f6** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-b0da9b14** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-b053e3ec** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-e0866e6b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-8602d58f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-1fcb8654** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-46496d6e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-dbca89c9** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-a8d5d498** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-50030e9b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-c02abac3** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-a32e29fd** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-52f4041b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-d96abde8** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-1a2c8376** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-fad83fdd** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-96e5e5f4** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-9c715be9** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-3797aa80** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-5d4b8809** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-53cc3fac** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-c501e9c7** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-a50b8768** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-ddd9718b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-67edb760** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-e987a54f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-cc66f8cd** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-54ef0189** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-f980cba4** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-6736b12b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-40bc9fcc** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-90cb7e07** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-a84b9486** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-f25cb77f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-c2af0cc0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-6b0c0844** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-08d33c2d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-1617f8b6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-853a4f50** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-e4e6a4a6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-984d1a70** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-2e025160** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-57614120** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-e91690e0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-bb2497a7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-e9e0a217** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-c27a9128** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-b5eb2af4** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-a2bef79e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-64ba3757** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-ddad6b4e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-3c7a3475** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-e30cf53a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-d1a2c5c0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-d1b6eddb** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-f66362a0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-0f71320f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-e8f47c84** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-745107f6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-79bd1b33** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-eaba68b9** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-43cd5105** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-295bbf76** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-3a36ae30** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-a19d2256** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-255455d3** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-01cc477d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-670869cf** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-4ce158f8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-32fcae43** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-f0326877** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-c28bacb0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-319544d8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-522df17f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-eb51694b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-1deed840** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-f4f81ca6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-78986bac** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-cb3a73ee** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-30cd12b7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-47de588f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-0043f74d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-53d9e3d1** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-f8b420ef** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-0902fb95** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-9fed15d7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-94e55db9** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-1cf7b808** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-5f48f3bc** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-c0cad8a8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-84a940d3** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-ca9ee9b1** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-fd3a6b6f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-af8a7acf** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-93b28e86** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-d10223e1** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-ece8dd0b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-0a356764** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-61518e48** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-e15df90d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-4b0f12f0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-c8023a6c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-77b4ec2c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-3a4d3044** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-d1a76772** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-d4303136** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-3e6a6902** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-850aeef6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-0cc225e6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-15243cea** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-3a5d52aa** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-4f01ebf4** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-5eea3ead** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-5591d8c3** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-333d8103** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-de65dc1a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-386c64a6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-509542dd** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-00fee1ef** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-5d3845b7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-951bf2ae** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-076b247c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-e979b5df** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-baa09145** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-94911899** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-9139ef6b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-9d4f68ef** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-73c4540f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-046e963a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-3e22bf7f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-c009eb5d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-8776b69b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-9d39b233** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-dd388a53** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-56b6f8d7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-83f6ba9c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-9285a8fa** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-593f653e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-4fc81662** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-ebcce89a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-1ea3ee75** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-16c93aa1** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-04a72001** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-f2d8f0e3** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-a596a59c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-7b95323f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-e00cdbdf** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-75c5be92** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-024cbe8a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-ee84e337** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-9cf5389b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-43b31c85** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-55998d0a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-45835055** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-856476d9** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-1a13444b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-760e93ad** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-c2bdaa23** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-3e1ff0ca** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-01b1b918** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-88ae4103** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-da2c648a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-d476ba24** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-0366e750** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-72d1d8fb** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-a202e0a0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-e454e813** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-eacd61d6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-68173436** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-b9dbaccc** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-b8632ae2** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-0a43cfe0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-99de962a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-c03d124e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-d65cb7e2** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-ce3bae53** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-fef95cd6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-d6d24be3** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-08e1910f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-1d71455f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-f26f02d3** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-eae39eb9** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-aa7523ab** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-b82daeab** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-88a16689** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-f63a0b98** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-5c9737d4** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-009f9402** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-8e98d769** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-47773db2** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-9728b676** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-ecb58d73** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-9809cbba** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-bb9defc0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-ffb9cb8d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-ebc44b97** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-387be770** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-96210776** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-49da10b0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-781d200a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-7fc0c481** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-040cde93** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-9b1e1e08** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-851d7c8c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-21831f2d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-89e693ef** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-a8aca1b1** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-ff1140b1** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-0739128c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-7076d9bf** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-3c66fc4e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-d55ad72d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-887b53b2** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-3f6b135d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-23fe7f64** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-fa32664e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-e8c1622e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-535f6a86** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-9f39c937** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-2c231596** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-da285c6b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-b8a5b138** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-5e7cfce0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-93f78032** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-a8e2ae37** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-ece30e8d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-4bf4e570** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-f2949afa** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-73dad1be** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-ceddc7f1** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-cfcc0772** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-e500f066** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-6cc2ea7e** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-f58a7bcc** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-0d3ddd36** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-c226cb70** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-c5ee4b0d** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-2668cf16** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-386c00b7** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-184f1b94** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-bd520296** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-cc0bfa5d** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-a3948af5** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-d224f0d9** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-99fe5508** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-60747018** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-1ae0db18** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-c21c2722** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-05c873c2** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-4e380053** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-cf3da9b1** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-b345b291** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-f50c62e1** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-856a6bad** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-a95b602e** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-c89cd495** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-c9366086** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-2d7dd6e1** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-36d6edaf** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-6398c03e** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-9eebf80a** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-f9c64822** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-b9696e2d** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-87ea5f79** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-1ae04434** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-1729908d** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-7e8d5050** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-0d65c9b7** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-dba53c51** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-ae1343d2** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-e3273072** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-95764528** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-d436419e** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-4d2ed2ab** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-450d6cd7** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-2a399e8e** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-b8455f1e** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-99b537f9** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-21be410a** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-603027b5** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-f214809b** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-74838d78** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-53caef59** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-bebf2ec0** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-eac0cfdf** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-ccf108ba** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-85168f77** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-551f6ecb** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-4a980277** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-f225307e** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-a2fe86c9** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-5590bd6f** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-d3b03947** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-7ae06f52** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-d4a4f697** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-3df1ebf4** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-038c7734** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-f8445db7** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-60c4d108** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-001077f0** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-32aa3689** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-8be7952b** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-739e8f97** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-dce877d7** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-cf42736c** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-14296e0c** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-0002fcb5** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-dbda51d2** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-f0851894** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-f03ec920** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-b5e80fec** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-a92c2262** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-f4cc5c4f** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-c5fbd5c4** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-955a35cc** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-8b34d939** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-e114ea33** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-0374c951** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-27f0ed0e** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-2bca5798** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-959ff34d** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-95dd5cba** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-3914fbbc** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-e336281c** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-fbab43cf** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-15201c23** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-566e4431** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-c9b1b3d6** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-ba40ecdf** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-50406a96** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-980f4b1c** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-a2d127e9** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-a616cb6b** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-faf976ea** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-46c63344** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-d238b95c** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-5dca29e2** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-77e7d8bb** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-54a10033** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-67e7428d** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-cc0291ef** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-480ff0c6** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-7d775931** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-f6dffdb7** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-182ed5c4** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-d411359f** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-c610c57b** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-2b5fde31** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-675f1a0d** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-f9eda3d8** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-ce666da1** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-84a54003** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-281e5237** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-55ebd41f** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-fc1c83ae** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-bad904ef** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-3e44f169** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-d3299bd0** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-2dc67947** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-564a07c0** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-a15a7b1d** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-05dd9962** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-1416afc1** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-057a7158** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-4445ae6b** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-9909f426** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-99ed8835** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-7f2dfb24** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-952d21a6** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-89b3c543** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-681f5add** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-b072efb2** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-3c14ac71** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-a262c0ac** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-12e1be28** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-74ea3c64** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-1d1def45** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-ca8f235e** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-d55e1926** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-1fc55ce5** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-fb6525f5** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-d633c45e** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-b58dcaf8** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-43c3bff5** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-4dd4b375** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-aebec5f7** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-4925806b** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-1127bec1** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-d8d7d573** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-c775749d** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-f444ab5a** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-8a2adc40** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-de10850b** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-07d2e32b** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-2fefb855** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-34e853bb** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-222ee071** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-f26b7f38** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-55374c5f** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-57050ea0** `rule:qa_in_page_link|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-4e38735c** `rule:qa_in_page_link|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-38bd7329** `rule:qa_in_page_link|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-0eb96e75** `rule:qa_in_page_link|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-d183b2aa** `rule:qa_in_page_link|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-d6921914** `rule:qa_in_page_link|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-9bf798f9** `rule:qa_in_page_link|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-aae85cdf** `rule:qa_in_page_link|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-46bbf109** `rule:link_maybe_button|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/defects/
- **A11Y-4a18672e** `rule:qa_in_page_link|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/defects/

## 🎯 Pages with Most Errors

Focus your efforts on these pages to make the biggest impact. Scanner columns show raw failures; the Total column remains unique across the active scanners.

| Page | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Total Unique | Page Title |
|---|---:|---:|---:|---:|---:|---|
| [View Page](https://mgifford.github.io/record-a-goose-sighting/steps/answers/) | 0 | 601 | 3 | 0 | **604** | Answers - Record a goose sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/defects/) | 0 | 385 | 168 | 0 | **553** | Known defect catalogue |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/) | 0 | 242 | 35 | 0 | **277** | Fixture catalogue |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/resources/) | 0 | 154 | 3 | 0 | **157** | Accessibility learning resources and test sites - Record a goose sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/controls/) | 0 | 114 | 20 | 0 | **134** | Conforming controls and false-positive candidates |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/lab/) | 0 | 68 | 1 | 0 | **69** | Animal reporting laboratory |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/steps/start/) | 2 | 29 | 8 | 0 | **39** | Start page - Record a goose sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/explore/statistics/) | 2 | 16 | 12 | 5 | **35** | Wildlife statistics — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/) | 0 | 27 | 3 | 0 | **30** | Worksheet - Record a goose sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/journeys/reference/) | 0 | 18 | 8 | 1 | **27** | Journey research reference — Record a Goose Sighting |

## 🧭 Reflow Risk (WCAG 1.4.10)

Page-level indicator: resizes to 320 CSS pixels wide and checks for horizontal overflow. This is a risk indicator, not a conformance verdict — see [Behavioral Accessibility Automation](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md) for what it can and cannot detect.

| Page | Result | Details | Page Title |
|---|---|---|---|
| [View Page](https://mgifford.github.io/record-a-goose-sighting/controls/) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | Conforming controls and false-positive candidates |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | Chart naming experiment — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/) | failed | Horizontal overflow detected: 71px of content overflowed the viewport at 320px width | Garden recording: display settings |

## 🏷️ Semantic HTML & ARIA (Semantica11y)

Checks for non-semantic HTML and ARIA usage with suggestions for semantic improvements. These are suggestions, not WCAG conformance failures — see [semantica11y](https://npm.im/semantica11y) for the rule set.

| Page | Errors | Warnings | Suggestions | Corroborated | Page Title |
|---|---|---|---|---|---|
| [View Page](https://mgifford.github.io/record-a-goose-sighting/) | 0 | 1 | 0 | - | Record a Goose Sighting — accessibility research playground |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/results/) | 0 | 4 | 0 | - | Independent test results — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/reference/) | 0 | 4 | 0 | - | Reference — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/steps/start/) | 0 | 1 | 1 | - | Start page - Record a goose sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/reference/methodology/) | 0 | 2 | 0 | - | Research methodology — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/reference/dataset/) | 0 | 2 | 0 | - | Dataset provenance — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/) | 0 | 8 | 0 | - | Axis scale experiment — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/explore/sightings/) | 0 | 2 | 0 | - | Browse wildlife observations — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/) | 0 | 6 | 0 | - | Chart naming experiment — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/) | 0 | 8 | 0 | - | Colour and series identification experiment — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/) | 0 | 6 | 0 | - | Hover-only values experiment — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/explore/map/) | 0 | 8 | 0 | - | Wildlife sightings map — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/explore/statistics/) | 0 | 8 | 0 | - | Wildlife statistics — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/journeys/reference/) | 0 | 12 | 0 | - | Journey research reference — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/) | 0 | 2 | 0 | - | AI-assisted accessibility evaluation — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/results/scenarios/) | 0 | 2 | 0 | - | Scenario coverage — Record a Goose Sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha) | 0 | 1 | 0 | - | Choose a session - Wildlife observation service |

## 🔧 Most Common Issues (ALFA)

These ALFA accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| [SIA-R111](https://alfa.siteimprove.com/rules/sia-r111): Interactive elements have a sufficient target size | **50** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r111) |
| [SIA-R66](https://alfa.siteimprove.com/rules/sia-r66): Text has enhanced contrast with its background | **16** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r66) |
| [SIA-R73](https://alfa.siteimprove.com/rules/sia-r73): Paragraphs of text have a line height that is not too small | **5** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r73) |
| [SIA-R78](https://alfa.siteimprove.com/rules/sia-r78): Headings of the same level are not immediately adjacent without intervening content | **2** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r78) |
| [SIA-R68](https://alfa.siteimprove.com/rules/sia-r68): Elements with an explicit ARIA role have the required owned/child elements | **1** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r68) |
| [SIA-R57](https://alfa.siteimprove.com/rules/sia-r57): Visible text content on the page is contained within a landmark region | **1** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r57) |
| [SIA-R56](https://alfa.siteimprove.com/rules/sia-r56): Landmarks with the same role are distinguishable by their accessible name | **1** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r56) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue.


## 🔧 Most Common Issues (axe)

These axe accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| region | **1** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/region) |
| landmark-unique | **1** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/landmark-unique) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue. Consider fixing the most common issues first for maximum impact.

> 🤖 **Future Enhancement**: This report will soon include AI-powered fix suggestions for authenticated GitHub users (opt-in only, no auto-run AI).

## 🔍 Cross-Page Patterns: Common HTML Issues

These HTML patterns cause the same accessibility errors across multiple pages. **Fix the pattern once in your codebase to fix it everywhere!**

✅ No recurring HTML patterns found across multiple pages. Each issue appears to be page-specific.

## 🧭 Pattern and Container Inventory

**1891 unique patterns** across 50 page(s) and 2651 occurrence(s). Container categories are selector-derived candidates, not component ownership.

Locator coverage: 1832 pattern(s) with selectors, 0 mixed, 58 HTML-only, 1 with no locator.

| Category | Unique patterns | Occurrences | Pages |
|---|---:|---:|---:|
| Header/banner | 3 | 7 | 6 |
| Buttons | 2 | 2 | 2 |
| Footer | 7 | 206 | 36 |
| Document/page-level | 8 | 54 | 39 |
| Links | 3 | 80 | 45 |
| Lists | 7 | 7 | 1 |
| Main content | 1766 | 1952 | 42 |
| Navigation | 34 | 257 | 50 |
| Unassigned | 61 | 86 | 18 |

### Patterns by container

| Container | Rule | Engine | Occurrences | Pages | Pattern ID |
|---|---|---|---:|---:|---|
| Navigation (navigation) | LINK_STOPWORD | Sa11y | 49 | 49 | A11Y-PAT-69E84EBB7B3F |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 49 | 49 | A11Y-PAT-82B083E5FB3C |
| Navigation (navigation) | LINK_STOPWORD | Sa11y | 49 | 49 | A11Y-PAT-87104D4D91FA |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 49 | 49 | A11Y-PAT-9116DF540EC8 |
| Links (link) | aria_content_in_landmark | IBM Equal Access | 45 | 45 | A11Y-PAT-672F8DA2A7F2 |
| Document/page-level (document) | element_attribute_deprecated | IBM Equal Access | 39 | 39 | A11Y-PAT-DD650CAAD162 |
| Footer (contentinfo) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 34 | 34 | A11Y-PAT-08A4B859E2B0 |
| Footer (contentinfo) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 34 | 34 | A11Y-PAT-23B58ED32076 |
| Links (link) | distinguishable/color-contrast | AccessLint | 34 | 34 | A11Y-PAT-6569D5708360 |
| Footer (contentinfo) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 34 | 34 | A11Y-PAT-A2FD1449440F |
| Footer (contentinfo) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 34 | 34 | A11Y-PAT-BC1686496B6F |
| Footer (contentinfo) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 34 | 34 | A11Y-PAT-DE895AEF7D03 |
| Footer (contentinfo) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 34 | 34 | A11Y-PAT-E4BF93812782 |
| Main content (main) | element_tabbable_role_valid | IBM Equal Access | 6 | 6 | A11Y-PAT-9446A6698BB7 |
| Main content (main) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 6 | 6 | A11Y-PAT-B7963F075C26 |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 5 | 5 | A11Y-PAT-11E3825C8207 |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 5 | 5 | A11Y-PAT-143366E3B52A |
| Document/page-level (document) | element_attribute_deprecated | IBM Equal Access | 5 | 5 | A11Y-PAT-1940A789C28F |
| Main content (main) | element_tabbable_role_valid | IBM Equal Access | 5 | 5 | A11Y-PAT-21A37B5E359C |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 5 | 5 | A11Y-PAT-3E0539B0FA71 |

_Showing the first 20 of 1891 patterns; see `patterns.csv` for all rows._


## Editorial, semantic and usability advisories

Native engine warnings that need human judgment. They are not WCAG failures or remediation opportunities.

| Rule | Engine | Instances |
| --- | --- | ---: |
| LINK_IDENTICAL_NAME | Sa11y | 99 |
| IMAGE_DECORATIVE | Sa11y | 5 |
| QA_FAKE_LIST | Sa11y | 3 |
## 📊 Detailed Results

Complete scan results for all tested pages:

| Submitted URL | Final URL | Status | HTTP | Redirected | Time (ms) | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Duplicates | Notes |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| https://mgifford.github.io/record-a-goose-sighting/ | https://mgifford.github.io/record-a-goose-sighting/ | OK | 200 | no | 31836 | 0 | 22 | 2 | 1 | 0 | Record a Goose Sighting — accessibility research playground |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R78 (Headings of the same level are not immediately adjacent without intervening content) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/search/ | https://mgifford.github.io/record-a-goose-sighting/search/ | OK | 200 | no | 23239 | 0 | 9 | 3 | 1 | 0 | Search — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R68 (Elements with an explicit ARIA role have the required owned/child elements) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_child_valid, aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/settings/ | https://mgifford.github.io/record-a-goose-sighting/settings/ | OK | 200 | no | 23334 | 0 | 11 | 2 | 1 | 0 | Accessibility settings — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/ | https://mgifford.github.io/record-a-goose-sighting/explore/ | OK | 200 | no | 24749 | 0 | 13 | 2 | 1 | 0 | Explore fictional wildlife — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/journeys/ | https://mgifford.github.io/record-a-goose-sighting/journeys/ | OK | 200 | no | 26371 | 0 | 20 | 2 | 1 | 0 | User journeys — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/lab/ | https://mgifford.github.io/record-a-goose-sighting/lab/ | OK | 200 | no | 27215 | 0 | 68 | 1 | 0 | 0 | Animal reporting laboratory |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark |
| https://mgifford.github.io/record-a-goose-sighting/learn/ | https://mgifford.github.io/record-a-goose-sighting/learn/ | OK | 200 | no | 27759 | 0 | 12 | 2 | 1 | 0 | Learn about accessibility testing — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/results/ | https://mgifford.github.io/record-a-goose-sighting/results/ | OK | 200 | no | 28929 | 0 | 14 | 4 | 1 | 0 | Independent test results — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/reference/ | https://mgifford.github.io/record-a-goose-sighting/reference/ | OK | 200 | no | 29491 | 0 | 8 | 4 | 1 | 0 | Reference — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/steps/start/ | https://mgifford.github.io/record-a-goose-sighting/steps/start/ | OK | 200 | no | 29852 | 2 | 29 | 8 | 0 | 0 | Start page - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant, element_attribute_deprecated |
| https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/ | https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/ | OK | 200 | no | 30276 | 0 | 27 | 3 | 0 | 0 | Worksheet - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_redundant, element_attribute_deprecated |
| https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/ | https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/ | OK | 200 | no | 35989 | 0 | 242 | 35 | 0 | 0 | Fixture catalogue |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_article_label_unique, aria_content_in_landmark |
| https://mgifford.github.io/record-a-goose-sighting/resources/ | https://mgifford.github.io/record-a-goose-sighting/resources/ | OK | 200 | no | 34394 | 0 | 154 | 3 | 0 | 0 | Accessibility learning resources and test sites - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_redundant, element_attribute_deprecated |
| https://mgifford.github.io/record-a-goose-sighting/hedgehog/ | https://mgifford.github.io/record-a-goose-sighting/hedgehog/ | OK | 200 | no | 33187 | 0 | 6 | 1 | 0 | 0 | Report a hedgehog sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark |
| https://mgifford.github.io/record-a-goose-sighting/wombat/ | https://mgifford.github.io/record-a-goose-sighting/wombat/ | OK | 200 | no | 34014 | 0 | 6 | 1 | 0 | 0 | Report a wombat sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark |
| https://mgifford.github.io/record-a-goose-sighting/paca/ | https://mgifford.github.io/record-a-goose-sighting/paca/ | OK | 200 | no | 34961 | 0 | 6 | 1 | 0 | 0 | Report a paca sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark |
| https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/ | https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/ | OK | 200 | no | 36289 | 0 | 22 | 3 | 0 | 0 | Keyboard focus practice - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_redundant, element_attribute_deprecated |
| https://mgifford.github.io/record-a-goose-sighting/reference/methodology/ | https://mgifford.github.io/record-a-goose-sighting/reference/methodology/ | OK | 200 | no | 37243 | 0 | 8 | 3 | 1 | 0 | Research methodology — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/defects/ | https://mgifford.github.io/record-a-goose-sighting/defects/ | OK | 200 | no | 56444 | 0 | 385 | 168 | 0 | 0 | Known defect catalogue |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_article_label_unique, aria_content_in_landmark |
| https://mgifford.github.io/record-a-goose-sighting/controls/ | https://mgifford.github.io/record-a-goose-sighting/controls/ | OK | 200 | no | 41821 | 0 | 114 | 20 | 0 | 0 | Conforming controls and false-positive candidates |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_article_label_unique, aria_content_in_landmark |
| https://mgifford.github.io/record-a-goose-sighting/steps/answers/ | https://mgifford.github.io/record-a-goose-sighting/steps/answers/ | OK | 200 | no | 48017 | 0 | 601 | 3 | 0 | 0 | Answers - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_redundant, element_attribute_deprecated |
| https://mgifford.github.io/record-a-goose-sighting/reference/dataset/ | https://mgifford.github.io/record-a-goose-sighting/reference/dataset/ | OK | 200 | no | 39758 | 0 | 11 | 3 | 1 | 0 | Dataset provenance — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/ | https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/ | OK | 200 | no | 40787 | 0 | 8 | 8 | 1 | 0 | Axis scale experiment — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid, figure_label_exists |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/sightings/ | https://mgifford.github.io/record-a-goose-sighting/explore/sightings/ | OK | 200 | no | 50616 | 0 | 8 | 3 | 1 | 0 | Browse wildlife observations — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/ | https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/ | OK | 200 | no | 40769 | 0 | 8 | 8 | 1 | 0 | Chart naming experiment — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid, figure_label_exists, svg_graphics_labelled |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/ | https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/ | OK | 200 | no | 40758 | 0 | 8 | 8 | 1 | 0 | Colour and series identification experiment — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid, figure_label_exists |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/experiments/ | https://mgifford.github.io/record-a-goose-sighting/explore/experiments/ | OK | 200 | no | 39773 | 0 | 8 | 2 | 1 | 0 | Visualisation experiments — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/species/ | https://mgifford.github.io/record-a-goose-sighting/explore/species/ | OK | 200 | no | 40049 | 0 | 12 | 2 | 1 | 0 | Species information — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/ | https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/ | OK | 200 | no | 40513 | 0 | 8 | 7 | 1 | 0 | Hover-only values experiment — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid, figure_label_exists |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/map/ | https://mgifford.github.io/record-a-goose-sighting/explore/map/ | OK | 200 | no | 40952 | 0 | 13 | 6 | 1 | 0 | Wildlife sightings map — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/explore/statistics/ | https://mgifford.github.io/record-a-goose-sighting/explore/statistics/ | OK | 200 | no | 40995 | 2 | 16 | 12 | 5 | 0 | Wildlife statistics — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R56 (Landmarks with the same role are distinguishable by their accessible name) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, aria_landmark_name_unique, aria_region_label_unique, element_attribute_deprecated, element_tabbable_role_valid, figure_label_exists |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, landmarks/landmark-unique |
| https://mgifford.github.io/record-a-goose-sighting/journeys/reference/ | https://mgifford.github.io/record-a-goose-sighting/journeys/reference/ | OK | 200 | no | 41303 | 0 | 18 | 8 | 1 | 0 | Journey research reference — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/ | https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/ | OK | 200 | no | 39849 | 0 | 8 | 2 | 1 | 0 | Accessibility testing limitations — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/ | https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/ | OK | 200 | no | 40056 | 0 | 8 | 3 | 1 | 0 | AI-assisted accessibility evaluation — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/ | https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/ | OK | 200 | no | 39759 | 0 | 8 | 2 | 1 | 0 | Assistive technology testing — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/ | https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/ | OK | 200 | no | 39812 | 0 | 8 | 2 | 1 | 0 | Manual accessibility testing — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/ | https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/ | OK | 200 | no | 39988 | 0 | 8 | 2 | 1 | 0 | Training exercises — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/results/methodology/ | https://mgifford.github.io/record-a-goose-sighting/results/methodology/ | OK | 200 | no | 39783 | 0 | 8 | 2 | 1 | 0 | Result methodology — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/results/scenarios/ | https://mgifford.github.io/record-a-goose-sighting/results/scenarios/ | OK | 200 | no | 40426 | 0 | 8 | 3 | 1 | 0 | Scenario coverage — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated, element_tabbable_role_valid |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/ | https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/ | OK | 200 | no | 41380 | 0 | 8 | 2 | 1 | 0 | Scenario reference — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/ | https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/ | OK | 200 | no | 39386 | 0 | 3 | 1 | 0 | 0 | Garden recording: display settings |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark |
| https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/ | https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/ | OK | 200 | no | 39264 | 0 | 4 | 1 | 0 | 0 | Forced colours focus indicators |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark |
| https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/ | https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/ | OK | 200 | no | 39288 | 0 | 4 | 1 | 0 | 0 | Reduced motion preference |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R78 (Headings of the same level are not immediately adjacent without intervening content) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark |
| https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/ | https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/ | OK | 200 | no | 40167 | 0 | 10 | 2 | 1 | 0 | Report a goose sighting — task instructions — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha | https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha | OK | 200 | no | 39618 | 0 | 5 | 1 | 0 | 0 | Choose a session - Wildlife observation service |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark |
| https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/ | https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/ | OK | 200 | no | 40141 | 0 | 10 | 2 | 1 | 0 | Book a wildlife observation session — task instructions — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/ | https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/ | OK | 200 | no | 40224 | 0 | 13 | 2 | 1 | 0 | Report a sighting in a component framework — task instructions — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/ | https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/ | OK | 200 | no | 40197 | 0 | 10 | 2 | 1 | 0 | Explore wildlife statistics — task instructions — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/ | https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/ | OK | 200 | no | 40063 | 0 | 10 | 2 | 1 | 0 | Find a service or reference — task instructions — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |
| https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/ | https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/ | OK | 200 | no | 40078 | 0 | 10 | 2 | 1 | 0 | Change accessibility preferences — task instructions — Record a Goose Sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_attribute_deprecated |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast |

## Detailed Failure Information (ALFA)

### https://mgifford.github.io/record-a-goose-sighting/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[1]/li[1]/h3[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[1]/li[2]/h3[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[1]/li[3]/h3[1]/a[1]`

*... and 16 more failures for this rule*

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/div[1]/main[1]/h2[2]`

### https://mgifford.github.io/record-a-goose-sighting/search/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[3]/a[1]`

*... and 3 more failures for this rule*

#### Rule: [SIA-R68: Elements with an explicit ARIA role have the required owned/child elements](https://alfa.siteimprove.com/rules/sia-r68)
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2026-12-19
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The element owns no elements as required by its semantic role
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[1]`

### https://mgifford.github.io/record-a-goose-sighting/settings/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[1]/li[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[1]/li[4]/a[1]`

*... and 6 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/explore/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[1]/li[1]/h3[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[1]/li[2]/h3[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[1]/li[4]/h3[1]/a[1]`

*... and 8 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/journeys/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/dl[1]/dd[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/p[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[2]/dl[1]/dd[2]/a[1]`

*... and 15 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/lab/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[4]/a[1]/text()[1]`

*... and 61 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/learn/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[1]/li[1]/h2[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[1]/li[2]/h2[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[1]/li[4]/h2[1]/a[1]`

*... and 7 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/results/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[1]/li[3]/a[1]`

*... and 9 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/reference/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[3]/a[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/steps/start/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- ⚠️ **Corroborated by sa11y** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 10 more failures for this rule*

#### Rule: [SIA-R57: Visible text content on the page is contained within a landmark region](https://alfa.siteimprove.com/rules/sia-r57)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-13
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/p[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/p[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[2]/ol[1]/li[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[2]/ol[1]/li[2]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The text is not included in a landmark region
- XPath: `/html[1]/body[1]/div[1]/div[2]/ol[1]/li[3]/a[1]/text()[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[2]/aside[1]/nav[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[2]/aside[1]/nav[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[2]/aside[1]/nav[1]/ul[1]/li[3]/a[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/header[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/p[2]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]`

*... and 1 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- ⚠️ **Corroborated by sa11y** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 4 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[2]/li[8]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[3]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[4]/a[1]/text()[1]`

*... and 1 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/header[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[3]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[4]`

*... and 7 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/section[1]/article[1]/h3[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/section[1]/article[2]/h3[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/section[1]/article[3]/h3[1]/a[1]`

*... and 40 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.81:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[3]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[4]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[4]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[5]/a[1]/text()[1]`

*... and 192 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/resources/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- ⚠️ **Corroborated by sa11y** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 31 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[5]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 6.33:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[1]/p[3]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 6.33:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[1]/p[4]/text()[1]`

*... and 27 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/header[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[3]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[4]`

*... and 81 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/hedgehog/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[3]/text()[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/p[4]/a[1]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/wombat/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[3]/text()[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/p[4]/a[1]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/paca/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/nav[1]/p[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/nav[1]/p[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/nav[1]/p[1]/a[3]/text()[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/p[3]/a[1]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- ⚠️ **Corroborated by sa11y** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 6 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[1]/p[1]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[3]/p[2]/a[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/header[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[1]/p[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[2]/p[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/reference/methodology/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[3]/a[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/defects/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-26
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-26
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-26
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/section[2]/article[1]/dl[1]/dd[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-26
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/section[2]/article[2]/dl[1]/dd[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-26
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/section[2]/article[3]/dl[1]/dd[1]/a[1]`

*... and 182 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-26
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-26
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[3]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-26
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/section[1]/table[1]/tbody[1]/tr[1]/th[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-26
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/section[1]/table[1]/tbody[1]/tr[2]/th[1]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-26
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/section[1]/table[1]/tbody[1]/tr[3]/th[1]/a[1]/text()[1]`

*... and 193 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/controls/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/section[1]/article[1]/dl[1]/dd[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/section[1]/article[2]/dl[1]/dd[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/section[1]/article[3]/dl[1]/dd[2]/a[1]`

*... and 19 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[3]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[3]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/section[1]/article[1]/dl[1]/dd[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/section[1]/article[2]/dl[1]/dd[2]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/section[1]/article[3]/dl[1]/dd[2]/a[1]/text()[1]`

*... and 85 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/steps/answers/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- ⚠️ **Corroborated by sa11y** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[3]/a[1]`

*... and 8 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[3]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/p[2]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/p[2]/a[2]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/p[2]/a[3]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[4]/a[1]/text()[1]`

*... and 273 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/header[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[3]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/p[1]`

*... and 305 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/reference/dataset/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[2]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[2]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[2]/li[3]/a[1]`

*... and 6 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[3]/a[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/explore/sightings/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[3]/a[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[3]/a[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[3]/a[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/explore/experiments/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[3]/a[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/explore/species/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/p[3]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[2]/p[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[3]/p[3]/a[1]`

*... and 7 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[3]/a[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/explore/map/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[2]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[2]/ul[1]/li[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[2]/ul[1]/li[4]/a[1]`

*... and 8 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/explore/statistics/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/div[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/div[1]/div[1]/ul[1]/li[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/div[1]/div[1]/ul[1]/li[4]/a[1]`

*... and 10 more failures for this rule*

#### Rule: [SIA-R56: Landmarks with the same role are distinguishable by their accessible name](https://alfa.siteimprove.com/rules/sia-r56)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-19
- Message: Some `region` have the same name.
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]`

### https://mgifford.github.io/record-a-goose-sighting/journeys/reference/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[1]/dl[1]/dd[3]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[2]/dl[1]/dd[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/section[3]/dl[1]/dd[3]/a[1]`

*... and 13 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[3]/a[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[3]/a[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[3]/a[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[3]/a[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[3]/a[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/results/methodology/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[3]/a[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/results/scenarios/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[3]/a[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[3]/a[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/section[1]/form[1]/p[1]/a[1]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[2]/a[1]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[4]/a[1]/text()[1]`

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-13
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/main[1]/div[1]/section[1]/h2[1]`

### https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/dl[1]/dd[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/p[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

*... and 5 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/p[1]/a[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 6.21:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/div[2]/span[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: The highest possible contrast of the text is 6.21:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/form[1]/div[1]/button[1]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/dl[1]/dd[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/p[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

*... and 5 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/dl[1]/dd[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[3]/li[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/ul[3]/li[2]/a[1]`

*... and 8 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/dl[1]/dd[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/p[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

*... and 5 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/dl[1]/dd[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/p[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

*... and 5 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/dl[1]/dd[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/p[3]/a[1]`

**Failure 5:**
- First identified: 2026-12-19
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/footer[1]/div[1]/ul[1]/li[1]/a[1]`

*... and 5 more failures for this rule*

## Detailed Failure Information (axe)

### https://mgifford.github.io/record-a-goose-sighting/steps/start/

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: All page content should be contained by landmarks
- HTML: `<div class="app-banner app-banner--warning" data-module="app-banner">`
- XPath: `.app-banner`

**Failure 2:**
- First identified: 2026-12-13
- Message: All page content should be contained by landmarks
- HTML: `<div class="govuk-breadcrumbs">`
- XPath: `.govuk-breadcrumbs`

### https://mgifford.github.io/record-a-goose-sighting/explore/statistics/

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-19
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<section class="goose-wide" aria-labelledby="chart-heading">`
- XPath: `section[aria-labelledby="chart-heading"]`

**Failure 2:**
- First identified: 2026-12-19
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<section class="goose-wide" aria-labelledby="chart-heading">`
- XPath: `section[aria-labelledby="chart-heading"]`


## Accessibility assessment coverage

**Automated accessibility findings are evidence, not proof of conformance.** Automated rules evaluate specific conditions and do not establish that a WCAG success criterion is met.

- Catalogue: `wcag-spine-2.2-2026-11-26`
- Conformance target: WCAG 2.2, Level AA
- Criteria with a mapped automated rule: 48 of 86
- Criteria where a rule produced a result: 21 of 86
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

- Raw engine observations: 2566
- Correlated issues (2+ engines, same resolved target): 0
- Verified cross-engine equivalents: 0
- Equivalent but version-mismatched mappings: 0
- Inferred equivalents (no ACT mapping): 0
- Single-engine findings: 138
- Related but distinct findings: 0
- Target disagreements: 50
- Not comparable (different test conditions): 0
- Insufficient evidence (unresolved target or unmapped rule): 2428

### Observations per page and engine

| Page | accesslint | alfa | axe | equalAccess | sa11y |
|:---|---:---:|---:|---:|---:|---:|
| https://mgifford.github.io/record-a-goose-sighting/steps/answers/ | 0 | 601 | 0 | 3 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/defects/ | 0 | 385 | 0 | 168 | 13 |
| https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/ | 0 | 242 | 0 | 35 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/resources/ | 0 | 154 | 0 | 3 | 3 |
| https://mgifford.github.io/record-a-goose-sighting/controls/ | 0 | 114 | 0 | 20 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/lab/ | 0 | 68 | 0 | 1 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/steps/start/ | 0 | 29 | 2 | 8 | 4 |
| https://mgifford.github.io/record-a-goose-sighting/explore/statistics/ | 5 | 16 | 2 | 12 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/ | 0 | 27 | 0 | 3 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/journeys/reference/ | 1 | 18 | 0 | 8 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/ | 1 | 22 | 0 | 2 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/ | 0 | 22 | 0 | 3 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/journeys/ | 1 | 20 | 0 | 2 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/explore/map/ | 1 | 13 | 0 | 6 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/results/ | 1 | 14 | 0 | 4 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/ | 1 | 8 | 0 | 8 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/ | 1 | 8 | 0 | 8 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/ | 1 | 8 | 0 | 8 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/explore/ | 1 | 13 | 0 | 2 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/ | 1 | 8 | 0 | 7 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/ | 1 | 13 | 0 | 2 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/explore/species/ | 1 | 12 | 0 | 2 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/learn/ | 1 | 12 | 0 | 2 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/reference/dataset/ | 1 | 11 | 0 | 3 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/settings/ | 1 | 11 | 0 | 2 | 2 |

### Correlated findings

No two engines reported the same failure mechanism on the same resolved target in this scan.

### Single-engine findings

One engine reported each of these on a target no other engine reported at the same time. Silence is not a pass; these are review candidates, not confirmed misses.

- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/
  - Target: `dom:v1:0bec608e67ab6693f6ac86a09119d40e82d5160478b2e08f289fa01747db9533:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/paca/
  - Target: `dom:v1:633eeda252522ba55534bfb5bc83d51998210b4e34a0ad017cb3ce16d971aee8:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/resources/
  - Target: `dom:v1:8abbbd4635b5ed4fbf83c56cb8ab24ffefacb0cf2e7d16c37c27faa60afbf3b4:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/defects/
  - Target: `dom:v1:9b5fff28e403cbf8dad1d8d03ecbd6c0c0d2a34d421a5bf66c8a2427e739591a:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
  - Target: `dom:v1:0d11bb2473fe0f9815dcdf538805ec9a8ab620bcc2ef44e74a476cf812d64154:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
  - Target: `dom:v1:ce44da6f89a86d119842aa42560a7f439f34158f945801dc8db700b5b5e3df1c:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
  - Target: `dom:v1:7bf3639b1b4721d6b47c7e64bc9d554c2f7e6e9f1169265f14e6eff3c82f0137:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
  - Target: `dom:v1:036d6551a615eb676a11c99419aa91cdb169aa12cb8b3984fca045c0b0430a5d:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
  - Target: `dom:v1:6174a278dbd974640ebbb61088ec3dfc76b511df3543be12933024e3aba3dbe2:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/reference/
  - Target: `dom:v1:c7fa69a9d166a9c9e39497f9963408cd533ab5fceca79d4285970c266b9a9253:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/search/
  - Target: `dom:v1:21766a1277819af085484b398b61332447e8a9e95b97c3725fc793385332422f:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/species/
  - Target: `dom:v1:70e1cc27387144a86c4c6583ade8e1cc260a8eb70d8f12424a805e7396312555:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
  - Target: `dom:v1:327c589e3444f668f90b961080b7943fdb88f432015586cbfe600d1ad3dd26fc:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/
  - Target: `dom:v1:0afc582644d4169103ee748e986000554812c67290ce144964c2baa54927f673:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
  - Target: `dom:v1:7bf3639b1b4721d6b47c7e64bc9d554c2f7e6e9f1169265f14e6eff3c82f0137:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
  - Target: `dom:v1:fe9b54e216f3e1abfd057bf660720e2f2c29c7252f1a5aea6117bb977d7d83d1:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/
  - Target: `dom:v1:774716e485799836770747dc33b7347d1c33a67f4aa7d9b36f82a0adc3c8fa77:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
  - Target: `dom:v1:0d11bb2473fe0f9815dcdf538805ec9a8ab620bcc2ef44e74a476cf812d64154:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/
  - Target: `dom:v1:1256d59047a8ac8e5a0abdb9cbdabf21bf1a453de17b3ef45c1a3ed2cc67b97a:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
  - Target: `dom:v1:cb6b0280448a4f01871d36e0314bee745c5a805be826f1626b94771c30e2fa04:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/reference/
  - Target: `dom:v1:c7fa69a9d166a9c9e39497f9963408cd533ab5fceca79d4285970c266b9a9253:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/search/
  - Target: `dom:v1:21766a1277819af085484b398b61332447e8a9e95b97c3725fc793385332422f:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
  - Target: `dom:v1:cb8cd3765aa35d637607a53200f04def051bfc3dadccff810f54df5e132cda1a:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
  - Target: `dom:v1:682bdffcd2ba9a0c64a770c939aaecb1811830929dc6f056ac31c445bd7f5540:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/
  - Target: `dom:v1:0bec608e67ab6693f6ac86a09119d40e82d5160478b2e08f289fa01747db9533:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
  - Target: `dom:v1:cc4270b499c891aaada06ca881d54af4f2de9539fc04c23512c1d18d763627f3:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/
  - Target: `dom:v1:774716e485799836770747dc33b7347d1c33a67f4aa7d9b36f82a0adc3c8fa77:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
  - Target: `dom:v1:c04b4c683df473c1c7fd04872018efb9dd1bc46e7aaa70f2c92495d1285a6ccd:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/journeys/
  - Target: `dom:v1:d0ce771d7a2d43f432dd238494062a05a0abac0baa9b6dcfd93a0bf27364ee1b:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/wombat/
  - Target: `dom:v1:9a5bcb49bef33ba474fad61b2d83db9edf0828c9f65caa44da562e954f31667e:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/
  - Target: `dom:v1:33747d3d1ae05ef40ab99d25ac99c6c424144d2e1b80d078b44f374e400f861f:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/
  - Target: `dom:v1:762fc6dc461e2e0b16fbcdd2ef9198f9f5bf5e1945907d1d8a20bdcadca44f7c:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
  - Target: `dom:v1:5d6afb8909a31425fec426bf06f5dcbef136c0ed1863636e06bbade5d2282ef8:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/
  - Target: `dom:v1:d0ce771d7a2d43f432dd238494062a05a0abac0baa9b6dcfd93a0bf27364ee1b:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
  - Target: `dom:v1:fe9b54e216f3e1abfd057bf660720e2f2c29c7252f1a5aea6117bb977d7d83d1:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
  - Target: `dom:v1:4caa4097d18b3bb72464be9399b4680d16808e7a2a9859d07d08439acb902eb7:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
  - Target: `dom:v1:5d6afb8909a31425fec426bf06f5dcbef136c0ed1863636e06bbade5d2282ef8:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
  - Target: `dom:v1:327c589e3444f668f90b961080b7943fdb88f432015586cbfe600d1ad3dd26fc:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/map/
  - Target: `dom:v1:78060e57455a8feb0a169a408114326085f07ff192854ae7b6b1b3656093dd86:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
  - Target: `dom:v1:1ad5067ceb9a362417aacff38c3d91a5140dabbe429144ac6c29a93149683b3c:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/defects/
  - Target: `dom:v1:9b5fff28e403cbf8dad1d8d03ecbd6c0c0d2a34d421a5bf66c8a2427e739591a:/html[1]/body[1]/main[1]/section[1]/table[1]/tbody[1]/tr[4]/th[1]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT bc4a75 — https://mgifford.github.io/record-a-goose-sighting/search/
  - Target: `dom:v1:21766a1277819af085484b398b61332447e8a9e95b97c3725fc793385332422f:/html[1]/body[1]/div[1]/main[1]/ul[1]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r68)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
  - No comparable rule: Equal Access, AccessLint, Sa11y.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/
  - Target: `dom:v1:2bb0c4cfce00d1bed2237497e1f0d1413674c8a246c4227d1d0e404621710820:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
  - Target: `dom:v1:2827b593cded5a52ad668e3379df535a56468d5eb68e0d008c6513915b56a304:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
  - Target: `dom:v1:76028d62eb671a18517ed736530997913c2666724db20a002e379286c305a07b:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/reference/
  - Target: `dom:v1:c7fa69a9d166a9c9e39497f9963408cd533ab5fceca79d4285970c266b9a9253:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
  - Target: `dom:v1:c5d21e9269ba3e0c0304caef8ebcb2cbfa59a028797c44c090ed9687b02460d9:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/
  - Target: `dom:v1:33747d3d1ae05ef40ab99d25ac99c6c424144d2e1b80d078b44f374e400f861f:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/search/
  - Target: `dom:v1:21766a1277819af085484b398b61332447e8a9e95b97c3725fc793385332422f:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
  - Target: `dom:v1:2827b593cded5a52ad668e3379df535a56468d5eb68e0d008c6513915b56a304:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/results/methodology/
  - Target: `dom:v1:6bbc04aba30921649d844ab88f53ea8b6a35ac77bd3d19a2088da30b775459f2:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
  - Target: `dom:v1:4caa4097d18b3bb72464be9399b4680d16808e7a2a9859d07d08439acb902eb7:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
  - Target: `dom:v1:34eb00c5a0e64d3cabcb8a288ffd29cd012faf0a80fb921560d95ad2ac60cc77:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/controls/
  - Target: `dom:v1:3d9917f3441895e00d17656c154b13f95f6a4374262bfd0e4253e22bec8cc597:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
  - Target: `dom:v1:34eb00c5a0e64d3cabcb8a288ffd29cd012faf0a80fb921560d95ad2ac60cc77:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
  - Target: `dom:v1:6174a278dbd974640ebbb61088ec3dfc76b511df3543be12933024e3aba3dbe2:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
  - Target: `dom:v1:cef64e60105afa1aa598804a30be6bed4b5db02c23b59b15f7ceff3a20edeb22:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
  - Target: `dom:v1:f085eb90a21ae57921d4898ac5bd48fbe4dd90bc29975e313e7e91e990988b76:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
  - Target: `dom:v1:965ae8eece2b10443b3ec88019dc5bdd4f5c7375ae93035bdec6f2c473273df9:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/species/
  - Target: `dom:v1:70e1cc27387144a86c4c6583ade8e1cc260a8eb70d8f12424a805e7396312555:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
  - Target: `dom:v1:cb8cd3765aa35d637607a53200f04def051bfc3dadccff810f54df5e132cda1a:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/controls/
  - Target: `dom:v1:3d9917f3441895e00d17656c154b13f95f6a4374262bfd0e4253e22bec8cc597:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/
  - Target: `dom:v1:7078acbc6e95dc028980c07c8126fcf5b0a3d03d7a58dd8167403cfc0ac53db7:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/
  - Target: `dom:v1:a8eb4af3e853732366028ab5bcc1520467765ee68a5f3c223c952ab77bec1dcc:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/reference/methodology/
  - Target: `dom:v1:4caa4097d18b3bb72464be9399b4680d16808e7a2a9859d07d08439acb902eb7:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/
  - Target: `dom:v1:2bb0c4cfce00d1bed2237497e1f0d1413674c8a246c4227d1d0e404621710820:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
  - Target: `dom:v1:dee8e1889361f04102284e70eced5422e0f8c2069bd4815c9e103e8c9902bcac:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/
  - Target: `dom:v1:7078acbc6e95dc028980c07c8126fcf5b0a3d03d7a58dd8167403cfc0ac53db7:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/map/
  - Target: `dom:v1:78060e57455a8feb0a169a408114326085f07ff192854ae7b6b1b3656093dd86:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
  - Target: `dom:v1:76028d62eb671a18517ed736530997913c2666724db20a002e379286c305a07b:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/settings/
  - Target: `dom:v1:061a538393e5bc9b96f87d0ab2cda25a52ddec8df45b3fe31c736581c00c10df:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/results/
  - Target: `dom:v1:1c8dbd5389b3b694d1624054da05e4c8e4b485ae5b1b37eff09baa50ea45b7f9:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/start/
  - Target: `dom:v1:cb50a7ccb743b43d920822de803bb6761c22a1d7a096a143ba102f879f9da64b:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
  - Target: `dom:v1:7383b18d6589fccdabf347741229ea7c28f91df8b95cec104c863a3a62e0fb2a:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
  - Target: `dom:v1:c04b4c683df473c1c7fd04872018efb9dd1bc46e7aaa70f2c92495d1285a6ccd:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/
  - Target: `dom:v1:0d11bb2473fe0f9815dcdf538805ec9a8ab620bcc2ef44e74a476cf812d64154:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/results/
  - Target: `dom:v1:1c8dbd5389b3b694d1624054da05e4c8e4b485ae5b1b37eff09baa50ea45b7f9:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
  - Target: `dom:v1:965ae8eece2b10443b3ec88019dc5bdd4f5c7375ae93035bdec6f2c473273df9:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
  - Target: `dom:v1:1ad5067ceb9a362417aacff38c3d91a5140dabbe429144ac6c29a93149683b3c:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
  - Target: `dom:v1:5780ec98068b106794dbd6c1f16612a41affa38a577dd0d65b2c52a54979eaf0:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
  - Target: `dom:v1:f085eb90a21ae57921d4898ac5bd48fbe4dd90bc29975e313e7e91e990988b76:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/results/methodology/
  - Target: `dom:v1:6bbc04aba30921649d844ab88f53ea8b6a35ac77bd3d19a2088da30b775459f2:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
  - Target: `dom:v1:5780ec98068b106794dbd6c1f16612a41affa38a577dd0d65b2c52a54979eaf0:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha
  - Target: `dom:v1:3fd8e2433aee81ea5086d428cd5753db3d51cf478fd8af4d9e7a8d501096e6b0:/html[1]/body[1]/div[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
  - Target: `dom:v1:ce44da6f89a86d119842aa42560a7f439f34158f945801dc8db700b5b5e3df1c:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
  - Target: `dom:v1:cc4270b499c891aaada06ca881d54af4f2de9539fc04c23512c1d18d763627f3:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
  - Target: `dom:v1:cb6b0280448a4f01871d36e0314bee745c5a805be826f1626b94771c30e2fa04:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/
  - Target: `dom:v1:5d6afb8909a31425fec426bf06f5dcbef136c0ed1863636e06bbade5d2282ef8:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/
  - Target: `dom:v1:f085eb90a21ae57921d4898ac5bd48fbe4dd90bc29975e313e7e91e990988b76:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/resources/
  - Target: `dom:v1:8abbbd4635b5ed4fbf83c56cb8ab24ffefacb0cf2e7d16c37c27faa60afbf3b4:/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[1]/p[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/
  - Target: `dom:v1:a8eb4af3e853732366028ab5bcc1520467765ee68a5f3c223c952ab77bec1dcc:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/settings/
  - Target: `dom:v1:061a538393e5bc9b96f87d0ab2cda25a52ddec8df45b3fe31c736581c00c10df:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/settings/
  - Target: `dom:v1:061a538393e5bc9b96f87d0ab2cda25a52ddec8df45b3fe31c736581c00c10df:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
  - Target: `dom:v1:036d6551a615eb676a11c99419aa91cdb169aa12cb8b3984fca045c0b0430a5d:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/results/methodology/
  - Target: `dom:v1:6bbc04aba30921649d844ab88f53ea8b6a35ac77bd3d19a2088da30b775459f2:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/results/
  - Target: `dom:v1:1c8dbd5389b3b694d1624054da05e4c8e4b485ae5b1b37eff09baa50ea45b7f9:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
  - Target: `dom:v1:3b9fd35f8fced7c09b4d87474ae049f5d52fd735274c7c50b80465521f3456e5:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/
  - Target: `dom:v1:0afc582644d4169103ee748e986000554812c67290ce144964c2baa54927f673:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/map/
  - Target: `dom:v1:78060e57455a8feb0a169a408114326085f07ff192854ae7b6b1b3656093dd86:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
  - Target: `dom:v1:682bdffcd2ba9a0c64a770c939aaecb1811830929dc6f056ac31c445bd7f5540:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/
  - Target: `dom:v1:2bb0c4cfce00d1bed2237497e1f0d1413674c8a246c4227d1d0e404621710820:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/
  - Target: `dom:v1:762fc6dc461e2e0b16fbcdd2ef9198f9f5bf5e1945907d1d8a20bdcadca44f7c:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/
  - Target: `dom:v1:6174a278dbd974640ebbb61088ec3dfc76b511df3543be12933024e3aba3dbe2:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/resources/
  - Target: `dom:v1:8abbbd4635b5ed4fbf83c56cb8ab24ffefacb0cf2e7d16c37c27faa60afbf3b4:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
  - Target: `dom:v1:cef64e60105afa1aa598804a30be6bed4b5db02c23b59b15f7ceff3a20edeb22:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
  - Target: `dom:v1:c5d21e9269ba3e0c0304caef8ebcb2cbfa59a028797c44c090ed9687b02460d9:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/
  - Target: `dom:v1:33747d3d1ae05ef40ab99d25ac99c6c424144d2e1b80d078b44f374e400f861f:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha
  - Target: `dom:v1:3fd8e2433aee81ea5086d428cd5753db3d51cf478fd8af4d9e7a8d501096e6b0:/html[1]/body[1]/div[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
  - Target: `dom:v1:3b9fd35f8fced7c09b4d87474ae049f5d52fd735274c7c50b80465521f3456e5:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/wombat/
  - Target: `dom:v1:9a5bcb49bef33ba474fad61b2d83db9edf0828c9f65caa44da562e954f31667e:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/
  - Target: `dom:v1:c5d21e9269ba3e0c0304caef8ebcb2cbfa59a028797c44c090ed9687b02460d9:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/paca/
  - Target: `dom:v1:633eeda252522ba55534bfb5bc83d51998210b4e34a0ad017cb3ce16d971aee8:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/reference/dataset/
  - Target: `dom:v1:5780ec98068b106794dbd6c1f16612a41affa38a577dd0d65b2c52a54979eaf0:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/learn/
  - Target: `dom:v1:762fc6dc461e2e0b16fbcdd2ef9198f9f5bf5e1945907d1d8a20bdcadca44f7c:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/species/
  - Target: `dom:v1:70e1cc27387144a86c4c6583ade8e1cc260a8eb70d8f12424a805e7396312555:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/
  - Target: `dom:v1:3b9fd35f8fced7c09b4d87474ae049f5d52fd735274c7c50b80465521f3456e5:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/defects/
  - Target: `dom:v1:9b5fff28e403cbf8dad1d8d03ecbd6c0c0d2a34d421a5bf66c8a2427e739591a:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/
  - Target: `dom:v1:0afc582644d4169103ee748e986000554812c67290ce144964c2baa54927f673:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
  - Target: `dom:v1:7383b18d6589fccdabf347741229ea7c28f91df8b95cec104c863a3a62e0fb2a:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/
  - Target: `dom:v1:cef64e60105afa1aa598804a30be6bed4b5db02c23b59b15f7ceff3a20edeb22:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/
  - Target: `dom:v1:2827b593cded5a52ad668e3379df535a56468d5eb68e0d008c6513915b56a304:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/
  - Target: `dom:v1:7bf3639b1b4721d6b47c7e64bc9d554c2f7e6e9f1169265f14e6eff3c82f0137:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/
  - Target: `dom:v1:327c589e3444f668f90b961080b7943fdb88f432015586cbfe600d1ad3dd26fc:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/
  - Target: `dom:v1:7078acbc6e95dc028980c07c8126fcf5b0a3d03d7a58dd8167403cfc0ac53db7:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/start/
  - Target: `dom:v1:cb50a7ccb743b43d920822de803bb6761c22a1d7a096a143ba102f879f9da64b:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/statistics/
  - Target: `dom:v1:ce44da6f89a86d119842aa42560a7f439f34158f945801dc8db700b5b5e3df1c:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/
  - Target: `dom:v1:7383b18d6589fccdabf347741229ea7c28f91df8b95cec104c863a3a62e0fb2a:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/sightings/
  - Target: `dom:v1:1ad5067ceb9a362417aacff38c3d91a5140dabbe429144ac6c29a93149683b3c:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
  - Target: `dom:v1:dee8e1889361f04102284e70eced5422e0f8c2069bd4815c9e103e8c9902bcac:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/reference/
  - Target: `dom:v1:34eb00c5a0e64d3cabcb8a288ffd29cd012faf0a80fb921560d95ad2ac60cc77:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/
  - Target: `dom:v1:1256d59047a8ac8e5a0abdb9cbdabf21bf1a453de17b3ef45c1a3ed2cc67b97a:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/
  - Target: `dom:v1:cc4270b499c891aaada06ca881d54af4f2de9539fc04c23512c1d18d763627f3:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/explore/
  - Target: `dom:v1:0bec608e67ab6693f6ac86a09119d40e82d5160478b2e08f289fa01747db9533:/html[1]/body[1]/a[1]`
  - Only engine: AccessLint (distinguishable/color-contrast)
  - Mapped to the same ACT rule but silent here: axe, Equal Access — a candidate for review.
  - No comparable rule: ALFA, Sa11y.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/
  - Target: `dom:v1:cb8cd3765aa35d637607a53200f04def051bfc3dadccff810f54df5e132cda1a:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/start/
  - Target: `dom:v1:cb50a7ccb743b43d920822de803bb6761c22a1d7a096a143ba102f879f9da64b:/html[1]/body[1]/div[1]/main[1]/div[1]/div[2]/aside[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/
  - Target: `dom:v1:682bdffcd2ba9a0c64a770c939aaecb1811830929dc6f056ac31c445bd7f5540:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/results/scenarios/
  - Target: `dom:v1:cb6b0280448a4f01871d36e0314bee745c5a805be826f1626b94771c30e2fa04:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/journeys/
  - Target: `dom:v1:d0ce771d7a2d43f432dd238494062a05a0abac0baa9b6dcfd93a0bf27364ee1b:/html[1]/body[1]/header[1]/div[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
  - No comparable rule: axe, ALFA, Equal Access, AccessLint.

### Native rules without an ACT mapping

These rules cannot be compared across engines yet. An engine that stays silent on an unmapped rule is not evidence that it passed.

| Engine | Native rule | Observations |
|---|---|---:|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r66` | 891 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r111` | 716 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r73` | 422 |
| Equal Access | `aria_article_label_unique` | 220 |
| Equal Access | `aria_content_in_landmark` | 47 |
| Equal Access | `element_attribute_deprecated` | 44 |
| Equal Access | `element_tabbable_role_valid` | 37 |
| Equal Access | `figure_label_exists` | 10 |
| Sa11y | `QA_IN_PAGE_LINK` | 9 |
| Equal Access | `aria_role_redundant` | 7 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r57` | 5 |
| AccessLint | `landmarks/landmark-unique` | 4 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r78` | 2 |
| axe | `landmark-unique` | 2 |
| axe | `region` | 2 |
| … | 8 more engine/rule pairs | |

### Target disagreements

- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/explore/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/paca/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/resources/: 3 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/defects/: 3 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/journeys/find-a-service/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-sighting-in-a-component-framework/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/search/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/explore/species/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/learn/ai-assisted-evaluation/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/learn/assistive-technology/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/lab/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/reference/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/journeys/book-a-wildlife-observation-session/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/explore/experiments/colour-only/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/wombat/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/learn/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/explore/experiments/hover-only/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/journeys/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/explore/map/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/explore/experiments/missing-name/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/hedgehog/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/explore/experiments/misleading-axis/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/results/methodology/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/reference/methodology/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/journeys/reference/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/controls/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/learn/training-exercises/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/journeys/change-accessibility-preferences/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/learn/testing-limitations/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/learn/manual-testing/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/steps/answers/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/explore/experiments/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/results/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/steps/start/: 3 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/explore/sightings/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/journeys/explore-wildlife-statistics/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/reference/dataset/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/kestrel/index.html?path=alpha: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/explore/statistics/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/results/scenarios/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/settings/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/journeys/report-a-goose-sighting/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:5effbb on https://mgifford.github.io/record-a-goose-sighting/reference/scenarios/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.

### Related but distinct

No target had two different failure mechanisms reported.

## 🧪 ACT rule coverage

Grouped by W3C ACT rule, so engines can be compared on the same test. An engine that reports nothing is silent, not passing; single-engine findings are candidates for either a false positive or a missed detection and need review. Findings include observations whose target could not be resolved; the target count includes only resolved targets.

### [5effbb — Link in context is descriptive](https://www.w3.org/WAI/standards-guidelines/act/rules/5effbb/)

- W3C ACT rule: [5effbb](https://www.w3.org/WAI/standards-guidelines/act/rules/5effbb/) (proposed)
- WCAG: 2.4.4
- Engines mapped: sa11y
- Engines reporting: sa11y
- Findings: 103 across 103 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| sa11y | `LINK_STOPWORD` (verified) | 103 |

### [afw4f7 — Text has minimum contrast](https://www.w3.org/WAI/standards-guidelines/act/rules/afw4f7/)

- W3C ACT rule: [afw4f7](https://www.w3.org/WAI/standards-guidelines/act/rules/afw4f7/) (proposed)
- WCAG: 1.4.3
- Engines mapped: axe, equalAccess, accesslint
- Engines reporting: accesslint
- Silent but executed: axe, equalAccess (not a pass)
- Findings: 34 across 34 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `color-contrast` (verified) | 0 |
| equalAccess | `text_contrast_sufficient` (verified) | 0 |
| accesslint | `distinguishable/color-contrast` (verified) | 34 |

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

## 🕓 Changes since the previous comparable run

- Comparability: comparable-with-unknown-conditions
- Condition uncertainty: one execution has no recorded scan context
- Condition uncertainty: engine versions are not recorded in both executions

- Previous correlated issues: 0
- Current correlated issues: 0
- Persisting: 0
- Changed evidence (same page element, document changed): 0
- Newly observed: 0
- Not observed in this run: 0 (this is not the same as fixed)
