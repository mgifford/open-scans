# Scan Report: https://mgs.md.gov/

- Issue: https://github.com/mgifford/open-scans/issues/599
- Submitted by: mgifford
- Scanned at: 2027-01-01T06:00:03.251Z
- Engines requested: axe, ALFA
- Engines executed: axe, ALFA
- Observed engine versions: axe 4.14.1, ALFA 0.84.5
## What these findings are

Automated findings are potential accessibility issues, not a complete assessment of WCAG conformance.
More reported findings do not necessarily indicate better testing. Some findings require human review,
and some may be advisories or incorrect results.

- Engine observations: 282
- Unique reported occurrences: 282
- Unique remediation opportunities: 12
- Reported potential failures: 282
- Advisories: 0
- Findings needing review: 0
- Unresolved observations: 267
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

- Scan duration: 9.0 minutes
- Total URLs submitted: 30
- Accepted public URLs: 30
- Rejected URLs: 0
- 🎨 **Accessibility personalization (CSS media queries):**
  - 🌙 Dark mode: None of the scanned URLs support `prefers-color-scheme: dark`
  - ⚡ Reduced motion: None of the scanned URLs support `prefers-reduced-motion: reduce`
  - 🔍 High contrast: None of the scanned URLs support `prefers-contrast: more`
  - 🖥️ Forced colors: None of the scanned URLs support `forced-colors: active`
  - 🪟 Reduced transparency: None of the scanned URLs support `prefers-reduced-transparency: reduce`
- ALFA outcomes: 2010 passed, 60 failed, 30 cantTell, 1680 inapplicable
- axe outcomes: 11339 passed, 222 failed, 628 cantTell, 1605 inapplicable
- Equal Access outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- AccessLint outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 cantTell, 0 inapplicable
- Sa11y outcomes: 0 passed, 0 failed (0 unique, 0 duplicate), 0 warnings, 0 cantTell, 0 inapplicable
- Reflow risk outcomes (WCAG 1.4.10, indicator only — not a conformance verdict): 2 failed, 0 potential, 28 passed, 0 cantTell, 0 not executed
- Semantica11y outcomes (semantic HTML/ARIA suggestions, kept separate from WCAG violation counts): 40 errors, 52 warnings, 22 suggestions, 0 not executed
- Repeated observations within one engine: 0 (never merged across engines)
- Raw engine observations retained: 282
- Observations with unresolved or ambiguous targets: 2
- Correlated issues (2+ engines, same resolved target): 0 (0 ACT-verified, 0 inferred)
- Single-engine findings: 15; target disagreements: 0
- Related but distinct: 0; not comparable: 0

## 🔄 Changes Since Last Scan

- 🆕 **394 new unique issue(s)** detected for the first time in this scan

### 🆕 New Issues

