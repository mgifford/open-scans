# Scan Report: Complete audit - Report a Goose

- Issue: https://github.com/mgifford/open-scans/issues/401
- Submitted by: scheduled-scan
- Scanned at: 2026-12-13T17:51:45.677Z
- Engines requested: all supported engines
- Engines executed: axe, ALFA, Equal Access, AccessLint, Sa11y
- ⚠️ axe failed on 1 page(s): URL scan timeout exceeded
- ⚠️ ALFA failed on 1 page(s): URL scan timeout exceeded
- ⚠️ Equal Access failed on 1 page(s): URL scan timeout exceeded
- ⚠️ AccessLint failed on 1 page(s): URL scan timeout exceeded
## What these findings are

Automated findings are potential accessibility issues, not a complete assessment of WCAG conformance.
More reported findings do not necessarily indicate better testing. Some findings require human review,
and some may be advisories or incorrect results.

- Engine observations: 2076
- Unique reported occurrences: 2075
- Unique remediation opportunities: 63
- Reported potential failures: 2076
- Advisories: 0
- Findings needing review: 0
- Unresolved observations: 1970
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

- Scan duration: 35.1 minutes
- Total URLs submitted: 50
- Accepted public URLs: 50
- Rejected URLs: 0
- 🎨 **Accessibility personalization (CSS media queries):**
  - 🌙 Dark mode: None of the scanned URLs support `prefers-color-scheme: dark`
  - ⚡ **Reduced motion:** 40 of 50 URLs (80%) support `prefers-reduced-motion: reduce`
  - 🔍 High contrast: None of the scanned URLs support `prefers-contrast: more`
  - 🖥️ **Forced colors:** 10 of 50 URLs (20%) support `forced-colors: active`
  - 🪟 Reduced transparency: None of the scanned URLs support `prefers-reduced-transparency: reduce`