- **A11Y-13e8a4a3** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/
- **A11Y-e3280e40** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/
- **A11Y-1c513287** `wcag:wcag131|light` (axe) — https://mgs.md.gov/
- **A11Y-469e8127** `wcag:wcag258|light` (axe) — https://mgs.md.gov/
- **A11Y-785cfede** `wcag:wcag258|light` (axe) — https://mgs.md.gov/
- **A11Y-c6faeeb5** `wcag:wcag258|light` (axe) — https://mgs.md.gov/
- **A11Y-73a67205** `wcag:wcag258|light` (axe) — https://mgs.md.gov/
- **A11Y-77cb705d** `wcag:wcag258|light` (axe) — https://mgs.md.gov/
- **A11Y-06de1ae2** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/
- **A11Y-c9f6fbb4** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/
- **A11Y-546f4056** `rule:aria-landmarks|light` (semantica11y) — https://mgs.md.gov/
- **A11Y-b9d707c6** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/
- **A11Y-9e67a8e8** `rule:aria-actions|light` (semantica11y) — https://mgs.md.gov/
- **A11Y-95a5810c** `rule:aria-actions|light` (semantica11y) — https://mgs.md.gov/
- **A11Y-f4b6a496** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/
- **A11Y-d5161a94** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/
- **A11Y-8bc0bce5** `rule:heading-order|light` (axe) — https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html
- **A11Y-b94204e6** `wcag:wcag111|light` (axe) — https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html
- **A11Y-f3dbea42** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html
- **A11Y-3a59bbe6** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html
- **A11Y-cad9d47b** `rule:region|light` (axe) — https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html
- **A11Y-4a625614** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html
- **A11Y-d85d03f7** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html
- **A11Y-eef51609** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html
- **A11Y-6aa5e7e9** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html
- **A11Y-8eca9604** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html
- **A11Y-84830dfe** `rule:heading-hierarchy|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html
- **A11Y-7e086336** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html
- **A11Y-f5849c31** `rule:image-alt|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html
- **A11Y-f044118e** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html
- **A11Y-4e1eb4ab** `rule:heading-order|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html
- **A11Y-af2bdfdf** `wcag:wcag111|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html
- **A11Y-cea3eab2** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html
- **A11Y-871b0283** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html
- **A11Y-a3126497** `rule:region|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html
- **A11Y-adcb3d30** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html
- **A11Y-61de7841** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html
- **A11Y-745c91c9** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html
- **A11Y-87379594** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html
- **A11Y-183d3587** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html
- **A11Y-0d0274de** `rule:heading-hierarchy|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html
- **A11Y-cef348d4** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html
- **A11Y-23338272** `rule:image-alt|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html
- **A11Y-1c2e506f** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html
- **A11Y-1c59490b** `rule:heading-order|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html
- **A11Y-0d1c541e** `wcag:wcag111|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html
- **A11Y-d2015fc4** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html
- **A11Y-2099f871** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html
- **A11Y-84a58d0b** `rule:region|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html
- **A11Y-cb9b9d53** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html
- **A11Y-8aa300e8** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html
- **A11Y-247638e5** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html
- **A11Y-79fd1320** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html
- **A11Y-50193979** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html
- **A11Y-3305bf96** `rule:heading-hierarchy|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html
- **A11Y-b7b7ef4a** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html
- **A11Y-773a43b8** `rule:image-alt|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html
- **A11Y-e6acdf41** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html
- **A11Y-7dd73a5b** `rule:heading-order|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html
- **A11Y-1d0e82d4** `wcag:wcag111|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html
- **A11Y-6cc4dddb** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html
- **A11Y-ee9cf32e** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html
- **A11Y-d80aabac** `rule:region|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html
- **A11Y-85de0d98** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html
- **A11Y-e85bfcc4** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html
- **A11Y-35feaaf2** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html
- **A11Y-942e858b** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html
- **A11Y-b968c66e** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html
- **A11Y-b266f22e** `rule:heading-hierarchy|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html
- **A11Y-2e5d0835** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html
- **A11Y-81184120** `rule:image-alt|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html
- **A11Y-4474afbc** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html
- **A11Y-45cec0c5** `rule:heading-order|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_82.html
- **A11Y-5765d4b9** `wcag:wcag111|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_82.html
- **A11Y-35776f30** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_82.html
- **A11Y-4aa8050f** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_82.html
- **A11Y-19f85af7** `rule:region|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_82.html
- **A11Y-03ea4b9b** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_82.html
- **A11Y-9a4e9e05** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_82.html
- **A11Y-7f74adeb** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/publications/report_pages/RI_82.html
- **A11Y-e0a6039d** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/publications/report_pages/RI_82.html
- **A11Y-108fb3f0** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_82.html
- **A11Y-0f01b95d** `rule:heading-hierarchy|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_82.html
- **A11Y-a24d7ba8** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_82.html
- **A11Y-b91b339e** `rule:image-alt|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_82.html
- **A11Y-faf19f9a** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_82.html
- **A11Y-bf20bf2c** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_83.html
- **A11Y-e67a559a** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_83.html
- **A11Y-2ca518c5** `rule:region|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_83.html
- **A11Y-4228bd2c** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_83.html
- **A11Y-97a4e427** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_83.html
- **A11Y-14494aea** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/publications/report_pages/RI_83.html
- **A11Y-1222a4b1** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/publications/report_pages/RI_83.html
- **A11Y-91c783ac** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_83.html
- **A11Y-d6fd60f0** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_83.html
- **A11Y-064bb4ed** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_83.html
- **A11Y-479651dc** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_85.html
- **A11Y-e5f724cf** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_85.html
- **A11Y-6f8e7b12** `rule:region|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_85.html
- **A11Y-5320ed6f** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_85.html
- **A11Y-a8d38c8e** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_85.html
- **A11Y-8b6c4b26** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/publications/report_pages/RI_85.html
- **A11Y-0736baf2** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/publications/report_pages/RI_85.html
- **A11Y-d6f66f2d** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_85.html
- **A11Y-6ee3eb90** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_85.html
- **A11Y-9e4a3b2f** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_85.html
- **A11Y-1b956a86** `rule:heading-order|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_86.html
- **A11Y-38ca363e** `wcag:wcag111|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_86.html
- **A11Y-c91e0389** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_86.html
- **A11Y-c823504b** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_86.html
- **A11Y-97009623** `rule:region|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_86.html
- **A11Y-2f1d9462** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_86.html
- **A11Y-5c3a2d43** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_86.html
- **A11Y-6767c022** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/publications/report_pages/RI_86.html
- **A11Y-25a16047** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/publications/report_pages/RI_86.html
- **A11Y-349059f6** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_86.html
- **A11Y-36e482fa** `rule:heading-hierarchy|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_86.html
- **A11Y-6541b7a9** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_86.html
- **A11Y-97b6f978** `rule:image-alt|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_86.html
- **A11Y-167ff070** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_86.html
- **A11Y-4fd47b14** `rule:heading-order|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_87.html
- **A11Y-24d20f92** `wcag:wcag111|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_87.html
- **A11Y-293e518a** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_87.html
- **A11Y-32817507** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_87.html
- **A11Y-e4c0af2e** `rule:region|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_87.html
- **A11Y-7c2a0640** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_87.html
- **A11Y-2234ea39** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_87.html
- **A11Y-df730f74** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/publications/report_pages/RI_87.html
- **A11Y-da3f8b8d** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/publications/report_pages/RI_87.html
- **A11Y-8ae3fcab** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_87.html
- **A11Y-7ae97c12** `rule:heading-hierarchy|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_87.html
- **A11Y-5f9a059a** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_87.html
- **A11Y-945da844** `rule:image-alt|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_87.html
- **A11Y-2f239941** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_87.html
- **A11Y-822a9972** `rule:heading-order|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_88.html
- **A11Y-4711e54b** `wcag:wcag111|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_88.html
- **A11Y-9def2b8d** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_88.html
- **A11Y-ce170c32** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_88.html
- **A11Y-3dc7e82b** `rule:region|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_88.html
- **A11Y-f58cd8c3** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_88.html
- **A11Y-ae330160** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_88.html
- **A11Y-9b4e1429** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/publications/report_pages/RI_88.html
- **A11Y-fac6d2fd** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/publications/report_pages/RI_88.html
- **A11Y-d8d9785d** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_88.html
- **A11Y-e50d616e** `rule:heading-hierarchy|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_88.html
- **A11Y-e46de7b8** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_88.html
- **A11Y-7afb381b** `rule:image-alt|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_88.html
- **A11Y-4c9353e6** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_88.html
- **A11Y-186e1f7a** `rule:heading-order|light` (axe) — https://mgs.md.gov/about/about_mgs_website.html
- **A11Y-eb93be78** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/about/about_mgs_website.html
- **A11Y-7af4ea2d** `wcag:wcag258|light` (axe) — https://mgs.md.gov/about/about_mgs_website.html
- **A11Y-44410ecf** `wcag:wcag258|light` (axe) — https://mgs.md.gov/about/about_mgs_website.html
- **A11Y-be1ddd3e** `wcag:wcag258|light` (axe) — https://mgs.md.gov/about/about_mgs_website.html
- **A11Y-f14c4e5d** `wcag:wcag258|light` (axe) — https://mgs.md.gov/about/about_mgs_website.html
- **A11Y-a6f3bd2d** `wcag:wcag258|light` (axe) — https://mgs.md.gov/about/about_mgs_website.html
- **A11Y-feaa4a66** `wcag:wcag258|light` (axe) — https://mgs.md.gov/about/about_mgs_website.html
- **A11Y-87b1f030** `wcag:wcag258|light` (axe) — https://mgs.md.gov/about/about_mgs_website.html
- **A11Y-f015e586** `wcag:wcag258|light` (axe) — https://mgs.md.gov/about/about_mgs_website.html
- **A11Y-9627de2d** `wcag:wcag258|light` (axe) — https://mgs.md.gov/about/about_mgs_website.html
- **A11Y-094e44d0** `wcag:wcag258|light` (axe) — https://mgs.md.gov/about/about_mgs_website.html
- **A11Y-b75bdf3e** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/about/about_mgs_website.html
- **A11Y-c7d5f1c6** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/about/about_mgs_website.html
- **A11Y-3d7aee89** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/about/about_mgs_website.html
- **A11Y-c1057daf** `rule:heading-hierarchy|light` (semantica11y) — https://mgs.md.gov/about/about_mgs_website.html
- **A11Y-498da9c7** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/about/about_mgs_website.html
- **A11Y-233f1a9d** `wcag:wcag412|light` (axe) — https://mgs.md.gov/about/contact.html
- **A11Y-fca0238e** `wcag:wcag412|light` (axe) — https://mgs.md.gov/about/contact.html
- **A11Y-1d440668** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/about/contact.html
- **A11Y-b6b318ca** `wcag:wcag131|light` (axe) — https://mgs.md.gov/about/contact.html
- **A11Y-320a3588** `wcag:wcag131|light` (axe) — https://mgs.md.gov/about/contact.html
- **A11Y-f3a1eb66** `wcag:wcag258|light` (axe) — https://mgs.md.gov/about/contact.html
- **A11Y-32d792e8** `wcag:wcag258|light` (axe) — https://mgs.md.gov/about/contact.html
- **A11Y-d353908d** `wcag:wcag258|light` (axe) — https://mgs.md.gov/about/contact.html
- **A11Y-2bf9ef43** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/about/contact.html
- **A11Y-625146f8** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/about/contact.html
- **A11Y-d648c78a** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/about/contact.html
- **A11Y-6b26e6b0** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/about/contact.html
- **A11Y-60d7d8d3** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/about/index.html
- **A11Y-22ad4cdf** `wcag:wcag258|light` (axe) — https://mgs.md.gov/about/index.html
- **A11Y-a86adfa9** `wcag:wcag258|light` (axe) — https://mgs.md.gov/about/index.html
- **A11Y-5428f055** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/about/index.html
- **A11Y-58edddab** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/about/index.html
- **A11Y-3729d341** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/about/index.html
- **A11Y-41961675** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/about/index.html
- **A11Y-925e7496** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/educational_resources.html
- **A11Y-5c8087d6** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/educational_resources.html
- **A11Y-ec6f1443** `wcag:wcag141|light` (axe) — https://mgs.md.gov/educational_resources.html
- **A11Y-2ff8bbf5** `wcag:wcag141|light` (axe) — https://mgs.md.gov/educational_resources.html
- **A11Y-e56e6cd3** `wcag:wcag141|light` (axe) — https://mgs.md.gov/educational_resources.html
- **A11Y-b0d8f73a** `wcag:wcag141|light` (axe) — https://mgs.md.gov/educational_resources.html
- **A11Y-84b8e142** `wcag:wcag141|light` (axe) — https://mgs.md.gov/educational_resources.html
- **A11Y-0a6a116a** `wcag:wcag141|light` (axe) — https://mgs.md.gov/educational_resources.html
- **A11Y-e8d1eb82** `rule:region|light` (axe) — https://mgs.md.gov/educational_resources.html
- **A11Y-51d57ecd** `wcag:wcag258|light` (axe) — https://mgs.md.gov/educational_resources.html
- **A11Y-f69e9224** `wcag:wcag258|light` (axe) — https://mgs.md.gov/educational_resources.html
- **A11Y-d8be4781** `wcag:wcag258|light` (axe) — https://mgs.md.gov/educational_resources.html
- **A11Y-f7579c17** `wcag:wcag258|light` (axe) — https://mgs.md.gov/educational_resources.html
- **A11Y-43ba8cd2** `wcag:wcag258|light` (axe) — https://mgs.md.gov/educational_resources.html
- **A11Y-2cc40726** `wcag:wcag258|light` (axe) — https://mgs.md.gov/educational_resources.html
- **A11Y-3442b215** `wcag:wcag258|light` (axe) — https://mgs.md.gov/educational_resources.html
- **A11Y-01b6e700** `wcag:wcag258|light` (axe) — https://mgs.md.gov/educational_resources.html
- **A11Y-db1e1855** `wcag:wcag258|light` (axe) — https://mgs.md.gov/educational_resources.html
- **A11Y-b46821a6** `wcag:wcag258|light` (axe) — https://mgs.md.gov/educational_resources.html
- **A11Y-9ff3796b** `wcag:wcag258|light` (axe) — https://mgs.md.gov/educational_resources.html
- **A11Y-e1bcc9c6** `wcag:wcag258|light` (axe) — https://mgs.md.gov/educational_resources.html
- **A11Y-5ca15864** `wcag:wcag258|light` (axe) — https://mgs.md.gov/educational_resources.html
- **A11Y-b83bcb79** `wcag:wcag258|light` (axe) — https://mgs.md.gov/educational_resources.html
- **A11Y-fda68017** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/educational_resources.html
- **A11Y-b49d4e5b** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/educational_resources.html
- **A11Y-25390027** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/educational_resources.html
- **A11Y-a2716325** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/educational_resources.html
- **A11Y-2731d35e** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/educational_resources.html
- **A11Y-4356ca87** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/index.html
- **A11Y-f31ac527** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/index.html
- **A11Y-1b879ddf** `wcag:wcag131|light` (axe) — https://mgs.md.gov/index.html
- **A11Y-162b9cc8** `wcag:wcag258|light` (axe) — https://mgs.md.gov/index.html
- **A11Y-edc674fa** `wcag:wcag258|light` (axe) — https://mgs.md.gov/index.html
- **A11Y-0c482ff2** `wcag:wcag258|light` (axe) — https://mgs.md.gov/index.html
- **A11Y-167f6bfa** `wcag:wcag258|light` (axe) — https://mgs.md.gov/index.html
- **A11Y-1ac4114b** `wcag:wcag258|light` (axe) — https://mgs.md.gov/index.html
- **A11Y-c109f9ac** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/index.html
- **A11Y-bf77909f** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/index.html
- **A11Y-252eb50b** `rule:aria-landmarks|light` (semantica11y) — https://mgs.md.gov/index.html
- **A11Y-498c17ac** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/index.html
- **A11Y-9010ebed** `rule:aria-actions|light` (semantica11y) — https://mgs.md.gov/index.html
- **A11Y-eb0fe243** `rule:aria-actions|light` (semantica11y) — https://mgs.md.gov/index.html
- **A11Y-8b541883** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/index.html
- **A11Y-39f98025** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/index.html
- **A11Y-8bc66db1** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/site_map.html
- **A11Y-d28eddce** `wcag:wcag131|light` (axe) — https://mgs.md.gov/site_map.html
- **A11Y-91685fb4** `wcag:wcag131|light` (axe) — https://mgs.md.gov/site_map.html
- **A11Y-6176e836** `wcag:wcag131|light` (axe) — https://mgs.md.gov/site_map.html
- **A11Y-403333c9** `wcag:wcag131|light` (axe) — https://mgs.md.gov/site_map.html
- **A11Y-e32fd1ef** `wcag:wcag131|light` (axe) — https://mgs.md.gov/site_map.html
- **A11Y-695dddb5** `wcag:wcag131|light` (axe) — https://mgs.md.gov/site_map.html
- **A11Y-80708578** `wcag:wcag131|light` (axe) — https://mgs.md.gov/site_map.html
- **A11Y-59135151** `wcag:wcag131|light` (axe) — https://mgs.md.gov/site_map.html
- **A11Y-dd89074f** `wcag:wcag131|light` (axe) — https://mgs.md.gov/site_map.html
- **A11Y-85efc14b** `wcag:wcag131|light` (axe) — https://mgs.md.gov/site_map.html
- **A11Y-19ea2a12** `wcag:wcag131|light` (axe) — https://mgs.md.gov/site_map.html
- **A11Y-60a7202c** `wcag:wcag131|light` (axe) — https://mgs.md.gov/site_map.html
- **A11Y-0dd6197a** `wcag:wcag131|light` (axe) — https://mgs.md.gov/site_map.html
- **A11Y-afc2345c** `wcag:wcag131|light` (axe) — https://mgs.md.gov/site_map.html
- **A11Y-3d3c1a77** `wcag:wcag258|light` (axe) — https://mgs.md.gov/site_map.html
- **A11Y-906ab92a** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/site_map.html
- **A11Y-be0cfa05** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/site_map.html
- **A11Y-d4b942fe** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/site_map.html
- **A11Y-d2fe6710** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/coastal_geology/coastal_geology.html
- **A11Y-58918145** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/coastal_geology/coastal_geology.html
- **A11Y-527ce223** `rule:region|light` (axe) — https://mgs.md.gov/coastal_geology/coastal_geology.html
- **A11Y-eb9cdd50** `wcag:wcag258|light` (axe) — https://mgs.md.gov/coastal_geology/coastal_geology.html
- **A11Y-30b7ec28** `wcag:wcag258|light` (axe) — https://mgs.md.gov/coastal_geology/coastal_geology.html
- **A11Y-5721dd7e** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/coastal_geology/coastal_geology.html
- **A11Y-ec901fb7** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/coastal_geology/coastal_geology.html
- **A11Y-c91c4f8f** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/coastal_geology/coastal_geology.html
- **A11Y-c6290a72** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/coastal_geology/coastal_geology.html
- **A11Y-eb62b4cd** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/coastal_geology/coastal_geology.html
- **A11Y-9147a132** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/coastal_geology/index.html
- **A11Y-5cb9a42d** `wcag:wcag258|light` (axe) — https://mgs.md.gov/coastal_geology/index.html
- **A11Y-40b51ad7** `wcag:wcag258|light` (axe) — https://mgs.md.gov/coastal_geology/index.html
- **A11Y-a67e6b7c** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/coastal_geology/index.html
- **A11Y-809453c8** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/coastal_geology/index.html
- **A11Y-495fa8c6** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/coastal_geology/index.html
- **A11Y-2784c381** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/coastal_geology/index.html
- **A11Y-c35bc80c** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/geology/index.html
- **A11Y-15fd1ceb** `wcag:wcag258|light` (axe) — https://mgs.md.gov/geology/index.html
- **A11Y-cf69f6f4** `wcag:wcag258|light` (axe) — https://mgs.md.gov/geology/index.html
- **A11Y-07da5d5d** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/geology/index.html
- **A11Y-50221e4f** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/geology/index.html
- **A11Y-bfa27be6** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/geology/index.html
- **A11Y-c5a9d606** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/geology/index.html
- **A11Y-a113d08b** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/groundwater/gw-status.html
- **A11Y-deeed23e** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/groundwater/gw-status.html
- **A11Y-0cf57553** `rule:region|light` (axe) — https://mgs.md.gov/groundwater/gw-status.html
- **A11Y-682c772e** `rule:region|light` (axe) — https://mgs.md.gov/groundwater/gw-status.html
- **A11Y-73283ee9** `rule:region|light` (axe) — https://mgs.md.gov/groundwater/gw-status.html
- **A11Y-70bed8f8** `rule:region|light` (axe) — https://mgs.md.gov/groundwater/gw-status.html
- **A11Y-1c32e607** `rule:region|light` (axe) — https://mgs.md.gov/groundwater/gw-status.html
- **A11Y-dd5fbf88** `rule:region|light` (axe) — https://mgs.md.gov/groundwater/gw-status.html
- **A11Y-659a8265** `rule:region|light` (axe) — https://mgs.md.gov/groundwater/gw-status.html
- **A11Y-08547641** `wcag:wcag258|light` (axe) — https://mgs.md.gov/groundwater/gw-status.html
- **A11Y-9091a19d** `wcag:wcag258|light` (axe) — https://mgs.md.gov/groundwater/gw-status.html
- **A11Y-4312e4cf** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/groundwater/gw-status.html
- **A11Y-5c690808** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/groundwater/gw-status.html
- **A11Y-378fc6d8** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/groundwater/gw-status.html
- **A11Y-94c6091d** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/groundwater/gw-status.html
- **A11Y-8211cd34** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/groundwater/gw-status.html
- **A11Y-a55fcfba** `rule:reflow-risk|light` (reflowRisk) — https://mgs.md.gov/groundwater/gw-status.html
- **A11Y-c2e1a600** `wcag:wcag143|light` (axe) — https://mgs.md.gov/groundwater/hydrogeology_program.html
- **A11Y-64d9b756** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/groundwater/hydrogeology_program.html
- **A11Y-bdeff3b0** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/groundwater/hydrogeology_program.html
- **A11Y-259afa90** `wcag:wcag131|light` (axe) — https://mgs.md.gov/groundwater/hydrogeology_program.html
- **A11Y-106cc021** `rule:region|light` (axe) — https://mgs.md.gov/groundwater/hydrogeology_program.html
- **A11Y-f401dcdd** `rule:region|light` (axe) — https://mgs.md.gov/groundwater/hydrogeology_program.html
- **A11Y-89ee1438** `rule:region|light` (axe) — https://mgs.md.gov/groundwater/hydrogeology_program.html
- **A11Y-80ca650d** `rule:region|light` (axe) — https://mgs.md.gov/groundwater/hydrogeology_program.html
- **A11Y-7ef1d541** `rule:region|light` (axe) — https://mgs.md.gov/groundwater/hydrogeology_program.html
- **A11Y-934f4af9** `rule:region|light` (axe) — https://mgs.md.gov/groundwater/hydrogeology_program.html
- **A11Y-c0ac83fe** `wcag:wcag258|light` (axe) — https://mgs.md.gov/groundwater/hydrogeology_program.html
- **A11Y-59fd82b3** `wcag:wcag258|light` (axe) — https://mgs.md.gov/groundwater/hydrogeology_program.html
- **A11Y-21de7654** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/groundwater/hydrogeology_program.html
- **A11Y-1e3dbc98** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/groundwater/hydrogeology_program.html
- **A11Y-8746e827** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/groundwater/hydrogeology_program.html
- **A11Y-006a79fa** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/groundwater/hydrogeology_program.html
- **A11Y-8fb6ac25** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/groundwater/hydrogeology_program.html
- **A11Y-bfcc81c1** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/groundwater/index.html
- **A11Y-fb09a237** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/groundwater/index.html
- **A11Y-ce648913** `rule:region|light` (axe) — https://mgs.md.gov/groundwater/index.html
- **A11Y-5d7b462e** `wcag:wcag258|light` (axe) — https://mgs.md.gov/groundwater/index.html
- **A11Y-795ebb5e** `wcag:wcag258|light` (axe) — https://mgs.md.gov/groundwater/index.html
- **A11Y-e9aaec79** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/groundwater/index.html
- **A11Y-04273283** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/groundwater/index.html
- **A11Y-65cb77eb** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/groundwater/index.html
- **A11Y-b124c7a0** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/groundwater/index.html
- **A11Y-4e8d071e** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/groundwater/index.html
- **A11Y-716a1066** `wcag:wcag111|light` (axe) — https://mgs.md.gov/news/earthquakes_feedback.html
- **A11Y-f51bdfad** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/news/earthquakes_feedback.html
- **A11Y-22e30e41** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/news/earthquakes_feedback.html
- **A11Y-6f1522b6** `rule:region|light` (axe) — https://mgs.md.gov/news/earthquakes_feedback.html
- **A11Y-a065b340** `wcag:wcag258|light` (axe) — https://mgs.md.gov/news/earthquakes_feedback.html
- **A11Y-30f30f2a** `wcag:wcag258|light` (axe) — https://mgs.md.gov/news/earthquakes_feedback.html
- **A11Y-e43f2864** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/news/earthquakes_feedback.html
- **A11Y-130206a4** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/news/earthquakes_feedback.html
- **A11Y-64fc7c9d** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/news/earthquakes_feedback.html
- **A11Y-3ddc3473** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/news/earthquakes_feedback.html
- **A11Y-4506dc90** `rule:image-alt|light` (semantica11y) — https://mgs.md.gov/news/earthquakes_feedback.html
- **A11Y-0960e1de** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/news/earthquakes_feedback.html
- **A11Y-52134532** `rule:reflow-risk|light` (reflowRisk) — https://mgs.md.gov/news/earthquakes_feedback.html
- **A11Y-9159ce9b** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/news/index.html
- **A11Y-86a0d65e** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/news/index.html
- **A11Y-e84bc633** `rule:region|light` (axe) — https://mgs.md.gov/news/index.html
- **A11Y-c19abedf** `wcag:wcag258|light` (axe) — https://mgs.md.gov/news/index.html
- **A11Y-d5fda181** `wcag:wcag258|light` (axe) — https://mgs.md.gov/news/index.html
- **A11Y-4beee2dd** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/news/index.html
- **A11Y-54113c19** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/news/index.html
- **A11Y-c7efcb57** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/news/index.html
- **A11Y-5497dbbd** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/news/index.html
- **A11Y-bc68ad1c** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/news/index.html
- **A11Y-afb58917** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/seismic/index.html
- **A11Y-82b7de26** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/seismic/index.html
- **A11Y-19636f18** `rule:region|light` (axe) — https://mgs.md.gov/seismic/index.html
- **A11Y-4e29b67d** `wcag:wcag258|light` (axe) — https://mgs.md.gov/seismic/index.html
- **A11Y-8110493b** `wcag:wcag258|light` (axe) — https://mgs.md.gov/seismic/index.html
- **A11Y-37fed3c2** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/seismic/index.html
- **A11Y-446a7028** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/seismic/index.html
- **A11Y-30c34fd2** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/seismic/index.html
- **A11Y-9740f295** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/seismic/index.html
- **A11Y-24c748be** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/seismic/index.html
- **A11Y-0b163765** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/geology/minerals_energy_resources/marcellus.html
- **A11Y-f4600a7c** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/geology/minerals_energy_resources/marcellus.html
- **A11Y-192d5d94** `rule:region|light` (axe) — https://mgs.md.gov/geology/minerals_energy_resources/marcellus.html
- **A11Y-f27a4c7f** `wcag:wcag258|light` (axe) — https://mgs.md.gov/geology/minerals_energy_resources/marcellus.html
- **A11Y-32f4f851** `wcag:wcag258|light` (axe) — https://mgs.md.gov/geology/minerals_energy_resources/marcellus.html
- **A11Y-09fd4d59** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/geology/minerals_energy_resources/marcellus.html
- **A11Y-211e5deb** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/geology/minerals_energy_resources/marcellus.html
- **A11Y-71e31842** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/geology/minerals_energy_resources/marcellus.html
- **A11Y-f70ee50d** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/geology/minerals_energy_resources/marcellus.html
- **A11Y-360ec85d** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/geology/minerals_energy_resources/marcellus.html
- **A11Y-cc40762b** `rule:heading-order|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_89.html
- **A11Y-88203d04** `wcag:wcag111|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_89.html
- **A11Y-b86d9fd5** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_89.html
- **A11Y-8c7c3848** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_89.html
- **A11Y-a95a2436** `rule:region|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_89.html
- **A11Y-748d3e87** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_89.html
- **A11Y-34260043** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/report_pages/RI_89.html
- **A11Y-51c4caee** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/publications/report_pages/RI_89.html
- **A11Y-06dd1297** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/publications/report_pages/RI_89.html
- **A11Y-e63ea2dd** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_89.html
- **A11Y-82166973** `rule:heading-hierarchy|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_89.html
- **A11Y-22c21178** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_89.html
- **A11Y-76bda885** `rule:image-alt|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_89.html
- **A11Y-8957cd06** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/publications/report_pages/RI_89.html
- **A11Y-7b175cdc** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/publications/index.html
- **A11Y-ef787893** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/publications/index.html
- **A11Y-da3f9960** `rule:region|light` (axe) — https://mgs.md.gov/publications/index.html
- **A11Y-b14b909e** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/index.html
- **A11Y-7fcccc8f** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/index.html
- **A11Y-44832f15** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/publications/index.html
- **A11Y-df6a0674** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/publications/index.html
- **A11Y-f9266bbe** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/publications/index.html
- **A11Y-e644419d** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/publications/index.html
- **A11Y-74b488be** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/publications/index.html
- **A11Y-b772208f** `rule:heading-order|light` (axe) — https://mgs.md.gov/publications/interactive_maps.html
- **A11Y-46c07ae4** `rule:landmark-one-main|light` (axe) — https://mgs.md.gov/publications/interactive_maps.html
- **A11Y-18e85966** `rule:landmark-unique|light` (axe) — https://mgs.md.gov/publications/interactive_maps.html
- **A11Y-05b11072** `rule:region|light` (axe) — https://mgs.md.gov/publications/interactive_maps.html
- **A11Y-6216c5eb** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/interactive_maps.html
- **A11Y-72bd7f82** `wcag:wcag258|light` (axe) — https://mgs.md.gov/publications/interactive_maps.html
- **A11Y-52a665c0** `rule:https://alfa.siteimprove.com/rules/sia-r9|light` (alfa) — https://mgs.md.gov/publications/interactive_maps.html
- **A11Y-260024dc** `rule:https://alfa.siteimprove.com/rules/sia-r96|light` (alfa) — https://mgs.md.gov/publications/interactive_maps.html
- **A11Y-6b5e9b9f** `rule:missing-form-labels|light` (semantica11y) — https://mgs.md.gov/publications/interactive_maps.html
- **A11Y-a2a316d6** `rule:heading-hierarchy|light` (semantica11y) — https://mgs.md.gov/publications/interactive_maps.html
- **A11Y-df974efe** `rule:missing-role-action|light` (semantica11y) — https://mgs.md.gov/publications/interactive_maps.html
- **A11Y-49ff9bf3** `rule:missing-key-landmark|light` (semantica11y) — https://mgs.md.gov/publications/interactive_maps.html