- ALFA outcomes: 23372 passed, 1605 failed, 53 cantTell, 2753 inapplicable
- axe outcomes: 16045 passed, 34 failed, 21 cantTell, 2795 inapplicable
- Equal Access outcomes: 36735 passed, 389 failed (388 unique, 1 duplicate), 275 cantTell, 0 inapplicable
- AccessLint outcomes: 4582 passed, 24 failed (24 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- Sa11y outcomes: 5 passed, 24 failed (24 unique, 0 duplicate), 101 warnings, 0 cantTell, 0 inapplicable
- Native warnings (not counted as WCAG failures): LINK_IDENTICAL_NAME (83), EMBED_GENERAL (4), IMAGE_DECORATIVE (3), QA_FAKE_LIST (3), QA_UNDERLINE (2), CONTRAST_WARNING_GRAPHIC (1), LINK_FILE_EXT (1), LINK_NEW_TAB (1), QA_FAKE_HEADING (1), QA_JUSTIFY (1), SUS_ALT (1)
- Reflow risk outcomes (WCAG 1.4.10, indicator only — not a conformance verdict): 3 failed, 0 potential, 46 passed, 0 cantTell, 1 not executed
- Semantica11y outcomes (semantic HTML/ARIA suggestions, kept separate from WCAG violation counts): 15 errors, 5 warnings, 18 suggestions, 1 not executed
- Repeated observations within one engine: 2 (never merged across engines)
- Raw engine observations retained: 2076
- Observations with unresolved or ambiguous targets: 0
- Correlated issues (2+ engines, same resolved target): 23 (0 ACT-verified, 0 inferred)
- Single-engine findings: 7; target disagreements: 4
- Related but distinct: 1; not comparable: 0

## 🔄 Changes Since Last Scan

- 🆕 **2105 new unique issue(s)** detected for the first time in this scan

### 🆕 New Issues

- **A11Y-952556dd** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-1acafccd** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-63761712** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-a1a83a37** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-c12d3a51** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-9ab69731** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-808d8a10** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-e78b0126** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-088f6197** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-f13ea322** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-17a98eed** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-e22b8fb5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-482089e3** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-d002d068** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-488109c7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-3d84c68e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-203c7556** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-5103080c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-1faf4c3e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-91c1aea0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-d76dfc80** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-adcab9e2** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-ec65bb3b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-d5be07a6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-502dea41** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-c063b260** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-ad252898** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-68dbd80b** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-e0694faf** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-50201314** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-aec56b11** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-8e07520a** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-766be117** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-f109f01e** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-a7ac006d** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-726bd476** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-a26d999d** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-a7ce3c74** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-ae3a66c8** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-894638a8** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-21ec0014** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-29bab906** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-0c469c12** `rule:aria_role_redundant|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-09c8e5ac** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-e2a8bf79** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-00a72cc7** `rule:text_block_heading|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-460755a3** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-532d097c** `rule:aria-actions|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-e6c0e436** `rule:missing-key-landmark|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/
- **A11Y-3d01bf95** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-1a1175bf** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-eb137374** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-338b1143** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-577d24ea** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-918ed906** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-604d7ab8** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-c46cf5ff** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-a80677c9** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-08f03384** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-d384ead9** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-4494245b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-85763464** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-0a41588a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-227663fa** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-89ea730b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-e561096d** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-96773557** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-8c07b320** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-84237473** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-c7fdaf79** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-38d23284** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-6236bf37** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-319f36a5** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-cba42338** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-8b119442** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-03174eb2** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-ed356cea** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-a37ca4e6** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-ae4a688d** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-42510c3f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-b71da02b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-085b31f0** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-0a9ea5da** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-a5fb1cd3** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-7383c7c4** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-76a1f8f4** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-475a9c81** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-f17a3967** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-357f3471** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-e6b3882f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-50103cb1** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-f9c71b35** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-216e88d0** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-f4889c87** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-20ec4b5d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-399d6bc0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-f6effa50** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-08e7386b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-6144545d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-5d5a79f8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-6e2d09f4** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-ce2c9aae** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-9914dcd4** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-b744193f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-3dc56e38** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-c15d23aa** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-86628232** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-c5ff2b67** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-bbfc364f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-e93459b2** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-b736ee6a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-3b148ef6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-e3845b7a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-1edc2b5b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-d4b19457** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-56fa3384** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-ccdc33ef** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-683cb634** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-df6dbc7b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-bb57b30d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-e719fede** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-d5be78ac** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-30c94c29** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-afa5765c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-107a4087** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-d8e4b2aa** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-c4144aca** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-75d6fc6d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-a9577263** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-490e4dd8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-a9d10efa** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-04aeefce** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-dde39b8c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-8e37cecd** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-38db9031** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-39e6fce2** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-8143dba3** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-f1ae620a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-7e49c888** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-325b1d66** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-4502bbee** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-3c69e529** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-bd778c42** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-d1f27cfe** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-24495b5a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-3c7fd08a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-9008d2db** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-940713b9** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-8fa90760** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-d71bef7a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-773612a8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-c8ca5cde** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-c88894d1** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-78b02b97** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-b6f58491** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-056b0f80** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-f7753d51** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-5cb48629** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-c5353c72** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-9fb76dad** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-f4f9b193** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-d66b3935** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-00ec3084** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-da923607** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-47c99eea** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-ee8ddd25** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-715ddd33** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-3a621b7a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-3243b420** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-884799c4** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-1bb29673** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-94e7fcf3** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-1a035c29** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-559ea5c4** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-9569b8ef** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-3854357f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-d6adc009** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-da52947a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-bd432a9b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-033512b5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-a04e2387** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-5bfd377d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-0bbada12** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-c8387b31** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-4fdaa7b7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-9a4298f3** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-adb0ed83** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-2d025251** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-1670d193** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-d52a6ee5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-0b923ddb** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-624083a8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-aa252db1** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-cdf49636** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-f445a7d7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-b184d8fd** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-5d1d2b0f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-68af114f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-83bff83d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-27265c27** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-7e428612** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-c59da2e5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-d87e6f10** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-c2a13ef5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-7755110a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-a82238cc** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-1aad9a0b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-ec8c3ecc** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-3a8aa003** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-fbc35e3d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-f4fde04f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-49d7989f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-e0ad4e93** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-e5a26bad** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-f0cc9cec** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-d589f7f8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-f2d46942** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-350dbad5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-a699a794** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-da758e7c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-4fe8cb77** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-e14ca52b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-c1251ab6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-cc7e768c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-080cdc7c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-b15d5538** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-56d6afe2** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-cc8683f3** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-f510ba28** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-eb8b71f4** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-084124b1** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-3ef3fa0e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-a594ee45** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-79df2698** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-aa3cca91** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-9a77a419** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-e0b01303** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-daec272a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-20cd9738** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-aa6cb6ee** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-c0869860** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-bd28d920** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-f9fc2d8d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-8798b1bc** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-6f8f6e82** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-96e88c3b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-5b961c67** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-78bcb22a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-cd82f1d1** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-8cdca30d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-0398ad23** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-cfbd385e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-b1d408d0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-a37ddc8a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-0636ec5d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-f6ef7dd4** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-84f6ea80** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-fa3a6de2** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-f259d6f9** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-be999a11** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-fadcffd0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-9d29f2cb** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-db456646** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-bdcd70de** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-62be8baa** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-65566da8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-c1bc161d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-58bd2227** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-cbf9930b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-5edcadf1** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-b36693a3** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-e1ef11f5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-7a37da2f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-dd079d69** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-93f17325** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-667300cf** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-0f62427c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-e799f077** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-cdfdbcc1** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-c58e47c3** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-a67e9536** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-974c5a37** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-12ab6235** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-ead56a13** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-7440bdf7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-6bc62052** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-bd171b9d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-0c9e91af** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-cd521396** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-5070b6ec** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-9621ff08** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-40596ce6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-18d04f34** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-69313cbb** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-80a718b9** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-9a0bddcd** `rule:form_submit_button_exists|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-d71bf757** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-75bac182** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-11766154** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-2d218dd7** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-7da88b35** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-f63f3ded** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-7dee3e98** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-bd92ef36** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-78770d81** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-32247646** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-5de9d860** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-b9ba76fa** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-2184f192** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-fc4c236f** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-c9bfefc8** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-93106546** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-8783ada1** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-42a55a34** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-1410a0f3** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-bb615517** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-4eb76df6** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-a6e2215f** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-1830a353** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-248aeece** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-c8ae27e4** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-07d88c29** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-732379fe** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-ee5e8136** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-6e834b3f** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-c39cd441** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-d510395b** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-805e1b16** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-4a9aebc3** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-77b1dd07** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-46c74db6** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-b54ca110** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-f60b5c6b** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-ab9c169a** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-c3469cb4** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-1527dab3** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-a8505c76** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-d87c5769** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/
- **A11Y-07d9114a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-c8114783** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-877932fa** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-fe07456a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-b00fee0f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-c84f33fe** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-98c5734a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-b10f179e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-513a3bf9** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-093ad718** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-dcf9f6b0** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-a43f2005** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-5143805c** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-1660dd9d** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-ba4b8d2c** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-6e366ae5** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-c373d8e2** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-d8c68d21** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-ab96d5da** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-b8ed0807** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-da8a1784** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-50dd6bce** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-df4980a9** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-1311ca8b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-e3c18f99** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-63efe5c4** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-384c3aa9** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-312687d0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-193b7889** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-2ad1c155** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-72561b85** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-856bbce8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-44e01b19** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-c4a83fb7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-fc6104ab** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-f8a26734** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-73df47cd** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-b9daa903** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-44332083** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-fa0f4f26** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-6ce5e932** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-754437d0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-da06aded** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-c1588f50** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-e5d2e175** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-4902330f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-4930c8b9** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-372c891a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-a59305e8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-40112844** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-eac55c83** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-caeeb9f1** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-bb02dbb0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-c05cd3ad** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-130d730b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-a0d81b44** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-3b1de6e2** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-86dc179d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-140d6da3** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-271dcc3a** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-8e8e55a4** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-e18cf7a4** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-347413da** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-ef7fe1ae** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-2216f6dd** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-2bf914ea** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-ded60834** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-c7cc4245** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-5cd47dff** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-145a9acd** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-e7f82fcb** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-766e73bc** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-a71641e4** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-12c70a51** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-612e98c1** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-da8c156e** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-f3362da8** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-7d90f818** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-57833b40** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-2d534483** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-113a05b6** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-01e4e55a** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-424c3f0b** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-b5da7d28** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-4d146c60** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-ba963f11** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-4d381067** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-0b65dd5c** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-a9c8556d** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-44efba6f** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-89b39301** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-d81c284a** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-412a80f2** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-be317cab** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-6c5a413c** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-4640324f** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-ff31d993** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-c070af8d** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-6b773e12** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-37d522ad** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-523d5408** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-7057df5e** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-0e23b5cc** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-ce7f1f2d** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-8556ebd5** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-a804dede** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-a1f2a3ea** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-662fecc6** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-95037799** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-06b441b0** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-40611e3c** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-ecc13c00** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-26732fda** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-841adf00** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-f65047d2** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-93843dd5** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-60420d57** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-7b71b1ae** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-f3e277ee** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-4d98d238** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-9cad42fe** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-f5f23302** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-4802a88b** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-d70d1f76** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-7f4f7b87** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-09170424** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-1aab642e** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-129bdd48** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-7553e481** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-91ed7824** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-dfd458ed** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-bdd542ec** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-3114310c** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-52451fa3** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-6445d6ae** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-f7869c37** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-52190137** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-e0c66cde** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-a51a9086** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-8d0d48ab** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-509b285a** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-349bcfb0** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-446f30be** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-631ee2df** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-6f401810** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-2111ac2d** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-4bcd1e96** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-0511e4d3** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-719bb491** `rule:aria_role_redundant|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-9117f99a** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-fbed63d0** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-90c8ef07** `rule:missing-key-landmark|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/resources/
- **A11Y-f46d746e** `wcag:wcag412|light` (axe) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
- **A11Y-8091dce6** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
- **A11Y-306e0022** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
- **A11Y-b5a3683a** `rule:https://alfa.siteimprove.com/rules/sia-r12|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
- **A11Y-7d4ed1ef** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
- **A11Y-b88c1c13** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
- **A11Y-b6d4d51f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
- **A11Y-ede40d95** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
- **A11Y-c167e397** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
- **A11Y-2d0f8f43** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
- **A11Y-17f8c2c4** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
- **A11Y-259c7052** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
- **A11Y-7e8e8734** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
- **A11Y-139ffe73** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
- **A11Y-f59200d8** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
- **A11Y-008478c9** `rule:labels-and-names/button-name|light` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
- **A11Y-dde4760d** `rule:btn_empty|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
- **A11Y-90fb3f51** `rule:native-label|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/
- **A11Y-7098ac5f** `wcag:wcag412|light` (axe) — https://mgifford.github.io/record-a-goose-sighting/wombat/
- **A11Y-a9a11cee** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/
- **A11Y-329dcfbb** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/
- **A11Y-c358c005** `rule:https://alfa.siteimprove.com/rules/sia-r12|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/
- **A11Y-b52d8215** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/
- **A11Y-8c46747f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/
- **A11Y-3017cce2** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/
- **A11Y-c5774455** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/
- **A11Y-cd1479c0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/
- **A11Y-2d86738f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/
- **A11Y-073bb14b** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/
- **A11Y-4131fc9e** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/
- **A11Y-ed9cd03a** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/
- **A11Y-154ae942** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/
- **A11Y-45f51b25** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/
- **A11Y-4c11d20d** `rule:labels-and-names/button-name|light` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/wombat/
- **A11Y-dd9084f7** `rule:btn_empty|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/wombat/
- **A11Y-ba3153c7** `rule:native-label|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/wombat/
- **A11Y-ead369a2** `wcag:wcag412|light` (axe) — https://mgifford.github.io/record-a-goose-sighting/paca/
- **A11Y-1281df68** `rule:https://alfa.siteimprove.com/rules/sia-r110|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/
- **A11Y-3054d1b7** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/
- **A11Y-7d07f447** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/
- **A11Y-9a51896c** `rule:https://alfa.siteimprove.com/rules/sia-r21|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/
- **A11Y-416499a5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/
- **A11Y-6c8f44b5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/
- **A11Y-3fe8d703** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/
- **A11Y-01790126** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/
- **A11Y-d19140c0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/
- **A11Y-ae712d33** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/
- **A11Y-7dade2d9** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/
- **A11Y-62bdf694** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/
- **A11Y-d86dbc4c** `rule:aria_role_allowed|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/
- **A11Y-4c0bee78** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-099c5eef** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-1156ef51** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-a74b3852** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-d45c034c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-07bcdf16** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-cb0a7faa** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-f6c12590** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-ae24ec4c** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-885c6c93** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-bc83e6c4** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-0ed2d065** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-ea396ed1** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-59956889** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-cb90d088** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-63b9088a** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-d8f32588** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-e629118d** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-39140ce3** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-bee6e37e** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-95bd112b** `rule:aria_role_redundant|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-7dc1c5e6** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-aae1d511** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-1da4301c** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-0a065a49** `rule:missing-key-landmark|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/
- **A11Y-28f87ca9** `rule:region|light` (axe) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-84498d31** `rule:region|light` (axe) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-b4f7e684** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-8d8c8e85** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-686576d9** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-cb2a1275** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-c35075e7** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-a173d6e1** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-80b87012** `rule:https://alfa.siteimprove.com/rules/sia-r57|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-7e81c4d1** `rule:https://alfa.siteimprove.com/rules/sia-r57|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-ce80d283** `rule:https://alfa.siteimprove.com/rules/sia-r57|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-8ac9f7d0** `rule:https://alfa.siteimprove.com/rules/sia-r57|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-9bd9c7c3** `rule:https://alfa.siteimprove.com/rules/sia-r57|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-48a74ef1** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-2b96709a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-bfa5e867** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-95c1d5e3** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-143ccc58** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-1221f632** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-3320c486** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-e83cb4f1** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-0606f30a** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-2e11a469** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-a5fbb085** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-a74feefc** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-cb85cbd2** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-1c9c1638** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-e8eaea99** `rule:aria_role_redundant|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-ffc8825c** `rule:img_alt_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-ca179900** `rule:aria_role_redundant|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-c1120020** `rule:aria_complementary_labelled|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-71ca4a97** `rule:aria_role_redundant|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-09a6e1e8** `rule:link_stopword|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-aaff7e4c** `rule:alt_file_ext|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-d6869e5b** `rule:aria-actions|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-d6fa57a2** `rule:missing-key-landmark|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/steps/start/
- **A11Y-d8fd63a3** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-3db7031c** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-2dc4b5a2** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-1057598c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-debf81a6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-9b582292** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-67a1216a** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-5b79d49b** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-d977d84b** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-bf83d5b4** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-950db348** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-6cb228b8** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-e0178063** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-8193d20b** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-63ff7576** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-4eb597a8** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-58b128e3** `rule:aria_role_redundant|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-32e17533** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-744ffe36** `rule:element_tabbable_unobscured|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-2b0d7cfd** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-2ac13a64** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-18d83c5a** `rule:missing-key-landmark|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/
- **A11Y-ca9ef404** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-a53207ef** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-617812b0** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-6e43311e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-c8c8e903** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-bb8e431f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-aaf0bc9c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-aaf52a72** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-75cfa4cd** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-c4068506** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-f33f5980** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-51df6dc5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-ef5d6368** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-63065c40** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-6306d4c0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-97190316** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-0c86b98c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-30333a54** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-213e815e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-e409e17c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-8e6abce2** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-16c2173e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-6f15c94a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-d1196ee4** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-a5f6bf74** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-75b839d8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-d21ae4e5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-62dd342f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-8d23a8a3** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-7b791f54** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-6ea1200a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-c9801c97** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-ca021648** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-69b272e7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-f3f99822** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-fa3c253c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-9bd2c054** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-3bb4f41d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-3303855f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-b8669763** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-7b14bf2f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-e45bc416** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-67d134ec** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-1312db89** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-f9b41166** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-1fde7997** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-7dd4c224** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-180aebd5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-85db3819** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-8b810644** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-9bb54729** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-513b3955** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-4f34a87d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-5904e1b4** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-2fbbbbff** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-777d56ad** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-d3c290b4** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-ca2ba6a2** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-b7739636** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-e879bd01** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-deb2a1b4** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-7d3aca0d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-69b013e9** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-302d874f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-09d24930** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-ae0fe84c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-75fd3d9b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-8fe53878** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-d7fcacfa** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-57c19c35** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-cbf3a8be** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-d9610222** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-97c4e1bd** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-cddfc183** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-93e3b17c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-c7d78e94** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-30d113eb** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-14d49a88** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-65ffaf00** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-ba0390cd** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-8ad7c6b8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-1189b67b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-15c9b83f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-9b50c07f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-d85db2d6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-f3987f0b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-89807712** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-93e035a2** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-c52c0cc7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-66abd38a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-8a4bee74** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-8b8cf4a2** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-b96b272b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-55a5ac87** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-e929fda8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-230fad1f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-15fa01df** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-edd89920** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-66487aef** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-a12ad95c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-395ca78c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-6260954b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-01da3bc1** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-c78a8aaa** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-3d761b3f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-c6d091fc** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-0b979c44** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-65b9df60** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-85384f65** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-c3de19eb** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-f51da34d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-09b322ed** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-bacd9d4c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-273e486e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-000e5d43** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-5c5060ba** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-aeca44af** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-fbd31d50** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-f940ae53** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-c5ee9823** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-23f15f6a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-6712a465** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-0228e7e5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-062879be** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-57dbc1c8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-3dbca0b2** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-3a8012f1** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-51b16e69** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-5ce61b72** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-44493485** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-19fd7a16** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-d6c60926** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-77ecc1cb** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-cb948459** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-3fdbb7ac** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-fe83447f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-6d6c9cba** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-ee535593** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-8a8d897d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-18175222** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-8c6802d8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-f646860c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-2bea813a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-47158566** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-5fb4087f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-29ff6c00** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-f68cfa6c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-c48ba0d5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-4a4ebd8f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-86f5f3cb** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-f35c492d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-5e3604b5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-b541bfc0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-d73c7d11** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-5a1600f9** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-61a77f58** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-96e4dd1e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-f3b3f784** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-ea0e0da6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-702c7a24** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-9d226d24** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-e946eef6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-55868402** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-e5acfa65** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-0894a52b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-92c3e116** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-59c8dc6f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-16c17e9d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-e4daa61c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-59ea9cc2** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-ee72c47b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-662410de** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-6d92973f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-31cf9b81** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-f93e883d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-1b4cb970** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-1e9d4eac** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-c5dfc538** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-826423a2** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-a894dc1a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-90487924** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-8650ed56** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-4159aa1c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-b2927a4c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-4c66bc16** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-91d2e155** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-040a51e5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-2ad0858a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-b1abf26f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-1c689c90** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-db961e3e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-5d59f4b2** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-b2fda5ad** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-91d3a627** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-d3350e09** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-cc5acc79** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-0e06b2be** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-6d6df13f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-223990df** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-4fda710c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-c8734279** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-cf25a54a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-77f1cb98** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-d0359527** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-5a4a8e66** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-8f9d13c5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-987dcbb4** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-a290cfdf** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-1590b9af** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-3a5f72b4** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-dae28342** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-6884a518** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-5664e38a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-8e349e98** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-5946e26a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-c7089934** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-95456adb** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-f0b8e979** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-fb16b279** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-b7b6e9f5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-9f26ea49** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-16ff53dd** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-8eecc52d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-03423509** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-203638ac** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-81e9c016** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-a23054e7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-8b58081f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-0805c995** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-615a6129** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-89ff751f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-2e59da9d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-0c536f1b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-5e1c36d5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-0ec9e732** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-bb00b4f0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-9da00975** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-d97b38e9** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-7e75140c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-5f4aaf99** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-5a1035ba** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-25559141** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-ddf0c6e3** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-6bc9b059** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-aae387eb** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-c77faee9** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-af58a69d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-5aab2e1e** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-fc8f47b6** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-eebadc0a** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-c998eb7d** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-86b4bd28** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-4efa7c2b** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-88b39222** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-e4bbd937** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-f2430f63** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-40ee5d82** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-9ac6a346** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-c22cd971** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-13b73068** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-e855dc1f** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-51bce0f5** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-f9c695d7** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-a91bc4c7** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-5f07c483** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-711cba0c** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-399bc9e4** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-7fc0ced3** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-71c55d5e** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-486dbf0f** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-0c3e3abd** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-d1c03d1f** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-6b0e3a4a** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-e1acebd7** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-6827a08c** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-761cc432** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-dd011814** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-f630db84** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-cee4b66e** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-2a36f858** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-faad5a8e** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-6af18626** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-19072753** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-ae899937** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-a0285ca1** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-105bd317** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-118affa1** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-0fb5c17f** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-84e60922** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-b71510b7** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-fa16c5fe** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-956ba89d** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-915133fc** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-8545900e** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-813786bc** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-b9605f2a** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-ca11bf3e** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-ce04694a** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-c9614730** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-48aa89ec** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-458bbf9c** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-520a8ef3** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-14f89402** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-6021a351** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-b01b890f** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-c3ee8577** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-5a90b010** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-b20904db** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-d63d1608** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-1cb897de** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-f3f01cca** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-a7e70b9b** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-021a87f8** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-d62c9548** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-26e3756c** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-17540cc5** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-e7e6e5e7** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-f3694022** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-e77471c9** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-18a0296e** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-73a53761** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-56ab24f1** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-54356bca** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-4039b96f** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-bb78614c** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-9c838062** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-af30384d** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-5cb269fc** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-5ec60d71** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-27e63f44** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-f928bd71** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-bc34e513** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-94b5881b** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-93442bfb** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-22e87c52** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-eb5163fd** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-f008d91c** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-0b8acc82** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-b2d05bee** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-713e6d65** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-40dc7624** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-0c4313b1** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-96b8173a** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-35b2ddbe** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-6dc992b0** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-d217d669** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-b73328fc** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-ae0592b3** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-3ba096e8** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-19922358** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-e5612fa8** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-0946a830** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-668ea44f** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-37885d67** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-06517ec4** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-4c2c7f01** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-003000a7** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-e00207b7** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-b6d189d1** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-fbaee7ff** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-16c26351** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-62a44dc4** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-806dbc7f** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-c51eb1db** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-e1185297** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-1b2272cd** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-a093a111** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-cb1c26ef** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-1430468d** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-9682494b** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-dc112941** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-b492a601** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-29cd8275** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-95cac132** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-3d47ed82** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-53ea2720** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-6daa79b5** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-2ff29250** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-bca14dee** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-a51ff95e** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-0256e6e8** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-97e4ae96** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-5a441624** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-6af14674** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-fb59739a** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-d1cd561a** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-0696dfaf** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-23731a02** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-5ed73e71** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-57cd6a3e** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-742c566d** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-d71a8e98** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-c78b3c39** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-abfc8e92** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-5b55a39c** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-96b0654c** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-6560b5ee** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-3977b8ff** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-af69327c** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-7787d35d** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-288cd2d3** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-6331e463** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-8d26552b** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-b9ca82b6** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-a25a3b96** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-42a4111c** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-f17daf44** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-12c72354** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-f2c94391** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-59b937db** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-cdff10e3** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-96420ff9** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-bac946db** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-58a282cb** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-e6a8bdc2** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-f8d11243** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-ff352722** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-57a6b90d** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-1ef467a7** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-a61388ef** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-642b2e92** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-e9a98c66** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-244ca3dd** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-b1636ac9** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-14e65437** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-3ac1f2d0** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-78943e8e** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-db83dc11** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-48230fe0** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-990f76d2** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-f3a1dd83** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-73cb83f8** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-65b1de02** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-2f83d280** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-82fbf201** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-62bcde33** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-24c0bb55** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-a414170e** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-ab4499df** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-ee06554f** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-60312992** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-07def8f6** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-99c1f555** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-800f4cc0** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-59203e0c** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-707eebec** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-969f2df6** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-94f7aa85** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-4a7b4a40** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-fc070ab5** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-d36cef51** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-2bd4fc8b** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-cb864322** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-4844a54f** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-c9e7be04** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-2dc77cd7** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-145403c5** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-091a7c5f** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-780f69fa** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-60ddaa92** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-93de5332** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-30f835b9** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-5d09ff75** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-bd0133ac** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-10df3b33** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-67216e96** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-cff0ca93** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-e00212cb** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-333c7a09** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-aeeb456a** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-c8a4b079** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-4755684b** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-5fed1b16** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-72a8bcd8** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-e7cf0de4** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-3d86d3dd** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-b6839008** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-2b2544b6** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-949f9b84** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-84f81c00** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-eca89824** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-239d77a5** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-8084f1da** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-aa8df61e** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-6f98061e** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-ec92fc66** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-a02492d0** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-dacdfb71** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-51c61af5** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-540eadcc** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-35d41b7d** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-ed9ad27f** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-f5a70f38** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-2a6df773** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-e49b7490** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-6f3bd508** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-7910d564** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-e65fe7ec** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-7475505d** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-3a4558ed** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-500dd176** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-374cf3dd** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-a26bd507** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-46afef06** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-3c2324ac** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-9538ed82** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-a44ca9ce** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-0434a9d0** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-ed66d6af** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-45da4a38** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-ded35618** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-0f8bdf7e** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-2bf4fdf1** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-19a0cf8a** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-45cc8223** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-731366ba** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-4ae4368e** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-b4d3788a** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-00f58679** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-dc1386f5** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-e3b942b1** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-cde24336** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-26c909c2** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-4015762b** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-4188b4f4** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-edcc7b1a** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-b91174f9** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-a5e2c5fd** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-5c97a175** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-aced7558** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-8710e7d1** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-e768ed03** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-dfdafbb5** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-04b791b3** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-6f45a4a7** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-aab60eaa** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-bc12b324** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-b6f67257** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-264541ad** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-41342778** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-c45f5c03** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-6297499c** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-b2d1eb7f** `rule:aria_role_redundant|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-b0353e9c** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-d19f970f** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-676b33a0** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-a1327194** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-912064a3** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-d438696e** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-df719804** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-faae29b0** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-b7a78a56** `rule:text_block_heading|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-cb478a8c** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-04950769** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-75689190** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-01dff9bb** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-24c3967d** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-6f47120e** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-2e00bdd0** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-39597910** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-6c2a6867** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-47977a20** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-92d13a93** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-2a5a7bda** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-a125ecb5** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-1dcd71d0** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-baa8d4bf** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-d0d2408e** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-74e8ab69** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-0c582580** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-a53cc4ac** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-581e0e12** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-c46da5f2** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-22604929** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-66c07fc9** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-ea53c26d** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-1f40c9d9** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-19c7b564** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-5cdcf690** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-e74de208** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-19cb59f7** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-83c02140** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-d5a8d80c** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-99a1f9a8** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-52afec4c** `rule:element_tabbable_unobscured|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-de04b0a8** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-1299eb29** `rule:element_tabbable_unobscured|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-627ff6ed** `rule:element_tabbable_unobscured|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-74e63f65** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-1d044bd4** `rule:element_tabbable_unobscured|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-96b628a6** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-9a7f17df** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-d88fc2ec** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-d95eedb4** `rule:element_tabbable_unobscured|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-6a430912** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-a1ddea07** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-e4a6da03** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-b5b3a85e** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-ed1de1ef** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-a11e20b0** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-fc460e64** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-8cf53685** `rule:missing-key-landmark|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/steps/answers/
- **A11Y-424aa3fe** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-bf813004** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-db0e2db5** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-c4549a5d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-2b358d23** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-09bec429** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-8687794b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-c108504b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-d01c9e49** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-43556e4f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-0d906c4f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-d63e639d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-a652641f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-ab07885a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-e7c2728c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-8dda2a73** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-8e4b2a20** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-6149597c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-9dd534f5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-213f6f5e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-24800738** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-031ebdc3** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-3a3d2dd4** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-b1c64184** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-b64470c1** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-e231b88f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-36ba9fe5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-1df12b1d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-b5a805a9** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-6c88e178** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-84d7b9b7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-2a9c6d09** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-6800ea5a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-587a39c7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-2f3c1626** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-9ea59b6b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-1ea24b48** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-4e615b08** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-0385aed6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-3f44aec1** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-3e7274f7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-f0b3e510** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-61d619e7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-dc8a2f48** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-b6676535** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-70d66c49** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-2b6e91c2** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-05062c4f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-df442c39** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-ec6cacc8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-68c52126** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-761c2647** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-e8423455** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-1d9c812b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-4a83a058** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-ceebf8fa** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-6504224c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-c03358a0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-6a5a7abc** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-9868f607** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-0c49f3f2** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-08459ba3** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-fdd6513f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-3dfeb5b1** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-aecfbf1e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-cf0f1585** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-a5b83acc** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-296b9639** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-f0729f72** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-21518a6e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-efaa43e2** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-b2f0566d** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-23279d73** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-9853e41f** `rule:element_tabbable_unobscured|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/
- **A11Y-412d769f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-valid/
- **A11Y-2508647c** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-valid/
- **A11Y-19b9be56** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-valid/
- **A11Y-5023d074** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-valid/
- **A11Y-ff0c60b6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-valid/
- **A11Y-7a7cff04** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-valid/
- **A11Y-5bf3bea6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-valid/
- **A11Y-938b11d7** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-valid/
- **A11Y-edfac2fa** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-valid/
- **A11Y-466bc699** `rule:aria-actions|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-valid/
- **A11Y-a1954336** `wcag:wcag412|light` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/
- **A11Y-30c06650** `rule:https://alfa.siteimprove.com/rules/sia-r110|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/
- **A11Y-7aa96f17** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/
- **A11Y-ab20796f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/
- **A11Y-0b81e146** `rule:https://alfa.siteimprove.com/rules/sia-r21|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/
- **A11Y-1078b5d8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/
- **A11Y-ffe5cc00** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/
- **A11Y-5ca88cec** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/
- **A11Y-bdb8335c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/
- **A11Y-19b1293c** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/
- **A11Y-ad0d1301** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/
- **A11Y-08d5a5ce** `rule:aria_role_allowed|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/
- **A11Y-ff65ece8** `rule:aria/aria-roles|light` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/
- **A11Y-3dd00019** `rule:missing-role-action|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/
- **A11Y-bb924417** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-named/
- **A11Y-ec748427** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-named/
- **A11Y-3d73540c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-named/
- **A11Y-6fa053a5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-named/
- **A11Y-9f78412a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-named/
- **A11Y-22d52c29** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-named/
- **A11Y-8751494b** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-named/
- **A11Y-db4b4350** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-named/
- **A11Y-bed24278** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-named/
- **A11Y-b0e4efef** `rule:input_label_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-named/
- **A11Y-55485d62** `wcag:wcag412|light` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/
- **A11Y-53d3d347** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/
- **A11Y-46f91b95** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/
- **A11Y-37c73b7f** `rule:https://alfa.siteimprove.com/rules/sia-r12|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/
- **A11Y-46a5ae53** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/
- **A11Y-c4a416d8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/
- **A11Y-c20659bc** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/
- **A11Y-ef46ec81** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/
- **A11Y-40c29fda** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/
- **A11Y-db5019b7** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/
- **A11Y-aea960bb** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/
- **A11Y-8e844df0** `rule:input_label_exists|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/
- **A11Y-3a09c98b** `rule:labels-and-names/button-name|light` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/
- **A11Y-d2cddc07** `rule:btn_empty|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/
- **A11Y-7c5468f4** `wcag:wcag412|light` (axe) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial
- **A11Y-6a0351e5** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial
- **A11Y-f19276f7** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial
- **A11Y-30968ad7** `rule:https://alfa.siteimprove.com/rules/sia-r12|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial
- **A11Y-b2257b12** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial
- **A11Y-fc7e94f5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial
- **A11Y-275f7e23** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial
- **A11Y-99f4abd7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial
- **A11Y-aba56929** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial
- **A11Y-f212ea99** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial
- **A11Y-09b0abe0** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial
- **A11Y-3662bce8** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial
- **A11Y-9043ca63** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial
- **A11Y-a4a89ee0** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial
- **A11Y-8aecdbee** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial
- **A11Y-be88b251** `rule:labels-and-names/button-name|light` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial
- **A11Y-37846b78** `rule:btn_empty|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial
- **A11Y-03b6a344** `rule:native-label|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial
- **A11Y-faf1a07d** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated
- **A11Y-32d953a1** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated
- **A11Y-9d0d107d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated
- **A11Y-ee5e9ebd** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated
- **A11Y-6c012b62** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated
- **A11Y-7cd8d454** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated
- **A11Y-7024d821** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated
- **A11Y-fff6cc44** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated
- **A11Y-4283de52** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated
- **A11Y-434f60e8** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated
- **A11Y-ae710d80** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated
- **A11Y-6371de89** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated
- **A11Y-17007097** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated
- **A11Y-d74004d1** `rule:native-label|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated
- **A11Y-56c1d2bc** `wcag:wcag412|light` (axe) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial
- **A11Y-0324c2e0** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial
- **A11Y-bacfe387** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial
- **A11Y-c9eab9b4** `rule:https://alfa.siteimprove.com/rules/sia-r12|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial
- **A11Y-f66b7d08** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial
- **A11Y-7c9b8928** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial
- **A11Y-83e02c3a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial
- **A11Y-144374dc** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial
- **A11Y-77236bb5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial
- **A11Y-cbb86760** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial
- **A11Y-046da160** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial
- **A11Y-745004c1** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial
- **A11Y-cb0fa6b2** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial
- **A11Y-b41dd767** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial
- **A11Y-61d0382d** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial
- **A11Y-847f3285** `rule:labels-and-names/button-name|light` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial
- **A11Y-0f226d5a** `rule:btn_empty|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial
- **A11Y-d7382b77** `rule:native-label|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial
- **A11Y-49607e16** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated
- **A11Y-3e2ab53f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated
- **A11Y-31eed5ad** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated
- **A11Y-756f5d7f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated
- **A11Y-6956c8ae** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated
- **A11Y-083ece76** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated
- **A11Y-51315bd5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated
- **A11Y-58de85ec** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated
- **A11Y-6018a3a4** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated
- **A11Y-f6d7cc2f** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated
- **A11Y-4e38aa11** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated
- **A11Y-45ba2e45** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated
- **A11Y-10539aa1** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated
- **A11Y-21a736f9** `rule:native-label|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated
- **A11Y-3657f0c3** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=open
- **A11Y-1c7cf609** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=open
- **A11Y-03439ca6** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=open
- **A11Y-93953314** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=open
- **A11Y-454fcfbb** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=open
- **A11Y-c829a90e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=open
- **A11Y-438185a9** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=open
- **A11Y-9ff5c185** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=open
- **A11Y-647821dd** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=open
- **A11Y-7a3d64bc** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=open
- **A11Y-fec23d98** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=open
- **A11Y-543eae16** `wcag:wcag412|light` (axe) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open
- **A11Y-9fb65bbd** `rule:https://alfa.siteimprove.com/rules/sia-r110|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open
- **A11Y-e810ce44** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open
- **A11Y-14979c3b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open
- **A11Y-32298bcf** `rule:https://alfa.siteimprove.com/rules/sia-r21|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open
- **A11Y-0228ce19** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open
- **A11Y-41fac739** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open
- **A11Y-3d53ca30** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open
- **A11Y-fcc37846** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open
- **A11Y-224747e9** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open
- **A11Y-3345871c** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open
- **A11Y-3cd98bab** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open
- **A11Y-634a0824** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open
- **A11Y-c3ad2021** `rule:aria_role_allowed|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open
- **A11Y-6d973d37** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=closed
- **A11Y-070766af** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=closed
- **A11Y-cd518a34** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=closed
- **A11Y-a70d3efc** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=closed
- **A11Y-92dbf0e9** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=closed
- **A11Y-b13c9b5a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=closed
- **A11Y-fb1c1045** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=closed
- **A11Y-51571375** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=closed
- **A11Y-25e6ea9c** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=closed
- **A11Y-82a8a15a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-named/
- **A11Y-b2ab5738** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-named/
- **A11Y-8c119c0d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-named/
- **A11Y-75d01710** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-named/
- **A11Y-1e25fdf4** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-named/
- **A11Y-e069a726** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-named/
- **A11Y-235aebc4** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-named/
- **A11Y-501b8375** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-named/
- **A11Y-717ce144** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-named/
- **A11Y-eb5d4b56** `wcag:wcag244+wcag412|light` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/
- **A11Y-593e19bc** `rule:https://alfa.siteimprove.com/rules/sia-r11|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/
- **A11Y-7de5cb6d** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/
- **A11Y-b9dfa84a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/
- **A11Y-228a300d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/
- **A11Y-bb7d517f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/
- **A11Y-aa40cf86** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/
- **A11Y-7e7a750b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/
- **A11Y-55a66b89** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/
- **A11Y-89efcece** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/
- **A11Y-c701ae65** `rule:a_text_purpose|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/
- **A11Y-0319a3eb** `rule:navigable/link-name|light` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/
- **A11Y-a17dd2c8** `rule:link_empty|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/
- **A11Y-04371b31** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-named/
- **A11Y-c1e027a0** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-named/
- **A11Y-301a3c27** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-named/
- **A11Y-a7af3165** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-named/
- **A11Y-7271c6af** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-named/
- **A11Y-d1985410** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-named/
- **A11Y-873323b9** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-named/
- **A11Y-b9073d31** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-named/
- **A11Y-0c375df3** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-named/
- **A11Y-a7055f3f** `wcag:wcag412|light` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/
- **A11Y-9fd5f0bc** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/
- **A11Y-28e06942** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/
- **A11Y-23ed5806** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/
- **A11Y-511633ab** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/
- **A11Y-da7f5aee** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/
- **A11Y-18c949cb** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/
- **A11Y-ebe945c4** `rule:https://alfa.siteimprove.com/rules/sia-r8|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/
- **A11Y-8373d019** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/
- **A11Y-d834a0b8** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/
- **A11Y-3db2d697** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/
- **A11Y-f884bd9d** `rule:input_label_exists|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/
- **A11Y-20b9a707** `rule:labels-and-names/form-label|light` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/
- **A11Y-5870e4eb** `rule:labels_no_for_attribute|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/
- **A11Y-aad3622a** `rule:missing-form-labels|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/
- **A11Y-a63e31f9** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-buttons/
- **A11Y-e4446bf1** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-buttons/
- **A11Y-c89dfc6e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-buttons/
- **A11Y-78cd107c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-buttons/
- **A11Y-15e1a4cd** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-buttons/
- **A11Y-b28849db** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-buttons/
- **A11Y-63ada234** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-buttons/
- **A11Y-1c177335** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-buttons/
- **A11Y-e3c2e91f** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-buttons/
- **A11Y-be8bb56a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-images/
- **A11Y-300ef357** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-images/
- **A11Y-88e2ebc0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-images/
- **A11Y-7399a415** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-images/
- **A11Y-cc6861ff** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-images/
- **A11Y-1f4cc7c0** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-images/
- **A11Y-25a7e1aa** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-images/
- **A11Y-2d6097a5** `wcag:wcag111|light` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/
- **A11Y-a312a7f5** `wcag:wcag111|light` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/
- **A11Y-b4c0eabe** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/
- **A11Y-17957a82** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/
- **A11Y-90fc9427** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/
- **A11Y-676ecbae** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/
- **A11Y-54339ca8** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/
- **A11Y-f48bde64** `rule:https://alfa.siteimprove.com/rules/sia-r2|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/
- **A11Y-8b316d55** `rule:https://alfa.siteimprove.com/rules/sia-r2|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/
- **A11Y-c1035711** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/
- **A11Y-b3818028** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/
- **A11Y-835eb724** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/
- **A11Y-13af5399** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/
- **A11Y-d76ec974** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/
- **A11Y-bb7d6c86** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/
- **A11Y-3f9367d9** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/
- **A11Y-a8bc690e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/
- **A11Y-4a50092c** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/
- **A11Y-0c41cb12** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/
- **A11Y-eaceaca2** `rule:img_alt_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/
- **A11Y-2455fd3a** `rule:img_alt_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/
- **A11Y-5983b412** `rule:text-alternatives/img-alt|light` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/
- **A11Y-06edbbdc** `rule:text-alternatives/img-alt|light` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/
- **A11Y-6ce3ba3b** `rule:missing_alt|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/
- **A11Y-bad39cfa** `rule:missing_alt|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/
- **A11Y-987964d8** `rule:image-alt|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/
- **A11Y-c6f2a6e1** `rule:image-alt|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/
- **A11Y-8e7ef5e2** `wcag:wcag111|light` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/
- **A11Y-1661dcee** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/
- **A11Y-e667ea2b** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/
- **A11Y-305ddede** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/
- **A11Y-e4504a5e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/
- **A11Y-7e73d7fc** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/
- **A11Y-ff12110b** `rule:https://alfa.siteimprove.com/rules/sia-r2|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/
- **A11Y-6f12bbe6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/
- **A11Y-86652df0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/
- **A11Y-871d0b11** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/
- **A11Y-76e57b81** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/
- **A11Y-be6a0bc1** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/
- **A11Y-aba09d8d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/
- **A11Y-1c6bb18b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/
- **A11Y-63095364** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/
- **A11Y-859e0cb2** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/
- **A11Y-c6f05a5c** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/
- **A11Y-bdf43c95** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/
- **A11Y-38ae32ea** `rule:img_alt_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/
- **A11Y-cd3f72a7** `rule:text-alternatives/img-alt|light` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/
- **A11Y-08edabf3** `rule:missing_alt|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/
- **A11Y-ef8875e9** `rule:image-alt|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/
- **A11Y-c048d938** `wcag:wcag412|light` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/
- **A11Y-f7bd8047** `rule:https://alfa.siteimprove.com/rules/sia-r110|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/
- **A11Y-505e95cd** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/
- **A11Y-5a077914** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/
- **A11Y-73f136a2** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/
- **A11Y-218e6ab7** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/
- **A11Y-f6ffd154** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/
- **A11Y-8cc27591** `rule:https://alfa.siteimprove.com/rules/sia-r12|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/
- **A11Y-58e98848** `rule:https://alfa.siteimprove.com/rules/sia-r21|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/
- **A11Y-b647e957** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/
- **A11Y-f5986011** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/
- **A11Y-94c26e3f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/
- **A11Y-979efd56** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/
- **A11Y-6789faac** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/
- **A11Y-71d357c0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/
- **A11Y-1adbba3c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/
- **A11Y-16f1cbcd** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/
- **A11Y-5b17be02** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/
- **A11Y-45288dfc** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/
- **A11Y-42077156** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/
- **A11Y-535586c9** `rule:aria_role_allowed|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/
- **A11Y-48bdec2e** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/
- **A11Y-620eafde** `rule:input_label_exists|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/
- **A11Y-305c6162** `rule:labels-and-names/button-name|light` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/
- **A11Y-9db66ac5** `rule:aria/aria-roles|light` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/
- **A11Y-506bca07** `rule:aria/aria-allowed-role|light` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/
- **A11Y-c3759375** `rule:btn_empty|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/
- **A11Y-90f0f791** `wcag:wcag412|light` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-b06f035c** `wcag:wcag412|light` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-47531003** `wcag:wcag412|light` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-9d7c2830** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-582ee861** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-d47a09a6** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-d38e0c6e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-0c74d0a3** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-21d39c30** `rule:https://alfa.siteimprove.com/rules/sia-r12|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-7301372b** `rule:https://alfa.siteimprove.com/rules/sia-r12|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-12f99b37** `rule:https://alfa.siteimprove.com/rules/sia-r12|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-4bfdd70b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-4e379169** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-0be0f887** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-e2591539** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-c9dd52b1** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-ca6c7497** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-a4b4a4ac** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-ad69d3a9** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-e10922ab** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-6565dbd3** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-74d52418** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-7a804db9** `rule:input_label_exists|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-5fa9117f** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-9f5d4785** `rule:input_label_exists|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-b1cbd6b1** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-62d7cb76** `rule:input_label_exists|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-c0d82fe2** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-d31156ee** `rule:input_label_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-fac09ad1** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-0e222576** `rule:input_label_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-f1267c97** `rule:labels-and-names/button-name|light` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-7131aa14** `rule:labels-and-names/button-name|light` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-c8b99a02** `rule:labels-and-names/button-name|light` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-06126dbc** `rule:btn_empty|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-88e348d2** `rule:btn_empty|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-c1c65ed2** `rule:btn_empty|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/
- **A11Y-916379a4** `wcag:wcag412|light` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/
- **A11Y-27114da4** `rule:landmark-unique|light` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/
- **A11Y-2c253531** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/
- **A11Y-ec4f418e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/
- **A11Y-659f27b4** `rule:https://alfa.siteimprove.com/rules/sia-r12|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/
- **A11Y-526ce29f** `rule:https://alfa.siteimprove.com/rules/sia-r56|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/
- **A11Y-1a567e45** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/
- **A11Y-2160978b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/
- **A11Y-2cbc787b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/
- **A11Y-c0d945b0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/
- **A11Y-cbc8059f** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/
- **A11Y-6d54733f** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/
- **A11Y-28efc8cd** `rule:aria_main_label_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/
- **A11Y-974ad81c** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/
- **A11Y-9dcd2501** `rule:aria_main_label_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/
- **A11Y-2f97b7e2** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/
- **A11Y-d49595b1** `rule:input_label_exists|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/
- **A11Y-277bf282** `wcag:wcag412|light` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/
- **A11Y-709df9d6** `rule:landmark-unique|light` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/
- **A11Y-9366fc37** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/
- **A11Y-0d4c1eec** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/
- **A11Y-04b45c81** `rule:https://alfa.siteimprove.com/rules/sia-r12|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/
- **A11Y-bc15b1d7** `rule:https://alfa.siteimprove.com/rules/sia-r56|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/
- **A11Y-44ec8ce6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/
- **A11Y-9b00d09e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/
- **A11Y-48d65994** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/
- **A11Y-7a82ffc8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/
- **A11Y-469d14cc** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/
- **A11Y-5ea5d543** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/
- **A11Y-b48f9618** `rule:aria_main_label_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/
- **A11Y-27db23a1** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/
- **A11Y-4bf2f0c1** `rule:aria_main_label_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/
- **A11Y-3c3936be** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/
- **A11Y-b24aac0c** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/
- **A11Y-249b55df** `rule:aria_main_label_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/
- **A11Y-694678b4** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/
- **A11Y-4f635101** `rule:input_label_exists|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/
- **A11Y-5462c8a7** `wcag:wcag412|light` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/
- **A11Y-22f2dec6** `wcag:wcag412|light` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/
- **A11Y-968968e1** `rule:landmark-unique|light` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/
- **A11Y-8e95f81b** `rule:landmark-unique|light` (axe) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/
- **A11Y-d10a5537** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/
- **A11Y-c3d33bda** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/
- **A11Y-c81c5eeb** `rule:https://alfa.siteimprove.com/rules/sia-r12|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/
- **A11Y-b798ce79** `rule:https://alfa.siteimprove.com/rules/sia-r56|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/
- **A11Y-18a52f0c** `rule:https://alfa.siteimprove.com/rules/sia-r56|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/
- **A11Y-30a42b51** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/
- **A11Y-7550a51f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/
- **A11Y-5a444b16** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/
- **A11Y-d0074eab** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/
- **A11Y-dd49689d** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/
- **A11Y-c53429b1** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/
- **A11Y-99cfe3a4** `rule:aria_main_label_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/
- **A11Y-ff68e1ae** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/
- **A11Y-457715c3** `rule:aria_main_label_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/
- **A11Y-367db847** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/
- **A11Y-8fe6e78c** `rule:input_label_exists|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/
- **A11Y-4d67980e** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/
- **A11Y-ad1cc676** `rule:aria_main_label_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/
- **A11Y-3c1d56ff** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/
- **A11Y-0641a8ae** `rule:input_label_exists|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/
- **A11Y-476fc5be** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async
- **A11Y-9e028342** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async
- **A11Y-7f355803** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async
- **A11Y-fc1466c6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async
- **A11Y-1818d8fa** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async
- **A11Y-86f5cca7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async
- **A11Y-5e37b17e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async
- **A11Y-55b5c751** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async
- **A11Y-8d8bd90a** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async
- **A11Y-5f9dbb3f** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async
- **A11Y-8c2a0f8d** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async
- **A11Y-ec3b3588** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async
- **A11Y-e4c18945** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async
- **A11Y-344a69ce** `rule:native-label|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async
- **A11Y-04011248** `wcag:wcag412|light` (axe) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced
- **A11Y-69aa258e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced
- **A11Y-000e7190** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced
- **A11Y-10c18ddc** `rule:https://alfa.siteimprove.com/rules/sia-r12|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced
- **A11Y-4d9544e0** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced
- **A11Y-bffab675** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced
- **A11Y-a43ea073** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced
- **A11Y-3083b5de** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced
- **A11Y-47d88d74** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced
- **A11Y-f0108eb5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced
- **A11Y-3cf53b24** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced
- **A11Y-5abdea1f** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced
- **A11Y-f241626c** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced
- **A11Y-4038a49a** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced
- **A11Y-3474f0d8** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced
- **A11Y-8033f0da** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced
- **A11Y-d9f46db0** `rule:labels-and-names/button-name|light` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced
- **A11Y-f71a9e0f** `rule:btn_empty|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced
- **A11Y-3ff14fd9** `rule:native-label|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced
- **A11Y-83f05d69** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async
- **A11Y-a57e00fe** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async
- **A11Y-8f4bb6da** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async
- **A11Y-99f4134a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async
- **A11Y-e89a76bb** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async
- **A11Y-0bf21166** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async
- **A11Y-cd4d9ed6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async
- **A11Y-6284a392** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async
- **A11Y-7e2ad814** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async
- **A11Y-8ba47f68** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async
- **A11Y-aa1a8e0b** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async
- **A11Y-6bdedb58** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async
- **A11Y-2a0e90d4** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async
- **A11Y-05a58a75** `rule:native-label|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async
- **A11Y-ef683190** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=nested
- **A11Y-4f943368** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=nested
- **A11Y-34b95666** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=nested
- **A11Y-3d73f90b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=nested
- **A11Y-1ef038e8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=nested
- **A11Y-dd86dd17** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=nested
- **A11Y-a573fc12** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=nested
- **A11Y-c032447c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=nested
- **A11Y-ceed89ae** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=nested
- **A11Y-ca46fea3** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=nested
- **A11Y-7bb68c85** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=nested
- **A11Y-7ab61d3c** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/interaction/reveal-target/
- **A11Y-a9f430bc** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/interaction/reveal-target/
- **A11Y-e9f4a81b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/interaction/reveal-target/
- **A11Y-c9981a4d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/interaction/reveal-target/
- **A11Y-1a1b4206** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/interaction/reveal-target/
- **A11Y-1b5485b6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/interaction/reveal-target/
- **A11Y-24cfa16a** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/interaction/reveal-target/
- **A11Y-bb160cb1** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/interaction/reveal-target/
- **A11Y-6bdc8067** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/interaction/reveal-target/
- **A11Y-2ee36637** `rule:btn_empty|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/lab/interaction/reveal-target/
- **A11Y-9d726a66** `rule:aria-expanded|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/lab/interaction/reveal-target/
- **A11Y-9b8356d3** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-120c38cb** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-c7c9eb40** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-1b598e5d** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-df69e3bf** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-f682f3ab** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-09f05184** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-3165524f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-03430560** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-6d289d1a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-f8d472db** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-5690e7ee** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-2590e727** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-e497927f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-408ce895** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-68b553f9** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-3de97405** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-2a542fbe** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-24d7fc6d** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-0a5fe30f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-e5a0fe3e** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-a8fb82be** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-b9519d35** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-d2729870** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-461d1f20** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-5adc685c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-593d7cbb** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-166abe06** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-ebc1de9d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-3669f4b9** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-35cda164** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-cdc421dc** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-2f08e43e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-86a815e8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-18ca7bb1** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-a6e4f4e8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-bb272459** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-27cddb5d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-67f508a1** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-d81e798d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-28d5bf48** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-7d4f9fe3** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-cced31fe** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-b57414dd** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-a1da35c7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-d798eec6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-bee0a247** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-a77c2baf** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-377fed5c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-15f827d8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-4d4674f1** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-f54349fd** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-175f5a07** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-938be1fa** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-529f49ce** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-9a5fe976** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-8a34d47f** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-848f73f7** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-362e9eae** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-9c7becc3** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-84e4886d** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-1a5975f9** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-2cea48da** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-e00f0218** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-873fe24a** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-6145f6cc** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-ba78eb99** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-41aae712** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-f5be96e4** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-eb2164e6** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-7bc990ca** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-5efa6984** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-c87ecced** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-83b140bd** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-0b4e8c3a** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-4e260eb4** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-7e25d7d6** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-b4409e37** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-20f775f5** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-06e27af7** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-69d840b9** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-47822dc7** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-1b2daec9** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-2db8b733** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-61ab6ea8** `rule:aria_role_redundant|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-4e3e4083** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-6bebc5a2** `rule:element_tabbable_unobscured|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-ac86f0f5** `rule:missing-key-landmark|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/blind-spots/
- **A11Y-f77cc874** `wcag:wcag143|light` (axe) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/
- **A11Y-afe96ce8** `wcag:wcag242|light` (axe) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/
- **A11Y-e1b0a799** `rule:https://alfa.siteimprove.com/rules/sia-r1|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/
- **A11Y-2e21da92** `rule:https://alfa.siteimprove.com/rules/sia-r60|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/
- **A11Y-5567cb3b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/
- **A11Y-155483e5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/
- **A11Y-e5253c75** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/
- **A11Y-15a7a87f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/
- **A11Y-936edf99** `rule:https://alfa.siteimprove.com/rules/sia-r69|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/
- **A11Y-f6c0b953** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/
- **A11Y-6a4c55fb** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/
- **A11Y-cb7fdfd4** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/
- **A11Y-a9388c07** `rule:page_title_exists|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/
- **A11Y-20f94d66** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/
- **A11Y-2d5d7602** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/
- **A11Y-a6558dc5** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/
- **A11Y-2575183a** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/
- **A11Y-4531d9f9** `rule:aria_role_redundant|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/
- **A11Y-ae0e6b98** `rule:form_submit_button_exists|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/
- **A11Y-66154c96** `rule:fieldset_legend_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/
- **A11Y-a7bb0a89** `rule:fieldset_label_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/
- **A11Y-ebe04a4c** `rule:text_block_heading|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/
- **A11Y-7a6bf223** `rule:text_contrast_sufficient|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/
- **A11Y-7c2cb588** `rule:text_block_heading|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/
- **A11Y-c6651b1f** `rule:widget_tabbable_exists|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/
- **A11Y-fe538809** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/
- **A11Y-4eefb8a9** `rule:distinguishable/color-contrast|light` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/
- **A11Y-d6070398** `rule:navigable/document-title|light` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/
- **A11Y-c5203232** `rule:meta_title|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/
- **A11Y-c5c01dbd** `rule:contrast_error|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/
- **A11Y-f3fbd033** `rule:missing-key-landmark|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/
- **A11Y-e9a0513d** `wcag:wcag111|light` (axe) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-74408f2a** `wcag:wcag111|light` (axe) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-ce60b891** `wcag:wcag244+wcag412|light` (axe) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-6cc6f04e** `rule:https://alfa.siteimprove.com/rules/sia-r11|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-223212ba** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-006e53ee** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-7b738f6f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-80bbcc1f** `rule:https://alfa.siteimprove.com/rules/sia-r2|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-7dedfc8b** `rule:https://alfa.siteimprove.com/rules/sia-r2|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-600085f8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-9a4e0bf6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-634c1784** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-d65f86f8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-cf05c238** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-56227482** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-701fa4fc** `rule:https://alfa.siteimprove.com/rules/sia-r71|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-da3213ff** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-c41963d4** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-628031d6** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-b6d4eaf5** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-221bebca** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-fca4e162** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-c63a3a60** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-fee5a4d1** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-80c1bbd2** `rule:https://alfa.siteimprove.com/rules/sia-r73|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-f3e0b685** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-4cd40689** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-c827abc4** `rule:element_attribute_deprecated|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-11716d02** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-e365bd0c** `rule:aria_role_redundant|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-b10e3ea7** `rule:text_block_heading|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-e0a4bc3d** `rule:text_block_heading|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-41798e2a** `rule:img_alt_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-445426ac** `rule:img_alt_valid|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-5e7a4450** `rule:a_text_purpose|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-09d5f056** `rule:text_contrast_sufficient|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-6cab15f2** `rule:text-alternatives/img-alt|light` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-e4ae09f5** `rule:text-alternatives/img-alt|light` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-0ab86d96** `rule:distinguishable/color-contrast|light` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-79ed388f** `rule:navigable/link-name|light` (accesslint) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-49951eb9** `rule:link_empty_no_label|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-981cf417** `rule:missing_alt|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-8b07fb92** `rule:missing_alt|light` (sa11y) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-e25e1b3e** `rule:image-alt|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-28a1746b** `rule:image-alt|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-7a1fa3a9** `rule:missing-key-landmark|light` (semantica11y) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-1d38be0c** `rule:reflow-risk|light` (reflowRisk) — https://mgifford.github.io/record-a-goose-sighting/steps/end/
- **A11Y-19fb9e9a** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-e1dda7b3** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-4396c256** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-0605bae2** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-610e44a7** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-8e21f33c** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-56998cda** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-9ed7bfdb** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-fc6c12e8** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-271fc6de** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-6700b7fb** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-ea3077ca** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-df5acf97** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-1aed7e07** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-bfcf5bc5** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-162c6373** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-8435e9dd** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-65545689** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-49ec3ea9** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-edd3f876** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-11589a56** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-b5c8cec2** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-f0194da6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-8dfd9e99** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-eaab992f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-20cdeb7c** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-fd5b8d19** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-a62b8eca** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-8f002138** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-7ca52e40** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-f961a2ff** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-16cbf930** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-735b2ce6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-54505c72** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-f446763e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-56b0f1de** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-35433af7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-428873a7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-1a555c10** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-389af749** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-f9224f17** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-ae9bcdd1** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-55423391** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-61915f35** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-bdb0220b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-23fa0165** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-aeab9ffb** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-beec1a81** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-ada0bc63** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-aff6855f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-f9c34829** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-7d446d69** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-25445cc8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-37e0ae89** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-ba7d616e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-7ace43ed** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-8d39d3af** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-4d18d982** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-873503f5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-c2a49d43** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-2475da24** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-c63cc356** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-88958cff** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-235383cd** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-a5996b80** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-22255e28** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-9a8de08b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-fad47b43** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-d512bb5e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-289d9c52** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-215ade41** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-fc803c2d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-b6fed71b** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-c1d2e81f** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-925a1ce3** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-f4e31e86** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-d95ab9a6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-ceab4cdd** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-ca72ec77** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-c5415563** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-4b7314c4** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-2987a4db** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-e213b40e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-5a35dfe1** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-8d895e13** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-8d6ea304** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-9d08c94d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-99cccbeb** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-9d83729a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-76aa3aee** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-c1c1bf67** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-2feabaf5** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-7bef456e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-8f3fca02** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-aa4c8645** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-53f93f15** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-60edd69d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-3e765d13** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-9d2f5dff** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-fdfb1507** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-889e02a8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-ce77a772** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-e4a13e2e** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-84647ca4** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-14111d52** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-5073f648** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-a77898ad** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-7e92b345** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-ee8094f1** `rule:element_tabbable_unobscured|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-5aa7ef04** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-1bd4c794** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-bfb9d652** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-35729a7d** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-c9bbfc36** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-a102d747** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-4631578d** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-3db2d4b7** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-9ff1f5bc** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-c7e240d9** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-fee08f54** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-d85a96bb** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-8963390a** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-127594b4** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-833152b1** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-7588cc46** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-9a3b28b2** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-4501cb8c** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-9af1f195** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-374b077f** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-f890b4ac** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-93cd4bfa** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-aeb4a6ef** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-dcf2cdc9** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-02e03a58** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-bd16a338** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-f6cbd766** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-88bfcae7** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-b17db33b** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-28c271dc** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-aca0f8c6** `rule:aria_article_label_unique|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-838ca2dc** `rule:text_quoted_correctly|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-f09505fa** `rule:reflow-risk|light` (reflowRisk) — https://mgifford.github.io/record-a-goose-sighting/controls/
- **A11Y-6b215f6f** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/kestrel/
- **A11Y-acad72fa** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/kestrel/
- **A11Y-dce743d8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/kestrel/
- **A11Y-ffbed5f2** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/kestrel/
- **A11Y-f6894b6e** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/kestrel/
- **A11Y-0655cb91** `rule:aria_content_in_landmark|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/kestrel/
- **A11Y-5e06a167** `rule:element_tabbable_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/kestrel/
- **A11Y-d6051eda** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/kestrel/
- **A11Y-b947f7b2** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/kestrel/
- **A11Y-96b00bfc** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/
- **A11Y-3871bec5** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/
- **A11Y-2f537616** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/
- **A11Y-14451fa6** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/
- **A11Y-3690d61d** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/
- **A11Y-0139387a** `rule:https://alfa.siteimprove.com/rules/sia-r78|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/
- **A11Y-234f2b41** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/
- **A11Y-6f7d3e07** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/
- **A11Y-7e68fae7** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/
- **A11Y-30ab0eae** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/
- **A11Y-c4883a87** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/
- **A11Y-b96716f8** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/
- **A11Y-0d1d4eb7** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/
- **A11Y-8fe78984** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/
- **A11Y-5641ec76** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/
- **A11Y-103954f3** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/
- **A11Y-9efe5f31** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/
- **A11Y-406f8cab** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/text-spacing/
- **A11Y-dd31e1fb** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/text-spacing/
- **A11Y-ad49b4df** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/text-spacing/
- **A11Y-05099689** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/text-spacing/
- **A11Y-f4f76048** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/text-spacing/
- **A11Y-d379345f** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/text-spacing/
- **A11Y-db0033a2** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/text-spacing/
- **A11Y-1159e317** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/text-spacing/
- **A11Y-0e6aafee** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
- **A11Y-d0c495d9** `rule:https://alfa.siteimprove.com/rules/sia-r111|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
- **A11Y-ec128fbc** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
- **A11Y-0751da19** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
- **A11Y-4e674f2a** `rule:https://alfa.siteimprove.com/rules/sia-r66|light` (alfa) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
- **A11Y-e664b9e4** `rule:style_color_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
- **A11Y-638ffd88** `rule:style_highcontrast_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
- **A11Y-3cf591cb** `rule:form_submit_button_exists|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
- **A11Y-eb4cdecc** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
- **A11Y-18705717** `rule:input_label_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
- **A11Y-24273fd2** `rule:style_focus_visible|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
- **A11Y-20c384f9** `rule:text_sensory_misuse|light` (equalAccess) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/
- **A11Y-69671686** `rule:reflow-risk|light` (reflowRisk) — https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/

## 📝 Duplicate Page Titles

Pages should have a descriptive, unique `<title>` so users can tell them apart in browser tabs, history, and bookmarks ([WCAG 2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html)).

- **"Report a hedgehog sighting"** — 5 pages:
  - https://mgifford.github.io/record-a-goose-sighting/hedgehog/
  - https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial
  - https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated
  - https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async
  - https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced
- **"Report a paca sighting"** — 5 pages:
  - https://mgifford.github.io/record-a-goose-sighting/paca/
  - https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=open
  - https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open
  - https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=closed
  - https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=nested
- **"Report a wombat sighting"** — 4 pages:
  - https://mgifford.github.io/record-a-goose-sighting/wombat/
  - https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial
  - https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated
  - https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async

## 🎯 Pages with Most Errors

Focus your efforts on these pages to make the biggest impact. Scanner columns show raw failures; the Total column remains unique across the active scanners.

| Page | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Total Unique | Page Title |
|---|---:|---:|---:|---:|---:|---|
| [View Page](https://mgifford.github.io/record-a-goose-sighting/steps/answers/) | 0 | 538 | 64 | 0 | **602** | Answers - Record a goose sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/) | 0 | 244 | 45 | 0 | **289** | Fixture catalogue |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/resources/) | 0 | 144 | 6 | 0 | **150** | Accessibility learning resources and test sites - Record a goose sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/controls/) | 0 | 106 | 35 | 0 | **141** | Conforming controls and false-positive candidates |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/blind-spots/) | 0 | 80 | 7 | 0 | **87** | What automation misses - Record a goose sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/lab/) | 0 | 71 | 3 | 0 | **74** | Animal reporting laboratory |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/) | 0 | 38 | 9 | 0 | **47** | Instructions - Record a goose sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/steps/end/) | 3 | 22 | 11 | 4 | **40** | Goose recorded - Record a goose sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/) | 3 | 16 | 12 | 3 | **34** | Repeated controls with equivalent defects |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/steps/start/) | 2 | 19 | 11 | 0 | **32** | Start page - Record a goose sighting |

## 🧭 Reflow Risk (WCAG 1.4.10)

Page-level indicator: resizes to 320 CSS pixels wide and checks for horizontal overflow. This is a risk indicator, not a conformance verdict — see [Behavioral Accessibility Automation](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md) for what it can and cannot detect.

| Page | Result | Details | Page Title |
|---|---|---|---|
| [View Page](https://mgifford.github.io/record-a-goose-sighting/steps/end/) | failed | Horizontal overflow detected: 47px of content overflowed the viewport at 320px width | Goose recorded - Record a goose sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/controls/) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | Conforming controls and false-positive candidates |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/) | failed | Horizontal overflow detected: 72px of content overflowed the viewport at 320px width | Garden recording: display settings |

## 🏷️ Semantic HTML & ARIA (Semantica11y)

Checks for non-semantic HTML and ARIA usage with suggestions for semantic improvements. These are suggestions, not WCAG conformance failures — see [semantica11y](https://npm.im/semantica11y) for the rule set.

| Page | Errors | Warnings | Suggestions | Corroborated | Page Title |
|---|---|---|---|---|---|
| [View Page](https://mgifford.github.io/record-a-goose-sighting/) | 0 | 1 | 2 | - | Instructions - Record a goose sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/hedgehog/) | 1 | 0 | 0 | - | Report a hedgehog sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/wombat/) | 1 | 0 | 0 | - | Report a wombat sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/steps/start/) | 0 | 1 | 2 | - | Start page - Record a goose sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-valid/) | 0 | 1 | 0 | - | Role fixture: valid role |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/) | 0 | 1 | 0 | - | Role fixture: invalid role |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial) | 1 | 0 | 0 | - | Report a hedgehog sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated) | 1 | 0 | 0 | - | Report a hedgehog sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial) | 1 | 0 | 0 | - | Report a wombat sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated) | 1 | 0 | 0 | - | Report a wombat sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/) | 1 | 0 | 0 | - | Form field without an accessible name |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/) | 2 | 0 | 0 | - | Two distinct image failures |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/) | 1 | 0 | 0 | - | One image with no accessible name |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async) | 1 | 0 | 0 | - | Report a hedgehog sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced) | 1 | 0 | 0 | - | Report a hedgehog sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async) | 1 | 0 | 0 | - | Report a wombat sighting |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/lab/interaction/reveal-target/) | 0 | 1 | 0 | - | Reveal an unnamed control |
| [View Page](https://mgifford.github.io/record-a-goose-sighting/steps/end/) | 2 | 0 | 2 | - | Goose recorded - Record a goose sighting |

## 🔧 Most Common Issues (ALFA)

These ALFA accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| [SIA-R66](https://alfa.siteimprove.com/rules/sia-r66): Text has enhanced contrast with its background | **49** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r66) |
| [SIA-R111](https://alfa.siteimprove.com/rules/sia-r111): Interactive elements have a sufficient target size | **47** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r111) |
| [SIA-R12](https://alfa.siteimprove.com/rules/sia-r12): Button elements have an accessible name | **11** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r12) |
| [SIA-R73](https://alfa.siteimprove.com/rules/sia-r73): Paragraphs of text have a line height that is not too small | **9** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r73) |
| [SIA-R110](https://alfa.siteimprove.com/rules/sia-r110) | **4** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r110) |
| [SIA-R21](https://alfa.siteimprove.com/rules/sia-r21) | **4** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r21) |
| [SIA-R2](https://alfa.siteimprove.com/rules/sia-r2): Images have an accessible name or are marked as decorative | **3** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r2) |
| [SIA-R56](https://alfa.siteimprove.com/rules/sia-r56): Landmarks with the same role are distinguishable by their accessible name | **3** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r56) |
| [SIA-R11](https://alfa.siteimprove.com/rules/sia-r11): Link elements have an accessible name | **2** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r11) |
| [SIA-R57](https://alfa.siteimprove.com/rules/sia-r57): Visible text content on the page is contained within a landmark region | **1** of 50 | [View Rule](https://alfa.siteimprove.com/rules/sia-r57) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue.


## 🔧 Most Common Issues (axe)

These axe accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| button-name | **11** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/button-name) |
| aria-roles | **4** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/aria-roles) |
| image-alt | **3** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/image-alt) |
| landmark-unique | **3** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/landmark-unique) |
| link-name | **2** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/link-name) |
| region | **1** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/region) |
| label | **1** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/label) |
| color-contrast | **1** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/color-contrast) |
| document-title | **1** of 50 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.0/document-title) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue. Consider fixing the most common issues first for maximum impact.

> 🤖 **Future Enhancement**: This report will soon include AI-powered fix suggestions for authenticated GitHub users (opt-in only, no auto-run AI).

## 🔍 Cross-Page Patterns: Common HTML Issues

These HTML patterns cause the same accessibility errors across multiple pages. **Fix the pattern once in your codebase to fix it everywhere!**

### 🎯 Top Patterns to Fix (Highest Impact)

#### Pattern 1: Affects 3 page(s) - 4 occurrence(s)

**Scanner**: axe
**Rule**: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**Issue**: Buttons must have discernible text

**HTML Pattern**:
```html
<button type="button" id="target" class="fixture-control"></button>
```

**XPath** (use in browser DevTools):
```
iframe
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('iframe')`
5. The element will be highlighted

**Affected Pages**:
- https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/
- https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/
- https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/

---

#### Pattern 2: Affects 3 page(s) - 3 occurrence(s)

**Scanner**: axe
**Rule**: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**Issue**: Buttons must have discernible text

**HTML Pattern**:
```html
<button type="button" id="test-target" data-node-version="0" aria-label=""><span aria-hidden="true">↪</span></button>
```

**XPath** (use in browser DevTools):
```
#test-target
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('#test-target')`
5. The element will be highlighted

**Affected Pages**:
- https://mgifford.github.io/record-a-goose-sighting/hedgehog/
- https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial
- https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced

---

#### Pattern 3: Affects 3 page(s) - 3 occurrence(s)

**Scanner**: axe
**Rule**: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate
**Issue**: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

**HTML Pattern**:
```html
<main data-test-ready="true">
```

**XPath** (use in browser DevTools):
```
main
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('main')`
5. The element will be highlighted

**Affected Pages**:
- https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/
- https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/
- https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/

---

#### Pattern 4: Affects 2 page(s) - 2 occurrence(s)

**Scanner**: axe
**Rule**: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**Issue**: Buttons must have discernible text

**HTML Pattern**:
```html
<button type="button" id="test-target" aria-label=""><span aria-hidden="true">↪</span></button>
```

**XPath** (use in browser DevTools):
```
#test-target
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('#test-target')`
5. The element will be highlighted

**Affected Pages**:
- https://mgifford.github.io/record-a-goose-sighting/wombat/
- https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial

---

#### Pattern 5: Affects 2 page(s) - 2 occurrence(s)

**Scanner**: axe
**Rule**: [aria-roles](https://dequeuniversity.com/rules/axe/4.14/aria-roles?application=playwright)
**Impact**: critical
**Issue**: ARIA roles used must conform to valid values

**HTML Pattern**:
```html
<div id="test-target" role="goose" tabindex="0">Review paca sighting</div>
```

**XPath** (use in browser DevTools):
```
#test-host,#test-target
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('#test-host,#test-target')`
5. The element will be highlighted

**Affected Pages**:
- https://mgifford.github.io/record-a-goose-sighting/paca/
- https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open

---

> 💡 **Pro Tip**: These patterns likely come from shared components or templates in your codebase. Fix them in the component/template source, and the fix will propagate to all affected pages.

## 🧭 Pattern and Container Inventory

**1495 unique patterns** across 49 page(s) and 2115 occurrence(s). Container categories are selector-derived candidates, not component ownership.

Locator coverage: 1489 pattern(s) with selectors, 0 mixed, 4 HTML-only, 2 with no locator.

| Category | Unique patterns | Occurrences | Pages |
|---|---:|---:|---:|
| Header/banner | 2 | 2 | 1 |
| Buttons | 22 | 40 | 19 |
| Footer | 1 | 2 | 2 |
| Document/page-level | 17 | 145 | 49 |
| Form controls | 3 | 3 | 1 |
| Frames and embeds | 1 | 1 | 1 |
| Images | 15 | 15 | 3 |
| Links | 6 | 6 | 3 |
| Lists | 7 | 7 | 1 |
| Main content | 1373 | 1650 | 48 |
| Navigation | 33 | 223 | 41 |
| Unassigned | 15 | 21 | 10 |

### Patterns by container

| Container | Rule | Engine | Occurrences | Pages | Pattern ID |
|---|---|---|---:|---:|---|
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 39 | 39 | A11Y-PAT-209C8634D891 |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 39 | 39 | A11Y-PAT-4A287A71A7A7 |
| Document/page-level (document) | style_highcontrast_visible | IBM Equal Access | 39 | 39 | A11Y-PAT-D4867FAC99E3 |
| Document/page-level (document) | style_color_misuse | IBM Equal Access | 39 | 39 | A11Y-PAT-DCAC22157FC7 |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 39 | 39 | A11Y-PAT-F33E73CD5130 |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r111 | Siteimprove ALFA | 39 | 39 | A11Y-PAT-F9EE61223E3F |
| Document/page-level (document) | missing-key-landmark | Semantica11y | 18 | 9 | A11Y-PAT-8E070A69837A |
| Main content (main) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 14 | 14 | A11Y-PAT-71E02F70ABC7 |
| Main content (main) | style_focus_visible | IBM Equal Access | 11 | 11 | A11Y-PAT-1B6541249ED5 |
| Document/page-level (document) | style_color_misuse | IBM Equal Access | 10 | 10 | A11Y-PAT-E477A1D14999 |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 9 | 9 | A11Y-PAT-0C72769A9291 |
| Document/page-level (document) | element_attribute_deprecated | IBM Equal Access | 9 | 9 | A11Y-PAT-1940A789C28F |
| Navigation (navigation) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 9 | 9 | A11Y-PAT-2121917A1986 |
| Main content (main) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 9 | 9 | A11Y-PAT-2B9D26E766F9 |
| Main content (main) | https://alfa.siteimprove.com/rules/sia-r66 | Siteimprove ALFA | 9 | 9 | A11Y-PAT-3F494FE7D25E |
| Main content (main) | style_focus_visible | IBM Equal Access | 9 | 9 | A11Y-PAT-4393B38D4C13 |
| Document/page-level (document) | style_highcontrast_visible | IBM Equal Access | 9 | 9 | A11Y-PAT-4B1F4B44C7D0 |
| Main content (main) | aria_role_redundant | IBM Equal Access | 9 | 9 | A11Y-PAT-CB0F937B822F |
| Document/page-level (document) | element_attribute_deprecated | IBM Equal Access | 9 | 9 | A11Y-PAT-DD650CAAD162 |
| Main content (main) | style_focus_visible | IBM Equal Access | 9 | 9 | A11Y-PAT-E519EB5DE25A |

_Showing the first 20 of 1495 patterns; see `patterns.csv` for all rows._

## 📊 Detailed Results

Complete scan results for all tested pages:

| Submitted URL | Final URL | Status | HTTP | Redirected | Time (ms) | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Duplicates | Notes |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| https://mgifford.github.io/record-a-goose-sighting/ | https://mgifford.github.io/record-a-goose-sighting/ | OK | 200 | no | 23996 | 0 | 38 | 9 | 0 | 0 | Instructions - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_redundant, element_attribute_deprecated, style_color_misuse, style_highcontrast_visible, text_block_heading, text_quoted_correctly, text_sensory_misuse |
| https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/ | https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/ | OK | 200 | no | 53612 | 0 | 244 | 45 | 0 | 0 | Fixture catalogue |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_article_label_unique, form_submit_button_exists, style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/resources/ | https://mgifford.github.io/record-a-goose-sighting/resources/ | OK | 200 | no | 34087 | 0 | 144 | 6 | 0 | 0 | Accessibility learning resources and test sites - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_redundant, element_attribute_deprecated, style_color_misuse, style_highcontrast_visible, text_sensory_misuse |
| https://mgifford.github.io/record-a-goose-sighting/hedgehog/ | https://mgifford.github.io/record-a-goose-sighting/hedgehog/ | OK | 200 | no | 29678 | 1 | 9 | 5 | 1 | 0 | Report a hedgehog sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R12 (Button elements have an accessible name), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: button-name |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_focus_visible, style_highcontrast_visible |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: labels-and-names/button-name |
| https://mgifford.github.io/record-a-goose-sighting/wombat/ | https://mgifford.github.io/record-a-goose-sighting/wombat/ | OK | 200 | no | 30850 | 1 | 9 | 5 | 1 | 0 | Report a wombat sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R12 (Button elements have an accessible name), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: button-name |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_focus_visible, style_highcontrast_visible |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: labels-and-names/button-name |
| https://mgifford.github.io/record-a-goose-sighting/paca/ | https://mgifford.github.io/record-a-goose-sighting/paca/ | OK | 200 | no | 31911 | 1 | 9 | 4 | 0 | 0 | Report a paca sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R110, SIA-R111 (Interactive elements have a sufficient target size), SIA-R21, SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-roles |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_allowed, style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/ | https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/ | OK | 200 | no | 33490 | 0 | 16 | 8 | 0 | 0 | Worksheet - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_redundant, element_attribute_deprecated, style_color_misuse, style_highcontrast_visible, text_quoted_correctly, text_sensory_misuse |
| https://mgifford.github.io/record-a-goose-sighting/steps/start/ | https://mgifford.github.io/record-a-goose-sighting/steps/start/ | OK | 200 | no | 34154 | 2 | 19 | 11 | 0 | 0 | Start page - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R57 (Visible text content on the page is contained within a landmark region), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: region |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_complementary_labelled, aria_content_in_landmark, aria_role_redundant, element_attribute_deprecated, img_alt_misuse, style_color_misuse, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/ | https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/ | OK | 200 | no | 34712 | 0 | 12 | 9 | 0 | 0 | Keyboard focus practice - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_redundant, element_attribute_deprecated, element_tabbable_unobscured, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_sensory_misuse |
| https://mgifford.github.io/record-a-goose-sighting/steps/answers/ | https://mgifford.github.io/record-a-goose-sighting/steps/answers/ | OK | 200 | no | 44529 | 0 | 538 | 64 | 0 | 1 | Answers - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_redundant, element_attribute_deprecated, element_tabbable_unobscured, style_color_misuse, style_highcontrast_visible, text_block_heading, text_quoted_correctly, text_sensory_misuse |
| https://mgifford.github.io/record-a-goose-sighting/lab/ | https://mgifford.github.io/record-a-goose-sighting/lab/ | OK | 200 | no | 36161 | 0 | 71 | 3 | 0 | 0 | Animal reporting laboratory |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: element_tabbable_unobscured, style_color_misuse, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/defects/ | https://mgifford.github.io/record-a-goose-sighting/defects/ | FAIL | - | no | 60001 | 0 | 0 | 0 | 0 | 0 | URL scan exceeded 60s timeout |
| https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-valid/ | https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-valid/ | OK | 200 | no | 37495 | 0 | 7 | 2 | 0 | 0 | Role fixture: valid role |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/ | https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/ | OK | 200 | no | 37877 | 1 | 8 | 3 | 1 | 0 | Role fixture: invalid role |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R110, SIA-R111 (Interactive elements have a sufficient target size), SIA-R21, SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-roles |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_allowed, style_color_misuse, style_highcontrast_visible |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: aria/aria-roles |
| https://mgifford.github.io/record-a-goose-sighting/lab/names/button-named/ | https://mgifford.github.io/record-a-goose-sighting/lab/names/button-named/ | OK | 200 | no | 38999 | 0 | 6 | 4 | 0 | 0 | Button fixture: accessible name present |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: input_label_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/ | https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/ | OK | 200 | no | 40002 | 1 | 7 | 4 | 1 | 0 | Button fixture: accessible name missing |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R12 (Button elements have an accessible name), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: button-name |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: input_label_exists, style_color_misuse, style_focus_visible, style_highcontrast_visible |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: labels-and-names/button-name |
| https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial | https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial | OK | 200 | no | 41117 | 1 | 9 | 5 | 1 | 0 | Report a hedgehog sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R12 (Button elements have an accessible name), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: button-name |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_focus_visible, style_highcontrast_visible |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: labels-and-names/button-name |
| https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated | https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated | OK | 200 | no | 42009 | 0 | 8 | 5 | 0 | 0 | Report a hedgehog sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial | https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial | OK | 200 | no | 42419 | 1 | 9 | 5 | 1 | 0 | Report a wombat sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R12 (Button elements have an accessible name), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: button-name |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_focus_visible, style_highcontrast_visible |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: labels-and-names/button-name |
| https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated | https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated | OK | 200 | no | 42156 | 0 | 8 | 5 | 0 | 0 | Report a wombat sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=open | https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=open | OK | 200 | no | 42410 | 0 | 8 | 3 | 0 | 0 | Report a paca sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open | https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open | OK | 200 | no | 42330 | 1 | 9 | 4 | 0 | 0 | Report a paca sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R110, SIA-R111 (Interactive elements have a sufficient target size), SIA-R21, SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-roles |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_allowed, style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=closed | https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=closed | OK | 200 | no | 42005 | 0 | 7 | 2 | 0 | 0 | Report a paca sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/lab/names/link-named/ | https://mgifford.github.io/record-a-goose-sighting/lab/names/link-named/ | OK | 200 | no | 42028 | 0 | 7 | 2 | 0 | 0 | Link with an accessible name |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/ | https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/ | OK | 200 | no | 42093 | 1 | 7 | 3 | 1 | 0 | Link without an accessible name |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R11 (Link elements have an accessible name), SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: link-name |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: a_text_purpose, style_color_misuse, style_highcontrast_visible |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: navigable/link-name |
| https://mgifford.github.io/record-a-goose-sighting/lab/names/field-named/ | https://mgifford.github.io/record-a-goose-sighting/lab/names/field-named/ | OK | 200 | no | 42067 | 0 | 6 | 3 | 0 | 0 | Form field with an accessible name |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/ | https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/ | OK | 200 | no | 42075 | 1 | 7 | 4 | 1 | 0 | Form field without an accessible name |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R8 (Form fields have an accessible name) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: label |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: input_label_exists, style_color_misuse, style_focus_visible, style_highcontrast_visible |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: labels-and-names/form-label |
| https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-buttons/ | https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-buttons/ | OK | 200 | no | 42106 | 0 | 7 | 2 | 0 | 0 | No buttons: rule 97a4e1 inapplicable |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-images/ | https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-images/ | OK | 200 | no | 42032 | 0 | 5 | 2 | 0 | 0 | No images: rule 23a2a8 inapplicable |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/ | https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/ | OK | 200 | no | 42325 | 2 | 15 | 4 | 2 | 0 | Two distinct image failures |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R2 (Images have an accessible name or are marked as decorative), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: image-alt |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: img_alt_valid, style_color_misuse, style_highcontrast_visible |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: text-alternatives/img-alt |
| https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/ | https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/ | OK | 200 | no | 42290 | 1 | 15 | 3 | 1 | 0 | One image with no accessible name |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R2 (Images have an accessible name or are marked as decorative), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: image-alt |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: img_alt_valid, style_color_misuse, style_highcontrast_visible |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: text-alternatives/img-alt |
| https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ | https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ | OK | 200 | no | 42101 | 2 | 17 | 5 | 3 | 0 | Two rules on one target |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R110, SIA-R111 (Interactive elements have a sufficient target size), SIA-R12 (Button elements have an accessible name), SIA-R21, SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: aria-roles, button-name |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_allowed, input_label_exists, style_color_misuse, style_focus_visible, style_highcontrast_visible |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: aria/aria-allowed-role, aria/aria-roles, labels-and-names/button-name |
| https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ | https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ | OK | 200 | no | 42356 | 3 | 16 | 12 | 3 | 0 | Repeated controls with equivalent defects |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R12 (Button elements have an accessible name), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: button-name |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: input_label_exists, input_label_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: labels-and-names/button-name |
| https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/ | https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/ | OK | 200 | no | 42637 | 2 | 8 | 7 | 0 | 0 | Single frame target |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R12 (Button elements have an accessible name), SIA-R56 (Landmarks with the same role are distinguishable by their accessible name), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: button-name, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_main_label_visible, input_label_exists, style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/ | https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/ | OK | 200 | no | 43015 | 2 | 8 | 10 | 0 | 0 | Nested frame target |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R12 (Button elements have an accessible name), SIA-R56 (Landmarks with the same role are distinguishable by their accessible name), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: button-name, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_main_label_visible, input_label_exists, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_sensory_misuse |
| https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/ | https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/ | OK | 200 | no | 42724 | 4 | 10 | 11 | 0 | 1 | Two frames, two targets |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R12 (Button elements have an accessible name), SIA-R56 (Landmarks with the same role are distinguishable by their accessible name), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: button-name, landmark-unique |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_main_label_visible, input_label_exists, style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async | https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async | OK | 200 | no | 42528 | 0 | 8 | 5 | 0 | 0 | Report a hedgehog sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced | https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced | OK | 200 | no | 42519 | 1 | 9 | 6 | 1 | 0 | Report a hedgehog sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R12 (Button elements have an accessible name), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: button-name |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_focus_visible, style_highcontrast_visible |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: labels-and-names/button-name |
| https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async | https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async | OK | 200 | no | 42523 | 0 | 8 | 5 | 0 | 0 | Report a wombat sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=nested | https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=nested | OK | 200 | no | 42352 | 0 | 8 | 3 | 0 | 0 | Report a paca sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/lab/interaction/reveal-target/ | https://mgifford.github.io/record-a-goose-sighting/lab/interaction/reveal-target/ | OK | 200 | no | 42252 | 0 | 6 | 3 | 0 | 0 | Reveal an unnamed control |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_focus_visible, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/blind-spots/ | https://mgifford.github.io/record-a-goose-sighting/blind-spots/ | OK | 200 | no | 45043 | 0 | 80 | 7 | 0 | 0 | What automation misses - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_redundant, element_attribute_deprecated, element_tabbable_unobscured, style_color_misuse, style_highcontrast_visible, text_quoted_correctly |
| https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ | https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ | OK | 200 | no | 42995 | 2 | 10 | 14 | 2 | 0 |  |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R1 (The document has a non-empty <title> element), SIA-R60, SIA-R66 (Text has enhanced contrast with its background), SIA-R69 (Text has sufficient contrast with its background), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: color-contrast, document-title |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_role_redundant, element_attribute_deprecated, fieldset_label_valid, fieldset_legend_valid, form_submit_button_exists, page_title_exists, style_color_misuse, style_highcontrast_visible, text_block_heading, text_contrast_sufficient, text_sensory_misuse, widget_tabbable_exists |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, navigable/document-title |
| https://mgifford.github.io/record-a-goose-sighting/steps/end/ | https://mgifford.github.io/record-a-goose-sighting/steps/end/ | OK | 200 | no | 43476 | 3 | 22 | 11 | 4 | 0 | Goose recorded - Record a goose sighting |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R11 (Link elements have an accessible name), SIA-R111 (Interactive elements have a sufficient target size), SIA-R2 (Images have an accessible name or are marked as decorative), SIA-R66 (Text has enhanced contrast with its background), SIA-R71 (Paragraphs of text are not fully justified), SIA-R73 (Paragraphs of text have a line height that is not too small) |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: image-alt, link-name |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: a_text_purpose, aria_role_redundant, element_attribute_deprecated, img_alt_valid, style_color_misuse, style_highcontrast_visible, text_block_heading, text_contrast_sufficient |
|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: distinguishable/color-contrast, navigable/link-name, text-alternatives/img-alt |
| https://mgifford.github.io/record-a-goose-sighting/controls/ | https://mgifford.github.io/record-a-goose-sighting/controls/ | OK | 200 | no | 46116 | 0 | 106 | 35 | 0 | 0 | Conforming controls and false-positive candidates |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_article_label_unique, element_tabbable_unobscured, style_color_misuse, style_highcontrast_visible, text_quoted_correctly, text_sensory_misuse |
| https://mgifford.github.io/record-a-goose-sighting/kestrel/ | https://mgifford.github.io/record-a-goose-sighting/kestrel/ | OK | 200 | no | 42294 | 0 | 3 | 6 | 0 | 0 | Choose a session - Wildlife observation service |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: aria_content_in_landmark, element_tabbable_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_sensory_misuse |
| https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/ | https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/ | OK | 200 | no | 42151 | 0 | 6 | 3 | 0 | 0 | Reduced motion preference |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background), SIA-R78 (Headings of the same level are not immediately adjacent without intervening content) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_highcontrast_visible, text_sensory_misuse |
| https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/ | https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/ | OK | 200 | no | 42197 | 0 | 6 | 2 | 0 | 0 | Forced colours focus indicators |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_highcontrast_visible |
| https://mgifford.github.io/record-a-goose-sighting/lab/preferences/text-spacing/ | https://mgifford.github.io/record-a-goose-sighting/lab/preferences/text-spacing/ | OK | 200 | no | 42009 | 0 | 5 | 3 | 0 | 0 | Text spacing and reflow |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: style_color_misuse, style_highcontrast_visible, text_sensory_misuse |
| https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/ | https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/ | OK | 200 | no | 42170 | 0 | 5 | 7 | 0 | 0 | Garden recording: display settings |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R111 (Interactive elements have a sufficient target size), SIA-R66 (Text has enhanced contrast with its background) |
|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: form_submit_button_exists, input_label_visible, style_color_misuse, style_focus_visible, style_highcontrast_visible, text_sensory_misuse |

## Detailed Failure Information (ALFA)

### https://mgifford.github.io/record-a-goose-sighting/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/nav[1]/ul[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/nav[1]/ul[1]/li[3]/a[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/nav[1]/ul[1]/li[4]/a[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/nav[1]/ul[1]/li[5]/a[1]`

*... and 5 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/nav[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/nav[1]/ul[1]/li[2]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/nav[1]/ul[1]/li[3]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/nav[1]/ul[1]/li[4]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/nav[1]/ul[1]/li[5]/a[1]/text()[1]`

*... and 11 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/nav[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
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
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[4]`

*... and 7 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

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
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.81:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[3]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[4]/a[1]/text()[1]`

*... and 194 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/resources/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[1]/p[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by sa11y** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[1]/p[5]/a[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[3]/ul[1]/li[1]/h3[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[4]/ul[1]/li[1]/h3[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[4]/ul[1]/li[2]/h3[1]/a[1]`

*... and 22 more failures for this rule*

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
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]`

**Failure 3:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[3]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[4]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[5]`

*... and 80 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/hedgehog/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R12: Button elements have an accessible name](https://alfa.siteimprove.com/rules/sia-r12)
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The button does not have an accessible name
- XPath: `/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[3]/text()[1]`

*... and 1 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/wombat/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R12: Button elements have an accessible name](https://alfa.siteimprove.com/rules/sia-r12)
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The button does not have an accessible name
- XPath: `/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[3]/text()[1]`

*... and 1 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/paca/

#### Rule: [SIA-R110](https://alfa.siteimprove.com/rules/sia-r110)

**Failure 1:**
- First identified: 2026-12-13
- Message: The element does not have a valid role
- XPath: `/section[1]/div[1]/@role`

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R21](https://alfa.siteimprove.com/rules/sia-r21)

**Failure 1:**
- First identified: 2026-12-13
- Message: The element does not have at least one valid role
- XPath: `/section[1]/div[1]/@role`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/nav[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/nav[1]/p[1]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/nav[1]/p[1]/a[3]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/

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
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[3]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[4]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/p[1]/a[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]`

**Failure 3:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[3]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[4]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/p[1]`

*... and 6 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/steps/start/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[2]/ol[1]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[2]/ol[1]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/div[2]/ol[1]/li[3]/a[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[2]/aside[1]/nav[1]/ul[1]/li[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by sa11y** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[2]/aside[1]/nav[1]/ul[1]/li[2]/a[1]`

*... and 1 more failures for this rule*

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
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/div[1]/div[1]/p[2]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[2]/aside[1]/p[1]`

### https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[1]/p[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[2]/p[1]/button[1]`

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
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[1]/p[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[2]/p[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[3]`

*... and 2 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/steps/answers/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[2]/li[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[2]/li[2]/a[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[2]/li[3]/a[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[2]/li[6]/a[1]`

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

*... and 238 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[3]`

**Failure 4:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/p[2]`

*... and 286 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/lab/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

**Failure 3:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[3]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[3]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[2]/a[1]/text()[1]`

*... and 63 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-valid/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

**Failure 3:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/div[1]/span[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[1]/a[2]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/

#### Rule: [SIA-R110](https://alfa.siteimprove.com/rules/sia-r110)

**Failure 1:**
- First identified: 2026-12-13
- Message: The element does not have a valid role
- XPath: `/html[1]/body[1]/main[1]/div[1]/span[1]/@role`

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R21](https://alfa.siteimprove.com/rules/sia-r21)

**Failure 1:**
- First identified: 2026-12-13
- Message: The element does not have at least one valid role
- XPath: `/html[1]/body[1]/main[1]/div[1]/span[1]/@role`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[1]/a[2]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/names/button-named/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[1]/a[2]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R12: Button elements have an accessible name](https://alfa.siteimprove.com/rules/sia-r12)
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The button does not have an accessible name
- XPath: `/html[1]/body[1]/main[1]/div[1]/button[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[1]/a[2]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R12: Button elements have an accessible name](https://alfa.siteimprove.com/rules/sia-r12)
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The button does not have an accessible name
- XPath: `/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[3]/text()[1]`

*... and 1 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=updated

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[3]/text()[1]`

*... and 1 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R12: Button elements have an accessible name](https://alfa.siteimprove.com/rules/sia-r12)
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The button does not have an accessible name
- XPath: `/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[3]/text()[1]`

*... and 1 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/wombat/?state=updated

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[3]/text()[1]`

*... and 1 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=open

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

**Failure 3:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/section[1]/div[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/nav[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/nav[1]/p[1]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/nav[1]/p[1]/a[3]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open

#### Rule: [SIA-R110](https://alfa.siteimprove.com/rules/sia-r110)

**Failure 1:**
- First identified: 2026-12-13
- Message: The element does not have a valid role
- XPath: `/section[1]/div[1]/@role`

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R21](https://alfa.siteimprove.com/rules/sia-r21)

**Failure 1:**
- First identified: 2026-12-13
- Message: The element does not have at least one valid role
- XPath: `/section[1]/div[1]/@role`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/nav[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/nav[1]/p[1]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/nav[1]/p[1]/a[3]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=closed

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/nav[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/nav[1]/p[1]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/nav[1]/p[1]/a[3]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/names/link-named/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/section[1]/p[1]/a[1]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/

#### Rule: [SIA-R11: Link elements have an accessible name](https://alfa.siteimprove.com/rules/sia-r11)
**WCAG**: [SC 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context), [SC 2.4.9](https://www.w3.org/TR/WCAG22/), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The link does not have an accessible name
- XPath: `/html[1]/body[1]/main[1]/section[1]/p[1]/a[1]`

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[2]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/names/field-named/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[2]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[2]/text()[1]`

#### Rule: [SIA-R8: Form fields have an accessible name](https://alfa.siteimprove.com/rules/sia-r8)
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The form field does not have an accessible name
- XPath: `/html[1]/body[1]/main[1]/section[1]/p[1]/input[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-buttons/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/section[1]/p[1]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/section[1]/p[1]/a[2]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/applicability/no-images/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[1]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

**Failure 3:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[3]/a[1]`

#### Rule: [SIA-R2: Images have an accessible name or are marked as decorative](https://alfa.siteimprove.com/rules/sia-r2)
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The image does not have an accessible name
- XPath: `/html[1]/body[1]/main[1]/section[1]/img[1]`

**Failure 2:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The image does not have an accessible name
- XPath: `/html[1]/body[1]/main[1]/section[1]/img[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[1]/a[1]/text()[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

**Failure 3:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[3]/a[1]`

#### Rule: [SIA-R2: Images have an accessible name or are marked as decorative](https://alfa.siteimprove.com/rules/sia-r2)
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The image does not have an accessible name
- XPath: `/html[1]/body[1]/main[1]/section[1]/img[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[3]/a[1]/text()[1]`

*... and 4 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/

#### Rule: [SIA-R110](https://alfa.siteimprove.com/rules/sia-r110)

**Failure 1:**
- First identified: 2026-12-13
- Message: The element does not have a valid role
- XPath: `/html[1]/body[1]/main[1]/section[1]/button[1]/@role`

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

**Failure 3:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[3]/a[1]`

#### Rule: [SIA-R12: Button elements have an accessible name](https://alfa.siteimprove.com/rules/sia-r12)
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The button does not have an accessible name
- XPath: `/html[1]/body[1]/main[1]/section[1]/button[1]`

#### Rule: [SIA-R21](https://alfa.siteimprove.com/rules/sia-r21)

**Failure 1:**
- First identified: 2026-12-13
- Message: The element does not have at least one valid role
- XPath: `/html[1]/body[1]/main[1]/section[1]/button[1]/@role`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[3]/text()[1]`

*... and 4 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

**Failure 3:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[2]/a[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[3]/a[1]`

#### Rule: [SIA-R12: Button elements have an accessible name](https://alfa.siteimprove.com/rules/sia-r12)
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The button does not have an accessible name
- XPath: `/html[1]/body[1]/main[1]/section[1]/p[1]/button[1]`

**Failure 2:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The button does not have an accessible name
- XPath: `/html[1]/body[1]/main[1]/section[1]/p[1]/button[2]`

**Failure 3:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The button does not have an accessible name
- XPath: `/html[1]/body[1]/main[1]/section[1]/p[1]/button[3]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[1]/a[1]/text()[1]`

*... and 3 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R12: Button elements have an accessible name](https://alfa.siteimprove.com/rules/sia-r12)
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: The button does not have an accessible name
- XPath: `/html[1]/body[1]/main[1]/section[1]/button[1]`

#### Rule: [SIA-R56: Landmarks with the same role are distinguishable by their accessible name](https://alfa.siteimprove.com/rules/sia-r56)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-13
- Message: Some `main` have the same name.
- XPath: `/html[1]/body[1]/main[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[3]/a[1]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R12: Button elements have an accessible name](https://alfa.siteimprove.com/rules/sia-r12)
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: The button does not have an accessible name
- XPath: `/html[1]/body[1]/main[1]/section[1]/button[1]`

#### Rule: [SIA-R56: Landmarks with the same role are distinguishable by their accessible name](https://alfa.siteimprove.com/rules/sia-r56)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-13
- Message: Some `main` have the same name.
- XPath: `/html[1]/body[1]/main[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[3]/a[1]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R12: Button elements have an accessible name](https://alfa.siteimprove.com/rules/sia-r12)
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: The button does not have an accessible name
- XPath: `/html[1]/body[1]/main[1]/section[1]/button[1]`

#### Rule: [SIA-R56: Landmarks with the same role are distinguishable by their accessible name](https://alfa.siteimprove.com/rules/sia-r56)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-13
- Message: Some `main` have the same name.
- XPath: `/html[1]/body[1]/main[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Some `region` have the same name.
- XPath: `/html[1]/body[1]/main[1]/section[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[3]/a[1]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=async

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[3]/text()[1]`

*... and 1 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R12: Button elements have an accessible name](https://alfa.siteimprove.com/rules/sia-r12)
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The button does not have an accessible name
- XPath: `/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[3]/text()[1]`

*... and 1 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/wombat/?state=async

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/div[1]/nav[1]/p[1]/a[3]/text()[1]`

*... and 1 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/paca/?role=valid&shadow=nested

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

**Failure 3:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/section[1]/div[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/nav[1]/p[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/nav[1]/p[1]/a[2]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/nav[1]/p[1]/a[3]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/interaction/reveal-target/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[2]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[3]/a[1]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/blind-spots/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[1]/li[1]/h3[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[1]/li[2]/h3[1]/a[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[1]/li[3]/h3[1]/a[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[1]/li[4]/h3[1]/a[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[1]/li[5]/h3[1]/a[1]`

*... and 18 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 6.14:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[1]/li[1]/dl[1]/div[1]/dd[1]/strong[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 6.14:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[1]/li[2]/dl[1]/div[1]/dd[1]/strong[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 6.14:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[1]/li[3]/dl[1]/div[1]/dd[1]/strong[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 6.14:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[1]/li[4]/dl[1]/div[1]/dd[1]/strong[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 6.14:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[1]/li[5]/dl[1]/div[1]/dd[1]/strong[1]/text()[1]`

*... and 24 more failures for this rule*

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[1]/p[2]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[1]/li[1]/p[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/ul[1]/li[2]/p[1]`

*... and 23 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/

#### Rule: [SIA-R1: The document has a non-empty <title> element](https://alfa.siteimprove.com/rules/sia-r1)
**WCAG**: [SC 2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: The first `<title>` element has no text content
- XPath: `/`

#### Rule: [SIA-R60](https://alfa.siteimprove.com/rules/sia-r60)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The grouping element has an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/form[1]/div[1]/fieldset[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 2.7:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/form[1]/div[1]/fieldset[1]/div[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/form[1]/p[1]/span[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 6.21:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/form[1]/button[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[1]/a[1]/text()[1]`

#### Rule: [SIA-R69: Text has sufficient contrast with its background](https://alfa.siteimprove.com/rules/sia-r69)
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum), [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 2.7:1 which is         below the required contrast of 4.5:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/form[1]/div[1]/fieldset[1]/div[1]/text()[1]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/form[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[1]`

**Failure 3:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]`

### https://mgifford.github.io/record-a-goose-sighting/steps/end/

#### Rule: [SIA-R11: Link elements have an accessible name](https://alfa.siteimprove.com/rules/sia-r11)
**WCAG**: [SC 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context), [SC 2.4.9](https://www.w3.org/TR/WCAG22/), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The link does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[2]/p[1]/a[1]`

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[3]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[4]/a[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[5]/a[1]`

#### Rule: [SIA-R2: Images have an accessible name or are marked as decorative](https://alfa.siteimprove.com/rules/sia-r2)
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The image does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]/img[1]`

**Failure 2:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by Equal Access, sa11y** — flagged on the same element by 3 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: The image does not have an accessible name
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/img[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[3]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[4]/a[1]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[5]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[6]/a[1]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[7]/a[1]/text()[1]`

*... and 1 more failures for this rule*

#### Rule: [SIA-R71: Paragraphs of text are not fully justified](https://alfa.siteimprove.com/rules/sia-r71)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The text of the paragraph is justified
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[7]`

#### Rule: [SIA-R73: Paragraphs of text have a line height that is not too small](https://alfa.siteimprove.com/rules/sia-r73)
**WCAG**: [SC 1.4.8](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[2]/p[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[3]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The line height of the paragraph is less than 1.5
- XPath: `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[4]`

*... and 4 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/controls/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

**Failure 3:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[3]`

**Failure 4:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[4]`

**Failure 5:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/main[1]/section[1]/article[1]/dl[1]/dd[2]/a[1]`

*... and 16 more failures for this rule*

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[3]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[4]/text()[1]`

**Failure 5:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[3]/a[1]/text()[1]`

*... and 80 more failures for this rule*

### https://mgifford.github.io/record-a-goose-sighting/kestrel/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/div[1]/p[1]/a[1]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 6.21:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/div[2]/span[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 6.21:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/form[1]/div[1]/button[1]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/preferences/reduced-motion/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/p[4]/a[1]/text()[1]`

#### Rule: [SIA-R78: Headings of the same level are not immediately adjacent without intervening content](https://alfa.siteimprove.com/rules/sia-r78)
**WCAG**: Best Practice

**Failure 1:**
- First identified: 2026-12-13
- Message: There is no content between this heading and the next
- XPath: `/html[1]/body[1]/main[1]/div[1]/section[1]/h2[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/preferences/forced-colors/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[1]/a[1]/text()[1]`

**Failure 4:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/ul[1]/li[2]/a[1]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/preferences/text-spacing/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/section[1]/p[3]/a[1]/text()[1]`

### https://mgifford.github.io/record-a-goose-sighting/lab/preferences/display-settings/

#### Rule: [SIA-R111: Interactive elements have a sufficient target size](https://alfa.siteimprove.com/rules/sia-r111)
**WCAG**: [SC 2.5.5](https://www.w3.org/TR/WCAG22/) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Target has insufficient size
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]`

#### Rule: [SIA-R66: Text has enhanced contrast with its background](https://alfa.siteimprove.com/rules/sia-r66)
**WCAG**: [SC 1.4.6](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced) (Level AAA)

**Failure 1:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[1]/text()[1]`

**Failure 2:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 5.17:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/header[1]/nav[1]/a[2]/text()[1]`

**Failure 3:**
- First identified: 2026-12-13
- Message: The highest possible contrast of the text is 4.62:1 which is         below the required contrast of 7:1
- XPath: `/html[1]/body[1]/main[1]/section[1]/form[1]/p[1]/a[1]/text()[1]`

## Detailed Failure Information (axe)

### https://mgifford.github.io/record-a-goose-sighting/hedgehog/

#### Rule: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Buttons must have discernible text
- HTML: `<button type="button" id="test-target" data-node-version="0" aria-label=""><span aria-hidden="true">↪</span></button>`
- XPath: `#test-target`

### https://mgifford.github.io/record-a-goose-sighting/wombat/

#### Rule: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Buttons must have discernible text
- HTML: `<button type="button" id="test-target" aria-label=""><span aria-hidden="true">↪</span></button>`
- XPath: `#test-target`

### https://mgifford.github.io/record-a-goose-sighting/paca/

#### Rule: [aria-roles](https://dequeuniversity.com/rules/axe/4.14/aria-roles?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: ARIA roles used must conform to valid values
- HTML: `<div id="test-target" role="goose" tabindex="0">Review paca sighting</div>`
- XPath: `#test-host,#test-target`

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

### https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/

#### Rule: [aria-roles](https://dequeuniversity.com/rules/axe/4.14/aria-roles?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: ARIA roles used must conform to valid values
- HTML: `<span id="test-target" role="goose" tabindex="0">Report an animal</span>`
- XPath: `#test-target`

### https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/

#### Rule: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Buttons must have discernible text
- HTML: `<button type="button" id="test-target"></button>`
- XPath: `#test-target`

### https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial

#### Rule: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Buttons must have discernible text
- HTML: `<button type="button" id="test-target" data-node-version="0" aria-label=""><span aria-hidden="true">↪</span></button>`
- XPath: `#test-target`

### https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial

#### Rule: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Buttons must have discernible text
- HTML: `<button type="button" id="test-target" aria-label=""><span aria-hidden="true">↪</span></button>`
- XPath: `#test-target`

### https://mgifford.github.io/record-a-goose-sighting/paca/?role=invalid&shadow=open

#### Rule: [aria-roles](https://dequeuniversity.com/rules/axe/4.14/aria-roles?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: ARIA roles used must conform to valid values
- HTML: `<div id="test-target" role="goose" tabindex="0">Review paca sighting</div>`
- XPath: `#test-host,#test-target`

### https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/

#### Rule: [link-name](https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Links must have discernible text
- HTML: `<a id="target" class="fixture-control" href="#fixture-heading"></a>`
- XPath: `#target`

### https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/

#### Rule: [label](https://dequeuniversity.com/rules/axe/4.14/label?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Form elements must have labels
- HTML: `<input id="target" name="target" type="text">`
- XPath: `#target`

### https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/

#### Rule: [image-alt](https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright)
**Impact**: critical
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Images must have alternative text
- HTML: `<img id="missing-alt-a" class="fixture-image" src="/record-a-goose-sighting/lab/goose-a.svg" width="120" height="80">`
- XPath: `#missing-alt-a`

**Failure 2:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Images must have alternative text
- HTML: `<img id="missing-alt-b" class="fixture-image" src="/record-a-goose-sighting/lab/goose-b.svg" width="120" height="80">`
- XPath: `#missing-alt-b`

### https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/

#### Rule: [image-alt](https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright)
**Impact**: critical
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Images must have alternative text
- HTML: `<img id="missing-alt" class="fixture-image" src="/record-a-goose-sighting/lab/goose-a.svg" width="120" height="80">`
- XPath: `#missing-alt`

### https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/

#### Rule: [aria-roles](https://dequeuniversity.com/rules/axe/4.14/aria-roles?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: ARIA roles used must conform to valid values
- HTML: `<button type="button" id="target" class="fixture-control" role="goose"></button>`
- XPath: `#target`

#### Rule: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Buttons must have discernible text
- HTML: `<button type="button" id="target" class="fixture-control" role="goose"></button>`
- XPath: `#target`

### https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/

#### Rule: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Buttons must have discernible text
- HTML: `<button type="button" id="unnamed-a" class="fixture-control"></button>`
- XPath: `#unnamed-a`

**Failure 2:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Buttons must have discernible text
- HTML: `<button type="button" id="unnamed-b" class="fixture-control"></button>`
- XPath: `#unnamed-b`

**Failure 3:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Buttons must have discernible text
- HTML: `<button type="button" id="unnamed-c" class="fixture-control"></button>`
- XPath: `#unnamed-c`

### https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/

#### Rule: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Buttons must have discernible text
- HTML: `<button type="button" id="target" class="fixture-control"></button>`
- XPath: `iframe`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<main data-test-ready="true">`
- XPath: `main`

### https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/

#### Rule: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Buttons must have discernible text
- HTML: `<button type="button" id="target" class="fixture-control"></button>`
- XPath: `iframe`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<main data-test-ready="true">`
- XPath: `main`

### https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/

#### Rule: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Buttons must have discernible text
- HTML: `<button type="button" id="target" class="fixture-control"></button>`
- XPath: `iframe[src$="first.html"]`

**Failure 2:**
- First identified: 2026-12-13
- Message: Buttons must have discernible text
- HTML: `<button type="button" id="target" class="fixture-control"></button>`
- XPath: `iframe[src$="second.html"]`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<main data-test-ready="true">`
- XPath: `main`

**Failure 2:**
- First identified: 2026-12-13
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<section class="fixture" aria-labelledby="frame-heading">       <h2 id="frame-heading">The failing control</h2>       <button type="button" id="target" class="fixture-control"></button>     </section>`
- XPath: `iframe[src$="first.html"]`

### https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced

#### Rule: [button-name](https://dequeuniversity.com/rules/axe/4.14/button-name?application=playwright)
**Impact**: critical
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Buttons must have discernible text
- HTML: `<button type="button" id="test-target" data-node-version="0" aria-label=""><span aria-hidden="true">↪</span></button>`
- XPath: `#test-target`

### https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/

#### Rule: [color-contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) (Level AA)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<div id="geese-liked-hint" class="govuk-hint goose-liked-hint">     Select yes if you like geese   </div>`
- XPath: `#geese-liked-hint`

#### Rule: [document-title](https://dequeuniversity.com/rules/axe/4.14/document-title?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- ⚠️ **Corroborated by AccessLint** — flagged on the same element by 2 independent tools, a stronger signal that this is a real issue rather than a false positive.
- Message: Documents must have <title> element to aid in navigation
- HTML: `<html lang="en" class="govuk-template ">`
- XPath: `html`

### https://mgifford.github.io/record-a-goose-sighting/steps/end/

#### Rule: [image-alt](https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright)
**Impact**: critical
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Images must have alternative text
- HTML: `<img class="app-inline-flag" src="/record-a-goose-sighting/public/images/canada-flag.svg" width="38" height="19">`
- XPath: `.app-inline-flag`

**Failure 2:**
- First identified: 2026-12-13
- Message: Images must have alternative text
- HTML: `<img src="/record-a-goose-sighting/public/images/goose-celebration.gif">`
- XPath: `.govuk-grid-column-two-thirds > img`

#### Rule: [link-name](https://dequeuniversity.com/rules/axe/4.14/link-name?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context), [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2026-12-13
- Message: Links must have discernible text
- HTML: `<a class="app-icon-link" href="https://en.wikipedia.org/wiki/Canada_goose"><i class="goose-icon"></i></a>`
- XPath: `.app-icon-link`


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

- axe failed on 1 page(s); its results are partial.
- ALFA failed on 1 page(s); its results are partial.
- Equal Access failed on 1 page(s); its results are partial.
- AccessLint failed on 1 page(s); its results are partial.
- Sa11y records rule identifiers only for failures, so a rule's execution is unknown unless it failed.
- Frame and shadow-root coverage is bounded by each engine's own traversal. Findings inside frames may be attributed to the frame element in the top document.

See the HTML report for the per-criterion coverage table and the manual assessment workspace.

## 🔗 Multi-engine evidence

Raw observations are never merged by this section. A correlated issue needs the same resolved target and a compatible failure mechanism.

- Raw engine observations: 2076
- Correlated issues (2+ engines, same resolved target): 23
- Verified cross-engine equivalents: 0
- Equivalent but version-mismatched mappings: 23
- Inferred equivalents (no ACT mapping): 0
- Single-engine findings: 7
- Related but distinct findings: 1
- Target disagreements: 4
- Not comparable (different test conditions): 0
- Insufficient evidence (unresolved target or unmapped rule): 1970

### Observations per page and engine

| Page | accesslint | alfa | axe | equalAccess | sa11y |
|:---|---:---:|---:|---:|---:|---:|
| https://mgifford.github.io/record-a-goose-sighting/steps/answers/ | 0 | 538 | 0 | 64 | 0 |
| https://mgifford.github.io/record-a-goose-sighting/lab/catalogue/ | 0 | 244 | 0 | 45 | 0 |
| https://mgifford.github.io/record-a-goose-sighting/resources/ | 0 | 144 | 0 | 6 | 1 |
| https://mgifford.github.io/record-a-goose-sighting/controls/ | 0 | 106 | 0 | 35 | 0 |
| https://mgifford.github.io/record-a-goose-sighting/blind-spots/ | 0 | 80 | 0 | 7 | 0 |
| https://mgifford.github.io/record-a-goose-sighting/lab/ | 0 | 71 | 0 | 3 | 0 |
| https://mgifford.github.io/record-a-goose-sighting/ | 0 | 38 | 0 | 9 | 0 |
| https://mgifford.github.io/record-a-goose-sighting/steps/end/ | 4 | 22 | 3 | 11 | 3 |
| https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/ | 3 | 16 | 3 | 12 | 3 |
| https://mgifford.github.io/record-a-goose-sighting/steps/start/ | 0 | 19 | 2 | 11 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/ | 2 | 10 | 2 | 14 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ | 3 | 17 | 2 | 5 | 1 |
| https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/ | 2 | 15 | 2 | 4 | 2 |
| https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/ | 0 | 10 | 4 | 11 | 0 |
| https://mgifford.github.io/record-a-goose-sighting/steps/worksheet/ | 0 | 16 | 0 | 8 | 0 |
| https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/ | 1 | 15 | 1 | 3 | 1 |
| https://mgifford.github.io/record-a-goose-sighting/steps/keyboard-practice/ | 0 | 12 | 0 | 9 | 0 |
| https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/ | 0 | 8 | 2 | 10 | 0 |
| https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced | 1 | 9 | 1 | 6 | 1 |
| https://mgifford.github.io/record-a-goose-sighting/hedgehog/ | 1 | 9 | 1 | 5 | 1 |
| https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial | 1 | 9 | 1 | 5 | 1 |
| https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/ | 0 | 8 | 2 | 7 | 0 |
| https://mgifford.github.io/record-a-goose-sighting/wombat/ | 1 | 9 | 1 | 5 | 1 |
| https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial | 1 | 9 | 1 | 5 | 1 |
| https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/ | 1 | 7 | 1 | 4 | 1 |

### Correlated findings

#### ACT 97a4e1 — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/

- Target: `dom:v1:8083378303a3d3bcaa6800bb6b17e5951fcd37e197369b7d8a4ee2f02531bdee:/html[1]/body[1]/main[1]/section[1]/button[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access, Sa11y
- ACT rules: 97a4e1
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r12` | `/html[1]/body[1]/main[1]/section[1]/button[1]` | xpath-absolute | `report.json#/results/31/alfa/failures/6` |
| AccessLint | `labels-and-names/button-name` | `#target` | css | `report.json#/results/31/accesslint/failures/0` |
| axe | `button-name` | `#target` | css | `report.json#/results/31/axe/failures/1` |
| Sa11y | `BTN_EMPTY` | `/html[1]/body[1]/main[1]/section[1]/button[1]` | xpath-absolute | `report.json#/results/31/sa11y/failures/0` |
| Equal Access | `input_label_exists` | `/html[1]/body[1]/main[1]/section[1]/button[1]` | xpath-absolute | `report.json#/results/31/equalAccess/failures/4` |

#### ACT 97a4e1 — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/

- Target: `dom:v1:b6c4c162ad9938a08c4878d15ffab7af8f2126e3fcfc103709af8c0418b8c759:/html[1]/body[1]/main[1]/section[1]/p[1]/button[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access, Sa11y
- ACT rules: 97a4e1
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r12` | `/html[1]/body[1]/main[1]/section[1]/p[1]/button[1]` | xpath-absolute | `report.json#/results/32/alfa/failures/5` |
| Sa11y | `BTN_EMPTY` | `/html[1]/body[1]/main[1]/section[1]/p[1]/button[1]` | xpath-absolute | `report.json#/results/32/sa11y/failures/0` |
| AccessLint | `labels-and-names/button-name` | `#unnamed-a` | css | `report.json#/results/32/accesslint/failures/0` |
| Equal Access | `input_label_exists` | `/html[1]/body[1]/main[1]/section[1]/p[1]/button[1]` | xpath-absolute | `report.json#/results/32/equalAccess/failures/3` |
| axe | `button-name` | `#unnamed-a` | css | `report.json#/results/32/axe/failures/0` |

#### ACT 97a4e1 — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/

- Target: `dom:v1:b6c4c162ad9938a08c4878d15ffab7af8f2126e3fcfc103709af8c0418b8c759:/html[1]/body[1]/main[1]/section[1]/p[1]/button[2]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access, Sa11y
- ACT rules: 97a4e1
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Sa11y | `BTN_EMPTY` | `/html[1]/body[1]/main[1]/section[1]/p[1]/button[2]` | xpath-absolute | `report.json#/results/32/sa11y/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r12` | `/html[1]/body[1]/main[1]/section[1]/p[1]/button[2]` | xpath-absolute | `report.json#/results/32/alfa/failures/6` |
| axe | `button-name` | `#unnamed-b` | css | `report.json#/results/32/axe/failures/1` |
| Equal Access | `input_label_exists` | `/html[1]/body[1]/main[1]/section[1]/p[1]/button[2]` | xpath-absolute | `report.json#/results/32/equalAccess/failures/5` |
| AccessLint | `labels-and-names/button-name` | `#unnamed-b` | css | `report.json#/results/32/accesslint/failures/1` |

#### ACT 97a4e1 — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/

- Target: `dom:v1:b6c4c162ad9938a08c4878d15ffab7af8f2126e3fcfc103709af8c0418b8c759:/html[1]/body[1]/main[1]/section[1]/p[1]/button[3]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access, Sa11y
- ACT rules: 97a4e1
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `labels-and-names/button-name` | `#unnamed-c` | css | `report.json#/results/32/accesslint/failures/2` |
| Equal Access | `input_label_exists` | `/html[1]/body[1]/main[1]/section[1]/p[1]/button[3]` | xpath-absolute | `report.json#/results/32/equalAccess/failures/7` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r12` | `/html[1]/body[1]/main[1]/section[1]/p[1]/button[3]` | xpath-absolute | `report.json#/results/32/alfa/failures/7` |
| axe | `button-name` | `#unnamed-c` | css | `report.json#/results/32/axe/failures/2` |
| Sa11y | `BTN_EMPTY` | `/html[1]/body[1]/main[1]/section[1]/p[1]/button[3]` | xpath-absolute | `report.json#/results/32/sa11y/failures/2` |

#### ACT 23a2a8 — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/single-image/

- Target: `dom:v1:583ee9e5f31f0a5c01c97a6a7514e6d2f5f97d167a4fcfd8353137d44e5f3015:/html[1]/body[1]/main[1]/section[1]/img[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access, Sa11y
- ACT rules: 23a2a8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `image-alt` | `#missing-alt` | css | `report.json#/results/30/axe/failures/0` |
| AccessLint | `text-alternatives/img-alt` | `#missing-alt` | css | `report.json#/results/30/accesslint/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r2` | `/html[1]/body[1]/main[1]/section[1]/img[1]` | xpath-absolute | `report.json#/results/30/alfa/failures/5` |
| Sa11y | `MISSING_ALT` | `/html[1]/body[1]/main[1]/section[1]/img[1]` | xpath-absolute | `report.json#/results/30/sa11y/failures/0` |
| Equal Access | `img_alt_valid` | `/html[1]/body[1]/main[1]/section[1]/img[1]` | xpath-absolute | `report.json#/results/30/equalAccess/failures/2` |

#### ACT 23a2a8 — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/

- Target: `dom:v1:5902db9591809f6ed9f1f3ca52802a9d437f206a602937e4aa7c9b424785f57a:/html[1]/body[1]/main[1]/section[1]/img[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access, Sa11y
- ACT rules: 23a2a8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Sa11y | `MISSING_ALT` | `/html[1]/body[1]/main[1]/section[1]/img[1]` | xpath-absolute | `report.json#/results/29/sa11y/failures/0` |
| AccessLint | `text-alternatives/img-alt` | `#missing-alt-a` | css | `report.json#/results/29/accesslint/failures/0` |
| axe | `image-alt` | `#missing-alt-a` | css | `report.json#/results/29/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r2` | `/html[1]/body[1]/main[1]/section[1]/img[1]` | xpath-absolute | `report.json#/results/29/alfa/failures/5` |
| Equal Access | `img_alt_valid` | `/html[1]/body[1]/main[1]/section[1]/img[1]` | xpath-absolute | `report.json#/results/29/equalAccess/failures/2` |

#### ACT 23a2a8 — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/

- Target: `dom:v1:5902db9591809f6ed9f1f3ca52802a9d437f206a602937e4aa7c9b424785f57a:/html[1]/body[1]/main[1]/section[1]/img[2]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access, Sa11y
- ACT rules: 23a2a8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `image-alt` | `#missing-alt-b` | css | `report.json#/results/29/axe/failures/1` |
| Sa11y | `MISSING_ALT` | `/html[1]/body[1]/main[1]/section[1]/img[2]` | xpath-absolute | `report.json#/results/29/sa11y/failures/1` |
| AccessLint | `text-alternatives/img-alt` | `#missing-alt-b` | css | `report.json#/results/29/accesslint/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r2` | `/html[1]/body[1]/main[1]/section[1]/img[2]` | xpath-absolute | `report.json#/results/29/alfa/failures/6` |
| Equal Access | `img_alt_valid` | `/html[1]/body[1]/main[1]/section[1]/img[2]` | xpath-absolute | `report.json#/results/29/equalAccess/failures/3` |

#### ACT 97a4e1 — https://mgifford.github.io/record-a-goose-sighting/lab/names/button-unnamed/

- Target: `dom:v1:f106beb7872548235adb453d8ab1db016e8fefe8939164cf64cee4a9382c5563:/html[1]/body[1]/main[1]/div[1]/button[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access, Sa11y
- ACT rules: 97a4e1
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `labels-and-names/button-name` | `#test-target` | css | `report.json#/results/15/accesslint/failures/0` |
| Equal Access | `input_label_exists` | `/html[1]/body[1]/main[1]/div[1]/button[1]` | xpath-absolute | `report.json#/results/15/equalAccess/failures/3` |
| axe | `button-name` | `#test-target` | css | `report.json#/results/15/axe/failures/0` |
| Sa11y | `BTN_EMPTY` | `/html[1]/body[1]/main[1]/div[1]/button[1]` | xpath-absolute | `report.json#/results/15/sa11y/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r12` | `/html[1]/body[1]/main[1]/div[1]/button[1]` | xpath-absolute | `report.json#/results/15/alfa/failures/2` |

#### ACT c487ae — https://mgifford.github.io/record-a-goose-sighting/lab/names/link-unnamed/

- Target: `dom:v1:70bf7a32e96c074b967a068503172a3ae17f576e4e2b89aeb98eda63523e47f1:/html[1]/body[1]/main[1]/section[1]/p[1]/a[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access, Sa11y
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `link-name` | `#target` | css | `report.json#/results/24/axe/failures/0` |
| Sa11y | `LINK_EMPTY` | `/html[1]/body[1]/main[1]/section[1]/p[1]/a[1]` | xpath-absolute | `report.json#/results/24/sa11y/failures/0` |
| Equal Access | `a_text_purpose` | `/html[1]/body[1]/main[1]/section[1]/p[1]/a[1]` | xpath-absolute | `report.json#/results/24/equalAccess/failures/2` |
| AccessLint | `navigable/link-name` | `#target` | css | `report.json#/results/24/accesslint/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r11` | `/html[1]/body[1]/main[1]/section[1]/p[1]/a[1]` | xpath-absolute | `report.json#/results/24/alfa/failures/0` |

#### ACT 23a2a8 — https://mgifford.github.io/record-a-goose-sighting/steps/end/

- Target: `dom:v1:e21669e848a8db8741bbadbbcaaefa716f0b4d0def62cd851f2e4cdbe78abd04:/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/img[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access, Sa11y
- ACT rules: 23a2a8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `text-alternatives/img-alt` | `#main-content &gt; div &gt; div &gt; img` | css | `report.json#/results/43/accesslint/failures/1` |
| Equal Access | `img_alt_valid` | `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/img[1]` | xpath-absolute | `report.json#/results/43/equalAccess/failures/8` |
| axe | `image-alt` | `.govuk-grid-column-two-thirds &gt; img` | css | `report.json#/results/43/axe/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r2` | `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/img[1]` | xpath-absolute | `report.json#/results/43/alfa/failures/5` |
| Sa11y | `MISSING_ALT` | `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/img[1]` | xpath-absolute | `report.json#/results/43/sa11y/failures/2` |

#### ACT 23a2a8 — https://mgifford.github.io/record-a-goose-sighting/steps/end/

- Target: `dom:v1:e21669e848a8db8741bbadbbcaaefa716f0b4d0def62cd851f2e4cdbe78abd04:/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]/img[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access, Sa11y
- ACT rules: 23a2a8
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `image-alt` | `.app-inline-flag` | css | `report.json#/results/43/axe/failures/0` |
| Sa11y | `MISSING_ALT` | `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]/img[1]` | xpath-absolute | `report.json#/results/43/sa11y/failures/1` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r2` | `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]/img[1]` | xpath-absolute | `report.json#/results/43/alfa/failures/4` |
| AccessLint | `text-alternatives/img-alt` | `#thank-you-count &gt; img` | css | `report.json#/results/43/accesslint/failures/0` |
| Equal Access | `img_alt_valid` | `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[2]/img[1]` | xpath-absolute | `report.json#/results/43/equalAccess/failures/7` |

#### ACT c487ae — https://mgifford.github.io/record-a-goose-sighting/steps/end/

- Target: `dom:v1:e21669e848a8db8741bbadbbcaaefa716f0b4d0def62cd851f2e4cdbe78abd04:/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[2]/p[1]/a[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access, Sa11y
- ACT rules: c487ae
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r11` | `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[2]/p[1]/a[1]` | xpath-absolute | `report.json#/results/43/alfa/failures/0` |
| Sa11y | `LINK_EMPTY_NO_LABEL` | `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[2]/p[1]/a[1]` | xpath-absolute | `report.json#/results/43/sa11y/failures/0` |
| AccessLint | `navigable/link-name` | `p &gt; a[href="https://en.wikipedia.org/wiki/Canada_goose"]` | css | `report.json#/results/43/accesslint/failures/3` |
| Equal Access | `a_text_purpose` | `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/div[2]/p[1]/a[1]` | xpath-absolute | `report.json#/results/43/equalAccess/failures/9` |
| axe | `link-name` | `.app-icon-link` | css | `report.json#/results/43/axe/failures/2` |

#### ACT 97a4e1 — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=initial

- Target: `dom:v1:64e8ce8f0aa7593af968172dd413afdd4c8383f6f2ff6723f3c1a07843c24c55:/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Sa11y
- ACT rules: 97a4e1
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r12` | `/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]` | xpath-absolute | `report.json#/results/16/alfa/failures/2` |
| AccessLint | `labels-and-names/button-name` | `#test-target` | css | `report.json#/results/16/accesslint/failures/0` |
| axe | `button-name` | `#test-target` | css | `report.json#/results/16/axe/failures/0` |
| Sa11y | `BTN_EMPTY` | `/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]` | xpath-absolute | `report.json#/results/16/sa11y/failures/0` |

#### ACT 97a4e1 — https://mgifford.github.io/record-a-goose-sighting/hedgehog/?state=replaced

- Target: `dom:v1:c7a6396f1b865d1e4e5fb6b1c042732d5635a07b2ca84e5eeec77fa2522b9b26:/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Sa11y
- ACT rules: 97a4e1
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Sa11y | `BTN_EMPTY` | `/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]` | xpath-absolute | `report.json#/results/37/sa11y/failures/0` |
| axe | `button-name` | `#test-target` | css | `report.json#/results/37/axe/failures/0` |
| AccessLint | `labels-and-names/button-name` | `#test-target` | css | `report.json#/results/37/accesslint/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r12` | `/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]` | xpath-absolute | `report.json#/results/37/alfa/failures/2` |

#### ACT 97a4e1 — https://mgifford.github.io/record-a-goose-sighting/hedgehog/

- Target: `dom:v1:64e8ce8f0aa7593af968172dd413afdd4c8383f6f2ff6723f3c1a07843c24c55:/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Sa11y
- ACT rules: 97a4e1
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `button-name` | `#test-target` | css | `report.json#/results/3/axe/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r12` | `/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]` | xpath-absolute | `report.json#/results/3/alfa/failures/2` |
| Sa11y | `BTN_EMPTY` | `/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]` | xpath-absolute | `report.json#/results/3/sa11y/failures/0` |
| AccessLint | `labels-and-names/button-name` | `#test-target` | css | `report.json#/results/3/accesslint/failures/0` |

#### ACT e086e5 — https://mgifford.github.io/record-a-goose-sighting/lab/names/field-unnamed/

- Target: `dom:v1:af0453d8a42588bfa3b72837c2a319e914e12554ef528ecfec61ef4bcc0ae918:/html[1]/body[1]/main[1]/section[1]/p[1]/input[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Equal Access
- ACT rules: e086e5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r8` | `/html[1]/body[1]/main[1]/section[1]/p[1]/input[1]` | xpath-absolute | `report.json#/results/26/alfa/failures/6` |
| AccessLint | `labels-and-names/form-label` | `#target` | css | `report.json#/results/26/accesslint/failures/0` |
| axe | `label` | `#target` | css | `report.json#/results/26/axe/failures/0` |
| Equal Access | `input_label_exists` | `/html[1]/body[1]/main[1]/section[1]/p[1]/input[1]` | xpath-absolute | `report.json#/results/26/equalAccess/failures/3` |

#### ACT 97a4e1 — https://mgifford.github.io/record-a-goose-sighting/wombat/?state=initial

- Target: `dom:v1:9d8725732d1b725f10a2b6f81bcb7835f4727b4bff30d44ead5eb85db3793adc:/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Sa11y
- ACT rules: 97a4e1
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `button-name` | `#test-target` | css | `report.json#/results/18/axe/failures/0` |
| Sa11y | `BTN_EMPTY` | `/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]` | xpath-absolute | `report.json#/results/18/sa11y/failures/0` |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r12` | `/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]` | xpath-absolute | `report.json#/results/18/alfa/failures/2` |
| AccessLint | `labels-and-names/button-name` | `#test-target` | css | `report.json#/results/18/accesslint/failures/0` |

#### ACT 97a4e1 — https://mgifford.github.io/record-a-goose-sighting/wombat/

- Target: `dom:v1:9d8725732d1b725f10a2b6f81bcb7835f4727b4bff30d44ead5eb85db3793adc:/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]` (resolved)
- Engines: AccessLint, ALFA, axe, Sa11y
- ACT rules: 97a4e1
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r12` | `/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]` | xpath-absolute | `report.json#/results/4/alfa/failures/2` |
| axe | `button-name` | `#test-target` | css | `report.json#/results/4/axe/failures/0` |
| AccessLint | `labels-and-names/button-name` | `#test-target` | css | `report.json#/results/4/accesslint/failures/0` |
| Sa11y | `BTN_EMPTY` | `/html[1]/body[1]/main[1]/div[1]/section[1]/button[1]` | xpath-absolute | `report.json#/results/4/sa11y/failures/0` |

#### ACT 674b10 — https://mgifford.github.io/record-a-goose-sighting/lab/aria/role-invalid/

- Target: `dom:v1:97a3225b3c69e993b5802364c30a1c4f64e2b2346f8aa22c5ef2e3a367eae0c8:/html[1]/body[1]/main[1]/div[1]/span[1]` (resolved)
- Engines: AccessLint, axe, Equal Access
- ACT rules: 674b10
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `aria/aria-roles` | `#test-target` | css | `report.json#/results/13/accesslint/failures/0` |
| axe | `aria-roles` | `#test-target` | css | `report.json#/results/13/axe/failures/0` |
| Equal Access | `aria_role_allowed` | `/html[1]/body[1]/main[1]/div[1]/span[1]` | xpath-absolute | `report.json#/results/13/equalAccess/failures/2` |

#### ACT 674b10 — https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/

- Target: `dom:v1:8083378303a3d3bcaa6800bb6b17e5951fcd37e197369b7d8a4ee2f02531bdee:/html[1]/body[1]/main[1]/section[1]/button[1]` (resolved)
- Engines: AccessLint, axe, Equal Access
- ACT rules: 674b10
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `aria_role_allowed` | `/html[1]/body[1]/main[1]/section[1]/button[1]` | xpath-absolute | `report.json#/results/31/equalAccess/failures/2` |
| AccessLint | `aria/aria-roles` | `#target` | css | `report.json#/results/31/accesslint/failures/1` |
| axe | `aria-roles` | `#target` | css | `report.json#/results/31/axe/failures/0` |

#### ACT 2779a5 — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/

- Target: `dom:v1:a662fa22ed0b9195e285df970f48348679644fc331b3c1ab87451afe004e3d70:/html[1]` (resolved)
- Engines: AccessLint, axe, Equal Access
- ACT rules: 2779a5
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- Mapped to this ACT rule but silent on this target: Sa11y. Silence is not a pass.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| Equal Access | `page_title_exists` | `/html[1]` | xpath-absolute | `report.json#/results/42/equalAccess/failures/0` |
| axe | `document-title` | `html` | css | `report.json#/results/42/axe/failures/1` |
| AccessLint | `navigable/document-title` | `html` | css | `report.json#/results/42/accesslint/failures/1` |

#### ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/

- Target: `dom:v1:a662fa22ed0b9195e285df970f48348679644fc331b3c1ab87451afe004e3d70:/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/form[1]/div[1]/fieldset[1]/div[1]` (resolved)
- Engines: AccessLint, axe, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| axe | `color-contrast` | `#geese-liked-hint` | css | `report.json#/results/42/axe/failures/0` |
| AccessLint | `distinguishable/color-contrast` | `#geese-liked-hint` | css | `report.json#/results/42/accesslint/failures/0` |
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/form[1]/div[1]/fieldset[1]/div[1]` | xpath-absolute | `report.json#/results/42/equalAccess/failures/10` |

#### ACT afw4f7 — https://mgifford.github.io/record-a-goose-sighting/steps/end/

- Target: `dom:v1:e21669e848a8db8741bbadbbcaaefa716f0b4d0def62cd851f2e4cdbe78abd04:/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[10]` (resolved)
- Engines: AccessLint, Equal Access
- ACT rules: afw4f7
- Mapping status: act-verified-different-version
- Correlation rationale: Two or more engines reported the same failure mechanism on the same resolved DOM target under the same test conditions. Every participating engine rule has an ACT mapping, but at least one was published for a different engine version.
- No comparable rule: Sa11y.

| Engine | Native rule | Locator | Resolution | Raw evidence |
|---|---|---|---|---|
| AccessLint | `distinguishable/color-contrast` | `#goose-whisper` | css | `report.json#/results/43/accesslint/failures/2` |
| Equal Access | `text_contrast_sufficient` | `/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/p[10]` | xpath-absolute | `report.json#/results/43/equalAccess/failures/10` |

### Single-engine findings

One engine reported each of these on a target no other engine reported at the same time. Silence is not a pass; these are review candidates, not confirmed misses.

- ACT 97a4e1 — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/
  - Target: `dom:v1:f483e9a86a41d1714683c8678a2609a4b51ce94733d7feb28091ad42afa50180:/html[1]/body[1]/main[1]/div[1]/iframe[2]`
  - Only engine: axe (button-name)
  - Mapped to the same ACT rule but silent here: Sa11y — a candidate for review.
  - Frame-scoped: reported inside a nested document (iframe[src$="second.html"] &gt; #target). Other engines may not scan frames, so their silence is not a missed detection.
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/steps/start/
  - Target: `dom:v1:dd752c1ae42c4b418c72a82f985a869d2a6a33fa98dd6e3eb7b66e33512afea0:/html[1]/body[1]/div[1]/main[1]/div[1]/div[2]/aside[1]/nav[1]/ul[1]/li[2]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 97a4e1 — https://mgifford.github.io/record-a-goose-sighting/lab/frames/nested-frame/
  - Target: `dom:v1:e9702f8e50c4aa9cf3c73176db3055f3060e5aef2530122357418f55a8018957:/html[1]/body[1]/main[1]/iframe[1]`
  - Only engine: axe (button-name)
  - Mapped to the same ACT rule but silent here: Sa11y — a candidate for review.
  - Frame-scoped: reported inside a nested document (iframe &gt; iframe &gt; #target). Other engines may not scan frames, so their silence is not a missed detection.
- ACT 97a4e1 — https://mgifford.github.io/record-a-goose-sighting/lab/interaction/reveal-target/
  - Target: `dom:v1:929be598022fbee18635114b9d5b54eeac03783e53f869dc99bd5ee097fa357d:/html[1]/body[1]/main[1]/section[1]/div[1]/button[1]`
  - Only engine: Sa11y (BTN_EMPTY)
- ACT 5effbb — https://mgifford.github.io/record-a-goose-sighting/resources/
  - Target: `dom:v1:98b78e2467c5b634bbaecd2f232ba44bc60045671da638b4add7ca84bb4ace4c:/html[1]/body[1]/div[1]/main[1]/div[1]/div[1]/section[1]/p[5]/a[1]`
  - Only engine: Sa11y (LINK_STOPWORD)
- ACT 97a4e1 — https://mgifford.github.io/record-a-goose-sighting/lab/frames/single-frame/
  - Target: `dom:v1:73ca2aa52f2fb7859228ce9b9fb205e63509ed97ca0d81de81de064ef83fc157:/html[1]/body[1]/main[1]/iframe[1]`
  - Only engine: axe (button-name)
  - Mapped to the same ACT rule but silent here: Sa11y — a candidate for review.
  - Frame-scoped: reported inside a nested document (iframe &gt; #target). Other engines may not scan frames, so their silence is not a missed detection.
- ACT 97a4e1 — https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/
  - Target: `dom:v1:f483e9a86a41d1714683c8678a2609a4b51ce94733d7feb28091ad42afa50180:/html[1]/body[1]/main[1]/div[1]/iframe[1]`
  - Only engine: axe (button-name)
  - Mapped to the same ACT rule but silent here: Sa11y — a candidate for review.
  - Frame-scoped: reported inside a nested document (iframe[src$="first.html"] &gt; #target). Other engines may not scan frames, so their silence is not a missed detection.

### Native rules without an ACT mapping

These rules cannot be compared across engines yet. An engine that stays silent on an unmapped rule is not evidence that it passed.

| Engine | Native rule | Observations |
|---|---|---:|
| ALFA | `https://alfa.siteimprove.com/rules/sia-r66` | 878 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r73` | 451 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r111` | 232 |
| Equal Access | `style_focus_visible` | 64 |
| Equal Access | `text_quoted_correctly` | 51 |
| Equal Access | `style_color_misuse` | 49 |
| Equal Access | `style_highcontrast_visible` | 49 |
| Equal Access | `aria_article_label_unique` | 48 |
| Equal Access | `text_sensory_misuse` | 36 |
| Equal Access | `element_attribute_deprecated` | 18 |
| Equal Access | `aria_role_redundant` | 11 |
| Equal Access | `element_tabbable_unobscured` | 9 |
| Equal Access | `aria_main_label_visible` | 8 |
| Equal Access | `text_block_heading` | 6 |
| ALFA | `https://alfa.siteimprove.com/rules/sia-r57` | 5 |
| … | 20 more engine/rule pairs | |

### Target disagreements

- act:97a4e1 on https://mgifford.github.io/record-a-goose-sighting/lab/frames/two-frames/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:23a2a8 on https://mgifford.github.io/record-a-goose-sighting/steps/end/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:23a2a8 on https://mgifford.github.io/record-a-goose-sighting/lab/correlation/two-images/: 2 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.
- act:97a4e1 on https://mgifford.github.io/record-a-goose-sighting/lab/correlation/repeated-controls/: 3 distinct targets. Engines reported the same failure mechanism on different elements; equivalence is not claimed.

### Related but distinct

- https://mgifford.github.io/record-a-goose-sighting/lab/correlation/multiple-rules-one-target/ — act:674b10 + act:97a4e1 (Distinct failure mechanisms on one target. Shown as related, never merged.)

## 🧪 ACT rule coverage

Grouped by W3C ACT rule, so engines can be compared on the same test. An engine that reports nothing is silent, not passing; single-engine findings are candidates for either a false positive or a missed detection and need review. Findings include observations whose target could not be resolved; the target count includes only resolved targets.

### [97a4e1 — Button has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/97a4e1/)

- W3C ACT rule: [97a4e1](https://www.w3.org/WAI/standards-guidelines/act/rules/97a4e1/)
- WCAG: 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, alfa, equalAccess, accesslint, sa11y
- Findings: 59 across 14 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-command-name` (verified), `button-name` (verified) | 14 |
| alfa | `sia-r12` (verified) | 14 |
| equalAccess | `input_label_exists` (verified) | 10 |
| accesslint | `labels-and-names/button-name` (verified) | 10 |
| sa11y | `BTN_EMPTY` (verified), `BTN_EMPTY_LABELLEDBY` (verified) | 11 |

### [23a2a8 — Image has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/23a2a8/)

- W3C ACT rule: [23a2a8](https://www.w3.org/WAI/standards-guidelines/act/rules/23a2a8/) (proposed)
- WCAG: 1.1.1
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, alfa, equalAccess, accesslint, sa11y
- Findings: 25 across 5 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `image-alt` (verified), `role-img-alt` (verified) | 5 |
| alfa | `sia-r2` (verified) | 5 |
| equalAccess | `img_alt_valid` (verified) | 5 |
| accesslint | `text-alternatives/img-alt` (verified) | 5 |
| sa11y | `ALT_UNPRONOUNCEABLE` (verified), `LINK_ALT_UNPRONOUNCEABLE` (verified), `MISSING_ALT` (verified), `MISSING_ALT_LINK` (verified), `MISSING_ALT_LINK_HAS_TEXT` (verified) | 5 |

### [674b10 — Role attribute has valid value](https://www.w3.org/WAI/standards-guidelines/act/rules/674b10/)

- W3C ACT rule: [674b10](https://www.w3.org/WAI/standards-guidelines/act/rules/674b10/)
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: axe, alfa, equalAccess, accesslint
- Findings: 18 across 2 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-roles` (verified) | 4 |
| alfa | `sia-r110` (verified), `sia-r21` (verified) | 8 |
| equalAccess | `aria_role_allowed` (verified) | 4 |
| accesslint | `aria/aria-roles` (verified) | 2 |

### [m6b1q3 — Menuitem has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/m6b1q3/)

- W3C ACT rule: [m6b1q3](https://www.w3.org/WAI/standards-guidelines/act/rules/m6b1q3/)
- WCAG: 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: axe
- Findings: 14 across 12 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `button-name` (verified) | 14 |
| alfa | `sia-r94` (verified) | 0 |
| equalAccess | `aria_widget_labelled` (verified) | 0 |
| accesslint | `labels-and-names/aria-command-name` (verified) | 0 |

### [e086e5 — Form field has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/e086e5/)

- W3C ACT rule: [e086e5](https://www.w3.org/WAI/standards-guidelines/act/rules/e086e5/)
- WCAG: 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint
- Engines reporting: axe, alfa, equalAccess, accesslint
- Findings: 13 across 6 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `aria-input-field-name` (verified), `label` (verified), `select-name` (verified) | 1 |
| alfa | `sia-r8` (verified) | 1 |
| equalAccess | `input_label_exists` (verified) | 10 |
| accesslint | `labels-and-names/form-label` (verified) | 1 |

### [c487ae — Link has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/c487ae/)

- W3C ACT rule: [c487ae](https://www.w3.org/WAI/standards-guidelines/act/rules/c487ae/) (proposed)
- WCAG: 1.1.1, 2.4.4, 4.1.2
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe, alfa, equalAccess, accesslint, sa11y
- Findings: 10 across 2 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `area-alt` (verified), `link-name` (verified) | 2 |
| alfa | `sia-r11` (verified) | 2 |
| equalAccess | `a_text_purpose` (verified) | 2 |
| accesslint | `navigable/link-name` (verified) | 2 |
| sa11y | `LINK_EMPTY` (verified), `LINK_EMPTY_LABELLEDBY` (verified), `LINK_EMPTY_NO_LABEL` (verified), `LINK_IMAGE_NO_ALT_TEXT` (verified), `LINK_UNPRONOUNCEABLE` (verified) | 2 |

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

### [afw4f7 — Text has minimum contrast](https://www.w3.org/WAI/standards-guidelines/act/rules/afw4f7/)

- W3C ACT rule: [afw4f7](https://www.w3.org/WAI/standards-guidelines/act/rules/afw4f7/) (proposed)
- WCAG: 1.4.3
- Engines mapped: axe, equalAccess, accesslint
- Engines reporting: axe, equalAccess, accesslint
- Findings: 5 across 2 resolved target(s)
- Coverage: multiple-engines

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `color-contrast` (verified) | 1 |
| equalAccess | `text_contrast_sufficient` (verified) | 2 |
| accesslint | `distinguishable/color-contrast` (verified) | 2 |

### [5effbb — Link in context is descriptive](https://www.w3.org/WAI/standards-guidelines/act/rules/5effbb/)

- W3C ACT rule: [5effbb](https://www.w3.org/WAI/standards-guidelines/act/rules/5effbb/) (proposed)
- WCAG: 2.4.4
- Engines mapped: sa11y
- Engines reporting: sa11y
- Findings: 2 across 2 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| sa11y | `LINK_STOPWORD` (verified) | 2 |

### [09o5cg — Text has enhanced contrast](https://www.w3.org/WAI/standards-guidelines/act/rules/09o5cg/)

- W3C ACT rule: [09o5cg](https://www.w3.org/WAI/standards-guidelines/act/rules/09o5cg/) (proposed)
- WCAG: 1.4.6
- Engines mapped: axe, accesslint
- Engines reporting: axe
- Findings: 1 across 1 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `color-contrast` (verified), `color-contrast-enhanced` (verified) | 1 |
| accesslint | `distinguishable/color-contrast-enhanced` (verified) | 0 |

## 🕓 Changes since the previous comparable run

- Comparability: comparable-with-unknown-conditions
- Condition uncertainty: one execution has no recorded scan context
- Condition uncertainty: engine versions are not recorded in both executions

- Previous correlated issues: 20
- Current correlated issues: 23
- Persisting: 17
- Changed evidence (same page element, document changed): 3
- Newly observed: 3
- Not observed in this run: 0 (this is not the same as fixed)

### Same element, changed evidence

- act:23a2a8 — https://mgifford.github.io/record-a-goose-sighting/steps/end/: source-page-change
- act:2779a5 — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/: source-page-change
- act:afw4f7 — https://mgifford.github.io/record-a-goose-sighting/steps/geese-liked/: source-page-change