## 📝 Duplicate Page Titles

Pages should have a descriptive, unique `<title>` so users can tell them apart in browser tabs, history, and bookmarks ([WCAG 2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html)).

- **"MGS Online, Maryland Geological Survey's Internet Home"** — 2 pages:
  - https://mgs.md.gov/
  - https://mgs.md.gov/index.html

## 🎯 Pages with Most Errors

Focus your efforts on these pages to make the biggest impact. Scanner columns show raw failures; the Total column remains unique across the active scanners.

| Page | axe Errors | ALFA Errors | Total Unique | Page Title |
|---|---:|---:|---:|---|
| [View Page](https://mgs.md.gov/educational_resources.html) | 23 | 2 | **25** | MGS Educational Resources |
| [View Page](https://mgs.md.gov/site_map.html) | 16 | 2 | **18** | Site Map |
| [View Page](https://mgs.md.gov/about/about_mgs_website.html) | 12 | 2 | **14** | About the MGS website |
| [View Page](https://mgs.md.gov/groundwater/hydrogeology_program.html) | 12 | 2 | **14** | Hydrogeology and Hydrology Program |
| [View Page](https://mgs.md.gov/groundwater/gw-status.html) | 11 | 2 | **13** | Is Maryland's Groundwater in Jeopardy? |
| [View Page](https://mgs.md.gov/) | 8 | 2 | **10** | MGS Online, Maryland Geological Survey's Internet Home |
| [View Page](https://mgs.md.gov/about/contact.html) | 8 | 2 | **10** | Contact Us |
| [View Page](https://mgs.md.gov/index.html) | 8 | 2 | **10** | MGS Online, Maryland Geological Survey's Internet Home |
| [View Page](https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html) | 7 | 2 | **9** | Administrative Report 20-02-01 |
| [View Page](https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html) | 7 | 2 | **9** | OFR 20-02-01 |

## 🧭 Reflow Risk (WCAG 1.4.10)

Page-level indicator: resizes to 320 CSS pixels wide and checks for horizontal overflow. This is a risk indicator, not a conformance verdict — see [Behavioral Accessibility Automation](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md) for what it can and cannot detect.

| Page | Result | Details | Page Title |
|---|---|---|---|
| [View Page](https://mgs.md.gov/groundwater/gw-status.html) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | Is Maryland's Groundwater in Jeopardy? |
| [View Page](https://mgs.md.gov/news/earthquakes_feedback.html) | failed | Horizontal overflow detected: 100px of content overflowed the viewport at 320px width | Earthquake Feedback |

## 🏷️ Semantic HTML & ARIA (Semantica11y)

Checks for non-semantic HTML and ARIA usage with suggestions for semantic improvements. These are suggestions, not WCAG conformance failures — see [semantica11y](https://npm.im/semantica11y) for the rule set.

| Page | Errors | Warnings | Suggestions | Corroborated | Page Title |
|---|---|---|---|---|---|
| [View Page](https://mgs.md.gov/) | 1 | 7 | 0 | - | MGS Online, Maryland Geological Survey's Internet Home |
| [View Page](https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html) | 2 | 2 | 1 | - | Administrative Report 20-02-01 |
| [View Page](https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html) | 2 | 2 | 1 | - | OFR 20-02-01 |
| [View Page](https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html) | 2 | 2 | 1 | - | OFR 21-02-01 |
| [View Page](https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html) | 2 | 2 | 1 | - | OFR 26-02-01 |
| [View Page](https://mgs.md.gov/publications/report_pages/RI_82.html) | 2 | 2 | 1 | - | RI 82 |
| [View Page](https://mgs.md.gov/publications/report_pages/RI_83.html) | 1 | 1 | 1 | - | RI 83 |
| [View Page](https://mgs.md.gov/publications/report_pages/RI_85.html) | 1 | 1 | 1 | - | RI 85 |
| [View Page](https://mgs.md.gov/publications/report_pages/RI_86.html) | 2 | 2 | 1 | - | RI 86 |
| [View Page](https://mgs.md.gov/publications/report_pages/RI_87.html) | 2 | 2 | 1 | - | RI 87 |
| [View Page](https://mgs.md.gov/publications/report_pages/RI_88.html) | 2 | 2 | 1 | - | RI 88 |
| [View Page](https://mgs.md.gov/about/about_mgs_website.html) | 1 | 2 | 0 | - | About the MGS website |
| [View Page](https://mgs.md.gov/about/contact.html) | 1 | 1 | 0 | - | Contact Us |
| [View Page](https://mgs.md.gov/about/index.html) | 1 | 1 | 0 | - | About MGS |
| [View Page](https://mgs.md.gov/educational_resources.html) | 1 | 1 | 1 | - | MGS Educational Resources |
| [View Page](https://mgs.md.gov/index.html) | 1 | 7 | 0 | - | MGS Online, Maryland Geological Survey's Internet Home |
| [View Page](https://mgs.md.gov/site_map.html) | 1 | 0 | 0 | - | Site Map |
| [View Page](https://mgs.md.gov/coastal_geology/coastal_geology.html) | 1 | 1 | 1 | - | Coastal Geology |
| [View Page](https://mgs.md.gov/coastal_geology/index.html) | 1 | 1 | 0 | - | Coastal and Environmental Geology Program |
| [View Page](https://mgs.md.gov/geology/index.html) | 1 | 1 | 0 | - | Geology |
| [View Page](https://mgs.md.gov/groundwater/gw-status.html) | 1 | 1 | 1 | - | Is Maryland's Groundwater in Jeopardy? |
| [View Page](https://mgs.md.gov/groundwater/hydrogeology_program.html) | 1 | 1 | 1 | - | Hydrogeology and Hydrology Program |
| [View Page](https://mgs.md.gov/groundwater/index.html) | 1 | 1 | 1 | - | Groundwater |
| [View Page](https://mgs.md.gov/news/earthquakes_feedback.html) | 2 | 1 | 1 | - | Earthquake Feedback |
| [View Page](https://mgs.md.gov/news/index.html) | 1 | 1 | 1 | - | News and activities |
| [View Page](https://mgs.md.gov/seismic/index.html) | 1 | 1 | 1 | - | Seismic network |
| [View Page](https://mgs.md.gov/geology/minerals_energy_resources/marcellus.html) | 1 | 1 | 1 | - | Marcellus Shale |
| [View Page](https://mgs.md.gov/publications/report_pages/RI_89.html) | 2 | 2 | 1 | - | RI 89 |
| [View Page](https://mgs.md.gov/publications/index.html) | 1 | 1 | 1 | - | Data and Publications |
| [View Page](https://mgs.md.gov/publications/interactive_maps.html) | 1 | 2 | 1 | - | Interactive Maps |

## 🔧 Most Common Issues (ALFA)

These ALFA accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9) | **30** of 30 | [View Rule](https://alfa.siteimprove.com/rules/sia-r9) |
| [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96) | **30** of 30 | [View Rule](https://alfa.siteimprove.com/rules/sia-r96) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue.


## 🔧 Most Common Issues (axe)

These axe accessibility issues appear most frequently across your pages:

| Rule | Pages Affected | Documentation |
|---|---:|---|
| landmark-unique | **30** of 30 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/landmark-unique) |
| target-size | **30** of 30 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/target-size) |
| landmark-one-main | **22** of 30 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/landmark-one-main) |
| region | **22** of 30 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/region) |
| heading-order | **11** of 30 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/heading-order) |
| image-alt | **10** of 30 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/image-alt) |
| list | **5** of 30 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/list) |
| frame-title | **1** of 30 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/frame-title) |
| link-in-text-block | **1** of 30 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/link-in-text-block) |
| listitem | **1** of 30 | [View Rule](https://dequeuniversity.com/rules/axe/4.14.1/listitem) |

> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue. Consider fixing the most common issues first for maximum impact.

> 🤖 **Future Enhancement**: This report will soon include AI-powered fix suggestions for authenticated GitHub users (opt-in only, no auto-run AI).

## 🔍 Cross-Page Patterns: Common HTML Issues

These HTML patterns cause the same accessibility errors across multiple pages. **Fix the pattern once in your codebase to fix it everywhere!**

### 🎯 Top Patterns to Fix (Highest Impact)

#### Pattern 1: Affects 30 page(s) - 30 occurrence(s)

**Scanner**: axe
**Rule**: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate
**Issue**: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

**HTML Pattern**:
```html
<nav id="menu" name="menu">
```

**XPath** (use in browser DevTools):
```
#menu
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('#menu')`
5. The element will be highlighted

**Affected Pages**:
- https://mgs.md.gov/
- https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html
- https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html
- https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html
- https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html
- *...and 25 more page(s)*

---

#### Pattern 2: Affects 30 page(s) - 30 occurrence(s)

**Scanner**: axe
**Rule**: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**Issue**: All touch targets must be 24px large, or leave sufficient space

**HTML Pattern**:
```html
<a href="http://dnr.maryland.gov/Pages/default.aspx" id="DNRbanner" target="new"><img src="/images/DNRbanner.png" alt="Maryland Department of Natural Resources"></a>
```

**XPath** (use in browser DevTools):
```
#DNRbanner
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('#DNRbanner')`
5. The element will be highlighted

**Affected Pages**:
- https://mgs.md.gov/
- https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html
- https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html
- https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html
- https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html
- *...and 25 more page(s)*

---

#### Pattern 3: Affects 25 page(s) - 25 occurrence(s)

**Scanner**: axe
**Rule**: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**Issue**: All touch targets must be 24px large, or leave sufficient space

**HTML Pattern**:
```html
<a href="#main-content" class="skiplink" id="skip">Skip to content</a>
```

**XPath** (use in browser DevTools):
```
#skip
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('#skip')`
5. The element will be highlighted

**Affected Pages**:
- https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html
- https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html
- https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html
- https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html
- https://mgs.md.gov/publications/report_pages/RI_82.html
- *...and 20 more page(s)*

---

#### Pattern 4: Affects 20 page(s) - 20 occurrence(s)

**Scanner**: axe
**Rule**: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate
**Issue**: All page content should be contained by landmarks

**HTML Pattern**:
```html
<section class="twoColumnLeft content">
```

**XPath** (use in browser DevTools):
```
.twoColumnLeft
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('.twoColumnLeft')`
5. The element will be highlighted

**Affected Pages**:
- https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html
- https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html
- https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html
- https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html
- https://mgs.md.gov/publications/report_pages/RI_82.html
- *...and 15 more page(s)*

---

#### Pattern 5: Affects 18 page(s) - 18 occurrence(s)

**Scanner**: axe
**Rule**: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate
**Issue**: Document should have one main landmark

**HTML Pattern**:
```html
<html lang="en" class="no-js">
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
- https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html
- https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html
- https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html
- https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html
- https://mgs.md.gov/publications/report_pages/RI_82.html
- *...and 13 more page(s)*

---

#### Pattern 6: Affects 9 page(s) - 9 occurrence(s)

**Scanner**: axe
**Rule**: [image-alt](https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright)
**Impact**: critical
**Issue**: Images must have alternative text

**HTML Pattern**:
```html
<img class="pdf-icon" src="/images/pdf.png">
```

**XPath** (use in browser DevTools):
```
.pdf-icon
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('.pdf-icon')`
5. The element will be highlighted

**Affected Pages**:
- https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html
- https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html
- https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html
- https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html
- https://mgs.md.gov/publications/report_pages/RI_82.html
- *...and 4 more page(s)*

---

#### Pattern 7: Affects 4 page(s) - 4 occurrence(s)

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
- https://mgs.md.gov/publications/report_pages/RI_83.html
- https://mgs.md.gov/publications/report_pages/RI_85.html
- https://mgs.md.gov/coastal_geology/coastal_geology.html
- https://mgs.md.gov/groundwater/gw-status.html

---

#### Pattern 8: Affects 3 page(s) - 3 occurrence(s)

**Scanner**: axe
**Rule**: [list](https://dequeuniversity.com/rules/axe/4.14/list?application=playwright)
**Impact**: serious
**Issue**: <ul> and <ol> must only directly contain <li>, <script> or <template> elements

**HTML Pattern**:
```html
<ul class="linksList">
```

**XPath** (use in browser DevTools):
```
aside > .topics > .featured > .linksList
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('aside > .topics > .featured > .linksList')`
5. The element will be highlighted

**Affected Pages**:
- https://mgs.md.gov/
- https://mgs.md.gov/index.html
- https://mgs.md.gov/groundwater/hydrogeology_program.html

---

#### Pattern 9: Affects 2 page(s) - 2 occurrence(s)

**Scanner**: axe
**Rule**: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate
**Issue**: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination

**HTML Pattern**:
```html
<aside>
```

**XPath** (use in browser DevTools):
```
#content > aside
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('#content > aside')`
5. The element will be highlighted

**Affected Pages**:
- https://mgs.md.gov/
- https://mgs.md.gov/index.html

---

#### Pattern 10: Affects 2 page(s) - 2 occurrence(s)

**Scanner**: axe
**Rule**: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**Issue**: All touch targets must be 24px large, or leave sufficient space

**HTML Pattern**:
```html
<span class="dot" role="tab" tabindex="0" aria-label="Go to slide 1" aria-selected="false" onclick="currentSlide(2)"></span>
```

**XPath** (use in browser DevTools):
```
span[onclick="currentSlide(2)"]
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('span[onclick="currentSlide(2)"]')`
5. The element will be highlighted

**Affected Pages**:
- https://mgs.md.gov/
- https://mgs.md.gov/index.html

---

#### Pattern 11: Affects 2 page(s) - 2 occurrence(s)

**Scanner**: axe
**Rule**: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**Issue**: All touch targets must be 24px large, or leave sufficient space

**HTML Pattern**:
```html
<span class="dot" role="tab" tabindex="0" aria-label="Go to slide 1" aria-selected="false" onclick="currentSlide(4)"></span>
```

**XPath** (use in browser DevTools):
```
span[onclick="currentSlide(4)"]
```

**How to Replicate**:
1. Open any affected page in your browser
2. Press F12 to open DevTools
3. Go to Console tab
4. Run: `$x('span[onclick="currentSlide(4)"]')`
5. The element will be highlighted

**Affected Pages**:
- https://mgs.md.gov/
- https://mgs.md.gov/index.html

---

> 💡 **Pro Tip**: These patterns likely come from shared components or templates in your codebase. Fix them in the component/template source, and the fix will propagate to all affected pages.

## 🧭 Pattern and Container Inventory

**102 unique patterns** across 30 page(s) and 398 occurrence(s). Container categories are selector-derived candidates, not component ownership.

Locator coverage: 81 pattern(s) with selectors, 0 mixed, 20 HTML-only, 1 with no locator.

| Category | Unique patterns | Occurrences | Pages |
|---|---:|---:|---:|
| Buttons | 3 | 5 | 3 |
| Complementary content | 2 | 4 | 2 |
| Document/page-level | 5 | 105 | 30 |
| Form controls | 1 | 30 | 30 |
| Frames and embeds | 2 | 2 | 1 |
| Headings | 7 | 42 | 27 |
| Images | 4 | 20 | 10 |
| Links | 14 | 68 | 30 |
| Lists | 38 | 38 | 5 |
| Navigation | 1 | 30 | 30 |
| Unassigned | 25 | 54 | 24 |

### Patterns by container

| Container | Rule | Engine | Occurrences | Pages | Pattern ID |
|---|---|---|---:|---:|---|
| Form controls (form-control) | missing-form-labels | Semantica11y | 30 | 30 | A11Y-PAT-319D5E2A67AD |
| Document/page-level (document) | https://alfa.siteimprove.com/rules/sia-r96 | Siteimprove ALFA | 30 | 30 | A11Y-PAT-4044C18DB7C6 |
| Navigation (navigation) | landmark-unique | axe-core | 30 | 30 | A11Y-PAT-4DA6C22E18FB |
| Links (link) | target-size | axe-core | 30 | 30 | A11Y-PAT-B725CE01E25F |
| Document/page-level (document) | https://alfa.siteimprove.com/rules/sia-r9 | Siteimprove ALFA | 30 | 30 | A11Y-PAT-B876843CAA9A |
| Headings (heading) | missing-role-action | Semantica11y | 27 | 27 | A11Y-PAT-FE8CEFE6F800 |
| Links (link) | target-size | axe-core | 26 | 26 | A11Y-PAT-53E965EAF616 |
| Document/page-level (document) | landmark-one-main | axe-core | 22 | 22 | A11Y-PAT-8AF8FF5F2DD3 |
| Document/page-level (document) | missing-key-landmark | Semantica11y | 22 | 22 | A11Y-PAT-B60159E959FD |
| Unassigned | region | axe-core | 12 | 12 | A11Y-PAT-C611835E16CB |
| Images (image) | image-alt | Semantica11y | 9 | 9 | A11Y-PAT-3BF79D14A5EC |
| Images (image) | image-alt | axe-core | 9 | 9 | A11Y-PAT-79CB681C1D4A |
| Headings (heading) | heading-order | axe-core | 9 | 9 | A11Y-PAT-A84939A04B65 |
| Unassigned | region | axe-core | 8 | 8 | A11Y-PAT-D178BA076624 |
| Unassigned | missing-role-action | Semantica11y | 6 | 2 | A11Y-PAT-FCC049C96C1B |
| Complementary content (complementary) | list | axe-core | 2 | 2 | A11Y-PAT-176A983AE269 |
| Unassigned | target-size | axe-core | 2 | 2 | A11Y-PAT-2F66607CF79B |
| Unassigned | reflow-risk | Reflow risk indicator | 2 | 2 | A11Y-PAT-4883EA25E3AB |
| Headings (heading) | region | axe-core | 2 | 2 | A11Y-PAT-552F3342EE9D |
| Unassigned | target-size | axe-core | 2 | 2 | A11Y-PAT-64298CDEE31B |

_Showing the first 20 of 102 patterns; see `patterns.csv` for all rows._

## 📊 Detailed Results

Complete scan results for all tested pages:

| Submitted URL | Final URL | Status | HTTP | Redirected | Time (ms) | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Duplicates | Notes |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| https://mgs.md.gov/ | https://mgs.md.gov/ | OK | 200 | no | 13640 | 8 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, list, target-size |
| https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html | https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html | OK | 200 | no | 15006 | 7 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, image-alt, landmark-one-main, landmark-unique, region, target-size |
| https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html | https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html | OK | 200 | no | 16296 | 7 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, image-alt, landmark-one-main, landmark-unique, region, target-size |
| https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html | https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html | OK | 200 | no | 17596 | 7 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, image-alt, landmark-one-main, landmark-unique, region, target-size |
| https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html | https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html | OK | 200 | no | 15532 | 7 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, image-alt, landmark-one-main, landmark-unique, region, target-size |
| https://mgs.md.gov/publications/report_pages/RI_82.html | https://mgs.md.gov/publications/report_pages/RI_82.html | OK | 200 | no | 15996 | 7 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, image-alt, landmark-one-main, landmark-unique, region, target-size |
| https://mgs.md.gov/publications/report_pages/RI_83.html | https://mgs.md.gov/publications/report_pages/RI_83.html | OK | 200 | no | 16414 | 5 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-one-main, landmark-unique, region, target-size |
| https://mgs.md.gov/publications/report_pages/RI_85.html | https://mgs.md.gov/publications/report_pages/RI_85.html | OK | 200 | no | 16669 | 5 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-one-main, landmark-unique, region, target-size |
| https://mgs.md.gov/publications/report_pages/RI_86.html | https://mgs.md.gov/publications/report_pages/RI_86.html | OK | 200 | no | 16925 | 7 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, image-alt, landmark-one-main, landmark-unique, region, target-size |
| https://mgs.md.gov/publications/report_pages/RI_87.html | https://mgs.md.gov/publications/report_pages/RI_87.html | OK | 200 | no | 17092 | 7 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, image-alt, landmark-one-main, landmark-unique, region, target-size |
| https://mgs.md.gov/publications/report_pages/RI_88.html | https://mgs.md.gov/publications/report_pages/RI_88.html | OK | 200 | no | 17341 | 7 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, image-alt, landmark-one-main, landmark-unique, region, target-size |
| https://mgs.md.gov/about/about_mgs_website.html | https://mgs.md.gov/about/about_mgs_website.html | OK | 200 | no | 18244 | 12 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-unique, target-size |
| https://mgs.md.gov/about/contact.html | https://mgs.md.gov/about/contact.html | OK | 200 | no | 20190 | 8 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: frame-title, landmark-unique, list, target-size |
| https://mgs.md.gov/about/index.html | https://mgs.md.gov/about/index.html | OK | 200 | no | 18442 | 3 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, target-size |
| https://mgs.md.gov/educational_resources.html | https://mgs.md.gov/educational_resources.html | OK | 200 | no | 18654 | 23 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-one-main, landmark-unique, link-in-text-block, region, target-size |
| https://mgs.md.gov/index.html | https://mgs.md.gov/index.html | OK | 200 | no | 18533 | 8 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, list, target-size |
| https://mgs.md.gov/site_map.html | https://mgs.md.gov/site_map.html | OK | 200 | no | 18400 | 16 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, list, listitem, target-size |
| https://mgs.md.gov/coastal_geology/coastal_geology.html | https://mgs.md.gov/coastal_geology/coastal_geology.html | OK | 200 | no | 18445 | 5 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-one-main, landmark-unique, region, target-size |
| https://mgs.md.gov/coastal_geology/index.html | https://mgs.md.gov/coastal_geology/index.html | OK | 200 | no | 18362 | 3 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, target-size |
| https://mgs.md.gov/geology/index.html | https://mgs.md.gov/geology/index.html | OK | 200 | no | 18292 | 3 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-unique, target-size |
| https://mgs.md.gov/groundwater/gw-status.html | https://mgs.md.gov/groundwater/gw-status.html | OK | 200 | no | 23635 | 11 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-one-main, landmark-unique, region, target-size |
| https://mgs.md.gov/groundwater/hydrogeology_program.html | https://mgs.md.gov/groundwater/hydrogeology_program.html | OK | 200 | no | 19561 | 12 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: color-contrast, landmark-one-main, landmark-unique, list, region, target-size |
| https://mgs.md.gov/groundwater/index.html | https://mgs.md.gov/groundwater/index.html | OK | 200 | no | 18269 | 5 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-one-main, landmark-unique, region, target-size |
| https://mgs.md.gov/news/earthquakes_feedback.html | https://mgs.md.gov/news/earthquakes_feedback.html | OK | 200 | no | 17966 | 6 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: image-alt, landmark-one-main, landmark-unique, region, target-size |
| https://mgs.md.gov/news/index.html | https://mgs.md.gov/news/index.html | OK | 200 | no | 18284 | 5 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-one-main, landmark-unique, region, target-size |
| https://mgs.md.gov/seismic/index.html | https://mgs.md.gov/seismic/index.html | OK | 200 | no | 18298 | 5 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-one-main, landmark-unique, region, target-size |
| https://mgs.md.gov/geology/minerals_energy_resources/marcellus.html | https://mgs.md.gov/geology/minerals_energy_resources/marcellus.html | OK | 200 | no | 18233 | 5 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-one-main, landmark-unique, region, target-size |
| https://mgs.md.gov/publications/report_pages/RI_89.html | https://mgs.md.gov/publications/report_pages/RI_89.html | OK | 200 | no | 18096 | 7 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, image-alt, landmark-one-main, landmark-unique, region, target-size |
| https://mgs.md.gov/publications/index.html | https://mgs.md.gov/publications/index.html | OK | 200 | no | 21613 | 5 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: landmark-one-main, landmark-unique, region, target-size |
| https://mgs.md.gov/publications/interactive_maps.html | https://mgs.md.gov/publications/interactive_maps.html | OK | 200 | no | 21499 | 6 | 2 | 0 | 0 | 0 | Skipped (not requested) |
|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: SIA-R9, SIA-R96 |
|  |  |  |  |  |  |  |  |  |  | axe failed rules: heading-order, landmark-one-main, landmark-unique, region, target-size |

## Detailed Failure Information (ALFA)

### https://mgs.md.gov/

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://mgs.md.gov/publications/report_pages/RI_82.html

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://mgs.md.gov/publications/report_pages/RI_83.html

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://mgs.md.gov/publications/report_pages/RI_85.html

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://mgs.md.gov/publications/report_pages/RI_86.html

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://mgs.md.gov/publications/report_pages/RI_87.html

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://mgs.md.gov/publications/report_pages/RI_88.html

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://mgs.md.gov/about/about_mgs_website.html

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://mgs.md.gov/about/contact.html

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://mgs.md.gov/about/index.html

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://mgs.md.gov/educational_resources.html

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://mgs.md.gov/index.html

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://mgs.md.gov/site_map.html

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://mgs.md.gov/coastal_geology/coastal_geology.html

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://mgs.md.gov/coastal_geology/index.html

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://mgs.md.gov/geology/index.html

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://mgs.md.gov/groundwater/gw-status.html

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://mgs.md.gov/groundwater/hydrogeology_program.html

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://mgs.md.gov/groundwater/index.html

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://mgs.md.gov/news/earthquakes_feedback.html

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://mgs.md.gov/news/index.html

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://mgs.md.gov/seismic/index.html

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://mgs.md.gov/geology/minerals_energy_resources/marcellus.html

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://mgs.md.gov/publications/report_pages/RI_89.html

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://mgs.md.gov/publications/index.html

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

### https://mgs.md.gov/publications/interactive_maps.html

#### Rule: [SIA-R9](https://alfa.siteimprove.com/rules/sia-r9)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

#### Rule: [SIA-R96](https://alfa.siteimprove.com/rules/sia-r96)

**Failure 1:**
- First identified: 2027-01-01
- Message: The refresh or redirect is delayed
- XPath: `/html[1]/head[1]/meta[6]`

## Detailed Failure Information (axe)

### https://mgs.md.gov/

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="menu" name="menu">`
- XPath: `#menu`

**Failure 2:**
- First identified: 2027-01-01
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<aside>`
- XPath: `#content > aside`

#### Rule: [list](https://dequeuniversity.com/rules/axe/4.14/list?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: <ul> and <ol> must only directly contain <li>, <script> or <template> elements
- HTML: `<ul class="linksList">`
- XPath: `aside > .topics > .featured > .linksList`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="http://dnr.maryland.gov/Pages/default.aspx" id="DNRbanner" target="new"><img src="/images/DNRbanner.png" alt="Maryland Department of Natural Resources"></a>`
- XPath: `#DNRbanner`

**Failure 2:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<span class="dot active" role="tab" tabindex="0" aria-label="Go to slide 1" aria-selected="true" onclick="currentSlide(1)"></span>`
- XPath: `.active`

**Failure 3:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<span class="dot" role="tab" tabindex="0" aria-label="Go to slide 1" aria-selected="false" onclick="currentSlide(2)"></span>`
- XPath: `span[onclick="currentSlide(2)"]`

**Failure 4:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<span class="dot" role="tab" tabindex="0" aria-label="Go to slide 1" aria-selected="false" onclick="currentSlide(3)"></span>`
- XPath: `span[onclick="currentSlide(3)"]`

**Failure 5:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<span class="dot" role="tab" tabindex="0" aria-label="Go to slide 1" aria-selected="false" onclick="currentSlide(4)"></span>`
- XPath: `span[onclick="currentSlide(4)"]`

### https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Heading levels should only increase by one
- HTML: `<h4>2020, Andreasen, D.C.</h4>`
- XPath: `h4:nth-child(4)`

#### Rule: [image-alt](https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright)
**Impact**: critical
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Images must have alternative text
- HTML: `<img class="pdf-icon" src="/images/pdf.png">`
- XPath: `.pdf-icon`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Document should have one main landmark
- HTML: `<html lang="en" class="no-js">`
- XPath: `html`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="menu" name="menu">`
- XPath: `#menu`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: All page content should be contained by landmarks
- HTML: `<section class="twoColumnLeft content">`
- XPath: `.twoColumnLeft`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="#main-content" class="skiplink" id="skip">Skip to content</a>`
- XPath: `#skip`

**Failure 2:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="http://dnr.maryland.gov/Pages/default.aspx" id="DNRbanner" target="new"><img src="/images/DNRbanner.png" alt="Maryland Department of Natural Resources"></a>`
- XPath: `#DNRbanner`

### https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Heading levels should only increase by one
- HTML: `<h4>2020, Staley, A.W., Andreasen, D.C., and Marchand, E.H.</h4>`
- XPath: `h4:nth-child(4)`

#### Rule: [image-alt](https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright)
**Impact**: critical
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Images must have alternative text
- HTML: `<img class="pdf-icon" src="/images/pdf.png">`
- XPath: `.pdf-icon`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Document should have one main landmark
- HTML: `<html lang="en" class="no-js">`
- XPath: `html`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="menu" name="menu">`
- XPath: `#menu`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: All page content should be contained by landmarks
- HTML: `<section class="twoColumnLeft content">`
- XPath: `.twoColumnLeft`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="#main-content" class="skiplink" id="skip">Skip to content</a>`
- XPath: `#skip`

**Failure 2:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="http://dnr.maryland.gov/Pages/default.aspx" id="DNRbanner" target="new"><img src="/images/DNRbanner.png" alt="Maryland Department of Natural Resources"></a>`
- XPath: `#DNRbanner`

### https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Heading levels should only increase by one
- HTML: `<h4>2021, Ulizio, T.</h4>`
- XPath: `h4:nth-child(4)`

#### Rule: [image-alt](https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright)
**Impact**: critical
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Images must have alternative text
- HTML: `<img class="pdf-icon" src="/images/pdf.png">`
- XPath: `.pdf-icon`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Document should have one main landmark
- HTML: `<html lang="en" class="no-js">`
- XPath: `html`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="menu" name="menu">`
- XPath: `#menu`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: All page content should be contained by landmarks
- HTML: `<section class="twoColumnLeft content">`
- XPath: `.twoColumnLeft`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="#main-content" class="skiplink" id="skip">Skip to content</a>`
- XPath: `#skip`

**Failure 2:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="http://dnr.maryland.gov/Pages/default.aspx" id="DNRbanner" target="new"><img src="/images/DNRbanner.png" alt="Maryland Department of Natural Resources"></a>`
- XPath: `#DNRbanner`

### https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Heading levels should only increase by one
- HTML: `<h4>2026, Firdous, R., Ulizio, T., and Van Ness T.</h4>`
- XPath: `h4:nth-child(4)`

#### Rule: [image-alt](https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright)
**Impact**: critical
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Images must have alternative text
- HTML: `<img class="pdf-icon" src="/images/pdf.png">`
- XPath: `.pdf-icon`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Document should have one main landmark
- HTML: `<html lang="en" class="no-js">`
- XPath: `html`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="menu" name="menu">`
- XPath: `#menu`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: All page content should be contained by landmarks
- HTML: `<section class="twoColumnLeft content">`
- XPath: `.twoColumnLeft`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="#main-content" class="skiplink" id="skip">Skip to content</a>`
- XPath: `#skip`

**Failure 2:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="http://dnr.maryland.gov/Pages/default.aspx" id="DNRbanner" target="new"><img src="/images/DNRbanner.png" alt="Maryland Department of Natural Resources"></a>`
- XPath: `#DNRbanner`

### https://mgs.md.gov/publications/report_pages/RI_82.html

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Heading levels should only increase by one
- HTML: `<h4>2016, Bolton, D.W., Pham, Minh Phung T., and Drummond, D.D.</h4>`
- XPath: `h4:nth-child(4)`

#### Rule: [image-alt](https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright)
**Impact**: critical
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Images must have alternative text
- HTML: `<img class="pdf-icon" src="/images/pdf.png">`
- XPath: `.pdf-icon`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Document should have one main landmark
- HTML: `<html lang="en" class="no-js">`
- XPath: `html`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="menu" name="menu">`
- XPath: `#menu`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: All page content should be contained by landmarks
- HTML: `<section class="twoColumnLeft content">`
- XPath: `.twoColumnLeft`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="#main-content" class="skiplink" id="skip">Skip to content</a>`
- XPath: `#skip`

**Failure 2:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="http://dnr.maryland.gov/Pages/default.aspx" id="DNRbanner" target="new"><img src="/images/DNRbanner.png" alt="Maryland Department of Natural Resources"></a>`
- XPath: `#DNRbanner`

### https://mgs.md.gov/publications/report_pages/RI_83.html

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Document should have one main landmark
- HTML: `<html lang="en">`
- XPath: `html`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="menu" name="menu">`
- XPath: `#menu`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: All page content should be contained by landmarks
- HTML: `<section class="twoColumnLeft content">`
- XPath: `.twoColumnLeft`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="#main-content" class="skiplink" id="skip">Skip to content</a>`
- XPath: `#skip`

**Failure 2:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="http://dnr.maryland.gov/Pages/default.aspx" id="DNRbanner" target="new"><img src="/images/DNRbanner.png" alt="Maryland Department of Natural Resources"></a>`
- XPath: `#DNRbanner`

### https://mgs.md.gov/publications/report_pages/RI_85.html

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Document should have one main landmark
- HTML: `<html lang="en">`
- XPath: `html`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="menu" name="menu">`
- XPath: `#menu`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: All page content should be contained by landmarks
- HTML: `<section class="twoColumnLeft content">`
- XPath: `.twoColumnLeft`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="#main-content" class="skiplink" id="skip">Skip to content</a>`
- XPath: `#skip`

**Failure 2:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="http://dnr.maryland.gov/Pages/default.aspx" id="DNRbanner" target="new"><img src="/images/DNRbanner.png" alt="Maryland Department of Natural Resources"></a>`
- XPath: `#DNRbanner`

### https://mgs.md.gov/publications/report_pages/RI_86.html

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Heading levels should only increase by one
- HTML: `<h4>2018, Brezinski, D.K.</h4>`
- XPath: `h4:nth-child(4)`

#### Rule: [image-alt](https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright)
**Impact**: critical
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Images must have alternative text
- HTML: `<img class="pdf-icon" src="/images/pdf.png">`
- XPath: `.pdf-icon`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Document should have one main landmark
- HTML: `<html lang="en" class="no-js">`
- XPath: `html`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="menu" name="menu">`
- XPath: `#menu`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: All page content should be contained by landmarks
- HTML: `<section class="twoColumnLeft content">`
- XPath: `.twoColumnLeft`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="#main-content" class="skiplink" id="skip">Skip to content</a>`
- XPath: `#skip`

**Failure 2:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="http://dnr.maryland.gov/Pages/default.aspx" id="DNRbanner" target="new"><img src="/images/DNRbanner.png" alt="Maryland Department of Natural Resources"></a>`
- XPath: `#DNRbanner`

### https://mgs.md.gov/publications/report_pages/RI_87.html

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Heading levels should only increase by one
- HTML: `<h4>2020, Quinn, H.A.</h4>`
- XPath: `h4:nth-child(4)`

#### Rule: [image-alt](https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright)
**Impact**: critical
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Images must have alternative text
- HTML: `<img class="pdf-icon" src="/images/pdf.png">`
- XPath: `.pdf-icon`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Document should have one main landmark
- HTML: `<html lang="en" class="no-js">`
- XPath: `html`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="menu" name="menu">`
- XPath: `#menu`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: All page content should be contained by landmarks
- HTML: `<section class="twoColumnLeft content">`
- XPath: `.twoColumnLeft`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="#main-content" class="skiplink" id="skip">Skip to content</a>`
- XPath: `#skip`

**Failure 2:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="http://dnr.maryland.gov/Pages/default.aspx" id="DNRbanner" target="new"><img src="/images/DNRbanner.png" alt="Maryland Department of Natural Resources"></a>`
- XPath: `#DNRbanner`

### https://mgs.md.gov/publications/report_pages/RI_88.html

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Heading levels should only increase by one
- HTML: `<h4>2021, Brezinski, D.K., and Kavage Adams, R.</h4>`
- XPath: `h4:nth-child(4)`

#### Rule: [image-alt](https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright)
**Impact**: critical
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Images must have alternative text
- HTML: `<img class="pdf-icon" src="/images/pdf.png">`
- XPath: `.pdf-icon`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Document should have one main landmark
- HTML: `<html lang="en" class="no-js">`
- XPath: `html`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="menu" name="menu">`
- XPath: `#menu`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: All page content should be contained by landmarks
- HTML: `<section class="twoColumnLeft content">`
- XPath: `.twoColumnLeft`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="#main-content" class="skiplink" id="skip">Skip to content</a>`
- XPath: `#skip`

**Failure 2:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="http://dnr.maryland.gov/Pages/default.aspx" id="DNRbanner" target="new"><img src="/images/DNRbanner.png" alt="Maryland Department of Natural Resources"></a>`
- XPath: `#DNRbanner`

### https://mgs.md.gov/about/about_mgs_website.html

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Heading levels should only increase by one
- HTML: `<h3>HTML Staff</h3>`
- XPath: `h3`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="menu" name="menu">`
- XPath: `#menu`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="#main-content" class="skiplink" id="skip">Skip to content</a>`
- XPath: `#skip`

**Failure 2:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="http://dnr.maryland.gov/Pages/default.aspx" id="DNRbanner" target="new"><img src="/images/DNRbanner.png" alt="Maryland Department of Natural Resources"></a>`
- XPath: `#DNRbanner`

**Failure 3:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="/publications/reports.html">MGS Reports</a>`
- XPath: `a[href$="reports.html"]`

**Failure 4:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="/publications/maps.html">MGS Maps</a>`
- XPath: `tr:nth-child(2) > td:nth-child(2) > a[href$="maps.html"]`

**Failure 5:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="/publications/data.html">MGS Data</a>`
- XPath: `a[href$="data.html"]`

*... and 5 more failures for this rule*

### https://mgs.md.gov/about/contact.html

#### Rule: [frame-title](https://dequeuniversity.com/rules/axe/4.14/frame-title?application=playwright)
**Impact**: serious
**WCAG**: [SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Frames must have an accessible name
- HTML: `<iframe src="https://www.google.c..." width="250" height="250" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-dow...">`
- XPath: `.content > .directions > iframe`

**Failure 2:**
- First identified: 2027-01-01
- Message: Frames must have an accessible name
- HTML: `<iframe <iframe="" src="https://www.google.c..." width="250" height="250" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-dow...">`
- XPath: `iframe[\<iframe=""]`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="menu" name="menu">`
- XPath: `#menu`

#### Rule: [list](https://dequeuniversity.com/rules/axe/4.14/list?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: <ul> and <ol> must only directly contain <li>, <script> or <template> elements
- HTML: `<ol style="list-style-type: lower-alpha; margin: 0.5em;">`
- XPath: `li:nth-child(3) > ol`

**Failure 2:**
- First identified: 2027-01-01
- Message: <ul> and <ol> must only directly contain <li>, <script> or <template> elements
- HTML: `<ol style="margin: 0em; padding: 0;">`
- XPath: `section:nth-child(6) > ol`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="#main-content" class="skiplink" id="skip">Skip to content</a>`
- XPath: `#skip`

**Failure 2:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="http://dnr.maryland.gov/Pages/default.aspx" id="DNRbanner" target="new"><img src="/images/DNRbanner.png" alt="Maryland Department of Natural Resources"></a>`
- XPath: `#DNRbanner`

**Failure 3:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<button style="background: none; di..." draggable="false" aria-label="Keyboard shortcuts" title="Keyboard shortcuts" type="button">`
- XPath: `.content > .directions > iframe`

### https://mgs.md.gov/about/index.html

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="menu" name="menu">`
- XPath: `#menu`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="#main-content" class="skiplink" id="skip">Skip to content</a>`
- XPath: `#skip`

**Failure 2:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="http://dnr.maryland.gov/Pages/default.aspx" id="DNRbanner" target="new"><img src="/images/DNRbanner.png" alt="Maryland Department of Natural Resources"></a>`
- XPath: `#DNRbanner`

### https://mgs.md.gov/educational_resources.html

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Document should have one main landmark
- HTML: `<html lang="en" class="no-js">`
- XPath: `html`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="menu" name="menu">`
- XPath: `#menu`

#### Rule: [link-in-text-block](https://dequeuniversity.com/rules/axe/4.14/link-in-text-block?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Links must be distinguishable without relying on color
- HTML: `<a href="https://www.earthsciweek.org/">“Critical Minerals for a Thriving Society"</a>`
- XPath: `a[href$="earthsciweek.org/"]`

**Failure 2:**
- First identified: 2027-01-01
- Message: Links must be distinguishable without relying on color
- HTML: `<a href="https://www.earthsciweek.org/resources/#explore-earth-science-week-resources">https://www.earthsciweek.org/resources/#explore-earth-science-week-resources</a>`
- XPath: `.contentBox:nth-child(1) > p > a:nth-child(2)`

**Failure 3:**
- First identified: 2027-01-01
- Message: Links must be distinguishable without relying on color
- HTML: `<a href="http://www.baystat.maryland.gov/">Baystat:</a>`
- XPath: `.contentBox:nth-child(9) > ul > li:nth-child(4) > a`

**Failure 4:**
- First identified: 2027-01-01
- Message: Links must be distinguishable without relying on color
- HTML: `<a href="http://mddnr.chesapeakebay.net/eyesonthebay/index.cfm">Eyes on the Bay:</a>`
- XPath: `.contentBox:nth-child(9) > ul > li:nth-child(5) > a`

**Failure 5:**
- First identified: 2027-01-01
- Message: Links must be distinguishable without relying on color
- HTML: `<a href="/about/contact.html"> see this contact page</a>`
- XPath: `p:nth-child(7) > a[href$="contact.html"]`

*... and 1 more failures for this rule*

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: All page content should be contained by landmarks
- HTML: `<section class="twoColumnLeft content">`
- XPath: `section`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="http://dnr.maryland.gov/Pages/default.aspx" id="DNRbanner" target="new"><img src="/images/DNRbanner.png" alt="Maryland Department of Natural Resources"></a>`
- XPath: `#DNRbanner`

**Failure 2:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="/geology/geologic_map/md_geologic_map.html">Geologic Map of Maryland</a>`
- XPath: `.contentBox:nth-child(2) > ul > li:nth-child(3) > a`

**Failure 3:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="/geology/building_stones_of_maryland.html">Building Stones of Maryland</a>`
- XPath: `.contentBox:nth-child(2) > ul > li:nth-child(4) > a`

**Failure 4:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="/geology/fossils/characteristic_fossils.html">Characteristic Maryland Fossils</a>`
- XPath: `#green > ul > li:nth-child(2) > a`

**Failure 5:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="/geology/fossils/maryland_state_fossil_shell_fs.html">Maryland's State fossil shell</a>`
- XPath: `#green > ul > li:nth-child(3) > a`

*... and 9 more failures for this rule*

### https://mgs.md.gov/index.html

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="menu" name="menu">`
- XPath: `#menu`

**Failure 2:**
- First identified: 2027-01-01
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<aside>`
- XPath: `#content > aside`

#### Rule: [list](https://dequeuniversity.com/rules/axe/4.14/list?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: <ul> and <ol> must only directly contain <li>, <script> or <template> elements
- HTML: `<ul class="linksList">`
- XPath: `aside > .topics > .featured > .linksList`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="http://dnr.maryland.gov/Pages/default.aspx" id="DNRbanner" target="new"><img src="/images/DNRbanner.png" alt="Maryland Department of Natural Resources"></a>`
- XPath: `#DNRbanner`

**Failure 2:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<span class="dot" role="tab" tabindex="0" aria-label="Go to slide 1" aria-selected="false" onclick="currentSlide(1)"></span>`
- XPath: `span[onclick="currentSlide(1)"]`

**Failure 3:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<span class="dot" role="tab" tabindex="0" aria-label="Go to slide 1" aria-selected="false" onclick="currentSlide(2)"></span>`
- XPath: `span[onclick="currentSlide(2)"]`

**Failure 4:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<span class="dot active" role="tab" tabindex="0" aria-label="Go to slide 1" aria-selected="true" onclick="currentSlide(3)"></span>`
- XPath: `.active`

**Failure 5:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<span class="dot" role="tab" tabindex="0" aria-label="Go to slide 1" aria-selected="false" onclick="currentSlide(4)"></span>`
- XPath: `span[onclick="currentSlide(4)"]`

### https://mgs.md.gov/site_map.html

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="menu" name="menu">`
- XPath: `#menu`

#### Rule: [list](https://dequeuniversity.com/rules/axe/4.14/list?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: <ul> and <ol> must only directly contain <li>, <script> or <template> elements
- HTML: `<ul>`
- XPath: `.contentBox:nth-child(2) > ul`

**Failure 2:**
- First identified: 2027-01-01
- Message: <ul> and <ol> must only directly contain <li>, <script> or <template> elements
- HTML: `<ul>`
- XPath: `ul:nth-child(10)`

**Failure 3:**
- First identified: 2027-01-01
- Message: <ul> and <ol> must only directly contain <li>, <script> or <template> elements
- HTML: `<ul>`
- XPath: `.contentBox:nth-child(3) > ul`

**Failure 4:**
- First identified: 2027-01-01
- Message: <ul> and <ol> must only directly contain <li>, <script> or <template> elements
- HTML: `<ul>`
- XPath: `.contentBox:nth-child(4) > ul`

**Failure 5:**
- First identified: 2027-01-01
- Message: <ul> and <ol> must only directly contain <li>, <script> or <template> elements
- HTML: `<ul>`
- XPath: `ul:nth-child(4)`

*... and 2 more failures for this rule*

#### Rule: [listitem](https://dequeuniversity.com/rules/axe/4.14/listitem?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: <li> elements must be contained in a <ul> or <ol>
- HTML: `<li class="boxTitle"><a href="/index.html">Home</a></li>`
- XPath: `.contentBox:nth-child(1) > .boxTitle`

**Failure 2:**
- First identified: 2027-01-01
- Message: <li> elements must be contained in a <ul> or <ol>
- HTML: `<li class="boxTitle"><a href="/geology/index.html">Geology</a></li>`
- XPath: `.contentBox:nth-child(2) > .boxTitle`

**Failure 3:**
- First identified: 2027-01-01
- Message: <li> elements must be contained in a <ul> or <ol>
- HTML: `<li class="boxTitle"><a href="/seismic/index.html">Seismic Network</a></li>`
- XPath: `.contentBox:nth-child(3) > .boxTitle`

**Failure 4:**
- First identified: 2027-01-01
- Message: <li> elements must be contained in a <ul> or <ol>
- HTML: `<li class="boxTitle"><a href="/groundwater/index.html">Groundwater</a></li>`
- XPath: `.contentBox:nth-child(4) > .boxTitle`

**Failure 5:**
- First identified: 2027-01-01
- Message: <li> elements must be contained in a <ul> or <ol>
- HTML: `<li class="boxTitle"><a href="/coastal_geology/coastal_geology.html">Coastal Geology</a></li>`
- XPath: `.contentBox:nth-child(5) > .boxTitle`

*... and 2 more failures for this rule*

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="http://dnr.maryland.gov/Pages/default.aspx" id="DNRbanner" target="new"><img src="/images/DNRbanner.png" alt="Maryland Department of Natural Resources"></a>`
- XPath: `#DNRbanner`

### https://mgs.md.gov/coastal_geology/coastal_geology.html

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Document should have one main landmark
- HTML: `<html lang="en">`
- XPath: `html`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="menu" name="menu">`
- XPath: `#menu`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: All page content should be contained by landmarks
- HTML: `<section class="twoColumnLeft content">`
- XPath: `section`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="#main-content" class="skiplink" id="skip">Skip to content</a>`
- XPath: `#skip`

**Failure 2:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="http://dnr.maryland.gov/Pages/default.aspx" id="DNRbanner" target="new"><img src="/images/DNRbanner.png" alt="Maryland Department of Natural Resources"></a>`
- XPath: `#DNRbanner`

### https://mgs.md.gov/coastal_geology/index.html

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="menu" name="menu">`
- XPath: `#menu`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="#main-content" class="skiplink" id="skip">Skip to content</a>`
- XPath: `#skip`

**Failure 2:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="http://dnr.maryland.gov/Pages/default.aspx" id="DNRbanner" target="new"><img src="/images/DNRbanner.png" alt="Maryland Department of Natural Resources"></a>`
- XPath: `#DNRbanner`

### https://mgs.md.gov/geology/index.html

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="menu" name="menu">`
- XPath: `#menu`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="#main-content" class="skiplink" id="skip">Skip to content</a>`
- XPath: `#skip`

**Failure 2:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="http://dnr.maryland.gov/Pages/default.aspx" id="DNRbanner" target="new"><img src="/images/DNRbanner.png" alt="Maryland Department of Natural Resources"></a>`
- XPath: `#DNRbanner`

### https://mgs.md.gov/groundwater/gw-status.html

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Document should have one main landmark
- HTML: `<html lang="en">`
- XPath: `html`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="menu" name="menu">`
- XPath: `#menu`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: All page content should be contained by landmarks
- HTML: `<h1 class="skipto" id="main-content" tabindex="0">Is Maryland's Groundwater in Jeopardy?</h1>`
- XPath: `#main-content`

**Failure 2:**
- First identified: 2027-01-01
- Message: All page content should be contained by landmarks
- HTML: `<div id="box4">`
- XPath: `#box4`

**Failure 3:**
- First identified: 2027-01-01
- Message: All page content should be contained by landmarks
- HTML: `<div id="box2">`
- XPath: `#box2`

**Failure 4:**
- First identified: 2027-01-01
- Message: All page content should be contained by landmarks
- HTML: `<h2>Problems Confronting Groundwater Management in Maryland</h2>`
- XPath: `#box3 > h2`

**Failure 5:**
- First identified: 2027-01-01
- Message: All page content should be contained by landmarks
- HTML: `<h3>`
- XPath: `#box3 > h3`

*... and 2 more failures for this rule*

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="#main-content" class="skiplink" id="skip">Skip to content</a>`
- XPath: `#skip`

**Failure 2:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="http://dnr.maryland.gov/Pages/default.aspx" id="DNRbanner" target="new"><img src="/images/DNRbanner.png" alt="Maryland Department of Natural Resources"></a>`
- XPath: `#DNRbanner`

### https://mgs.md.gov/groundwater/hydrogeology_program.html

#### Rule: [color-contrast](https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) (Level AA)

**Failure 1:**
- First identified: 2027-01-01
- Message: Elements must meet minimum color contrast ratio thresholds
- HTML: `<p class="flex-caption">Monitoring groundwater levels is essential for assessing effects of withdrawals on the resource</p>`
- XPath: `li:nth-child(2) > .flex-caption`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Document should have one main landmark
- HTML: `<html lang="en" class="no-js">`
- XPath: `html`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="menu" name="menu">`
- XPath: `#menu`

#### Rule: [list](https://dequeuniversity.com/rules/axe/4.14/list?application=playwright)
**Impact**: serious
**WCAG**: [SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: <ul> and <ol> must only directly contain <li>, <script> or <template> elements
- HTML: `<ul class="linksList">`
- XPath: `#sidebarRight > .topics > .featured > .linksList`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: All page content should be contained by landmarks
- HTML: `<div id="sidebarRight">`
- XPath: `#sidebarRight`

**Failure 2:**
- First identified: 2027-01-01
- Message: All page content should be contained by landmarks
- HTML: `<h1 class="skipto" id="main-content" tabindex="0">Hydrogeology and Hydrology Program</h1>`
- XPath: `#main-content`

**Failure 3:**
- First identified: 2027-01-01
- Message: All page content should be contained by landmarks
- HTML: `<li style="width: 100%; float: left; margin-right: -100%; display: list-item;">`
- XPath: `.slides > li:nth-child(2)`

**Failure 4:**
- First identified: 2027-01-01
- Message: All page content should be contained by landmarks
- HTML: `<ol class="flex-control-nav"><li><a class="">1</a></li><li><a class="active">2</a></li><li><a>3</a></li><li><a>4</a></li></ol>`
- XPath: `ol`

**Failure 5:**
- First identified: 2027-01-01
- Message: All page content should be contained by landmarks
- HTML: `<ul class="flex-direction-nav"><li><a class="prev" href="#">Previous</a></li><li><a class="next" href="#">Next</a></li></ul>`
- XPath: `.flex-direction-nav`

*... and 1 more failures for this rule*

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="#main-content" class="skiplink" id="skip">Skip to content</a>`
- XPath: `#skip`

**Failure 2:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="http://dnr.maryland.gov/Pages/default.aspx" id="DNRbanner" target="new"><img src="/images/DNRbanner.png" alt="Maryland Department of Natural Resources"></a>`
- XPath: `#DNRbanner`

### https://mgs.md.gov/groundwater/index.html

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Document should have one main landmark
- HTML: `<html lang="en" class="no-js">`
- XPath: `html`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="menu" name="menu">`
- XPath: `#menu`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: All page content should be contained by landmarks
- HTML: `<section class="twoColumnLeft content">`
- XPath: `section`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="#main-content" class="skiplink" id="skip" style="background-color: #466876;">Skip to content</a>`
- XPath: `#skip`

**Failure 2:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="http://dnr.maryland.gov/Pages/default.aspx" id="DNRbanner" target="new"><img src="/images/DNRbanner.png" alt="Maryland Department of Natural Resources"></a>`
- XPath: `#DNRbanner`

### https://mgs.md.gov/news/earthquakes_feedback.html

#### Rule: [image-alt](https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright)
**Impact**: critical
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Images must have alternative text
- HTML: `<img src="/images/earthquakes_11_30.png">`
- XPath: `img[src$="earthquakes_11_30.png"]`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Document should have one main landmark
- HTML: `<html lang="en" class="no-js">`
- XPath: `html`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="menu" name="menu">`
- XPath: `#menu`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: All page content should be contained by landmarks
- HTML: `<section class="twoColumnLeft content">`
- XPath: `section`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="#main-content" class="skiplink" id="skip">Skip to content</a>`
- XPath: `#skip`

**Failure 2:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="http://dnr.maryland.gov/Pages/default.aspx" id="DNRbanner" target="new"><img src="/images/DNRbanner.png" alt="Maryland Department of Natural Resources"></a>`
- XPath: `#DNRbanner`

### https://mgs.md.gov/news/index.html

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Document should have one main landmark
- HTML: `<html lang="en" class="no-js">`
- XPath: `html`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="menu" name="menu">`
- XPath: `#menu`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: All page content should be contained by landmarks
- HTML: `<section class="twoColumnLeft content">`
- XPath: `section`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="#main-content" class="skiplink" id="skip">Skip to content</a>`
- XPath: `#skip`

**Failure 2:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="http://dnr.maryland.gov/Pages/default.aspx" id="DNRbanner" target="new"><img src="/images/DNRbanner.png" alt="Maryland Department of Natural Resources"></a>`
- XPath: `#DNRbanner`

### https://mgs.md.gov/seismic/index.html

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Document should have one main landmark
- HTML: `<html lang="en" class="no-js">`
- XPath: `html`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="menu" name="menu">`
- XPath: `#menu`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: All page content should be contained by landmarks
- HTML: `<section class="twoColumnLeft content">`
- XPath: `section`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="#main-content" class="skiplink" id="skip">Skip to content</a>`
- XPath: `#skip`

**Failure 2:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="http://dnr.maryland.gov/Pages/default.aspx" id="DNRbanner" target="new"><img src="/images/DNRbanner.png" alt="Maryland Department of Natural Resources"></a>`
- XPath: `#DNRbanner`

### https://mgs.md.gov/geology/minerals_energy_resources/marcellus.html

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Document should have one main landmark
- HTML: `<html lang="en" class="no-js">`
- XPath: `html`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="menu" name="menu">`
- XPath: `#menu`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: All page content should be contained by landmarks
- HTML: `<section class="twoColumnLeft content">`
- XPath: `section`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="#main-content" class="skiplink" id="skip">Skip to content</a>`
- XPath: `#skip`

**Failure 2:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="http://dnr.maryland.gov/Pages/default.aspx" id="DNRbanner" target="new"><img src="/images/DNRbanner.png" alt="Maryland Department of Natural Resources"></a>`
- XPath: `#DNRbanner`

### https://mgs.md.gov/publications/report_pages/RI_89.html

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Heading levels should only increase by one
- HTML: `<h4>2023, Brezinski, D.K., Kavage Adams, R., and Sylvia E.R. </h4>`
- XPath: `h4:nth-child(4)`

#### Rule: [image-alt](https://dequeuniversity.com/rules/axe/4.14/image-alt?application=playwright)
**Impact**: critical
**WCAG**: [SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) (Level A)

**Failure 1:**
- First identified: 2027-01-01
- Message: Images must have alternative text
- HTML: `<img class="pdf-icon" src="/images/pdf.png">`
- XPath: `.pdf-icon`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Document should have one main landmark
- HTML: `<html lang="en" class="no-js">`
- XPath: `html`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="menu" name="menu">`
- XPath: `#menu`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: All page content should be contained by landmarks
- HTML: `<section class="twoColumnLeft content">`
- XPath: `.twoColumnLeft`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="#main-content" class="skiplink" id="skip">Skip to content</a>`
- XPath: `#skip`

**Failure 2:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="http://dnr.maryland.gov/Pages/default.aspx" id="DNRbanner" target="new"><img src="/images/DNRbanner.png" alt="Maryland Department of Natural Resources"></a>`
- XPath: `#DNRbanner`

### https://mgs.md.gov/publications/index.html

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Document should have one main landmark
- HTML: `<html lang="en" class="no-js">`
- XPath: `html`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="menu" name="menu">`
- XPath: `#menu`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: All page content should be contained by landmarks
- HTML: `<section class="twoColumnLeft content">`
- XPath: `section`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="#main-content" class="skiplink" id="skip">Skip to content</a>`
- XPath: `#skip`

**Failure 2:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="http://dnr.maryland.gov/Pages/default.aspx" id="DNRbanner" target="new"><img src="/images/DNRbanner.png" alt="Maryland Department of Natural Resources"></a>`
- XPath: `#DNRbanner`

### https://mgs.md.gov/publications/interactive_maps.html

#### Rule: [heading-order](https://dequeuniversity.com/rules/axe/4.14/heading-order?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Heading levels should only increase by one
- HTML: `<h5>Maryland Physiographic Provinces (with elevation profile tool)</h5>`
- XPath: `a[target="new"] > .contentBox > h5`

#### Rule: [landmark-one-main](https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Document should have one main landmark
- HTML: `<html lang="en" class="no-js">`
- XPath: `html`

#### Rule: [landmark-unique](https://dequeuniversity.com/rules/axe/4.14/landmark-unique?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: Landmarks should have a unique role or role/label/title (i.e. accessible name) combination
- HTML: `<nav id="menu" name="menu">`
- XPath: `#menu`

#### Rule: [region](https://dequeuniversity.com/rules/axe/4.14/region?application=playwright)
**Impact**: moderate

**Failure 1:**
- First identified: 2027-01-01
- Message: All page content should be contained by landmarks
- HTML: `<section class="twoColumnLeft content">`
- XPath: `.twoColumnLeft`

#### Rule: [target-size](https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright)
**Impact**: serious
**WCAG**: [SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (Level AA)

**Failure 1:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="#main-content" class="skiplink" id="skip">Skip to content</a>`
- XPath: `#skip`

**Failure 2:**
- First identified: 2027-01-01
- Message: All touch targets must be 24px large, or leave sufficient space
- HTML: `<a href="http://dnr.maryland.gov/Pages/default.aspx" id="DNRbanner" target="new"><img src="/images/DNRbanner.png" alt="Maryland Department of Natural Resources"></a>`
- XPath: `#DNRbanner`


## Accessibility assessment coverage

**Automated accessibility findings are evidence, not proof of conformance.** Automated rules evaluate specific conditions and do not establish that a WCAG success criterion is met.

- Catalogue: `wcag-spine-2.2-2026-11-26`
- Conformance target: WCAG 2.2, Level AA
- Criteria with a mapped automated rule: 48 of 86
- Criteria where a rule produced a result: 25 of 86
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

- Raw engine observations: 282
- Correlated issues (2+ engines, same resolved target): 0
- Verified cross-engine equivalents: 0
- Equivalent but version-mismatched mappings: 0
- Inferred equivalents (no ACT mapping): 0
- Single-engine findings: 15
- Related but distinct findings: 0
- Target disagreements: 0
- Not comparable (different test conditions): 0
- Insufficient evidence (unresolved target or unmapped rule): 267

### Observations per page and engine

| Page | alfa | axe |
|:---|---:---:|---:|
| https://mgs.md.gov/educational_resources.html | 2 | 23 |
| https://mgs.md.gov/site_map.html | 2 | 16 |
| https://mgs.md.gov/about/about_mgs_website.html | 2 | 12 |
| https://mgs.md.gov/groundwater/hydrogeology_program.html | 2 | 12 |
| https://mgs.md.gov/groundwater/gw-status.html | 2 | 11 |
| https://mgs.md.gov/ | 2 | 8 |
| https://mgs.md.gov/about/contact.html | 2 | 8 |
| https://mgs.md.gov/index.html | 2 | 8 |
| https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html | 2 | 7 |
| https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html | 2 | 7 |
| https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html | 2 | 7 |
| https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html | 2 | 7 |
| https://mgs.md.gov/publications/report_pages/RI_82.html | 2 | 7 |
| https://mgs.md.gov/publications/report_pages/RI_86.html | 2 | 7 |
| https://mgs.md.gov/publications/report_pages/RI_87.html | 2 | 7 |
| https://mgs.md.gov/publications/report_pages/RI_88.html | 2 | 7 |
| https://mgs.md.gov/publications/report_pages/RI_89.html | 2 | 7 |
| https://mgs.md.gov/news/earthquakes_feedback.html | 2 | 6 |
| https://mgs.md.gov/publications/interactive_maps.html | 2 | 6 |
| https://mgs.md.gov/coastal_geology/coastal_geology.html | 2 | 5 |
| https://mgs.md.gov/geology/minerals_energy_resources/marcellus.html | 2 | 5 |
| https://mgs.md.gov/groundwater/index.html | 2 | 5 |
| https://mgs.md.gov/news/index.html | 2 | 5 |
| https://mgs.md.gov/publications/index.html | 2 | 5 |
| https://mgs.md.gov/publications/report_pages/RI_83.html | 2 | 5 |

### Correlated findings

No two engines reported the same failure mechanism on the same resolved target in this scan.

### Single-engine findings

One engine reported each of these on a target no other engine reported at the same time. Silence is not a pass; these are review candidates, not confirmed misses.

- Non-text content lacks a text alternative — https://mgs.md.gov/publications/report_pages/RI_82.html
  - Target: `dom:v1:d24dce13e37e234ae13cb10b91e711b5539c9509c7715d863dcd5826f1363647:/html[1]/body[1]/div[1]/section[1]/div[1]/img[1]`
  - Only engine: axe (image-alt)
  - Mapped to the same ACT rule but silent here: ALFA — a candidate for review.
- ACT bisz58 — https://mgs.md.gov/index.html
  - Target: `dom:v1:6aa37e3880651e4aab41beb36ad5513dc3f060c0d6b406c80aeac609e93a3c5e:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- Non-text content lacks a text alternative — https://mgs.md.gov/publications/report_pages/RI_88.html
  - Target: `dom:v1:d4222d8ab4e4d3d3d6b0199bfd9872d6e456bb251362dafac433f1f04209a956:/html[1]/body[1]/div[1]/section[1]/div[1]/img[1]`
  - Only engine: axe (image-alt)
  - Mapped to the same ACT rule but silent here: ALFA — a candidate for review.
- Non-text content lacks a text alternative — https://mgs.md.gov/news/earthquakes_feedback.html
  - Target: `dom:v1:ac72afad5cdab9804ed5a9def698bc82aa88bb8c7a0ad3b23394773eb0f49780:/html[1]/body[1]/div[1]/section[1]/img[1]`
  - Only engine: axe (image-alt)
  - Mapped to the same ACT rule but silent here: ALFA — a candidate for review.
- ACT bc659a — https://mgs.md.gov/
  - Target: `dom:v1:f3ea1cf55934154b22a1772043da6556c251e3264610afd98bb30890843c79b0:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r9)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- Non-text content lacks a text alternative — https://mgs.md.gov/publications/report_pages/OFR_21-02-01.html
  - Target: `dom:v1:1c4fe9e8ade33f791e2e840cc8b1323ed52be93be495c990a729cdbcbe311135:/html[1]/body[1]/div[1]/section[1]/div[1]/img[1]`
  - Only engine: axe (image-alt)
  - Mapped to the same ACT rule but silent here: ALFA — a candidate for review.
- Non-text content lacks a text alternative — https://mgs.md.gov/publications/report_pages/OFR_20-02-01.html
  - Target: `dom:v1:f0dc7ce5101c16b7bf9d3e08c53f94328ddf776bebbe7f893563b06c02a23f16:/html[1]/body[1]/div[1]/section[1]/div[1]/img[1]`
  - Only engine: axe (image-alt)
  - Mapped to the same ACT rule but silent here: ALFA — a candidate for review.
- ACT cae760 — https://mgs.md.gov/about/contact.html
  - Target: `dom:v1:bb28461397d7e3eb21cd5b89cf0444bfdd5e90693e407879eca49fe6099a4ff7:/html[1]/body[1]/div[1]/main[1]/section[2]/div[1]/iframe[1]`
  - Only engine: axe (frame-title)
  - Mapped to the same ACT rule but silent here: ALFA — a candidate for review.
- Non-text content lacks a text alternative — https://mgs.md.gov/publications/report_pages/OFR_26-02-01.html
  - Target: `dom:v1:fd6c415104adcd047b411928ceea90416ea75d7c0661911110226d8756d601fc:/html[1]/body[1]/div[1]/section[1]/div[1]/img[1]`
  - Only engine: axe (image-alt)
  - Mapped to the same ACT rule but silent here: ALFA — a candidate for review.
- Non-text content lacks a text alternative — https://mgs.md.gov/publications/report_pages/RI_86.html
  - Target: `dom:v1:f21d1f9da4c6fa420bcbeef84ed3b8ab13f3195c99fa38bbb9d0db7048836400:/html[1]/body[1]/div[1]/section[1]/div[1]/img[1]`
  - Only engine: axe (image-alt)
  - Mapped to the same ACT rule but silent here: ALFA — a candidate for review.
- Non-text content lacks a text alternative — https://mgs.md.gov/publications/report_pages/ADMIN_20-02-01.html
  - Target: `dom:v1:5596a631005b9d868adea85acae2689ec6a4dce3c9bef75ccf5edd9f8d2e3b14:/html[1]/body[1]/div[1]/section[1]/div[1]/img[1]`
  - Only engine: axe (image-alt)
  - Mapped to the same ACT rule but silent here: ALFA — a candidate for review.
- Non-text content lacks a text alternative — https://mgs.md.gov/publications/report_pages/RI_87.html
  - Target: `dom:v1:afb3ea8111a4fc822a78cf688383969702cea8eb3dbbcbd92fcbf58b434a55a2:/html[1]/body[1]/div[1]/section[1]/div[1]/img[1]`
  - Only engine: axe (image-alt)
  - Mapped to the same ACT rule but silent here: ALFA — a candidate for review.
- Non-text content lacks a text alternative — https://mgs.md.gov/publications/report_pages/RI_89.html
  - Target: `dom:v1:35c1ed70a66abaf33f14c36e0df5dd4d350fe49d328b76f0de07560cc7b660c9:/html[1]/body[1]/div[1]/section[1]/div[1]/img[1]`
  - Only engine: axe (image-alt)
  - Mapped to the same ACT rule but silent here: ALFA — a candidate for review.
- ACT bisz58 — https://mgs.md.gov/
  - Target: `dom:v1:f3ea1cf55934154b22a1772043da6556c251e3264610afd98bb30890843c79b0:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r96)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.
- ACT bc659a — https://mgs.md.gov/index.html
  - Target: `dom:v1:6aa37e3880651e4aab41beb36ad5513dc3f060c0d6b406c80aeac609e93a3c5e:/html[1]/head[1]/meta[6]`
  - Only engine: ALFA (https://alfa.siteimprove.com/rules/sia-r9)
  - Mapped to the same ACT rule but silent here: axe — a candidate for review.

### Native rules without an ACT mapping

These rules cannot be compared across engines yet. An engine that stays silent on an unmapped rule is not evidence that it passed.

| Engine | Native rule | Observations |
|---|---|---:|
| axe | `target-size` | 86 |
| axe | `region` | 33 |
| axe | `landmark-unique` | 32 |
| axe | `landmark-one-main` | 22 |
| axe | `list` | 12 |
| axe | `heading-order` | 11 |
| axe | `listitem` | 7 |
| axe | `link-in-text-block` | 6 |

### Target disagreements

No engine reported the same failure mechanism on different targets.

### Related but distinct

No target had two different failure mechanisms reported.

## 🧪 ACT rule coverage

Grouped by W3C ACT rule, so engines can be compared on the same test. An engine that reports nothing is silent, not passing; single-engine findings are candidates for either a false positive or a missed detection and need review. Findings include observations whose target could not be resolved; the target count includes only resolved targets.

### [bc659a](https://www.w3.org/WAI/standards-guidelines/act/rules/bc659a/)

- W3C ACT rule: [bc659a](https://www.w3.org/WAI/standards-guidelines/act/rules/bc659a/)
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: alfa
- Silent but executed: axe (not a pass)
- Findings: 30 across 2 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `meta-refresh` (verified) | 0 |
| alfa | `sia-r9` (verified) | 30 |
| equalAccess | `meta_refresh_delay` (verified) | 0 |
| accesslint | `enough-time/meta-refresh` (verified) | 0 |
| sa11y | `META_REFRESH` (verified) | 0 |

### [bisz58](https://www.w3.org/WAI/standards-guidelines/act/rules/bisz58/)

- W3C ACT rule: [bisz58](https://www.w3.org/WAI/standards-guidelines/act/rules/bisz58/)
- Engines mapped: axe, alfa, accesslint, sa11y
- Engines reporting: alfa
- Silent but executed: axe (not a pass)
- Findings: 30 across 2 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `meta-refresh` (verified), `meta-refresh-no-exceptions` (verified) | 0 |
| alfa | `sia-r96` (verified) | 30 |
| accesslint | `enough-time/meta-refresh-no-exception` (verified) | 0 |
| sa11y | `META_REFRESH` (verified) | 0 |

### [23a2a8 — Image has non-empty accessible name](https://www.w3.org/WAI/standards-guidelines/act/rules/23a2a8/)

- W3C ACT rule: [23a2a8](https://www.w3.org/WAI/standards-guidelines/act/rules/23a2a8/) (proposed)
- WCAG: 1.1.1
- Engines mapped: axe, alfa, equalAccess, accesslint, sa11y
- Engines reporting: axe
- Silent but executed: alfa (not a pass)
- Findings: 10 across 10 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `image-alt` (verified), `role-img-alt` (verified) | 10 |
| alfa | `sia-r2` (verified) | 0 |
| equalAccess | `img_alt_valid` (verified) | 0 |
| accesslint | `text-alternatives/img-alt` (verified) | 0 |
| sa11y | `ALT_UNPRONOUNCEABLE` (verified), `LINK_ALT_UNPRONOUNCEABLE` (verified), `MISSING_ALT` (verified), `MISSING_ALT_LINK` (verified), `MISSING_ALT_LINK_HAS_TEXT` (verified) | 0 |

### [cae760](https://www.w3.org/WAI/standards-guidelines/act/rules/cae760/)

- W3C ACT rule: [cae760](https://www.w3.org/WAI/standards-guidelines/act/rules/cae760/)
- Engines mapped: axe, alfa, sa11y
- Engines reporting: axe
- Silent but executed: alfa (not a pass)
- Findings: 2 across 1 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `frame-title` (verified) | 2 |
| alfa | `sia-r13` (verified) | 0 |
| sa11y | `EMBED_MISSING_TITLE` (verified) | 0 |

### [09o5cg — Text has enhanced contrast](https://www.w3.org/WAI/standards-guidelines/act/rules/09o5cg/)

- W3C ACT rule: [09o5cg](https://www.w3.org/WAI/standards-guidelines/act/rules/09o5cg/) (proposed)
- WCAG: 1.4.6
- Engines mapped: axe, accesslint
- Engines reporting: axe
- Findings: 1 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `color-contrast` (verified), `color-contrast-enhanced` (verified) | 1 |
| accesslint | `distinguishable/color-contrast-enhanced` (verified) | 0 |

### [afw4f7 — Text has minimum contrast](https://www.w3.org/WAI/standards-guidelines/act/rules/afw4f7/)

- W3C ACT rule: [afw4f7](https://www.w3.org/WAI/standards-guidelines/act/rules/afw4f7/) (proposed)
- WCAG: 1.4.3
- Engines mapped: axe, equalAccess, accesslint
- Engines reporting: axe
- Findings: 1 across 0 resolved target(s)
- Coverage: single-engine — manual review suggested

| Engine | Mapping | Findings |
|---|---|---:|
| axe | `color-contrast` (verified) | 1 |
| equalAccess | `text_contrast_sufficient` (verified) | 0 |
| accesslint | `distinguishable/color-contrast` (verified) | 0 |
